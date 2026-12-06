# Natal Bordado | Fio de Carinho

Página de vendas do produto sazonal Natal Bordado. Next.js 15, TypeScript e Tailwind CSS 4, pronta para a Vercel.
Todas as páginas são geradas de forma estática (carregam rápido no 4G).

Esta pasta é independente do app que está na raiz do repositório (BLS Client Hub, em Vite), que não foi alterado.

## Rodar no computador

```bash
cd natal-bordado
npm install
cp .env.example .env.local   # preencha o que tiver
npm run dev                  # http://localhost:3000
npm run build && npm start   # versão de produção
```

## Publicar na Vercel

1. Importe o repositório na Vercel.
2. Em **Root Directory**, escolha `natal-bordado`. O framework é detectado como Next.js.
3. Em **Settings > Environment Variables**, cadastre as variáveis abaixo e faça o deploy.
   As variáveis `NEXT_PUBLIC_*` entram no build: depois de alterar uma, faça um novo deploy.

## Antes de publicar: o que preencher

| Variável | Para quê | Obrigatória |
|---|---|---|
| `NEXT_PUBLIC_CHECKOUT_ESSENCIAL` | Link do checkout do Plano Essencial (R$ 10,00) | Sim |
| `NEXT_PUBLIC_CHECKOUT_COMPLETO` | Link do checkout do Plano Completo (R$ 19,90) | Sim |
| `NEXT_PUBLIC_SITE_URL` | Domínio final, usado no Open Graph, sitemap e canonical | Sim |
| `NEXT_PUBLIC_META_PIXEL_ID` | Meta Pixel | Recomendada |
| `NEXT_PUBLIC_UTMIFY_PIXEL_ID` | Pixel da UTMify | Se usar UTMify |
| `NEXT_PUBLIC_UTMIFY_UTMS` | `1` carrega o script de UTMs da UTMify | Opcional |
| `NEXT_PUBLIC_GA4_ID` | Google Analytics 4 (`G-XXXX`) | Opcional |
| `NEXT_PUBLIC_CHECKOUT_PLATFORM` | Nome da plataforma (Cakto, Kiwify...), citado no rodapé e nos termos | Recomendada |
| `NEXT_PUBLIC_SUPPORT_EMAIL` / `_WHATSAPP` / `NEXT_PUBLIC_INSTAGRAM` | Contato de suporte no rodapé e nas páginas legais | Pelo menos um |
| `NEXT_PUBLIC_COMPANY_NAME` / `_DOCUMENT` | Razão social e CNPJ, se a marca quiser exibir | Opcional |

Enquanto os links de checkout estiverem vazios, os botões de compra apenas rolam até a oferta: nada quebra, mas nada vende.

Revise também, em `src/campaigns/natal/index.ts`:

- **Garantia** (`guarantee`): está desligada porque a política de reembolso não foi informada. Ative e escreva o texto quando estiver definida.
- **Licença de uso** (pergunta "Posso vender as peças que eu bordar?" e a página `/termos`): o texto diz que as peças bordadas podem ser vendidas (o próprio material diz "Crie, presenteie e venda peças feitas à mão") e que a compra não dá direito de revender ou compartilhar os PDFs. Ajuste se a marca tiver outro termo.
- **Páginas legais** (`/privacidade` e `/termos`): são um modelo honesto, sem dados inventados. Vale revisar com quem cuida do jurídico.

## Ângulos de anúncio (testes A/B)

Cada ângulo é uma página estática com a mesma oferta e outro rótulo, headline e subheadline no topo. Todas as headlines abrem com 250 riscos de Natal, a quantidade real do Plano Completo (os 12 de Ano-Novo ficam como bônus, separados):

| URL | Ângulo |
|---|---|
| `/` | Padrão (headline principal) |
| `/renda` | Renda extra |
| `/praticidade` | Praticidade |
| `/presentes` | Presentes afetivos |
| `/decoracao` | Decoração |

Use a URL do ângulo no anúncio correspondente. Todos os textos ficam em `variants`, em `src/campaigns/natal/index.ts`.
Para testar uma nova headline, edite ou acrescente um item na lista (o `slug` vira a URL). As páginas de ângulo apontam o canonical para `/` e não são indexadas, para não duplicar conteúdo no Google.
O ângulo é enviado como parâmetro `variant` nos eventos ViewContent e InitiateCheckout, para comparar no Gerenciador de Eventos e no GA4.

