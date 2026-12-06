import type { Campaign, Variant } from "@/campaigns/types";
import { PageEvents } from "./PageEvents";
import { StickyCta } from "./StickyCta";
import { Bonus } from "./sections/Bonus";
import { Collections } from "./sections/Collections";
import { Demo } from "./sections/Demo";
import { Faq } from "./sections/Faq";
import { FinalCta } from "./sections/FinalCta";
import { Footer } from "./sections/Footer";
import { Hero } from "./sections/Hero";
import { How } from "./sections/How";
import { Offer } from "./sections/Offer";
import { Pain } from "./sections/Pain";
import { Season } from "./sections/Season";
import { Testimonials } from "./sections/Testimonials";
import { Transformation } from "./sections/Transformation";

/** Página de vendas completa. A ordem das seções segue o funil: ver, entender, desejar, escolher. */
export function Landing({ c, v }: { c: Campaign; v: Variant }) {
  return (
    <>
      <Hero c={c} v={v} />
      <main>
        <Season month={c.season.month} day={c.season.day} label={c.season.label} />
        <Demo c={c} />
        <Pain c={c} />
        <Transformation c={c} />
        <Collections c={c} />
        <How c={c} />
        <Bonus c={c} />
        <Testimonials c={c} />
        <Offer c={c} v={v} />
        <Faq c={c} />
        <FinalCta c={c} />
      </main>
      <Footer c={c} />
      <StickyCta label={c.stickyCta} price={c.hero.priceFrom} />
      <PageEvents
        content={c.productName}
        items={c.offer.plans.map((p) => ({ id: p.id, name: `${c.productName} ${p.name}`, price: p.price }))}
        variant={v.slug || "padrao"}
      />
    </>
  );
}
