import Image from "next/image";
import type { Campaign } from "@/campaigns/types";
import { acabamentoImg, riscoImg } from "@/lib/catalog";
import { Section, Title } from "../ui";

const visuals = [
  { src: "/img/natal/indice-volume-2.webp", w: 640, h: 905, alt: "Índice visual colorido para escolher o risco", kind: "page" },
  { src: riscoImg("113"), w: 360, h: 360, alt: "Risco em linha preta, pronto para transferir", kind: "risco" },
  { src: acabamentoImg("113"), w: 516, h: 440, alt: "Estudo de acabamento do mesmo risco", kind: "hoop" },
] as const;

export function How({ c }: { c: Campaign }) {
  return (
    <Section className="linen">
      <Title center>{c.how.title}</Title>
      <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
        {c.how.steps.map((s, i) => {
          const v = visuals[i];
          return (
            <li key={s.title} className="flex flex-col items-center text-center">
              <div className="flex h-56 w-full items-center justify-center">
                {v.kind === "page" && (
                  <div className="page-shadow h-52 overflow-hidden rounded-md bg-paper">
                    <Image src={v.src} alt={v.alt} width={v.w} height={v.h} className="h-52 w-auto" sizes="150px" />
                  </div>
                )}
                {v.kind === "risco" && (
                  <div className="page-shadow relative rounded-md bg-paper p-3">
                    <Image src={v.src} alt={v.alt} width={v.w} height={v.h} className="h-44 w-44" sizes="176px" />
                    <div className="mt-1 flex items-center gap-2 text-[12px] text-ink-soft">
                      <span className="block h-2 w-20 border-x-2 border-b-2 border-ink/70" aria-hidden="true" /> 5 cm, imprimir a 100%
                    </div>
                  </div>
                )}
                {v.kind === "hoop" && (
                  <div className="hoop w-48"><div className="hoop-clip"><Image src={v.src} alt={v.alt} width={v.w} height={v.h} className="h-full w-full scale-[1.18] object-cover" sizes="192px" /></div></div>
                )}
              </div>
              <span className="mt-5 grid h-9 w-9 place-items-center rounded-full bg-wine font-bold text-paper">{i + 1}</span>
              <h3 className="mt-3 text-[1.75rem]">{s.title}</h3>
              <p className="mt-1 max-w-xs text-[15px] text-ink-soft">{s.text}</p>
            </li>
          );
        })}
      </ol>
      <p className="mx-auto mt-12 max-w-2xl rounded-lg border border-dashed border-gold bg-paper px-5 py-4 text-center text-[15px] font-bold text-pine">
        {c.how.digitalNote}
      </p>
    </Section>
  );
}
