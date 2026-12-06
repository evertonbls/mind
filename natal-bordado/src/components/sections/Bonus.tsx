import Image from "next/image";
import type { Campaign } from "@/campaigns/types";
import { Head, Section } from "../ui";

export function Bonus({ c }: { c: Campaign }) {
  const b = c.bonus;
  return (
    <Section id="bonus" className="linen" wide>
      <Head eyebrow={b.eyebrow} title={b.title} intro={b.intro} />
      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
        {b.items.map((it, i) => (
          <article key={it.title} className={`card overflow-hidden ${i < 3 ? "lg:col-span-2" : "lg:col-span-3"}`}>
            <div className="relative flex h-56 items-end justify-center gap-3 overflow-hidden bg-gradient-to-b from-gold-soft/70 to-linen px-5 pt-8">
              <span className={`absolute left-3 top-3 z-10 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-[0.08em] text-white ${it.tag === "Bônus" ? "bg-wine" : "bg-pine"}`}>
                {it.tag}
              </span>
              {it.images.map((im, k) =>
                im.w / im.h > 1 ? (
                  <div key={im.src} className={`hoop mb-6 w-32 flex-none ${k ? "-ml-8 mb-12" : ""}`}>
                    <div className="hoop-clip">
                      <Image src={im.src} alt={im.alt} width={im.w} height={im.h} className="h-full w-full scale-[1.18] object-cover" sizes="128px" />
                    </div>
                  </div>
                ) : (
                  <div key={im.src} className={`page-shadow overflow-hidden rounded-t-md bg-paper ${it.images.length > 1 ? "w-[40%]" : "w-[48%]"} ${k ? "-rotate-0" : ""}`}>
                    <Image src={im.src} alt={im.alt} width={im.w} height={im.h} className="w-full" sizes="(min-width: 1024px) 170px, 40vw" />
                  </div>
                ),
              )}
            </div>
            <div className="px-5 pb-6 pt-4">
              <h3 className="text-[1.25rem] !text-wine">{it.title}</h3>
              <p className="mt-1.5 text-[14px] leading-relaxed text-ink-soft">{it.text}</p>
            </div>
          </article>
        ))}
      </div>
      <div className="mt-10 text-center">
        <a href="#oferta" className="btn btn-pine">{b.cta}</a>
      </div>
    </Section>
  );
}
