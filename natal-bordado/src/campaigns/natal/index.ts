import type { Campaign, Img, Variant } from "../types";

const I = "/img/natal";
const page = (name: string, alt: string, w = 560, h = 792): Img => ({ src: `${I}/${name}.webp`, alt, w, h });
const hoopImg = (code: string, alt: string): Img => ({ src: `${I}/acabamento-${code}.webp`, alt, w: 516, h: 440 });

/*
 * ÂNGULOS DE ANÚNCIO (testes A/B)
 * Cada item vira uma página estática com a mesma oferta:
 *   /            -> defaultVariant
 *   /renda       /praticidade       /presentes       /decoracao
 * Use a URL do ângulo no anúncio correspondente do Meta Ads.
 * No título, [texto] fica em vinho e {texto} fica em verde.
 */
const defaultVariant: Variant = {
  slug: "",
  label: "Padrão",
  eyebrow: "Riscos para bordado manual, prontos para imprimir",
  headline: "[250 riscos de Natal] prontos para bordar, {presentear e vender} [neste fim de ano]",
  subheadline:
    "Escolha o desenho pelo índice visual, imprima em A4 e comece hoje. Para panos de prato, toalhas, guardanapos, bastidores e lembrancinhas.",
};

const variants: Variant[] = [
  {
    slug: "renda",
    label: "Renda extra",
    eyebrow: "Para aproveitar as encomendas de fim de ano",
    headline: "[250 riscos de Natal] para bordar e {vender nas encomendas} de [fim de ano]",
    subheadline:
      "Riscos prontos para imprimir e um manual para calcular preço, montar opções de venda e organizar pedidos. Você escolhe, borda e oferece suas peças.",
  },
  {
    slug: "praticidade",
    label: "Praticidade",
    eyebrow: "Chega de procurar desenho na internet",
    headline: "[250 riscos de Natal] reunidos {em um só lugar}, com [índice visual]",
    subheadline:
      "Escolha pela miniatura, vá direto para a página do risco, imprima em A4 no tamanho certo e comece a bordar hoje.",
  },
  {
    slug: "presentes",
    label: "Presentes afetivos",
    eyebrow: "Para presentear quem você ama",
    headline: "[250 riscos de Natal] para bordar {presentes} feitos pelas [suas mãos]",
    subheadline:
      "Panos de prato, guardanapos, bastidores e lembrancinhas para a família e os amigos, com etiquetas prontas para imprimir e personalizar.",
  },
  {
    slug: "decoracao",
    label: "Decoração",
    eyebrow: "Para deixar a casa com o seu carinho",
    headline: "[250 riscos de Natal] para bordar a {decoração} da sua [casa e da sua mesa]",
    subheadline:
      "Guardanapos, toalhas, panos de prato e bastidores com desenhos natalinos. Imprima, borde e monte uma mesa de Natal com a sua cara.",
  },
];

