import type { Plan } from "@/campaigns/types";

/**
 * Links de checkout. As variáveis precisam estar escritas por extenso para o
 * Next.js embutir os valores no build (process.env[nome] dinâmico não funciona no navegador).
 */
const LINKS: Record<string, string | undefined> = {
  NEXT_PUBLIC_CHECKOUT_ESSENCIAL: process.env.NEXT_PUBLIC_CHECKOUT_ESSENCIAL,
  NEXT_PUBLIC_CHECKOUT_COMPLETO: process.env.NEXT_PUBLIC_CHECKOUT_COMPLETO,
};

export function checkoutUrl(plan: Plan): string {
  return (LINKS[plan.checkoutEnv] ?? "").trim() || plan.checkoutUrl.trim();
}
