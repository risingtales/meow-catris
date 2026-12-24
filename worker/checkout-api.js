// Mow — API de checkout (Cloudflare Worker, plano gratuito)
// Rotas:
//   POST /api/checkout/pix    -> cria cobrança Pix dinâmica (Mercado Pago) e devolve QR Code
//   POST /api/checkout/card   -> cria sessão Stripe Embedded Checkout (US$ 4.99)
//   GET  /api/order/:id       -> status do pedido (a página consulta até "paid")
//   POST /api/webhook/mercadopago
//   POST /api/webhook/stripe
//   GET  /api/play/:token -> abre o jogo completo ONLINE para quem pagou (sem download)
//
// Segredos (configurar na Cloudflare, NUNCA no GitHub):
//   MP_ACCESS_TOKEN, STRIPE_SECRET_KEY, STRIPE_WEBHOOK_SECRET, GAME_URL (endereço privado do jogo online; nunca público)
// KV: ORDERS

const PRICE_BR = 19.90;
const PRICE_US_CENTS = 499;

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET,POST,OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};
const json = (obj, status = 200) =>
  new Response(JSON.stringify(obj), { status, headers: { "Content-Type": "application/json", ...cors } });

const uid = () => crypto.randomUUID().replaceAll("-", "").slice(0, 20);
const license = () => "MOW-" + uid().slice(0, 8).toUpperCase();

