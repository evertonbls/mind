import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/config/site";

export const metadata: Metadata = { title: `Política de privacidade | ${site.brand}`, alternates: { canonical: "/privacidade" } };

export default function Privacidade() {
  return (
    <LegalPage title="Política de privacidade">
      <p>Esta política explica como a {site.brand} trata dados pessoais nesta página, de acordo com a Lei Geral de Proteção de Dados (Lei 13.709/2018).</p>
      <h2>O que coletamos nesta página</h2>
      <ul>
        <li>Esta página não tem formulários e não pede seus dados diretamente.</li>
        <li>Podemos usar ferramentas de medição e anúncios (como Meta Pixel, Google Analytics e UTMify) que registram visitas, cliques e a origem do acesso, por meio de cookies e identificadores do navegador.</li>
        <li>Guardamos no seu navegador, durante a visita, os parâmetros de origem do link (como utm_source) para informar ao checkout de onde veio a compra.</li>
      </ul>
      <h2>Compra e pagamento</h2>
      <p>
        Nome, e-mail, documento e dados de pagamento são informados por você diretamente na plataforma de pagamento
        {site.checkoutPlatform ? ` (${site.checkoutPlatform})` : ""}, que trata esses dados conforme a política dela. Recebemos da plataforma as informações necessárias para entregar o produto e prestar suporte.
      </p>
      <h2>Para que usamos</h2>
      <ul>
        <li>Entregar o produto e responder pedidos de suporte.</li>
        <li>Medir o desempenho da página e dos anúncios.</li>
      </ul>
      <h2>Seus direitos</h2>
      <p>Você pode pedir acesso, correção ou exclusão dos seus dados pelos canais de contato abaixo. Também pode bloquear cookies nas configurações do seu navegador.</p>
    </LegalPage>
  );
}
