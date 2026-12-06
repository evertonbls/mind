"use client";

import type { ReactNode } from "react";
import { trackInitiateCheckout, withOrigin } from "@/lib/tracking";

type Props = { href: string; plan: { id: string; name: string; price: number }; variant: string; className: string; children: ReactNode };

/** Botão de compra: dispara InitiateCheckout e leva os parâmetros de origem para o checkout. */
export function PlanButton({ href, plan, variant, className, children }: Props) {
  if (!href) {
    // Link de checkout ainda não configurado: o botão não leva a lugar nenhum fora da página.
    return (
      <a href="#oferta" className={className} aria-disabled="true" data-checkout="pendente">
        {children}
      </a>
    );
  }
  return (
    <a
      href={href}
      className={className}
      data-plan={plan.id}
      onClick={(e) => {
        trackInitiateCheckout(plan, variant);
        e.currentTarget.href = withOrigin(href);
      }}
    >
      {children}
    </a>
  );
}
