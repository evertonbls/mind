"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { Campaign } from "@/campaigns/types";
import { acabamentoImg, riscoImg, riscoName } from "@/lib/catalog";
import { Head, Heart, Icon } from "../ui";

/** Prévia do acervo em carrossel: estudo colorido do guia com o risco do PDF no canto. */
export function Preview({ c }: { c: Campaign }) {
  const p = c.preview;
  const track = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);

  const go = (i: number) => {
    const el = track.current?.children[Math.max(0, Math.min(p.items.length - 1, i))] as HTMLElement | undefined;
    el?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "start" });
  };
  const onScroll = () => {
    const t = track.current;
    if (!t || !t.children.length) return;
    const w = (t.children[0] as HTMLElement).offsetWidth + 16;
    setActive(Math.round(t.scrollLeft / w));
  };

  return (
    <section id="acervo" className="bg-paper px-4 py-16 sm:px-6 md:py-24">
      <div className="mx-auto max-w-6xl">
        <Head eyebrow={p.eyebrow} title={p.title} intro={p.intro} />

        <div className="relative mt-12" onKeyDown={(e) => { if (e.key === "ArrowRight") go(active + 1); if (e.key === "ArrowLeft") go(active - 1); }}>
          <ul
            ref={track}
            onScroll={onScroll}
            className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-4 px-4 pb-4 sm:mx-0 sm:scroll-px-0 sm:px-0"
            aria-label="Prévia dos riscos"
          >
            {p.items.map((it) => (
              <li key={it.code} className="card w-[78%] flex-none snap-start overflow-hidden sm:w-[calc((100%-2rem)/3)]">
                <div className="px-4 pb-3 pt-4 text-center">
                  <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-pine">{it.use}</p>
                  <h3 className="mt-1 text-[1.2rem] !text-wine">{riscoName(it.code)}</h3>
                </div>
                <div className="linen relative aspect-[516/440] overflow-hidden border-y border-ink/6">
                  <Image src={acabamentoImg(it.code)} alt={`Estudo ilustrado de acabamento: ${riscoName(it.code)}`} width={516} height={440} className="h-full w-full object-cover" sizes="(min-width: 640px) 360px, 78vw" />
                  <figure className="sheet absolute bottom-3 left-3 w-[30%] -rotate-3 p-1">
                    <Image src={riscoImg(it.code)} alt={`Risco ${riscoName(it.code)} como vem no PDF`} width={360} height={360} className="aspect-square w-full" sizes="110px" />
                    <figcaption className="pb-0.5 text-center text-[10px] font-bold uppercase tracking-wide text-ink-soft">No PDF</figcaption>
                  </figure>
                </div>
                <p className="flex items-center justify-center gap-1.5 px-4 py-3.5 text-center text-[13px] text-ink-soft">
                  Pronto para imprimir e transferir para o tecido <Heart className="h-3.5 w-3.5 flex-none text-pine" />
                </p>
              </li>
            ))}
          </ul>
          <button type="button" onClick={() => go(active - 1)} aria-label="Anterior" disabled={active === 0} className="absolute -left-5 top-[42%] hidden h-12 w-12 place-items-center rounded-full bg-wine text-white shadow-lg transition-opacity disabled:opacity-30 md:grid">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.6" aria-hidden="true"><path d="m15 6-6 6 6 6" /></svg>
          </button>
          <button type="button" onClick={() => go(active + 1)} aria-label="Próximo" disabled={active >= p.items.length - 3} className="absolute -right-5 top-[42%] hidden h-12 w-12 place-items-center rounded-full bg-wine text-white shadow-lg transition-opacity disabled:opacity-30 md:grid">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.6" aria-hidden="true"><path d="m9 6 6 6-6 6" /></svg>
          </button>
          <div className="mt-3 flex justify-center gap-1.5" aria-hidden="true">
            {p.items.map((it, i) => (
              <button key={it.code} type="button" tabIndex={-1} onClick={() => go(i)} className={`h-2 rounded-full transition-all ${i === active ? "w-6 bg-wine" : "w-2 bg-ink/15"}`} />
            ))}
          </div>
        </div>
        <p className="mt-4 text-center text-[13px] text-ink-soft">{p.note}</p>

        <ul className="mt-14 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-5">
          {p.features.map((f) => (
            <li key={f.title} className="text-center last:col-span-2 sm:last:col-span-1">
              <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-pine-soft text-pine">
                <Icon name={f.icon} className="h-6 w-6" />
              </span>
              <h3 className="mt-3 text-[1.05rem] !text-wine">{f.title}</h3>
              <p className="mx-auto mt-1 max-w-[190px] text-[13px] leading-snug text-ink-soft">{f.text}</p>
            </li>
          ))}
        </ul>

        <div className="mt-12 flex flex-col items-center gap-5">
          <p className="rounded-full border border-gold/60 bg-linen px-6 py-3 text-center font-serif text-[15px] font-bold uppercase tracking-[0.04em] text-wine sm:text-base">{p.pill}</p>
          <a href="#oferta" className="btn btn-pine">{p.cta} <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.6" aria-hidden="true"><path d="m9 6 6 6-6 6" /></svg></a>
        </div>
      </div>
    </section>
  );
}
