"use client";

import Image from "next/image";
import { useState } from "react";
import type { Campaign } from "@/campaigns/types";
import { galleryCategories } from "@/lib/catalog";
import { Check, Head } from "../ui";

function Folder({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 22" className={className} aria-hidden="true">
      <path d="M1 4a3 3 0 0 1 3-3h6l3 3h11a3 3 0 0 1 3 3v11a3 3 0 0 1-3 3H4a3 3 0 0 1-3-3z" fill="currentColor" />
    </svg>
  );
}

/** Janela que imita o material por dentro: pastas das coleções à esquerda, miniaturas à direita. */
export function Collections({ c }: { c: Campaign }) {
  const s = c.inside;
  const [active, setActive] = useState(galleryCategories[0].id);
  const cat = galleryCategories.find((g) => g.id === active) ?? galleryCategories[0];
  return (
    <section id="colecoes" className="linen px-4 py-16 sm:px-6 md:py-24">
      <div className="mx-auto max-w-5xl">
        <Head eyebrow={s.eyebrow} title={s.title} intro={s.text} />

        <div className="card relative mt-12 overflow-hidden !rounded-[28px] bg-[#f7efe9] px-3 py-7 sm:p-8">
          <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-gold-soft/50" aria-hidden="true" />
          <div className="pointer-events-none absolute -bottom-28 -right-20 h-72 w-72 rounded-full bg-gold-soft/50" aria-hidden="true" />
          <p className="relative text-center font-serif text-[1.6rem] font-extrabold text-pine sm:text-[2.1rem]">Por dentro do {c.productName}</p>
          <p className="relative mx-auto mt-1 max-w-md text-center text-[14px] text-ink-soft sm:text-[15px]">Coleções organizadas para você achar o risco certo em minutos</p>

          <div className="relative mx-auto mt-6 max-w-4xl overflow-hidden rounded-2xl border border-ink/10 bg-white shadow-[0_24px_50px_-30px_rgb(0_0_0/0.5)]">
            <div className="flex items-center gap-2 bg-pine px-4 py-3">
              <span className="h-2.5 w-2.5 rounded-full bg-[#e07a5f]" />
              <span className="h-2.5 w-2.5 rounded-full bg-gold" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#9db59f]" />
              <p className="flex-1 pr-10 text-center text-[13px] font-bold uppercase tracking-[0.12em] text-white">{s.windowTitle}</p>
            </div>
            <div className="grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[250px_minmax(0,1fr)]">
              <div className="min-w-0 border-b border-ink/8 bg-paper lg:border-b-0 lg:border-r">
                <p className="hidden px-5 pt-5 text-[12px] font-bold uppercase tracking-[0.12em] text-wine lg:block">19 coleções</p>
                <div role="tablist" aria-label="Coleções" className="no-scrollbar flex gap-1.5 overflow-x-auto p-2.5 lg:flex-col lg:gap-1 lg:overflow-visible lg:px-3 lg:py-2">
                  {galleryCategories.map((g) => (
                    <button
                      key={g.id}
                      role="tab"
                      id={`tab-${g.id}`}
                      aria-selected={g.id === active}
                      aria-controls="painel-colecao"
                      onClick={() => setActive(g.id)}
                      className={`flex min-h-10 flex-none items-center gap-2.5 whitespace-nowrap rounded-full border px-3.5 py-1.5 text-left text-[14px] leading-tight transition-colors lg:min-h-[42px] lg:whitespace-normal lg:rounded-lg lg:border-0 lg:px-3 lg:text-[14px] ${
                        g.id === active ? "border-pine/20 bg-pine-soft font-bold text-pine" : "border-ink/10 bg-white text-ink-soft hover:bg-linen lg:bg-transparent"
                      }`}
                    >
                      <Folder className={`h-4 w-5 flex-none ${g.id === active ? "text-pine" : "text-[#8fa58f]"}`} />
                      {g.title}
                    </button>
                  ))}
                  <p className="hidden px-3 pb-1 pt-2 text-[12px] font-bold text-wine lg:block">+ 9 outras coleções</p>
                </div>
              </div>
              <div id="painel-colecao" role="tabpanel" aria-labelledby={`tab-${cat.id}`} className="min-w-0 p-3 sm:p-5">
                <p className="text-[11px] font-bold uppercase leading-snug tracking-[0.12em] text-pine sm:text-[12px]">
                  {cat.title} <span className="font-normal normal-case tracking-normal text-ink-soft">· ideal para {cat.use.toLowerCase()}</span>
                </p>
                <ul className="mt-3 grid grid-cols-3 gap-2 sm:mt-4 sm:gap-3">
                  {cat.items.map((it) => (
                    <li key={it.code} className="flex flex-col overflow-hidden rounded-lg border border-ink/8 bg-paper sm:rounded-xl">
                      <Image src={it.img} alt={`Risco ${it.code}: ${it.name}`} width={360} height={360} className="aspect-square w-full p-1.5 sm:p-2" sizes="(min-width: 768px) 200px, 30vw" />
                      <p className="mt-auto grid min-h-[2.6rem] place-items-center border-t border-ink/6 bg-white px-1.5 py-1.5 text-center text-[11px] font-bold leading-tight text-ink sm:min-h-[2.4rem] sm:text-[12px]">{it.name}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          <div className="relative mt-6 flex flex-col items-center gap-3">
            <a href="#oferta" className="btn btn-sm px-6">{s.cta}</a>
            <p className="text-center text-[12px] text-ink-soft">{s.windowNote}</p>
          </div>
        </div>

        <ul className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">
          {s.points.map((pt) => (
            <li key={pt} className="flex items-center gap-2.5 rounded-xl border border-ink/8 bg-white px-4 py-3 text-[14px] font-semibold text-ink">
              <Check className="h-4 w-4 flex-none text-pine" /> {pt}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
