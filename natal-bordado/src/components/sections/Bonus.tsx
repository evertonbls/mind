import Image from "next/image";
import type { Campaign } from "@/campaigns/types";
import { Section, Title } from "../ui";

export function Bonus({ c }: { c: Campaign }) {
  return (
    <Section className="bg-paper">
      <Title center>{c.bonus.title}</Title>
      <p className="mx-auto mt-4 max-w-xl text-center text-ink-soft">Incluídos no Plano Completo.</p>
      <div className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-6">
        {c.bonus.items.map((b, i) => (
          <article key={b.title} className={i < 3 ? "lg:col-span-2" : "lg:col-span-3"}>
            <div className="flex h-60 items-start justify-center gap-3 overflow-hidden rounded-xl bg-linen px-4 pt-6">
              {b.images.map((im, k) =>
                im.w / im.h > 1 ? (
                  <div key={im.src} className={`hoop mt-6 w-32 flex-none ${k ? "-ml-6 mt-12" : ""}`}>
                    <div className="hoop-clip"><Image src={im.src} alt={im.alt} width={im.w} height={im.h} className="h-full w-full scale-[1.18] object-cover" sizes="128px" /></div>
                  </div>
                ) : (
                  <div key={im.src} className={`page-shadow overflow-hidden rounded-t-md bg-paper ${b.images.length > 1 ? "w-[42%]" : "w-[52%]"}`}>
                    <Image src={im.src} alt={im.alt} width={im.w} height={im.h} className="w-full" sizes="(min-width: 1024px) 170px, 40vw" />
                  </div>
                ),
              )}
            </div>
            <p className="mt-5 text-[13px] font-bold text-wine">{b.tag}</p>
            <h3 className="mt-1 text-[1.75rem]">{b.title}</h3>
            <p className="mt-1 text-[15px] text-ink-soft">{b.text}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}
