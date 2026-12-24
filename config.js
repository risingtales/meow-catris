// Configuração pública da loja do Mow (sem segredos aqui!)
// Depois de publicar o backend na Cloudflare, troque API_BASE pela URL do Worker.
// Enquanto API_BASE estiver vazio, a página roda em MODO SIMULAÇÃO para testar o fluxo.
window.MOW_CONFIG = {
  API_BASE: "", // ex.: "https://mow-checkout.SEU-USUARIO.workers.dev"
  STRIPE_PUBLISHABLE_KEY: "", // chave pública pk_... do Stripe (pode ficar no site)
  PRICE_BR: "R$ 19,90",
  PRICE_US: "US$ 4.99",
  PIX_CODE: "00020126520014br.gov.bcb.pix0111096325369750215Mow Catris jogo520400005303986540519.905802BR5925JULIAN GUIMARAES DE OLIVE6008CURITIBA62130509MOWCATRIS6304A5D0", // Pix direto R$ 19,90 (QR em pix-qr.png)
  INSTAGRAM: "https://instagram.com/playrisingtales"
};
