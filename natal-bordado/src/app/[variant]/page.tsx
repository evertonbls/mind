import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ACTIVE_CAMPAIGN, getVariant } from "@/campaigns";
import { Landing } from "@/components/Landing";

/** Uma página estática por ângulo de anúncio: /renda, /praticidade, /presentes, /decoracao. */
export const dynamicParams = false;

export function generateStaticParams() {
  return ACTIVE_CAMPAIGN.variants.map((v) => ({ variant: v.slug }));
}

type Props = { params: Promise<{ variant: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const v = getVariant((await params).variant);
  return {
    // mesma oferta da página principal: evita conteúdo duplicado nos buscadores
    alternates: { canonical: "/" },
    robots: { index: false, follow: true },
    ...(v ? { description: v.subheadline } : {}),
  };
}

export default async function VariantPage({ params }: Props) {
  const v = getVariant((await params).variant);
  if (!v || !v.slug) notFound();
  return <Landing c={ACTIVE_CAMPAIGN} v={v} />;
}
