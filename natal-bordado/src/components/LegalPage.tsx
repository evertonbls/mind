import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@/config/site";

export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  const { email, whatsapp } = site.support;
  return (
    <main className="linen min-h-screen px-4 py-12 sm:px-6">
      <article className="mx-auto max-w-2xl rounded-xl bg-paper p-6 sm:p-10 [&_h2]:mt-8 [&_h2]:text-2xl [&_li]:mt-1 [&_p]:mt-3 [&_ul]:mt-2 [&_ul]:list-disc [&_ul]:pl-5">
        <Link href="/" className="text-[15px] font-bold text-wine underline">Voltar para a página</Link>
        <h1 className="mt-6 text-4xl">{title}</h1>
        {children}
        <h2>Contato</h2>
        {email || whatsapp ? (
          <p>
            Fale com a {site.brand}
            {email && <> pelo e-mail <a className="underline" href={`mailto:${email}`}>{email}</a></>}
            {email && whatsapp && " ou"}
            {whatsapp && <> pelo WhatsApp <a className="underline" href={`https://wa.me/${whatsapp}`}>{whatsapp}</a></>}.
          </p>
        ) : (
          <p>Fale com a {site.brand} pelos canais de suporte informados no e-mail de compra.</p>
        )}
        {(site.company.legalName || site.company.document) && (
          <p>Responsável: {[site.company.legalName, site.company.document].filter(Boolean).join(", ")}.</p>
        )}
      </article>
    </main>
  );
}
