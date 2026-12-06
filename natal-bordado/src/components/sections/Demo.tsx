import Image from "next/image";
import type { Campaign } from "@/campaigns/types";
import { acabamentoImg, riscoImg, riscoName } from "@/lib/catalog";
import { Section, Title } from "../ui";

export function Demo({ c }: { c: Campaign }) {
  return (
    <Section className="bg-paper">
      <Title center>{c.demo.title}</Title>
      <p className="mx-auto mt-4 max-w-2xl text-center text-ink-soft">{c.demo.intro}</p>
      <div className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {c.demo.items.map((it) => (
          <article key={it.code}>
            <div className="grid grid-cols-2 items-center gap-3">
              <figure className="rounded-lg border border-linen-deep bg-paper p-1.5">
                <Image src={riscoImg(it.code)} alt={`Risco ${it.code}, ${riscoName(it.code)}, como vem no PDF`} width={360} height={360} className="aspect-square w-full" sizes="(min-width: 1024px) 180px, 45vw" />
                <figcaption className="pb-1 pt-1.5 text-center text-[13px] text-ink-soft">Risco do PDF</figcaption>
              </figure>
              <figure>
                <div className="hoop"><div className="hoop-clip"><Image src={acabamentoImg(it.code)} alt={`Estudo ilustrado de acabamento do risco ${riscoName(it.code)}`} width={516} height={440} className="h-full w-full scale-[1.18] object-cover" sizes="(min-width: 1024px) 180px, 45vw" /></div></div>
                <figcaption className="pt-2 text-center text-[13px] text-ink-soft">Estudo de acabamento</figcaption>
              </figure>
            </div>
            <h3 className="mt-4 text-[1.7rem]">{it.title}</h3>
            <p className="mt-1 text-[15px] text-ink-soft">{it.text}</p>
          </article>
        ))}
      </div>
      <p className="mt-12 text-center text-[13px] text-ink-soft">{c.demo.note}</p>
    </Section>
  );
}
