import type { Campaign } from "@/campaigns/types";
import { Arrow, brl } from "../ui";

export function FinalCta({ c }: { c: Campaign }) {
  const f = c.finalCta;
  const [ess, com] = c.offer.plans;
  return (
    <section className="bg-wine px-4 py-16 text-center sm:px-6 md:py-24">
      <div className="mx-auto max-w-2xl">
        <p className="eyebrow !text-white/70">{f.eyebrow}</p>
        <h2 className="mt-3 text-[2.1rem] !text-white sm:text-[3rem]">{f.title}</h2>
        <p className="mt-4 text-[17px] text-white/80 sm:text-lg">{f.text}</p>
        <a href="#oferta" className="btn btn-white mt-8 w-full sm:w-auto sm:px-10" data-cta="final">
          {f.cta} <Arrow className="h-5 w-5" />
        </a>
        <p className="mt-5 text-[13px] text-white/75">
          Plano {ess.name} <strong className="text-white">{brl(ess.price)}</strong> ({ess.riscos} riscos)
          <span className="mx-2" aria-hidden="true">•</span>
          Plano {com.name} <strong className="text-white">{brl(com.price)}</strong> ({com.riscos} riscos + 12 de Ano-Novo)
        </p>
      </div>
    </section>
  );
}
