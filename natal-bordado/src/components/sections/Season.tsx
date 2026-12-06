"use client";

import { useEffect, useState } from "react";

/** Contagem real até a data da campanha, calculada no aparelho da visitante. Some depois da data. */
export function Season({ month, day, label }: { month: number; day: number; label: string }) {
  const [days, setDays] = useState<number | null>(null);
  useEffect(() => {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const target = new Date(now.getFullYear(), month - 1, day);
    setDays(Math.round((target.getTime() - today.getTime()) / 864e5));
  }, [month, day]);

  if (days === null || days < 0 || days > 60) return <div className="h-0" aria-hidden="true" />;
  const text =
    days === 0
      ? `Hoje é ${label.replace(/^o /, "")}.`
      : `Faltam ${days} ${days === 1 ? "dia" : "dias"} para ${label}.`;
  return (
    <div className="bg-pine px-4 py-3.5 text-center text-[15px] text-paper sm:text-base">
      <strong className="font-bold text-gold-soft">{text}</strong>{" "}
      {days > 0 && <span>Ainda dá tempo de bordar, embalar e entregar.</span>}
    </div>
  );
}