export const natal: Campaign = {
  id: "natal",
  productName: "Natal Bordado",
  seo: {
    title: "Natal Bordado | 250 riscos de Natal | Fio de Carinho",
    description:
      "250 riscos de Natal para bordado manual, prontos para imprimir e organizados por índice visual. Borde para vender, presentear e decorar. A partir de R$ 10,00.",
    ogImage: "/og-natal.jpg",
  },
  season: {
    name: "Natal",
    month: 12,
    day: 25,
    label: "o Natal",
    fallback: "Riscos de Natal prontos para imprimir, com acesso imediato",
  },
  nav: [
    { label: "Acervo", href: "#acervo" },
    { label: "Como funciona", href: "#como-funciona" },
    { label: "Bônus", href: "#bonus" },
    { label: "Planos", href: "#oferta" },
  ],
  defaultVariant,
  variants,

  hero: {
    chips: [
      { icon: "grid", label: "250 riscos" },
      { icon: "book", label: "19 coleções" },
      { icon: "print", label: "Prontos para imprimir" },
      { icon: "clock", label: "Acesso imediato" },
    ],
    bonusLine: "12 riscos de Ano-Novo no Plano Completo",
    cta: "Quero começar a bordar",
    trust: ["Acesso imediato", "Material digital em PDF", "Pagamento único"],
    priceFrom: "A partir de R$ 10,00",
    sheets: [
      { label: "Papai Noel", code: "001" },
      { label: "Cozinha", code: "113" },
      { label: "Guirlandas", code: "017" },
      { label: "Presépio", code: "073" },
      { label: "Mesa posta", code: "136" },
      { label: "Frases", code: "081" },
    ],
    hoops: ["154", "205"],
    cover: page("capa-principal", "Capa do material Natal Bordado, da Fio de Carinho", 720, 1018),
    pill: "250 riscos prontos para bordar",
    seal: "+12 riscos de Ano-Novo",
    note: "Bastidores: estudos ilustrados do guia de inspiração, não são fotos de bordados.",
    strip: {
      title: "Um risco para cada peça de Natal",
      text: "Panos de prato, toalhas, guardanapos, bastidores, presentes e lembrancinhas.",
      codes: ["113", "146", "154", "205", "182", "186"],
    },
  },

  preview: {
    eyebrow: "Prévia do acervo",
    title: "Veja o que você pode [criar neste Natal]",
    intro:
      "Cada risco vem em linha preta no PDF, pronto para transferir. Os estudos coloridos do guia ajudam a escolher as cores e o acabamento.",
    items: [
      { code: "113", use: "Panos de prato" },
      { code: "146", use: "Guardanapos" },
      { code: "154", use: "Toalhas de mesa" },
      { code: "205", use: "Bastidores" },
      { code: "182", use: "Presentes" },
      { code: "186", use: "Lembrancinhas" },
      { code: "159", use: "Natal de fé" },
      { code: "136", use: "Mesa posta" },
      { code: "209", use: "Frases" },
    ],
    features: [
      { icon: "grid", title: "Acervo completo", text: "250 riscos em 19 coleções natalinas" },
      { icon: "print", title: "Prontos para usar", text: "Imprima, transfira e borde" },
      { icon: "heart", title: "Para todos os níveis", text: "Você não precisa saber desenhar" },
      { icon: "search", title: "Fácil de encontrar", text: "Índice visual em cada coleção" },
      { icon: "gift", title: "Crie e encante", text: "Peças para presentear ou vender" },
    ],
    pill: "250 riscos esperando pela sua próxima peça",
    cta: "Ver planos e preços",
    note: "Estudos coloridos: ilustrações de referência do guia, não fotos de peças bordadas por clientes.",
  },

  inside: {
    eyebrow: "Tudo organizado",
    title: "Chega de perder horas procurando [riscos de bordado] na internet",
    text:
      "Você não recebe imagens soltas. O Natal Bordado vem organizado em coleções, com índice visual, para você achar o risco certo em minutos.",
    windowTitle: "Natal Bordado",
    windowNote: "Prévia em baixa resolução. Os arquivos para impressão são liberados após a compra.",
    points: ["Índice visual por coleção", "Um risco por página A4", "Régua de 5 cm na página", "Contorno em linha preta"],
    cta: "250 riscos prontos para imprimir",
  },

  transformation: {
    eyebrow: "Feito por você",
    title: "Um Natal ainda mais especial, feito pelas [suas próprias mãos]",
    pillars: [
      {
        title: "Para vender",
        text: "Crie peças natalinas para oferecer às suas clientes e aproveitar as encomendas de fim de ano.",
        code: "131",
      },
      {
        title: "Para presentear",
        text: "Transforme tecidos simples em presentes únicos, personalizados e cheios de carinho.",
        code: "192",
      },
      {
        title: "Para decorar",
        text: "Deixe sua casa e sua mesa de Natal ainda mais especiais com bordados feitos por você.",
        code: "136",
      },
    ],
  },

  how: {
    eyebrow: "Do arquivo ao bastidor",
    title: "Como funciona, em [4 passos]",
    steps: [
      { icon: "book", title: "Escolha", text: "Abra o índice visual e toque no desenho." },
      { icon: "print", title: "Imprima", text: "Em A4, no tamanho real, a 100%." },
      { icon: "pencil", title: "Transfira", text: "Copie o contorno para o tecido." },
      { icon: "hoop", title: "Borde", text: "Siga o contorno e finalize sua peça." },
    ],
    barTitle: "Menos tempo procurando. Mais tempo bordando.",
    barText: "Todos os riscos organizados para você produzir com calma até o Natal.",
    barBadge: "250 riscos prontos para o seu Natal",
    digitalNote: "Produto 100% digital. Você recebe os arquivos em PDF; nenhum material físico é enviado.",
  },

  bonus: {
    eyebrow: "Materiais extras",
    title: "Além dos riscos, você recebe materiais para [aproveitar ainda mais] o Natal",
    intro: "Incluídos no Plano Completo.",
    cta: "Quero todos os bônus",
    items: [
      {
        tag: "No Completo",
        title: "Guia de cores e pontos",
        text: "Quatro paletas natalinas e o passo a passo de cinco pontos: atrás, haste, cheio, nó francês e margarida.",
        images: [page("capa-guia", "Capa do Guia de bordado"), page("paletas", "Página Quatro paletas do guia", 640, 905)],
      },
      {
        tag: "No Completo",
        title: "Guia de inspiração",
        text: "Estudos ilustrados de acabamento para cada coleção, para ajudar na escolha de cores e na finalização.",
        images: [hoopImg("159", "Estudo de acabamento Luz de Belém"), hoopImg("209", "Estudo de acabamento Paz e amor")],
      },
      {
        tag: "No Completo",
        title: "Manual de precificação e encomendas",
        text: "Como calcular custos e preço, montar opções de venda, organizar pedidos e divulgar suas peças.",
        images: [page("capa-precificacao", "Capa do guia Bordar e vender")],
      },
      {
        tag: "No Completo",
        title: "Etiquetas natalinas",
        text: "Oito etiquetas prontas para imprimir, recortar e usar nos seus presentes e encomendas.",
        images: [page("etiquetas", "Folha de etiquetas de Natal para imprimir", 720, 1018)],
      },
      {
        tag: "Bônus",
        title: "Especial de Ano-Novo",
        text: "12 riscos adicionais para continuar produzindo depois do Natal.",
        images: [page("capa-ano-novo", "Capa do Especial de Ano-Novo")],
      },
    ],
  },

  /*
   * PROVA SOCIAL: somente depoimentos reais, com autorização das clientes.
   * Enquanto a lista estiver vazia, a seção não aparece na página.
   * Exemplo: { image: { src: "/img/provas/maria.webp", alt: "Mensagem de cliente", w: 600, h: 900 }, name: "Maria", city: "Goiânia, GO" }
   */
  testimonials: { eyebrow: "Histórias reais", title: "Quem já borda com a Fio de Carinho", items: [] },

  offer: {
    eyebrow: "Escolha seu plano",
    title: "Escolha sua coleção e comece a bordar [hoje mesmo]",
    intro: "Pagamento único. Você escolhe o plano e recebe os arquivos logo após a confirmação.",
    plans: [
      {
        id: "essencial",
        name: "Essencial",
        tagline: "Para começar com o volume principal",
        price: 10,
        checkoutEnv: "NEXT_PUBLIC_CHECKOUT_ESSENCIAL",
        checkoutUrl: "https://pay.cakto.com.br/9z9swtc",
        cta: "Quero minha coleção",
        riscos: 112,
        covers: [page("capa-volume-1", "Capa do Volume 1, com 112 riscos")],
        items: [
          "112 riscos natalinos",
          "14 categorias",
          "Índice visual organizado",
          "PDF pronto para impressão",
          "Acesso imediato",
          "Acesso vitalício",
        ],
      },
      {
        id: "completo",
        name: "Completo",
        tagline: "Para quem quer o Natal completo",
        price: 19.9,
        checkoutEnv: "NEXT_PUBLIC_CHECKOUT_COMPLETO",
        checkoutUrl: "https://pay.cakto.com.br/38d4yud",
        cta: "Quero o Natal Bordado Completo",
        riscos: 250,
        featured: true,
        badge: "Melhor custo-benefício",
        covers: [
          page("capa-volume-1", "Capa do Volume 1"),
          page("capa-volume-2", "Capa do Volume 2"),
          page("capa-ano-novo", "Capa do Especial de Ano-Novo"),
          page("capa-guia", "Capa do Guia de bordado"),
          page("capa-precificacao", "Capa do guia Bordar e vender"),
        ],
        items: [
          "250 riscos natalinos",
          "Todas as 19 coleções",
          "Índices visuais",
          "Referências ilustradas e coloridas",
          "Guia de cores e pontos",
          "Guia de inspiração",
          "Manual de precificação e encomendas",
          "Etiquetas natalinas",
          "12 riscos especiais de Ano-Novo",
          "Acesso imediato",
          "Acesso vitalício",
        ],
      },
    ],
    upgrade: {
      title: "Por apenas R$ 9,90 a mais, leve [mais que o dobro] de riscos",
      detail: "+ guias, manual de precificação, etiquetas e 12 riscos de Ano-Novo",
    },
    footnotes: [
      "Produto digital: os arquivos são entregues em PDF. Linhas, tecidos e outros materiais não estão inclusos.",
      "Sem mensalidade. Você paga uma vez.",
    ],
  },

  /* Ative somente com a política de reembolso definida pela marca e pela plataforma de checkout. */
  guarantee: { enabled: false, days: 7, text: "" },

  faq: {
    eyebrow: "Tire suas dúvidas",
    title: "Perguntas frequentes",
    items: [
      { q: "O produto é físico ou digital?", a: "Digital. Você recebe arquivos em PDF. Nada é enviado pelo correio." },
      {
        q: "Como recebo os arquivos?",
        a: "Logo após a confirmação do pagamento, a plataforma de compra envia o acesso para o e-mail informado no checkout.",
      },
      {
        q: "Preciso saber bordar?",
        a: "Não precisa ser experiente. Os riscos trazem só o contorno e o Plano Completo inclui um guia com os pontos essenciais explicados passo a passo.",
      },
      {
        q: "Posso imprimir os riscos em casa?",
        a: "Sim. As páginas são em A4. Imprima em tamanho real (100%) e confira a régua de 5 cm que acompanha cada risco.",
      },
      {
        q: "Qual a diferença entre os dois planos?",
        a: "O Essencial traz 112 riscos em 14 categorias. O Completo traz 250 riscos em 19 coleções natalinas, os guias, o manual de precificação, as etiquetas e 12 riscos de Ano-Novo.",
      },
      {
        q: "Os riscos são para bordado manual?",
        a: "Sim. São contornos para bordado livre à mão. Não são matrizes de bordado eletrônico nem gráficos de ponto cruz.",
      },
      { q: "Preciso pagar mensalidade?", a: "Não. O pagamento é único e o acesso é vitalício." },
      {
        q: "Posso acessar pelo celular?",
        a: "Sim. Os PDFs abrem no celular, no tablet e no computador. Para imprimir, use uma impressora em casa ou em uma papelaria.",
      },
      {
        q: "Posso vender as peças que eu bordar?",
        a: "Sim. A coleção foi feita para você criar, presentear e vender as peças bordadas por você. A compra não inclui o direito de revender ou compartilhar os arquivos digitais.",
      },
      {
        q: "Os materiais de bordado estão inclusos?",
        a: "Não. O produto inclui apenas os arquivos digitais. Tecidos, linhas, agulhas e bastidores não fazem parte da compra.",
      },
    ],
  },

  finalCta: {
    eyebrow: "Ainda dá tempo",
    title: "Faça deste Natal uma lembrança bordada com carinho",
    text: "Escolha entre 112 ou 250 riscos natalinos e comece hoje a criar presentes, decorar sua casa e preparar suas encomendas.",
    cta: "Quero começar meu Natal Bordado",
  },

  stickyCta: "Ver planos",
};
