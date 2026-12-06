"use client";

import Image from "next/image";
import { useState } from "react";
import type { Campaign } from "@/campaigns/types";
import { galleryCategories } from "@/lib/catalog";
import { Title } from "../ui";

/** Galeria por coleção. Mostra miniaturas pequenas (não servem para impressão). */
export function Collections({ c }: { c: Campaign }) {
  const [active, setActive] = useState(galleryCategories[0].id);
  const cat = galleryCategories.find((g) => g.id === active) ?? galleryCategories[0];
  return (
    <section id="colecoes" className="bg-paper px-4 py-16 sm:px-6 md:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="grid items-end gap-8 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
          <div>
            <Title>{c.collections.title}</Title>
            <p className="mt-4 text-ink-soft">{c.collections.intro}</p>
          </div>
          <dl className="grid grid-cols-3 gap-3 text-center">
            {c.collections.stats.map((s) => (
              <div key={s.label} className="rounded-lg bg-linen px-2 py-4">
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-serif text-4xl font-semibold leading-none text-wine">{s.value}</dd>
                <dd className="mt-1.5 text-[13px] leading-snug text-ink-soft">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="no-scrollbar -mx-4 mt-10 overflow-x-auto px-4 sm:mx-0 sm:px-0" role="tablist" aria-label="Coleções">
          <div className="flex w-max gap-2 sm:w-auto sm:flex-wrap">
            {galleryCategories.map((g) => (
              <button
                key={g.id}
                role="tab"
                id={`tab-${g.id}`}
                aria-selected={g.id === active}
                aria-controls="painel-colecao"
                onClick={() => setActive(g.id)}
                className={`min-h-11 whitespace-nowrap rounded-full border px-4 text-[15px] font-bold transition-colors ${
                  g.id === active ? "border-pine bg-pine text-paper" : "border-gold/60 bg-paper text-pine hover:border-pine"
                }`}
              >
                {g.title}
              </button>
            ))}
          </div>
        </div>

        <div id="painel-colecao" role="tabpanel" aria-labelledby={`tab-${cat.id}`} className="mt-6 rounded-xl bg-linen p-4 sm:p-6">
          <p className="mb-4 text-[15px] text-ink-soft">
            <strong className="text-pine">{cat.title}.</strong> Ideal para: {cat.use.toLowerCase()}.
          </p>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {cat.items.map((it) => (
              <li key={it.code} className="rounded-lg bg-paper p-2">
                <Image src={it.img} alt={`Risco ${it.code}: ${it.name}`} width={360} height={360} className="aspect-square w-full" sizes="(min-width: 1024px) 170px, (min-width: 640px) 30vw, 45vw" />
                <p className="mt-1 px-1 text-[13px] font-bold leading-snug text-pine">{it.name}</p>
                <p className="px-1 text-[12px] text-ink-soft">Risco {it.code}</p>
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-4 text-[13px] text-ink-soft">Amostra em baixa resolução. Os arquivos para impressão são liberados após a compra.</p>
      </div>
    </section>
  );
}
