/**
 * Estrutura de uma campanha sazonal da Fio de Carinho.
 * Para lançar Páscoa, Dia das Mães etc.: copie a pasta src/campaigns/natal,
 * troque textos, imagens e planos, e aponte ACTIVE_CAMPAIGN em src/campaigns/index.ts.
 */

export type Img = { src: string; alt: string; w: number; h: number };

export type Plan = {
  id: string;
  name: string;
  price: number;
  /** Variável de ambiente com o link de checkout (tem prioridade). */
  checkoutEnv: string;
  /** Link de checkout usado se a variável de ambiente estiver vazia. */
  checkoutUrl: string;
  cta: string;
  items: string[];
  /** Quantidade de riscos usada para calcular o custo por risco. */
  riscos: number;
  featured?: boolean;
  badge?: string;
};

/** Ângulo de anúncio. Cada ângulo vira uma rota estática: /renda, /praticidade... */
export type Variant = {
  slug: string;
  label: string;
  headline: string;
  subheadline: string;
  heroImages: string[];
  offerNote?: string;
};

export type Testimonial = {
  /** Print ou foto real, com autorização da cliente. */
  image?: Img;
  name?: string;
  city?: string;
  text?: string;
};

export type Application = { title: string; text: string; code: string };
export type Pillar = { title: string; text: string; image: string; code: string };
export type Bonus = { title: string; text: string; images: Img[]; tag: string };
export type Faq = { q: string; a: string };

export type Campaign = {
  id: string;
  productName: string;
  seo: { title: string; description: string; ogImage: string };
  /** Data que dá a urgência natural (mês 1-12, dia). */
  season: { name: string; month: number; day: number; label: string };
  defaultVariant: Variant;
  variants: Variant[];
  hero: { cta: string; priceFrom: string; access: string; facts: string[]; mockup: Img; note: string };
  demo: { title: string; intro: string; items: Application[]; note: string };
  pain: { title: string; text: string; points: { title: string; text: string }[]; images: Img[] };
  transformation: { title: string; pillars: Pillar[] };
  collections: { title: string; intro: string; stats: { value: string; label: string }[] };
  how: { title: string; steps: { title: string; text: string }[]; digitalNote: string };
  bonus: { title: string; items: Bonus[] };
  testimonials: { title: string; items: Testimonial[] };
  offer: { title: string; intro: string; plans: Plan[]; footnotes: string[] };
  guarantee: { enabled: boolean; days: number; text: string };
  faq: { title: string; items: Faq[] };
  finalCta: { title: string; text: string; cta: string };
  stickyCta: string;
};
