import Image from "next/image";
import type { Campaign, Variant } from "@/campaigns/types";
import { acabamentoImg, riscoName } from "@/lib/catalog";
import { site } from "@/config/site";
import { Arrow, Check } from "../ui";

export function Hero({ c, v }: { c: Campaign; v: Variant }) {
  const [a, b, d] = v.heroImages;
  return (
    <header className="linen relative overflow-hidden px-4 pb-14 pt-5 sm:px-6 md:pb-20">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
        <a href="#topo" className="flex items-center gap-2.5 text-pine no-underline" aria-label={`${site.brand}, início`}>
          <Logo />
          <span className="font-serif text-2xl font-semibold leading-none">{site.brand}</span>
        </a>
        <a href="#oferta" className="hidden text-[15px] font-bold text-wine underline-offset-4 hover:underline sm:inline">
          {c.hero.priceFrom}
        </a>
      </div>

      <div id="topo" className="mx-auto mt-8 grid max-w-6xl items-center gap-10 md:mt-12 md:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] md:gap-12">
        <div>
          <p className="text-[15px] font-bold text-wine">{c.productName}: riscos para bordado manual, prontos para imprimir</p>
          <h1 className="mt-3 text-[2.35rem] font-semibold sm:text-[3.4rem] lg:text-[3.85rem]">{v.headline}</h1>
          <p className="mt-5 max-w-xl text-[17px] text-ink-soft sm:text-lg">{v.subheadline}</p>

          <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-[15px] font-bold text-pine">
            {c.hero.facts.map((f) => (
              <li key={f} className="flex items-center gap-1.5">
                <Check className="h-4 w-4 text-gold" /> {f}
              </li>
            ))}
          </ul>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
            <a href="#oferta" className="btn w-full sm:w-auto" data-cta="hero">
              {c.hero.cta} <Arrow className="h-5 w-5" />
            </a>
            <p className="text-center font-serif text-2xl font-semibold text-pine sm:text-left">{c.hero.priceFrom}</p>
          </div>
          <p className="mt-3 text-center text-sm text-ink-soft sm:text-left">{c.hero.access}</p>
        </div>

        {/* Mockup: capa real do material + estudos de acabamento do guia */}
        <div className="relative mx-auto w-full max-w-[520px]">
          <div className="relative mx-auto aspect-[5/5.2] w-full">
            <div className="page-shadow absolute left-[6%] top-[4%] w-[52%] -rotate-3 overflow-hidden rounded-md bg-paper">
              <Image src={c.hero.mockup.src} alt={c.hero.mockup.alt} width={c.hero.mockup.w} height={c.hero.mockup.h} priority sizes="(min-width: 768px) 270px, 52vw" />
            </div>
            <figure className="absolute right-[2%] top-0 w-[46%]">
              <div className="hoop"><div className="hoop-clip"><Image src={acabamentoImg(a)} alt={`Estudo de acabamento: ${riscoName(a)}`} width={516} height={440} priority className="h-full w-full scale-[1.18] object-cover" sizes="(min-width: 768px) 240px, 46vw" /></div></div>
            </figure>
            <figure className="absolute bottom-[3%] right-[10%] w-[40%]">
              <div className="hoop"><div className="hoop-clip"><Image src={acabamentoImg(b)} alt={`Estudo de acabamento: ${riscoName(b)}`} width={516} height={440} className="h-full w-full scale-[1.18] object-cover" sizes="(min-width: 768px) 210px, 40vw" /></div></div>
            </figure>
            <figure className="absolute bottom-[0%] left-[0%] w-[33%]">
              <div className="hoop"><div className="hoop-clip"><Image src={acabamentoImg(d)} alt={`Estudo de acabamento: ${riscoName(d)}`} width={516} height={440} className="h-full w-full scale-[1.18] object-cover" sizes="(min-width: 768px) 170px, 33vw" /></div></div>
            </figure>
          </div>
          <p className="mt-4 text-center text-[13px] text-ink-soft">{c.hero.note}</p>
        </div>
      </div>
    </header>
  );
}

function Logo() {
  return (
    <svg viewBox="0 0 40 40" className="h-9 w-9" aria-hidden="true">
      <circle cx="20" cy="21" r="15" fill="#FFFCF7" stroke="#B88A55" strokeWidth="4" />
      <rect x="16.5" y="2.5" width="7" height="6" rx="1.5" fill="#B88A55" />
      <path d="M20 13c-3 3-6 6-6 9a6 6 0 0 0 12 0c0-3-3-6-6-9z" fill="none" stroke="#8B2635" strokeWidth="1.6" strokeDasharray="2.6 1.8" />
      <path d="M20 31v-9" stroke="#26483B" strokeWidth="1.4" />
    </svg>
  );
}
