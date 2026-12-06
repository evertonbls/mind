import type { Campaign } from "@/campaigns/types";
import { Section, Title } from "../ui";

export function Faq({ c }: { c: Campaign }) {
  return (
    <Section className="bg-paper">
      <Title center>{c.faq.title}</Title>
      <div className="mx-auto mt-10 max-w-3xl divide-y divide-dashed divide-gold/70 border-y border-dashed border-gold/70">
        {c.faq.items.map((f) => (
          <details key={f.q} className="group">
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 text-[17px] font-bold text-pine [&::-webkit-details-marker]:hidden">
              {f.q}
              <span aria-hidden="true" className="font-serif text-3xl leading-none text-wine transition-transform group-open:rotate-45">+</span>
            </summary>
            <p className="pb-5 pr-8 text-ink-soft">{f.a}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}
