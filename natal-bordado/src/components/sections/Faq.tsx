import type { Campaign } from "@/campaigns/types";
import { Head, Section } from "../ui";

export function Faq({ c }: { c: Campaign }) {
  return (
    <Section className="linen">
      <Head eyebrow={c.faq.eyebrow} title={c.faq.title} />
      <div className="mx-auto mt-10 grid max-w-3xl gap-3">
        {c.faq.items.map((f) => (
          <details key={f.q} className="group rounded-2xl border border-ink/8 bg-white px-5 sm:px-7">
            <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-4 font-serif text-[17px] font-bold text-wine-deep sm:text-[18px] [&::-webkit-details-marker]:hidden">
              {f.q}
              <svg viewBox="0 0 24 24" className="h-5 w-5 flex-none text-pine transition-transform group-open:rotate-180" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                <path d="m6 9 6 6 6-6" />
              </svg>
            </summary>
            <p className="pb-5 pr-6 text-[16px] text-ink-soft">{f.a}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}