## Rastreamento

O Pixel da Meta (1096195466206984) e a Nexofy já vêm ligados no código (`src/config/tracking.ts`). Para trocar sem mexer no código, use `NEXT_PUBLIC_META_PIXEL_ID` e `NEXT_PUBLIC_NEXOFY_KEY`. Não cole os códigos do pixel ou da Nexofy na página: eles já estão lá, e colar de novo duplica os eventos.

| Evento | Quando dispara |
|---|---|
| PageView | Uma vez por carregamento. Com a Nexofy ligada, quem dispara é o script da Nexofy (`data-auto-page-view`); o pixel da página só faz o `init`. Sem a Nexofy, o próprio pixel dispara |
| ViewContent / `view_item` | Uma vez por carregamento, com valor mínimo da oferta (R$ 10,00) |
| InitiateCheckout / `begin_checkout` | No clique de um botão de plano, com valor e ID do plano. Cliques repetidos em 2 segundos são ignorados |
| Purchase | **Não é disparado pela página.** Configure na plataforma de checkout (pixel ou API de conversões nativa) e/ou na UTMify, que recebem a confirmação real do pagamento |

**Parâmetros de origem**: `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`, `utm_id`, `fbclid`, `gclid`, `src`, `sck` e `xcod` são guardados quando a pessoa chega e acrescentados ao link do checkout no clique, sem apagar parâmetros que o link já tenha. A lista fica em `src/config/tracking.ts`.

**Cuidado com duplicidade**: se a UTMify também enviar eventos para o mesmo pixel do Meta, PageView e InitiateCheckout podem ser contados duas vezes. Use um caminho só para cada evento (Meta Pixel da página **ou** pixel da UTMify).

## Prova social

A seção só aparece quando houver depoimentos reais. Coloque as imagens (prints autorizados, em WebP ou JPG) em `public/img/provas/` e liste em `testimonials.items`, em `src/campaigns/natal/index.ts`. Não use nomes, números ou resultados que não sejam reais.

## Imagens do produto

As imagens da página saem dos PDFs reais do produto pelo script `scripts/extract-assets.py`:

```bash
# coloque os PDFs do ZIP Natal_Bordado_Completo em natal-bordado/product-files/
npm run assets
```

Ele gera, em `public/img/natal/`: as capas, páginas de índice, os estudos coloridos de acabamento do guia e miniaturas de 360 px dos riscos usados na galeria (pequenas demais para impressão). Também atualiza `src/campaigns/natal/catalog.json` com o nome dos 262 riscos.
**Os PDFs nunca entram no repositório** (`*.pdf`, `*.zip` e `product-files/` estão no `.gitignore`).
Para trocar os riscos da galeria ou da demonstração, edite `src/campaigns/natal/gallery.json` e rode o script de novo.

## Próximas campanhas (Ano-Novo, Páscoa, Dia das Mães...)

1. Copie `src/campaigns/natal/` para `src/campaigns/pascoa/` e troque textos, planos, ângulos e a data em `season`.
2. Gere as imagens da nova coleção (adapte a lista `FILES` do script, se os nomes dos PDFs mudarem).
3. Em `src/campaigns/index.ts`, troque `ACTIVE_CAMPAIGN`.

Os componentes em `src/components/` não precisam mudar: leem tudo da campanha ativa.

## Estrutura

```
src/
  app/                  rotas: /, /[variant], /privacidade, /termos, ícone, robots, sitemap
  campaigns/
    types.ts            formato de uma campanha
    index.ts            campanha ativa
    natal/              textos, planos, ângulos, galeria e catálogo do Natal
  components/
    sections/           uma seção da página por arquivo
    PlanButton.tsx      botão de compra (InitiateCheckout e UTMs)
    TrackingScripts.tsx Meta Pixel, GA4 e UTMify
  config/               site, checkout e rastreamento
  lib/                  catálogo de riscos e funções de rastreamento
scripts/extract-assets.py
```
