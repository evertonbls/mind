/**
 * Estrutura de uma campanha sazonal da Fio de Carinho.
 * Para lançar Páscoa, Dia das Mães etc.: copie a pasta src/campaigns/natal,
 * troque textos, imagens e planos, e aponte ACTIVE_CAMPAIGN em src/campaigns/index.ts.
 */

export type Img = { src: string; alt: string; w: number; h: number };

export type Plan = {
  id: string;
  name: string;
  /** Frase curta abaixo do nome do plano. */
  tagline: string;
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
  /** Capas dos arquivos incluídos, mostradas no cartão do plano. */
  covers?: Img[];
};

/** Ângulo de anúncio. Cada ângulo vira uma rota estática: /renda, /praticidade... */
export type Variant = {
  slug: string;
  label: string;
  eyebrow: string;
  /** Título do topo. Trechos entre colchetes ganham cor: [vinho] e {verde}. */
  headline: string;
  subheadline: string;
  offerNote?: string;
};

export type Testimonial = {
  /** Print ou foto real, com autorização da cliente. */
  image?: Img;
  name?: string;
  city?: string;
  text?: string;
};

export type Icon = "grid" | "print" | "heart" | "search" | "needle" | "clock" | "gift" | "book" | "hoop" | "pencil";
export type Feature = { icon: Icon; title: string; text: string };
export type Pillar = { title: string; text: string; code: string };
export type Bonus = { title: string; text: string; images: Img[]; tag: string };
export type Faq = { q: string; a: string };

export type Campaign = {
  id: string;
  productName: string;
  seo: { title: string; description: string; ogImage: string };
  /** Data que dá a urgência natural (mês 1-12, dia). */
  season: { name: string; month: number; day: number; label: string; fallback: string };
  nav: { label: string; href: string }[];
  defaultVariant: Variant;
  variants: Variant[];
  hero: {
    chips: { icon: Icon; label: string }[];
    bonusLine: string;
    cta: string;
    trust: string[];
    priceFrom: string;
    /** Folhas de risco em volta da capa: rótulo e código do risco. */
    sheets: { label: string; code: string }[];
    /** Estudos de acabamento nos bastidores do topo. */
    hoops: string[];
    cover: Img;
    pill: string;
    seal: string;
    note: string;
    strip: { title: string; text: string; codes: string[] };
  };
  preview: {
    eyebrow: string;
    title: string;
    intro: string;
    items: { code: string; use: string }[];
    features: Feature[];
    pill: string;
    cta: string;
    note: string;
  };
  inside: {
    eyebrow: string;
    title: string;
    text: string;
    windowTitle: string;
    windowNote: string;
    points: string[];
    cta: string;
  };
  transformation: { eyebrow: string; title: string; pillars: Pillar[] };
  how: {
    eyebrow: string;
    title: string;
    steps: { icon: Icon; title: string; text: string }[];
    barTitle: string;
    barText: string;
    barBadge: string;
    digitalNote: string;
  };
  bonus: { eyebrow: string; title: string; intro: string; items: Bonus[]; cta: string };
  testimonials: { eyebrow: string; title: string; items: Testimonial[] };
  offer: {
    eyebrow: string;
    title: string;
    intro: string;
    plans: Plan[];
    upgrade: { title: string; detail: string };
    footnotes: string[];
  };
  guarantee: { enabled: boolean; days: number; text: string };
  faq: { eyebrow: string; title: string; items: Faq[] };
  finalCta: { eyebrow: string; title: string; text: string; cta: string };
  stickyCta: string;
};
