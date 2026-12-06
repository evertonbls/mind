import type { Metadata } from "next";
import { ACTIVE_CAMPAIGN as c } from "@/campaigns";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/config/site";

export const metadata: Metadata = { title: `Termos de uso | ${site.brand}`, alternates: { canonical: "/termos" } };

export default function Termos() {
  return (
    <LegalPage title="Termos de uso">
      <h2>O produto</h2>
      <p>
        {c.productName} é um produto digital composto por arquivos em PDF com riscos para bordado manual e materiais de apoio, conforme o plano
        escolhido. Nenhum item físico é enviado. Linhas, tecidos e outros materiais de bordado não estão inclusos.
      </p>
      <h2>Entrega</h2>
      <p>O acesso é enviado para o e-mail informado na compra, após a confirmação do pagamento pela plataforma{site.checkoutPlatform ? ` ${site.checkoutPlatform}` : ""}.</p>
      <h2>Uso permitido</h2>
      <ul>
        <li>Você pode imprimir os riscos quantas vezes quiser para o seu próprio uso.</li>
        <li>Você pode presentear e vender as peças bordadas por você a partir dos riscos.</li>
        <li>A compra não inclui o direito de revender, compartilhar, publicar ou distribuir os arquivos digitais, no todo ou em parte.</li>
      </ul>
      <h2>Cancelamento e reembolso</h2>
      <p>Pedidos de cancelamento e reembolso seguem o Código de Defesa do Consumidor e a política da plataforma de pagamento utilizada na compra.</p>
      <h2>Imagens da página</h2>
      <p>As imagens coloridas de acabamento são estudos ilustrados que fazem parte do material, e não fotografias de peças bordadas.</p>
    </LegalPage>
  );
}
