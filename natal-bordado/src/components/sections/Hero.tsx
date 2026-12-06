import Image from "next/image";
import type { Campaign, Variant } from "@/campaigns/types";
import { acabamentoImg, riscoImg, riscoName } from "@/lib/catalog";
import { site } from "@/config/site";
import { Arrow, Icon, Rich } from "../ui";
import { Season } from "./Season";

/* posição das folhas de risco em volta da capa: [left, top, largura, rotação] em % e graus */
const SPOTS: [number, number, number, number][] = [
  [1, 17, 28, -6],
  [70, 9, 28, 6],
  [3, 53, 28, 4],
  [70, 47, 28, -4],
];

export function Hero({ c, v }: { c: Campaign; v: Variant }) {
  const h = c.hero;
  return (
    <>
      <Season {...c.season} />
      <div className="border-b border-ink/8 bg-paper">
        <nav className="mx-auto flex h-[68px] max-w-6xl items-center justify-between gap-4 px-4 sm:px-6" aria-label="Principal">
          <a href="#topo" className="flex items-center gap-2.5 no-underline" aria-label={`${site.brand}, início`}>
            <span className="grid h-10 w-10 place-items-center rounded-full border-2 border-wine font-serif text-[15px] font-bold text-wine">FC</span>
            <span className="whitespace-nowrap font-serif text-[17px] font-bold text-wine sm:text-xl">{site.brand}</span>
          </a>
          <ul className="hidden items-center gap-8 text-[15px] text-ink-soft lg:flex">
            {c.nav.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="hover:text-wine">{n.label}</a>
              </li>
            ))}
          </ul>
          <a href="#oferta" className="btn btn-sm whitespace-nowrap !px-4 sm:!px-5">Quero acessar</a>
        </nav>
      </div>

      <header id="topo" className="linen overflow-hidden px-4 pb-14 pt-10 sm:px-6 md:pb-20 md:pt-16">
        <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-14">
          <div className="flex flex-col">
            <p className="eyebrow">{v.eyebrow}</p>
            <h1 className="mt-4 text-[2.3rem] font-black sm:text-[3.4rem] lg:text-[3.6rem]">
              <Rich text={v.headline} />
            </h1>
            <p className="mt-5 max-w-xl text-[17px] text-ink-soft sm:text-[19px]">{v.subheadline}</p>

            <ul className="order-6 mt-7 grid max-w-xl grid-cols-2 gap-3 lg:order-none">
              {h.chips.map((ch) => (
                <li key={ch.label} className="flex min-h-[52px] items-center gap-2.5 rounded-xl border border-ink/8 bg-white px-3.5 text-[15px] font-semibold text-ink shadow-[0_1px_2px_rgb(0_0_0/0.04)] sm:px-4">
                  <Icon name={ch.icon} className="h-5 w-5 flex-none text-wine" />
                  {ch.label}
                </li>
              ))}
            </ul>

            <p className="order-7 mt-5 text-[13px] font-bold uppercase tracking-[0.08em] text-wine lg:order-none lg:mt-6">
              Bônus: <span className="text-pine">{h.bonusLine}</span>
            </p>

            <a href="#oferta" className="btn order-4 mt-6 w-full sm:w-fit sm:px-10 lg:order-none lg:mt-4" data-cta="hero">
              {h.cta} <Arrow className="h-5 w-5" />
            </a>
            <p className="order-5 mt-4 flex flex-wrap justify-center gap-x-2 text-[14px] text-ink-soft sm:justify-start lg:order-none">
              {h.trust.map((t, i) => (
                <span key={t}>
                  {i > 0 && <span className="mr-2 text-gold" aria-hidden="true">•</span>}
                  {t}
                </span>
              ))}
              <span>
                <span className="mr-2 text-gold" aria-hidden="true">•</span>
                <strong className="font-semibold text-ink">{h.priceFrom}</strong>
              </span>
            </p>
          </div>

          {/* Composição com a capa real e folhas de riscos do material */}
          <div className="relative mx-auto w-full max-w-[560px]">
            <div className="relative aspect-square w-full">
              <div className="absolute inset-[7%] rounded-[28px] border border-ink/8 bg-paper shadow-[0_30px_60px_-30px_rgb(60_40_20/0.45)]" />
              {h.sheets.slice(0, SPOTS.length).map((s, i) => {
                const [l, t, w, r] = SPOTS[i];
                return (
                  <figure key={s.code} className="sheet absolute p-[1.6%]" style={{ left: `${l}%`, top: `${t}%`, width: `${w}%`, transform: `rotate(${r}deg)` }}>
                    <figcaption className="pb-[2%] pt-[3%] text-center font-serif text-[clamp(9px,1.9vw,12px)] font-bold uppercase tracking-[0.12em] text-pine">{s.label}</figcaption>
                    <Image src={riscoImg(s.code)} alt={`Risco ${riscoName(s.code)}`} width={360} height={360} className="aspect-square w-full" sizes="150px" loading="eager" />
                  </figure>
                );
              })}
              <div className="page-shadow absolute left-1/2 top-[48%] w-[44%] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-lg bg-paper">
                <Image src={h.cover.src} alt={h.cover.alt} width={h.cover.w} height={h.cover.h} priority sizes="(min-width: 1024px) 240px, 42vw" />
              </div>
              <div className="hoop absolute bottom-[1%] right-[1%] w-[25%]">
                <div className="hoop-clip">
                  <Image src={acabamentoImg(h.hoops[0])} alt={`Estudo de acabamento: ${riscoName(h.hoops[0])}`} width={516} height={440} className="h-full w-full scale-[1.18] object-cover" sizes="150px" loading="eager" />
                </div>
              </div>
              <span className="absolute bottom-[4%] left-[3%] -rotate-3 whitespace-nowrap rounded-full bg-white px-4 py-2 text-[clamp(10px,2.4vw,13px)] font-bold uppercase tracking-[0.06em] text-wine shadow-[0_10px_24px_-12px_rgb(0_0_0/0.45)]">
                {h.pill}
              </span>
              <span className="absolute right-[30%] top-[0%] grid aspect-square w-[19%] rotate-6 place-items-center rounded-full bg-pine p-[2%] text-center font-serif text-[clamp(10px,2.3vw,14px)] font-bold leading-tight text-white shadow-[0_12px_26px_-12px_rgb(0_0_0/0.6)] ring-[5px] ring-pine/25">
                <span className="rounded-full border border-dashed border-white/60 p-[12%]">{h.seal}</span>
              </span>
            </div>
            <p className="mt-5 text-center text-[13px] text-ink-soft">{h.note}</p>
          </div>
        </div>

        <div className="mx-auto mt-14 max-w-3xl text-center md:mt-16">
          <h2 className="text-[1.5rem] !text-wine sm:text-[1.7rem]">{h.strip.title}</h2>
          <p className="mt-1.5 text-[15px] text-ink-soft">{h.strip.text}</p>
          <ul className="mt-5 flex flex-wrap justify-center gap-2.5 sm:gap-3">
            {h.strip.codes.map((code) => (
              <li key={code} className="h-[72px] w-[72px] overflow-hidden rounded-xl border border-ink/8 bg-paper shadow-[0_6px_14px_-10px_rgb(0_0_0/0.5)] sm:h-20 sm:w-20">
                <Image src={acabamentoImg(code)} alt={`Estudo de acabamento: ${riscoName(code)}`} width={516} height={440} className="h-full w-full scale-[1.12] object-cover" sizes="80px" />
              </li>
            ))}
          </ul>
        </div>
      </header>
    </>
  );
}
