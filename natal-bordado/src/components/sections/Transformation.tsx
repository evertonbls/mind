import Image from "next/image";
import type { Campaign } from "@/campaigns/types";
import { acabamentoImg, riscoName } from "@/lib/catalog";
import { Head, Section } from "../ui";

export function Transformation({ c }: { c: Campaign }) {
  const t = c.transformation;
  return (
    <Section className="bg-paper" wide>
      <Head eyebrow={t.eyebrow} title={t.title} />
      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {t.pillars.map((p) => (
          <article key={p.title} className="card flex flex-col items-center px-6 pb-8 pt-8 text-center">
            <div className="hoop w-44 sm:w-48">
              <div className="hoop-clip">
                <Image src={acabamentoImg(p.code)} alt={`Estudo de acabamento: ${riscoName(p.code)}`} width={516} height={440} className="h-full w-full scale-[1.18] object-cover" sizes="192px" />
              </div>
            </div>
            <h3 className="mt-6 text-[1.7rem] !text-wine">{p.title}</h3>
            <p className="mt-2 max-w-xs text-[15px] text-ink-soft">{p.text}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}