async function saveOrder(env, order) {
  await env.ORDERS.put("order:" + order.id, JSON.stringify(order), { expirationTtl: 60 * 60 * 24 * 365 });
}
async function getOrder(env, id) {
  const raw = await env.ORDERS.get("order:" + id);
  return raw ? JSON.parse(raw) : null;
}
async function markPaid(env, order) {
  if (order.status === "paid") return order;
  order.status = "paid";
  order.paid_at = new Date().toISOString();
  order.license = order.license || license();
  order.play_token = order.play_token || uid();
  await saveOrder(env, order);
  await env.ORDERS.put("token:" + order.play_token, order.id, { expirationTtl: 60 * 60 * 24 * 365 });
  return order;
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (req.method === "OPTIONS") return new Response(null, { headers: cors });

    // ---- Pix dinâmico (Mercado Pago) ----
    if (url.pathname === "/api/checkout/pix" && req.method === "POST") {
      const { email } = await req.json().catch(() => ({}));
      if (!email) return json({ error: "email required" }, 400);
      const order = { id: uid(), method: "pix", email, amount: PRICE_BR, status: "pending", created_at: new Date().toISOString() };
      const r = await fetch("https://api.mercadopago.com/v1/payments", {
        method: "POST",
        headers: {
          Authorization: "Bearer " + env.MP_ACCESS_TOKEN,
          "Content-Type": "application/json",
          "X-Idempotency-Key": order.id,
        },
        body: JSON.stringify({
          transaction_amount: PRICE_BR,
          description: "Mow — Clube da Soneca (jogo completo)",
          payment_method_id: "pix",
          external_reference: order.id,
          notification_url: url.origin + "/api/webhook/mercadopago",
          payer: { email },
        }),
      });
      const data = await r.json();
      if (!r.ok) return json({ error: "pix_failed", detail: data?.message || r.status }, 502);
      order.provider_id = String(data.id);
      await saveOrder(env, order);
      await env.ORDERS.put("mp:" + order.provider_id, order.id, { expirationTtl: 60 * 60 * 24 * 30 });
      const tx = data.point_of_interaction?.transaction_data || {};
      return json({ order_id: order.id, qr_code: tx.qr_code, qr_code_base64: tx.qr_code_base64 });
    }

    // ---- Cartão internacional (Stripe Embedded Checkout) ----
    if (url.pathname === "/api/checkout/card" && req.method === "POST") {
      const { email } = await req.json().catch(() => ({}));
      if (!email) return json({ error: "email required" }, 400);
      const order = { id: uid(), method: "card", email, amount: PRICE_US_CENTS / 100, status: "pending", created_at: new Date().toISOString() };
      const form = new URLSearchParams({
        mode: "payment",
        ui_mode: "embedded",
        "line_items[0][price_data][currency]": "usd",
        "line_items[0][price_data][unit_amount]": String(PRICE_US_CENTS),
        "line_items[0][price_data][product_data][name]": "Mow — Clube da Soneca (full game)",
        "line_items[0][quantity]": "1",
        customer_email: email,
        client_reference_id: order.id,
        return_url: (env.SITE_URL || url.origin) + "/?paid=" + order.id,
      });
      const r = await fetch("https://api.stripe.com/v1/checkout/sessions", {
        method: "POST",
        headers: { Authorization: "Bearer " + env.STRIPE_SECRET_KEY, "Content-Type": "application/x-www-form-urlencoded" },
        body: form,
      });
      const data = await r.json();
      if (!r.ok) return json({ error: "stripe_failed", detail: data?.error?.message || r.status }, 502);
      order.provider_id = data.id;
      await saveOrder(env, order);
      await env.ORDERS.put("stripe:" + data.id, order.id, { expirationTtl: 60 * 60 * 24 * 30 });
      return json({ order_id: order.id, client_secret: data.client_secret });
    }

    // ---- Status do pedido (desbloqueio imediato na página) ----
    const mOrder = url.pathname.match(/^\/api\/order\/([\w-]+)$/);
    if (mOrder && req.method === "GET") {
      const order = await getOrder(env, mOrder[1]);
      if (!order) return json({ error: "not_found" }, 404);
      const out = { status: order.status };
      if (order.status === "paid") {
        out.license = order.license;
        out.play_url = url.origin + "/api/play/" + order.play_token;
      }
      return json(out);
    }

    // ---- Webhook Mercado Pago ----
    if (url.pathname === "/api/webhook/mercadopago" && req.method === "POST") {
      const body = await req.json().catch(() => ({}));
      const paymentId = body?.data?.id || url.searchParams.get("data.id");
      if (paymentId) {
        // Confirma direto na API (não confia só no aviso)
        const r = await fetch("https://api.mercadopago.com/v1/payments/" + paymentId, {
          headers: { Authorization: "Bearer " + env.MP_ACCESS_TOKEN },
        });
        const pay = await r.json().catch(() => ({}));
        if (pay.status === "approved" && pay.external_reference) {
          const order = await getOrder(env, pay.external_reference);
          if (order) await markPaid(env, order);
        }
      }
      return json({ ok: true });
    }

    // ---- Webhook Stripe (assinatura verificada) ----
    if (url.pathname === "/api/webhook/stripe" && req.method === "POST") {
      const payload = await req.text();
      const sig = req.headers.get("stripe-signature") || "";
      const ok = await verifyStripeSignature(payload, sig, env.STRIPE_WEBHOOK_SECRET);
      if (!ok) return json({ error: "bad_signature" }, 400);
      const event = JSON.parse(payload);
      if (event.type === "checkout.session.completed") {
        const session = event.data.object;
        const order = await getOrder(env, session.client_reference_id);
        if (order && session.payment_status === "paid") await markPaid(env, order);
      }
      return json({ ok: true });
    }

    // ---- Jogo completo ONLINE (só com token de quem pagou; sem download) ----
    const mDl = url.pathname.match(/^\/api\/play\/([\w-]+)$/);
    if (mDl && req.method === "GET") {
      const orderId = await env.ORDERS.get("token:" + mDl[1]);
      if (!orderId) return json({ error: "invalid_token" }, 403);
      const order = await getOrder(env, orderId);
      if (!order || order.status !== "paid") return json({ error: "not_paid" }, 403);
      return Response.redirect(env.GAME_URL, 302);
    }

    return json({ error: "not_found" }, 404);
  },
};

async function verifyStripeSignature(payload, header, secret) {
  if (!secret || !header) return false;
  const parts = Object.fromEntries(header.split(",").map((p) => p.split("=")));
  if (!parts.t || !parts.v1) return false;
  const key = await crypto.subtle.importKey(
    "raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]
  );
  const mac = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(parts.t + "." + payload));
  const hex = [...new Uint8Array(mac)].map((b) => b.toString(16).padStart(2, "0")).join("");
  return hex === parts.v1;
}
