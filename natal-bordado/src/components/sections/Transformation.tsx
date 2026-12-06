import Image from "next/image";
import type { Campaign } from "@/campaigns/types";
import { acabamentoImg, riscoName } from "@/lib/catalog";
import { Section, Sprig, Title } from "../ui";

export function Transformation({ c }: { c: Campaign }) {
  return (
    <Section className="bg-pine text-paper">
      <Sprig className="mx-auto mb-5 w-28 text-gold" />
      <Title center className="!text-paper">{c.transformation.title}</Title>
      <div className="mt-14 grid gap-12 md:grid-cols-3 md:gap-8">
        {c.transformation.pillars.map((p) => (
          <article key={p.title} className="text-center">
            <div className="hoop mx-auto w-52 sm:w-60">
              <div className="hoop-clip">
                <Image src={acabamentoImg(p.image)} alt={`Estudo de acabamento: ${riscoName(p.code)}`} width={516} height={440} className="h-full w-full scale-[1.18] object-cover" sizes="240px" />
              </div>
            </div>
            <h3 className="mt-6 text-[2rem] !text-gold-soft">{p.title}</h3>
            <p className="mx-auto mt-2 max-w-xs text-[#e6ece8]">{p.text}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}
