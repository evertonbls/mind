import Image from "next/image";
import type { Campaign } from "@/campaigns/types";
import { Head, Section } from "../ui";

/** Só aparece quando houver depoimentos reais cadastrados na campanha. */
export function Testimonials({ c }: { c: Campaign }) {
  const items = c.testimonials.items;
  if (!items.length) return null;
  return (
    <Section className="linen">
      <Head eyebrow={c.testimonials.eyebrow} title={c.testimonials.title} />
      <ul className="mt-12 columns-1 gap-5 sm:columns-2 lg:columns-3">
        {items.map((t, i) => (
          <li key={i} className="card mb-5 break-inside-avoid p-3">
            {t.image && <Image src={t.image.src} alt={t.image.alt} width={t.image.w} height={t.image.h} className="w-full rounded-lg" sizes="(min-width: 1024px) 360px, 90vw" />}
            {t.text && <p className="px-2 pt-3">{t.text}</p>}
            {(t.name || t.city) && <p className="px-2 pb-1 pt-2 text-sm font-bold text-pine">{[t.name, t.city].filter(Boolean).join(", ")}</p>}
          </li>
        ))}
      </ul>
    </Section>
  );
}
