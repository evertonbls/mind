import Image from "next/image";
import type { Campaign } from "@/campaigns/types";
import { acabamentoImg } from "@/lib/catalog";
import { Arrow } from "../ui";

export function FinalCta({ c }: { c: Campaign }) {
  return (
    <section className="linen px-4 py-16 sm:px-6 md:py-24">
      <div className="mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
        <div className="hoop mx-auto w-56 sm:w-72">
          <div className="hoop-clip">
            <Image src={acabamentoImg("209")} alt="Estudo de acabamento: Paz e amor" width={516} height={440} className="h-full w-full scale-[1.18] object-cover" sizes="288px" />
          </div>
        </div>
        <div className="text-center md:text-left">
          <h2 className="text-[2.15rem] sm:text-5xl">{c.finalCta.title}</h2>
          <p className="mt-4 text-lg text-ink-soft">{c.finalCta.text}</p>
          <a href="#oferta" className="btn mt-8 w-full sm:w-auto" data-cta="final">
            {c.finalCta.cta} <Arrow className="h-5 w-5" />
          </a>
          <p className="mt-3 text-sm text-ink-soft">{c.hero.priceFrom}. {c.hero.access}</p>
        </div>
      </div>
    </section>
  );
}
