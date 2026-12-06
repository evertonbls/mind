"use client";

import { useEffect, useState } from "react";

/**
 * Faixa do topo. Mostra a contagem real até a data da campanha, calculada no aparelho da visitante.
 * Fora do período (mais de 60 dias antes ou depois da data), mostra o texto fixo.
 */
export function Season({ month, day, label, fallback }: { month: number; day: number; label: string; fallback: string }) {
  const [days, setDays] = useState<number | null>(null);
  useEffect(() => {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const target = new Date(now.getFullYear(), month - 1, day);
    setDays(Math.round((target.getTime() - today.getTime()) / 864e5));
  }, [month, day]);

  let text = fallback;
  if (days !== null && days >= 0 && days <= 60) {
    text =
      days === 0
        ? `Hoje é ${label.replace(/^o /, "")}`
        : `Faltam ${days} ${days === 1 ? "dia" : "dias"} para ${label}`;
  }
  return (
    <div className="bg-wine px-4 py-2 text-center text-[12px] font-bold uppercase leading-snug tracking-[0.08em] text-white sm:text-[13px]">
      {text}
      {days !== null && days > 0 && days <= 60 && <span className="hidden sm:inline">. Ainda dá tempo de bordar e entregar</span>}
    </div>
  );
}
