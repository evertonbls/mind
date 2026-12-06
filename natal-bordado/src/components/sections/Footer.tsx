import Link from "next/link";
import type { Campaign } from "@/campaigns/types";
import { site } from "@/config/site";

export function Footer({ c }: { c: Campaign }) {
  const { email, whatsapp, instagram } = site.support;
  const { legalName, document } = site.company;
  return (
    <footer className="bg-night px-4 pb-28 pt-12 text-[14px] text-white/65 sm:px-6 md:pb-12">
      <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-3">
        <div>
          <p className="flex items-center gap-2.5 font-serif text-xl font-bold text-white"><span className="grid h-9 w-9 place-items-center rounded-full border border-white/40 text-[13px]">FC</span>{site.brand}</p>
          <p className="mt-2 max-w-xs">Produtos digitais para bordadeiras, artesãs e quem está começando no bordado manual.</p>
        </div>
        <div>
          <p className="font-bold text-white">Sobre o produto</p>
          <p className="mt-2">
            {c.productName} é um produto digital em PDF. Nenhum item físico é enviado. A entrega é feita por e-mail após a
            confirmação do pagamento{site.checkoutPlatform ? `, pela plataforma ${site.checkoutPlatform}` : ""}.
          </p>
        </div>
        <div>
          <p className="font-bold text-white">Suporte</p>
          <ul className="mt-2 grid gap-1">
            {email && <li>E-mail: <a className="underline" href={`mailto:${email}`}>{email}</a></li>}
            {whatsapp && <li>WhatsApp: <a className="underline" href={`https://wa.me/${whatsapp}`} rel="noopener">{whatsapp}</a></li>}
            {instagram && <li>Instagram: <a className="underline" href={`https://instagram.com/${instagram}`} rel="noopener">@{instagram}</a></li>}
            <li className="mt-2 flex gap-4">
              <Link className="underline" href="/privacidade">Política de privacidade</Link>
              <Link className="underline" href="/termos">Termos de uso</Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-10 max-w-6xl border-t border-dashed border-white/15 pt-6 text-[13px]">
        <p>
          © {new Date().getFullYear()} {site.brand}.{legalName ? ` ${legalName}.` : ""}{document ? ` ${document}.` : ""} As imagens de
          acabamento são estudos ilustrados, não fotografias de bordados.
        </p>
      </div>
    </footer>
  );
}
