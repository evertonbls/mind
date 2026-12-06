import type { Campaign, Img, Variant } from "../types";

const I = "/img/natal";
const page = (name: string, alt: string, w = 560, h = 792): Img => ({ src: `${I}/${name}.webp`, alt, w, h });

/*
 * ÂNGULOS DE ANÚNCIO (testes A/B)
 * Cada item vira uma página estática com a mesma oferta:
 *   /            -> defaultVariant
 *   /renda       /praticidade       /presentes       /decoracao
 * Use a URL do ângulo no anúncio correspondente do Meta Ads.
 * heroImages: códigos dos estudos de acabamento mostrados no topo (ver public/img/natal/acabamento-*.webp).
 */
const defaultVariant: Variant = {
  slug: "",
  label: "Padrão",
  headline: "Ainda dá tempo de bordar, presentear e ganhar uma renda extra neste Natal!",
  subheadline:
    "Tenha acesso a até 250 riscos natalinos organizados e prontos para imprimir. Crie peças encantadoras para decorar sua casa, presentear quem você ama ou vender suas próprias criações.",
  heroImages: ["113", "205", "154"],
};

const variants: Variant[] = [
  {
    slug: "renda",
    label: "Renda extra",
    headline: "Ainda dá tempo de ganhar uma renda extra neste Natal com bordados feitos por você.",
    subheadline:
      "Até 250 riscos natalinos prontos para imprimir e um guia para calcular preços e organizar encomendas. Escolha, borde e ofereça suas peças.",
    heroImages: ["113", "146", "182"],
  },
  {
    slug: "praticidade",
    label: "Praticidade",
    headline: "Pare de perder horas procurando riscos de Natal na internet.",
    subheadline:
      "Até 250 riscos natalinos reunidos em PDFs organizados por categoria, com índice visual. É só escolher, imprimir e começar a bordar.",
    heroImages: ["205", "113", "159"],
  },
  {
    slug: "presentes",
    label: "Presentes afetivos",
    headline: "Neste Natal, presenteie com algo feito pelas suas próprias mãos.",
    subheadline:
      "Até 250 riscos natalinos para transformar tecidos simples em presentes únicos, com etiquetas prontas para imprimir e personalizar.",
    heroImages: ["182", "209", "186"],
  },
  {
    slug: "decoracao",
    label: "Decoração",
    headline: "Já imaginou sua mesa de Natal decorada com bordados feitos por você?",
    subheadline:
      "Até 250 riscos natalinos para guardanapos, toalhas, panos de prato e bastidores. Imprima, borde e deixe sua casa com o seu carinho.",
    heroImages: ["154", "136", "205"],
  },
];

