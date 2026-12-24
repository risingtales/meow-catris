# 🐾 Mow — Clube da Soneca

Página oficial do jogo **Mow / Meow-Catris**: puzzle cozy de encaixar gatinhos para dormir.
Checkout próprio **na mesma página**, com desbloqueio imediato:

- 🇧🇷 **Brasil:** R$ 19,90 no Pix (QR dinâmico, confirmação automática)
- 🇺🇸 **USA / International:** US$ 4.99 by card (Stripe Embedded Checkout)

## Como funciona

```
GitHub (este repositório, código da página)
   └─ Cloudflare Pages publica a página (grátis, uso comercial permitido)
        └─ checkout abre na própria página
             ├─ Pix dinâmico via Mercado Pago ──webhook──┐
             └─ Cartão via Stripe embutido ─────webhook──┤
                                                          ▼
                              Cloudflare Worker (worker/checkout-api.js)
                              confirma o pagamento e desbloqueia o jogo
                              na mesma tela + licença + acesso para jogar online
```

> Por que não só GitHub Pages? Os termos do GitHub Pages não permitem usar
> como loja/e-commerce. O código fica no GitHub e a publicação é feita pela
> Cloudflare Pages a partir deste repositório — gratuito e sob nosso controle.

## Arquivos

- `index.html` — página da loja + checkout na mesma página
- `config.js` — configuração pública (URL da API, chave pública do Stripe)
- `worker/checkout-api.js` — backend gratuito (Cloudflare Worker): Pix, cartão, webhooks, licença e acesso online ao jogo
- `worker/wrangler.toml` — configuração do Worker

Enquanto `API_BASE` estiver vazio em `config.js`, a página roda em
**modo simulação**: dá para testar o fluxo inteiro sem mover dinheiro.

## Para ligar de verdade (contas do Julian)

1. **Mercado Pago** (Pix): criar aplicação em developers.mercadopago.com.br e pegar o Access Token.
2. **Stripe** (cartão internacional): criar conta, pegar a chave pública (`pk_...`) e a secreta (`sk_...`),
   e cadastrar o webhook para `https://SEU-WORKER.workers.dev/api/webhook/stripe`
   (evento `checkout.session.completed`).
3. **Cloudflare** (grátis): publicar este repositório no Pages e o Worker em `worker/`,
   criar o KV `ORDERS` e cadastrar os segredos:
   `MP_ACCESS_TOKEN`, `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `GAME_URL`
   (endereço privado onde o jogo completo fica hospedado para jogar online; o jogo NÃO é baixável e NÃO fica neste repositório público), `SITE_URL`.
   Segredos ficam só na Cloudflare — nunca neste repositório.
4. Preencher `config.js` com a URL do Worker e a chave pública do Stripe.
5. Testar uma compra real de cada método e conferir o desbloqueio.

Feito no Brasil por um dev indie 🇧🇷 — @playrisingtales
