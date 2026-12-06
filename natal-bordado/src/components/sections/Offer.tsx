import Image from "next/image";
import type { Campaign, Plan, Variant } from "@/campaigns/types";
import { checkoutUrl } from "@/config/checkout";
import { PlanButton } from "../PlanButton";
import { Arrow, Check, Head, Rich, brl } from "../ui";

function Price({ value, big }: { value: number; big?: boolean }) {
  const [int, cents] = value.toFixed(2).split(".");
  return (
    <p className={`flex items-start justify-center font-serif font-black leading-none text-wine ${big ? "text-[4.6rem]" : "text-[3.4rem]"}`}>
      <span className={`mr-1 mt-[0.18em] ${big ? "text-[1.6rem]" : "text-[1.25rem]"}`}>R$</span>
      {int}
      <span className={`mt-[0.18em] ${big ? "text-[1.8rem]" : "text-[1.4rem]"}`}>,{cents}</span>
    </p>
  );
}

function Covers({ plan }: { plan: Plan }) {
  const list = plan.covers ?? [];
  if (!list.length) return null;
  const n = list.length;
  return (
    <div className="relative mx-auto mt-6 h-36 w-full max-w-[340px]" aria-hidden="true">
      {list.map((im, i) => {
        const offset = i - (n - 1) / 2;
        return (
          <div
            key={im.src}
            className="page-shadow absolute bottom-0 left-1/2 w-[30%] overflow-hidden rounded bg-paper"
            style={{ transform: `translateX(calc(-50% + ${offset * 42}%)) rotate(${offset * 5}deg)`, zIndex: 10 - Math.abs(Math.round(offset)) }}
          >
            <Image src={im.src} alt="" width={im.w} height={im.h} className="w-full" sizes="110px" />
          </div>
        );
      })}
    </div>
  );
}

export function Offer({ c, v }: { c: Campaign; v: Variant }) {
  const o = c.offer;
  const [ess, com] = o.plans;
  return (
    <section id="oferta" className="bg-paper px-4 py-16 sm:px-6 md:py-24">
      <div className="mx-auto max-w-5xl">
        <Head eyebrow={o.eyebrow} title={o.title} intro={v.offerNote ?? o.intro} />

        <div className="mt-14 grid items-center gap-6 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
          {o.plans.map((p) => {
            const url = checkoutUrl(p);
            const f = p.featured;
            return (
              <article
                key={p.id}
                className={`relative rounded-[28px] bg-white text-center ${
                  f ? "order-first border-2 border-wine px-6 pb-8 pt-10 shadow-[0_30px_60px_-30px_rgb(111_29_42/0.5)] sm:px-10 md:order-none" : "border border-ink/10 px-6 pb-8 pt-9 shadow-[0_12px_30px_-20px_rgb(0_0_0/0.3)] sm:px-8"
                }`}
              >
                {p.badge && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-pine px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.1em] text-white">
                    {p.badge}
                  </span>
                )}
                <h3 className={`${f ? "text-[2rem]" : "text-[1.6rem]"} !text-wine`}>Plano {p.name}</h3>
                <p className="mt-1 text-[12px] font-bold uppercase tracking-[0.1em] text-pine">{p.tagline}</p>
                <Covers plan={p} />
                <p className="mt-6 font-serif text-[1.15rem] font-bold text-ink">
                  <span className="text-wine">{p.riscos} riscos</span> natalinos
                </p>
                <div className="mt-2">
                  <Price value={p.price} big={f} />
                </div>
                <p className="mt-2 text-[13px] text-ink-soft">pagamento único, sem mensalidade</p>
                <p className="mt-0.5 text-[13px] text-ink-soft">cerca de {brl(p.price / p.riscos)} por risco</p>
                <ul className="mx-auto mt-6 grid max-w-sm gap-2.5 text-left">
                  {p.items.map((it) => (
                    <li key={it} className="flex gap-3 text-[15px]">
                      <Check className="mt-1 h-4 w-4 flex-none text-pine" />
                      <span>{it}</span>
                    </li>
                  ))}
                </ul>
                <PlanButton
                  href={url}
                  plan={{ id: p.id, name: `${c.productName} ${p.name}`, price: p.price }}
                  variant={v.slug || "padrao"}
                  className={`btn mt-8 w-full ${f ? "" : "btn-outline"}`}
                >
                  {p.cta} {f && <Arrow className="h-5 w-5" />}
                </PlanButton>
                <p className="mt-3 text-[12px] text-ink-soft">Você vai para a página de pagamento do Plano {p.name}.</p>
              </article>
            );
          })}
        </div>

        <div className="mx-auto mt-10 max-w-md rounded-2xl border-2 border-dashed border-gold/70 bg-linen px-6 py-5 text-center">
          <p className="font-serif text-[1.15rem] font-bold text-ink">
            <Rich text={o.upgrade.title} />
          </p>
          <p className="mt-2 flex items-baseline justify-center gap-3 font-serif font-black">
            <span className="text-[2rem] text-ink/35">{ess.riscos}</span>
            <Arrow className="h-5 w-5 self-center text-pine" />
            <span className="text-[2.6rem] text-pine">{com.riscos}</span>
            <span className="font-sans text-[13px] font-normal text-ink-soft">riscos</span>
          </p>
          <p className="mt-1 text-[13px] text-ink-soft">{o.upgrade.detail}</p>
        </div>

        {c.guarantee.enabled && c.guarantee.text && (
          <p className="mx-auto mt-6 max-w-2xl rounded-full border border-pine/30 bg-pine-soft px-6 py-3 text-center text-[14px] font-semibold text-pine">{c.guarantee.text}</p>
        )}
        <ul className="mx-auto mt-8 grid max-w-3xl gap-1.5 text-center text-[14px] text-ink-soft">
          {o.footnotes.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
