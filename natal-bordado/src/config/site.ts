/**
 * Dados da marca. Tudo que é sensível ou muda por ambiente vem de variáveis
 * de ambiente (ver .env.example). Campos vazios simplesmente não aparecem.
 * Não preencha dados empresariais que você não tenha.
 */
const env = (k: string) => (process.env[k] ?? "").trim();

export const site = {
  brand: "Fio de Carinho",
  // Na Vercel, sem NEXT_PUBLIC_SITE_URL, usa o domínio de produção do projeto.
  url:
    env("NEXT_PUBLIC_SITE_URL") ||
    (env("VERCEL_PROJECT_PRODUCTION_URL") ? `https://${env("VERCEL_PROJECT_PRODUCTION_URL")}` : "http://localhost:3000"),
  support: {
    email: env("NEXT_PUBLIC_SUPPORT_EMAIL"),
    whatsapp: env("NEXT_PUBLIC_SUPPORT_WHATSAPP"), // só números, com DDI e DDD: 5562999999999
    instagram: env("NEXT_PUBLIC_INSTAGRAM"), // sem @
  },
  company: {
    legalName: env("NEXT_PUBLIC_COMPANY_NAME"),
    document: env("NEXT_PUBLIC_COMPANY_DOCUMENT"), // CNPJ ou CPF, se a marca quiser exibir
  },
  /** Plataforma de checkout, citada nos textos legais (ex.: Cakto, Kiwify, Hotmart). */
  checkoutPlatform: env("NEXT_PUBLIC_CHECKOUT_PLATFORM") || "Cakto",
};