export const natal: Campaign = {
  id: "natal",
  productName: "Natal Bordado",
  seo: {
    title: "Natal Bordado | Fio de Carinho",
    description:
      "Até 250 riscos natalinos para bordado manual, organizados e prontos para imprimir. Borde para vender, presentear e decorar. A partir de R$ 10,00, acesso imediato.",
    ogImage: "/og-natal.jpg",
  },
  season: { name: "Natal", month: 12, day: 25, label: "o Natal" },
  defaultVariant,
  variants,

  hero: {
    cta: "Quero começar a bordar",
    priceFrom: "A partir de R$ 10,00",
    access: "Produto digital em PDF. Acesso imediato após a confirmação do pagamento.",
    facts: ["250 riscos natalinos", "Índices visuais", "Prontos para imprimir em A4"],
    mockup: page("capa-principal", "Capa do material Natal Bordado, da Fio de Carinho", 720, 1018),
    note: "Bastidores: estudos ilustrados do guia de inspiração, não são fotos de bordados.",
  },

  demo: {
    title: "Veja o que você pode criar neste Natal",
    intro: "À esquerda, o risco como ele vem no PDF. À direita, um estudo ilustrado de acabamento do guia que acompanha o Plano Completo.",
    items: [
      { title: "Panos de prato", text: "Café de Natal, da coleção Natal na cozinha.", code: "113" },
      { title: "Guardanapos", text: "Guardanapo de festa, da coleção Mesa posta e botânica.", code: "146" },
      { title: "Toalhas de mesa", text: "Guirlanda delicada, para centro de mesa ou toalha.", code: "154" },
      { title: "Bastidores decorativos", text: "Feliz Natal clássico, da coleção Frases e molduras.", code: "205" },
      { title: "Presentes personalizados", text: "Presentes sob a árvore, da coleção Presentes e enfeites.", code: "182" },
      { title: "Lembrancinhas", text: "Enfeites de família, da coleção Presentes e enfeites.", code: "186" },
    ],
    note: "Os estudos coloridos são ilustrações de referência, não fotografias de peças bordadas por clientes.",
  },

  pain: {
    title: "Chega de perder horas procurando riscos de bordado na internet",
    text:
      "Você não precisa mais salvar dezenas de imagens, procurar desenhos em sites diferentes ou perder tempo tentando encontrar a inspiração perfeita. Reunimos uma coleção especial de riscos natalinos para você escolher, imprimir e começar a bordar.",
    points: [
      { title: "Índice visual por categoria", text: "Você escolhe pelo desenho, sem abrir página por página." },
      { title: "Um risco por página A4", text: "Cada desenho tem código, nome e medida aproximada." },
      { title: "Tamanho real, com régua de 5 cm", text: "Para conferir se a impressão saiu na escala certa." },
      { title: "Só o contorno, em linha preta", text: "Fácil de transferir para o tecido." },
    ],
    images: [
      page("indice-volume-1", "Página de índice visual do Volume 1, categoria Papai Noel e duendes", 640, 905),
      page("indice-volume-2", "Página de índice visual colorido do Volume 2, coleção Natal na cozinha", 640, 905),
    ],
  },

  transformation: {
    title: "Um Natal ainda mais especial, feito pelas suas próprias mãos",
    pillars: [
      {
        title: "Para vender",
        text: "Crie peças natalinas para oferecer às suas clientes e aproveitar as encomendas de fim de ano.",
        image: "131",
        code: "131",
      },
      {
        title: "Para presentear",
        text: "Transforme tecidos simples em presentes únicos, personalizados e cheios de carinho.",
        image: "192",
        code: "192",
      },
      {
        title: "Para decorar",
        text: "Deixe sua casa e sua mesa de Natal ainda mais especiais com bordados feitos por você.",
        image: "136",
        code: "136",
      },
    ],
  },

  collections: {
    title: "Conheça as coleções",
    intro: "Uma amostra dos riscos do material. Toque em uma coleção para ver alguns modelos.",
    stats: [
      { value: "250", label: "riscos natalinos" },
      { value: "20", label: "categorias e coleções" },
      { value: "+12", label: "riscos de Ano-Novo no Completo" },
    ],
  },

  how: {
    title: "Como funciona",
    steps: [
      { title: "Escolha seu risco favorito", text: "Abra o índice visual, toque no desenho e vá direto para a página dele." },
      { title: "Imprima e transfira para o tecido", text: "Imprima em A4, tamanho real. Copie o contorno com mesa de luz ou papel de transferência." },
      { title: "Borde e transforme em uma peça especial", text: "Siga o contorno com os pontos que preferir e finalize sua peça." },
    ],
    digitalNote: "Produto 100% digital. Você recebe os arquivos em PDF; nenhum material físico é enviado.",
  },

  bonus: {
    title: "Além dos riscos, você recebe materiais para aproveitar ainda mais o Natal",
    items: [
      {
        tag: "Bônus 1",
        title: "Guia de cores e pontos",
        text: "Quatro paletas natalinas e o passo a passo de cinco pontos essenciais: atrás, haste, cheio, nó francês e margarida.",
        images: [page("capa-guia", "Capa do Guia de bordado"), page("paletas", "Página Quatro paletas do guia", 640, 905)],
      },
      {
        tag: "Bônus 2",
        title: "Guia de inspiração",
        text: "Estudos ilustrados de acabamento para cada coleção, para ajudar na escolha de cores e na finalização.",
        images: [
          { src: `${I}/acabamento-159.webp`, alt: "Estudo de acabamento Luz de Belém", w: 516, h: 440 },
          { src: `${I}/acabamento-209.webp`, alt: "Estudo de acabamento Paz e amor", w: 516, h: 440 },
        ],
      },
      {
        tag: "Bônus 3",
        title: "Manual de precificação e encomendas",
        text: "Como calcular custos e preço, montar opções de venda, organizar pedidos e divulgar suas peças.",
        images: [page("capa-precificacao", "Capa do guia Bordar e vender")],
      },
      {
        tag: "Bônus 4",
        title: "Etiquetas natalinas",
        text: "Oito etiquetas prontas para imprimir, recortar e usar nos seus presentes e encomendas.",
        images: [page("etiquetas", "Folha de etiquetas de Natal para imprimir", 720, 1018)],
      },
      {
        tag: "Bônus 5",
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
  testimonials: { title: "Quem já borda com a Fio de Carinho", items: [] },

  offer: {
    title: "Escolha sua coleção e comece a bordar hoje mesmo",
    intro: "Pagamento único. Você escolhe o plano e recebe os arquivos logo após a confirmação.",
    plans: [
      {
        id: "essencial",
        name: "Essencial",
        price: 10,
        checkoutEnv: "NEXT_PUBLIC_CHECKOUT_ESSENCIAL",
        checkoutUrl: "",
        cta: "Quero minha coleção",
        riscos: 112,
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
        price: 19.9,
        checkoutEnv: "NEXT_PUBLIC_CHECKOUT_COMPLETO",
        checkoutUrl: "",
        cta: "Quero o Natal Bordado Completo",
        riscos: 250,
        featured: true,
        badge: "Melhor custo-benefício",
        items: [
          "250 riscos natalinos",
          "Todas as coleções do produto",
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
    footnotes: [
      "Produto digital: os arquivos são entregues em PDF. Linhas, tecidos e outros materiais não estão inclusos.",
      "Sem mensalidade. Você paga uma vez.",
    ],
  },

  /* Ative somente com a política de reembolso definida pela marca e pela plataforma de checkout. */
  guarantee: { enabled: false, days: 7, text: "" },

  faq: {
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
        a: "O Essencial traz 112 riscos em 14 categorias. O Completo traz 250 riscos, todas as coleções, os guias, o manual de precificação, as etiquetas e 12 riscos de Ano-Novo.",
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
    title: "Faça deste Natal uma lembrança bordada com carinho",
    text: "Ainda dá tempo de criar presentes especiais, decorar sua casa e transformar seu talento em novas possibilidades.",
    cta: "Quero começar meu Natal Bordado",
  },

  stickyCta: "Ver planos",
};
