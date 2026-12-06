import type { Campaign, Variant } from "@/campaigns/types";
import { checkoutUrl } from "@/config/checkout";
import { PlanButton } from "../PlanButton";
import { Check, Sprig, brl } from "../ui";

export function Offer({ c, v }: { c: Campaign; v: Variant }) {
  const [ess, com] = c.offer.plans;
  const extra = com.riscos - ess.riscos;
  return (
    <section id="oferta" className="bg-pine px-4 py-16 text-paper sm:px-6 md:py-24">
      <div className="mx-auto max-w-5xl">
        <Sprig className="mx-auto mb-5 w-28 text-gold" />
        <h2 className="mx-auto max-w-3xl text-center text-[2.15rem] !text-paper sm:text-5xl">{c.offer.title}</h2>
        <p className="mx-auto mt-4 max-w-xl text-center text-[#dfe7e2]">{v.offerNote ?? c.offer.intro}</p>

        <div className="mt-12 grid items-start gap-6 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          {c.offer.plans.map((p) => {
            const url = checkoutUrl(p);
            return (
              <article
                key={p.id}
                className={`relative rounded-2xl bg-paper p-6 text-ink sm:p-8 ${p.featured ? "order-first border-[3px] border-gold md:order-none md:-mt-4" : ""}`}
              >
                {p.badge && (
                  <span className="absolute -top-3.5 left-6 rounded-full bg-gold px-3.5 py-1 text-[13px] font-bold text-pine-deep">{p.badge}</span>
                )}
                <h3 className="text-[2rem]">Plano {p.name}</h3>
                <p className="mt-2 flex flex-wrap items-baseline gap-x-2">
                  <span className="font-serif text-5xl font-semibold text-pine">{brl(p.price)}</span>
                  <span className="text-[15px] text-ink-soft">pagamento único</span>
                </p>
                <p className="mt-1 text-[14px] text-ink-soft">
                  Cerca de {brl(p.price / p.riscos)} por risco natalino
                </p>
                {p.featured && (
                  <p className="mt-4 rounded-lg bg-linen px-4 py-3 text-[15px]">
                    Por <strong>{brl(p.price - ess.price)}</strong> a mais: <strong>+{extra} riscos natalinos</strong>, guias, manual de precificação,
                    etiquetas e 12 riscos de Ano-Novo.
                  </p>
                )}
                <ul className="mt-5 grid gap-2.5">
                  {p.items.map((it) => (
                    <li key={it} className="flex gap-2.5 text-[16px]">
                      <Check className={`mt-1 h-4 w-4 flex-none ${p.featured ? "text-wine" : "text-pine"}`} />
                      <span>{it}</span>
                    </li>
                  ))}
                </ul>
                <PlanButton
                  href={url}
                  plan={{ id: p.id, name: `${c.productName} ${p.name}`, price: p.price }}
                  variant={v.slug || "padrao"}
                  className={`btn mt-7 w-full ${p.featured ? "" : "btn-ghost"}`}
                >
                  {p.cta}
                </PlanButton>
                <p className="mt-3 text-center text-[13px] text-ink-soft">Você vai para a página de pagamento do Plano {p.name}.</p>
              </article>
            );
          })}
        </div>

        <ul className="mx-auto mt-10 grid max-w-3xl gap-2 text-center text-[15px] text-[#dfe7e2]">
          {c.offer.footnotes.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
        {c.guarantee.enabled && c.guarantee.text && (
          <p className="mx-auto mt-6 max-w-2xl rounded-lg border border-dashed border-gold px-5 py-4 text-center">{c.guarantee.text}</p>
        )}
      </div>
    </section>
  );
}
