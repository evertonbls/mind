import type { ReactNode } from "react";

export function Section({ id, className = "", children }: { id?: string; className?: string; children: ReactNode }) {
  return (
    <section id={id} className={`px-4 py-16 sm:px-6 md:py-24 ${className}`}>
      <div className="mx-auto max-w-6xl">{children}</div>
    </section>
  );
}

export function Title({ children, className = "", center }: { children: ReactNode; className?: string; center?: boolean }) {
  return (
    <h2 className={`text-[2.15rem] sm:text-5xl ${center ? "mx-auto text-center" : ""} max-w-3xl ${className}`}>{children}</h2>
  );
}

/** Ramo de pinheiro com frutinhas, em traço de bordado. */
export function Sprig({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 40" className={className} aria-hidden="true" fill="none">
      <path d="M8 30 C40 22 74 18 112 12" stroke="currentColor" strokeWidth="1.6" strokeDasharray="5 3.5" strokeLinecap="round" />
      {[22, 38, 54, 70, 86].map((x, i) => (
        <g key={x} stroke="currentColor" strokeWidth="1.3" strokeLinecap="round">
          <path d={`M${x} ${27 - i * 2.6} l-6 -9`} />
          <path d={`M${x} ${27 - i * 2.6} l7 -7`} />
          <path d={`M${x + 4} ${26 - i * 2.6} l-3 9`} />
        </g>
      ))}
      <circle cx="98" cy="15" r="3.2" fill="#8B2635" />
      <circle cx="104" cy="19" r="2.6" fill="#8B2635" />
    </svg>
  );
}

export function Check({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={className} aria-hidden="true" fill="none">
      <path d="M4 10.5 8.2 14.5 16 5.5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
      <path d="M5 12h13m-5-6 6 6-6 6" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export const brl = (n: number) =>
  n.toLocaleString("pt-BR", { style: "currency", currency: "BRL", minimumFractionDigits: 2, maximumFractionDigits: 2 });
