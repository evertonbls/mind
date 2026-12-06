import type { ReactNode } from "react";
import type { Icon as IconName } from "@/campaigns/types";

export function Section({ id, className = "", children, wide }: { id?: string; className?: string; children: ReactNode; wide?: boolean }) {
  return (
    <section id={id} className={`px-4 py-16 sm:px-6 md:py-24 ${className}`}>
      <div className={`mx-auto ${wide ? "max-w-6xl" : "max-w-5xl"}`}>{children}</div>
    </section>
  );
}

/** Texto com destaques: [trecho] em vinho, {trecho} em verde. */
export function Rich({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\]|\{[^}]+\})/g).filter(Boolean);
  return (
    <>
      {parts.map((p, i) =>
        p.startsWith("[") ? (
          <span key={i} className="text-wine">{p.slice(1, -1)}</span>
        ) : p.startsWith("{") ? (
          <span key={i} className="text-pine">{p.slice(1, -1)}</span>
        ) : (
          <span key={i}>{p}</span>
        ),
      )}
    </>
  );
}

/** Rótulo + título + texto de abertura de uma seção. */
export function Head({ eyebrow, title, intro, light }: { eyebrow?: string; title: string; intro?: string; light?: boolean }) {
  return (
    <header className="mx-auto max-w-3xl text-center">
      {eyebrow && <p className={`eyebrow ${light ? "!text-gold-soft" : ""}`}>{eyebrow}</p>}
      <h2 className={`mt-3 text-[2.1rem] sm:text-[3.1rem] ${light ? "!text-white" : ""}`}>
        <Rich text={title} />
      </h2>
      {intro && <p className={`mx-auto mt-4 max-w-2xl text-[17px] sm:text-lg ${light ? "text-white/80" : "text-ink-soft"}`}>{intro}</p>}
    </header>
  );
}

export function Check({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={className} aria-hidden="true" fill="none">
      <path d="M4 10.5 8.2 14.5 16 5.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
      <path d="M5 12h13m-5-6 6 6-6 6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Heart({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d="M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.7c0 5.6-7.5 10.2-7.5 10.2Z" fill="currentColor" />
    </svg>
  );
}

const paths: Record<IconName, ReactNode> = {
  grid: (
    <>
      <rect x="4" y="4" width="6.5" height="6.5" rx="1.6" />
      <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.6" />
      <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.6" />
      <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.6" />
    </>
  ),
  book: (
    <>
      <path d="M4 5.5c2.8-1 5.5-.8 8 1v13c-2.5-1.8-5.2-2-8-1z" />
      <path d="M20 5.5c-2.8-1-5.5-.8-8 1v13c2.5-1.8 5.2-2 8-1z" />
    </>
  ),
  print: (
    <>
      <path d="M7 9V4h10v5" />
      <rect x="4" y="9" width="16" height="7.5" rx="2" />
      <path d="M7 14h10v6H7z" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8" />
      <path d="M12 7.5V12l3 2" />
    </>
  ),
  heart: <path d="M12 19.5s-7-4.3-7-9.5A4 4 0 0 1 12 7.5 4 4 0 0 1 19 10c0 5.2-7 9.5-7 9.5Z" />,
  search: (
    <>
      <circle cx="11" cy="11" r="6" />
      <path d="m16 16 4 4" />
    </>
  ),
  gift: (
    <>
      <rect x="4" y="9" width="16" height="11" rx="1.5" />
      <path d="M3.5 9h17M12 9v11M12 9c-1.5-3.5-5.5-4-5.5-1.5S10 9 12 9Zm0 0c1.5-3.5 5.5-4 5.5-1.5S14 9 12 9Z" />
    </>
  ),
  needle: <path d="M5 19 19 5m-3 0h3v3M9 15c-3 0-5 1.5-5 3" />,
  pencil: (
    <>
      <path d="m15 5 4 4L9 19H5v-4z" />
      <path d="m13 7 4 4" />
    </>
  ),
  hoop: (
    <>
      <circle cx="12" cy="13" r="7" />
      <circle cx="12" cy="13" r="4.5" strokeDasharray="2 2" />
      <path d="M10 6V3.5h4V6" />
    </>
  ),
};

export function Icon({ name, className = "" }: { name: IconName; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      {paths[name]}
    </svg>
  );
}

export const brl = (n: number) =>
  n.toLocaleString("pt-BR", { style: "currency", currency: "BRL", minimumFractionDigits: 2, maximumFractionDigits: 2 });
