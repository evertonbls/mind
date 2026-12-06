import Image from "next/image";
import type { ReactNode } from "react";
import type { Campaign } from "@/campaigns/types";
import { acabamentoImg, riscoImg } from "@/lib/catalog";
import { Head, Heart, Icon } from "../ui";

const CODE = "113";

/* Uma cena por passo, feita com as páginas reais do material */
const scenes: ReactNode[] = [
  <div key="a" className="flex h-full items-start justify-center bg-gold-soft/60 px-4 pt-4">
    <div className="page-shadow w-[78%] overflow-hidden rounded-md bg-paper">
      <Image src="/img/natal/indice-volume-2.webp" alt="Índice visual colorido para escolher o risco" width={640} height={905} className="w-full" sizes="170px" />
    </div>
  </div>,
  <div key="b" className="flex h-full items-center justify-center bg-pine-soft p-4">
    <div className="sheet w-[74%] p-2">
      <Image src={riscoImg(CODE)} alt="Risco impresso em linha preta" width={360} height={360} className="aspect-square w-full" sizes="150px" />
      <div className="mt-1 flex items-center gap-1.5 text-[10px] text-ink-soft">
        <span className="block h-1.5 w-10 border-x-2 border-b-2 border-ink/70" aria-hidden="true" /> 5 cm
      </div>
    </div>
  </div>,
  <div key="c" className="linen relative flex h-full items-center justify-center overflow-hidden">
    <div className="absolute inset-0 bg-[repeating-linear-gradient(45deg,rgb(196_163_107/0.08)_0_6px,transparent_6px_12px)]" aria-hidden="true" />
    <Image src={riscoImg(CODE)} alt="Contorno do risco transferido para o tecido" width={360} height={360} className="relative w-[70%] opacity-80 mix-blend-multiply" sizes="150px" />
  </div>,
  <div key="d" className="flex h-full items-center justify-center bg-wine-soft p-4">
    <div className="hoop w-[78%]">
      <div className="hoop-clip">
        <Image src={acabamentoImg(CODE)} alt="Estudo de acabamento do mesmo risco no bastidor" width={516} height={440} className="h-full w-full scale-[1.18] object-cover" sizes="150px" />
      </div>
    </div>
  </div>,
];

export function How({ c }: { c: Campaign }) {
  const h = c.how;
  return (
    <section id="como-funciona" className="bg-paper px-4 pb-16 sm:px-6 md:pb-24">
      <div className="card mx-auto max-w-5xl !rounded-[28px] bg-[#fdf8f6] px-4 py-10 sm:px-8 md:py-12">
        <p className="mx-auto flex w-fit items-center gap-3 rounded-md bg-wine-soft px-5 py-1.5 text-[13px] font-bold uppercase tracking-[0.1em] text-wine">
          <Heart className="h-3.5 w-3.5" /> {h.eyebrow} <Heart className="h-3.5 w-3.5" />
        </p>
        <Head title={h.title} />

        <ol className="mt-10 grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4">
          {h.steps.map((s, i) => (
            <li key={s.title} className="relative flex flex-col items-center text-center">
              <span className="absolute left-1/2 top-0 z-10 grid h-7 w-7 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-wine text-[13px] font-bold text-white">{i + 1}</span>
              <span className="grid h-20 w-20 place-items-center rounded-full bg-wine-soft text-wine">
                <Icon name={s.icon} className="h-9 w-9" />
              </span>
              {i < h.steps.length - 1 && (
                <span className="absolute left-[calc(50%+52px)] top-10 hidden w-[calc(100%-104px)] border-t-2 border-dotted border-wine/50 md:block" aria-hidden="true" />
              )}
              <h3 className="mt-3 text-[1.35rem] !text-wine-deep">{s.title}</h3>
              <p className="mt-1 max-w-[180px] text-[14px] leading-snug text-ink-soft">{s.text}</p>
              <div className="mt-4 aspect-[4/3.4] w-full overflow-hidden rounded-xl border border-ink/8">{scenes[i]}</div>
            </li>
          ))}
        </ol>

        <div className="mt-8 flex flex-col items-center gap-4 rounded-2xl bg-wine-soft/70 p-4 sm:flex-row sm:p-5">
          <span className="grid h-12 w-12 flex-none place-items-center rounded-full border border-wine/30 text-wine">
            <Icon name="clock" className="h-6 w-6" />
          </span>
          <div className="flex-1 text-center sm:text-left">
            <p className="font-serif text-[1.25rem] font-bold text-wine-deep">{h.barTitle}</p>
            <p className="text-[14px] text-ink-soft">{h.barText}</p>
          </div>
          <a href="#oferta" className="flex items-center gap-3 rounded-xl bg-wine px-5 py-3.5 text-[15px] font-semibold text-white shadow-lg">
            <Heart className="h-5 w-5 flex-none" /> {h.barBadge}
          </a>
        </div>
      </div>
      <p className="mx-auto mt-6 max-w-2xl text-center text-[14px] text-ink-soft">{h.digitalNote}</p>
    </section>
  );
}
