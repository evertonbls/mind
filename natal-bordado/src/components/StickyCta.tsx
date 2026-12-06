"use client";

import { useEffect, useState } from "react";

/** Barra fixa no celular: aparece depois do botão do topo e some quando a oferta está na tela. */
export function StickyCta({ label, price }: { label: string; price: string }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const hero = document.querySelector('[data-cta="hero"]');
    const offer = document.getElementById("oferta");
    if (!hero || !offer) return;
    let pastHero = false;
    let atOffer = false;
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.target === hero) pastHero = !e.isIntersecting && e.boundingClientRect.top < 0;
        else atOffer = e.isIntersecting;
      }
      setShow(pastHero && !atOffer);
    });
    io.observe(hero);
    io.observe(offer);
    return () => io.disconnect();
  }, []);
  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-30 flex items-center justify-between gap-3 border-t border-ink/10 bg-white/95 px-4 pt-2.5 backdrop-blur transition-transform md:hidden ${
        show ? "translate-y-0" : "translate-y-full"
      }`}
      style={{ paddingBottom: "max(10px, env(safe-area-inset-bottom))" }}
      aria-hidden={!show}
    >
      <p className="text-[13px] leading-tight text-ink-soft">
        <span className="block font-serif text-[17px] font-extrabold text-wine">250 riscos de Natal</span>
        {price}
      </p>
      <a href="#oferta" tabIndex={show ? 0 : -1} className="btn btn-sm min-h-12 px-6">{label}</a>
    </div>
  );
}
