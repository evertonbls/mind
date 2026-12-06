/**
 * Rastreamento. IDs vêm de variáveis de ambiente; vazio = desligado.
 * Purchase NÃO é disparado pela página: configure-o na plataforma de checkout
 * (pixel/API de conversões nativa) e/ou na UTMify, que recebem a confirmação real do pagamento.
 */
const env = (k: string | undefined) => (k ?? "").trim();

export const tracking = {
  metaPixelId: env(process.env.NEXT_PUBLIC_META_PIXEL_ID) || "1096195466206984",
  /**
   * Nexofy (chave pública). Quando ligado, o PageView fica com o script da Nexofy
   * (data-auto-page-view) e o pixel da página só faz o init, para não contar PageView duas vezes.
   */
  nexofyKey: env(process.env.NEXT_PUBLIC_NEXOFY_KEY) || "cmxasjwox001lic07v6wqulh7",
  ga4Id: env(process.env.NEXT_PUBLIC_GA4_ID),
  /** Pixel da UTMify (Pixel de rastreamento > ID). */
  utmifyPixelId: env(process.env.NEXT_PUBLIC_UTMIFY_PIXEL_ID),
  /** Script de UTMs da UTMify, que repassa UTMs aos links. Ative se a sua conta usa. */
  utmifyUtmScript: env(process.env.NEXT_PUBLIC_UTMIFY_UTMS) === "1",
  currency: "BRL",
  /** Parâmetros de origem preservados até o checkout. */
  params: ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "utm_id", "fbclid", "gclid", "src", "sck", "xcod"],
};
