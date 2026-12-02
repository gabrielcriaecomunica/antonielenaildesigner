export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  duration: string;
  price: string;
  image: string;
  imageAlt: string;
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  service: string;
  aspect: "3/4" | "4/5";
  colSpanDesktop: string;
  offsetDesktop: string;
}

export interface PillarItem {
  number: string;
  title: string;
  description: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  client: string;
  service: string;
}

export interface CourseModule {
  number: string;
  title: string;
  lessons: string;
  description: string;
  image: string;
  imageAlt: string;
  isBonus?: boolean;
}

export interface FaqItem {
  question: string;
  answer: string;
}

/**
 * ============================================================================
 * CONFIGURAÇÕES GERAIS E CONTATO — EDITE AQUI OS DADOS DO STUDIO
 * ============================================================================
 */
export const SITE_CONFIG = {
  brandName: "Antoniele Santos Beauty Studio",
  shortName: "Antoniele Santos",
  siteUrl: "https://antonielenaildesigner.vercel.app",
  instagramHandle: "@neli.naildesigner",
  instagramUrl: "https://instagram.com/neli.naildesigner",
  /** Apenas dígitos com código do país (55) + DDD + número */
  whatsappNumber: "5511999999999",
  whatsappDisplay: "(11) 99999-9999",
  whatsappStudioMessage:
    "Olá, Antoniele. Gostaria de consultar os horários disponíveis para atendimento no studio.",
  whatsappCourseMessage:
    "Olá, Antoniele. Quero tirar uma dúvida sobre a inscrição no curso Manicure Perfeita.",
  address: {
    street: "Rua Exemplo Editorial, 148 — Sala 04",
    neighborhood: "Jardins",
    city: "São Paulo",
    state: "SP",
    zip: "01400-000",
    hours: "Terça a sexta, das 9h às 19h · Sábado, das 9h às 16h",
    mapsUrl: "https://maps.google.com/?q=Jardins,+Sao+Paulo,+SP",
  },
  seo: {
    studioTitle: "Antoniele Santos Beauty Studio · Nail Designer",
    studioDescription:
      "Alongamento em gel, alinhamento de lâmina e esmaltação em gel com acabamento limpo e biossegurança rigorosa.",
    courseTitle: "Curso Manicure Perfeita · Antoniele Santos",
    courseDescription:
      "Formação online para manicures que buscam preparo preciso, alinhamento limpo e acabamento duradouro.",
  },
};

export function buildWhatsAppUrl(customMessage?: string): string {
  const message = encodeURIComponent(
    customMessage ?? SITE_CONFIG.whatsappStudioMessage
  );
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${message}`;
}

/**
 * ============================================================================
 * PÁGINA 1 — STUDIO (/)
 * ============================================================================
 */
export const STUDIO_CONTENT = {
  hero: {
    label: "NAIL DESIGNER",
    titleBefore: "Unhas que ",
    titleItalic: "falam",
    titleAfter: " por você.",
    subtitle:
      "Alongamento, alinhamento de lâmina e esmaltação em gel com acabamento de ateliê.",
    primaryCta: "Agendar horário",
    secondaryCta: "Ver trabalhos",
    image: "/images/hero-alongamento-nude.jpg",
    imageAlt: "Close mão, alongamento nude, luz natural lateral",
    imageCaption: "Alongamento em gel · tom nude",
  },

  manifesto: {
    label: "FILOSOFIA DO ATELIÊ",
    text: "Cada atendimento respeita o ritmo da sua mão. Trabalhamos com tempo reservado, esterilização hospitalar em autoclave e técnica fina para que a unha cresça leve, firme e sem aspecto artificial até a próxima manutenção.",
  },

  services: {
    label: "MENU DE SERVIÇOS",
    titlePrefix: "Especialidade em ",
    titleItalic: "mãos e pés",
    items: [
      {
        number: "01",
        title: "Alongamento",
        description:
          "Extensão sob medida com curvatura natural, espessura fina e resistência para o dia a dia.",
        duration: "2h30",
        price: "a partir de R$ —",
        image: "/images/servico-alongamento.jpg",
        imageAlt: "Alongamento em gel, formato amendoado, fundo linho",
      },
      {
        number: "02",
        title: "Alinhamento de lâmina",
        description:
          "Nivelamento estrutural sobre a própria unha para corrigir ondulações e proteger contra quebras.",
        duration: "1h45",
        price: "a partir de R$ —",
        image: "/images/servico-alinhamento.jpg",
        imageAlt: "Alinhamento de lâmina, brilho natural, luz lateral",
      },
      {
        number: "03",
        title: "Esmaltação em gel",
        description:
          "Cutilagem cuidadosa e cor aplicada próxima à área da cutícula, com brilho contínuo por semanas.",
        duration: "1h30",
        price: "a partir de R$ —",
        image: "/images/servico-esmaltacao-gel.jpg",
        imageAlt: "Esmaltação em gel, tom off-white, cutícula limpa",
      },
      {
        number: "04",
        title: "Manicure e pedicure em gel",
        description:
          "Atendimento completo para mãos e pés com foco em limpeza precisa e durabilidade prolongada.",
        duration: "2h30",
        price: "a partir de R$ —",
        image: "/images/servico-manicure-pedicure-gel.jpg",
        imageAlt: "Manicure e pedicure em gel, tecido cru, luz suave",
      },
      {
        number: "05",
        title: "Manicure e pedicure tradicional",
        description:
          "Cuidado clássico com remoção segura, hidratação e esmaltação tradicional de acabamento limpo.",
        duration: "1h30",
        price: "a partir de R$ —",
        image: "/images/servico-tradicional.jpg",
        imageAlt: "Manicure tradicional, acabamento limpo, mármore claro",
      },
    ] satisfies ServiceItem[],
    otherServicesNote:
      "Também no studio: design de sobrancelhas, brow lamination, lash lifting, extensão de cílios e depilação facial.",
  },

  gallery: {
    label: "GALERIA SELECIONADA",
    statementPrefix: "Proporção fina, cutícula ",
    statementItalic: "limpa",
    statementSuffix: " e brilho sem excesso.",
    instagramCta: "Ver mais no Instagram @neli.naildesigner",
    items: [
      {
        id: "g1",
        src: "/images/galeria-01-francesinha-delicada.jpg",
        alt: "Francesinha fina em gel, luz natural da manhã",
        caption: "Francesinha fina em gel",
        service: "Esmaltação em gel",
        aspect: "3/4",
        colSpanDesktop: "md:col-span-5",
        offsetDesktop: "md:mt-0",
      },
      {
        id: "g2",
        src: "/images/galeria-02-alongamento-leitoso.jpg",
        alt: "Alongamento leitoso curto, mão apoiada em linho",
        caption: "Alongamento leitoso curto",
        service: "Alongamento",
        aspect: "4/5",
        colSpanDesktop: "md:col-span-4 md:col-start-7",
        offsetDesktop: "md:mt-20",
      },
      {
        id: "g3",
        src: "/images/galeria-03-cuticula-macro.jpg",
        alt: "Macro cutícula limpa e nivelamento de lâmina",
        caption: "Nivelamento sobre lâmina natural",
        service: "Alinhamento de lâmina",
        aspect: "4/5",
        colSpanDesktop: "md:col-span-4 md:col-start-2",
        offsetDesktop: "md:mt-16",
      },
      {
        id: "g4",
        src: "/images/galeria-04-nude-classico.jpg",
        alt: "Esmaltação em gel nude quente, formato quadrado suave",
        caption: "Nude quente em formato quadrado suave",
        service: "Esmaltação em gel",
        aspect: "3/4",
        colSpanDesktop: "md:col-span-5 md:col-start-8",
        offsetDesktop: "md:-mt-8",
      },
      {
        id: "g5",
        src: "/images/galeria-05-brilho-natural.jpg",
        alt: "Banho de gel transparente, reflexo de janela",
        caption: "Acabamento transparente de alto brilho",
        service: "Alinhamento de lâmina",
        aspect: "4/5",
        colSpanDesktop: "md:col-span-4",
        offsetDesktop: "md:mt-12",
      },
      {
        id: "g6",
        src: "/images/galeria-06-pedicure-nude.jpg",
        alt: "Pedicure em gel tom areia sobre pedra clara",
        caption: "Pedicure em gel tom areia",
        service: "Manicure e pedicure em gel",
        aspect: "3/4",
        colSpanDesktop: "md:col-span-3 md:col-start-6",
        offsetDesktop: "md:mt-28",
      },
      {
        id: "g7",
        src: "/images/galeria-07-amendoado-curto.jpg",
        alt: "Alongamento amendoado curto, tom porcelana",
        caption: "Formato amendoado em tom porcelana",
        service: "Alongamento",
        aspect: "4/5",
        colSpanDesktop: "md:col-span-4 md:col-start-9",
        offsetDesktop: "md:mt-6",
      },
      {
        id: "g8",
        src: "/images/galeria-08-detalhe-mao.jpg",
        alt: "Detalhe lateral de curvatura e espessura fina",
        caption: "Curvatura lateral e borda fina",
        service: "Alongamento",
        aspect: "4/5",
        colSpanDesktop: "md:col-span-4 md:col-start-2",
        offsetDesktop: "md:mt-10",
      },
      {
        id: "g9",
        src: "/images/galeria-09-acabamento-atelier.jpg",
        alt: "Mãos em repouso sobre tecido cru, luz difusa",
        caption: "Cutilagem limpa e hidratação final",
        service: "Manicure tradicional",
        aspect: "3/4",
        colSpanDesktop: "md:col-span-3 md:col-start-7",
        offsetDesktop: "md:mt-24",
      },
      {
        id: "g10",
        src: "/images/galeria-10-vermelho-espresso.jpg",
        alt: "Esmaltação em gel marrom cacau, alto brilho",
        caption: "Tom cacau profundo em gel",
        service: "Esmaltação em gel",
        aspect: "4/5",
        colSpanDesktop: "md:col-span-3 md:col-start-10",
        offsetDesktop: "md:mt-0",
      },
    ] satisfies GalleryItem[],
  },

  pillars: {
    label: "POR QUE A ANTONIELE",
    titlePrefix: "Critério técnico em ",
    titleItalic: "cada etapa",
    items: [
      {
        number: "01",
        title: "Biossegurança de verdade",
        description:
          "Todos os alicates, espátulas e brocas passam por lavagem enzimática, embalagem individual e esterilização completa em autoclave antes de cada cliente.",
      },
      {
        number: "02",
        title: "Durabilidade",
        description:
          "Preparo químico e mecânico equilibrado para que a estrutura permaneça intacta, sem descolamentos, com manutenção apenas a cada 3 ou 4 semanas.",
      },
      {
        number: "03",
        title: "Formato pensado para a sua mão",
        description:
          "Comprimento e curvatura desenhados conforme a proporção dos seus dedos e sua rotina, evitando espessura excessiva ou aspecto artificial.",
      },
    ] satisfies PillarItem[],
  },

  testimonials: {
    label: "CLIENTES DO STUDIO",
    /** Substitua pelos relatos reais das clientes quando desejar */
    note: "Depoimentos ilustrativos para substituição",
    items: [
      {
        id: "t1",
        quote:
          "É a primeira vez que passo três semanas com esmaltação em gel sem nenhuma pontinha levantada. A cutícula continua limpa e o crescimento quase não aparece.",
        client: "Mariana Albuquerque",
        service: "Alinhamento de lâmina",
      },
      {
        id: "t2",
        quote:
          "Eu tinha receio de fazer alongamento e ficar grosso. A Antoniele acertou o tamanho na medida da minha mão e todo mundo acha que é minha unha natural.",
        client: "Camila Ferreira",
        service: "Alongamento em gel",
      },
      {
        id: "t3",
        quote:
          "O cuidado com os materiais embalados na hora e a calma do atendimento fazem diferença. Saio sempre com a sensação de trabalho feito sem pressa.",
        client: "Renata Moraes",
        service: "Manicure e pedicure em gel",
      },
      {
        id: "t4",
        quote:
          "Depois de meses com as unhas quebrando, o alinhamento devolveu firmeza sem precisar alongar. O acabamento próximo à cutícula é impecável.",
        client: "Beatriz Nogueira",
        service: "Alinhamento de lâmina",
      },
    ] satisfies TestimonialItem[],
  },

  courseBanner: {
    label: "FORMAÇÃO ONLINE",
    titlePrefix: "Aprenda o método. ",
    titleItalic: "Curso Manicure Perfeita.",
    description:
      "Do preparo da lâmina ao acabamento final e fotografia: toda a técnica do studio organizada em aulas objetivas para você atender com segurança.",
    cta: "Conhecer o curso",
  },

  contact: {
    label: "AGENDAMENTO E STUDIO",
    titlePrefix: "Reserve seu ",
    titleItalic: "horário",
    description:
      "Os atendimentos são realizados exclusivamente com hora marcada pelo WhatsApp, para garantir tempo calmo e dedicação individual.",
    cta: "Agendar pelo WhatsApp",
  },
};

/**
 * ============================================================================
 * PÁGINA 2 — CURSO MANICURE PERFEITA (/curso)
 * ============================================================================
 */
export const COURSE_CONTENT = {
  checkoutUrl: buildWhatsAppUrl(SITE_CONFIG.whatsappCourseMessage),

  hero: {
    label: "CURSO ONLINE",
    titleBefore: "Manicure ",
    titleItalic: "Perfeita",
    subtitle:
      "O método da Antoniele, do preparo ao acabamento, para você entregar unhas impecáveis com segurança.",
    cta: "Quero me inscrever",
    secondaryCta: "Ver módulos do curso",
    image: "/images/curso-hero-antoniele.jpg",
    imageAlt: "Retrato editorial da Antoniele trabalhando em mesa limpa",
    imageCaption: "Antoniele Santos · Técnica em mesa",
  },

  audience: {
    label: "PARA QUEM É",
    titlePrefix: "Feito para quem busca ",
    titleItalic: "precisão",
    columns: [
      {
        number: "01",
        title: "Para você que está começando",
        points: [
          "Quer aprender uma base sólida desde o primeiro dia, sem vícios de técnica.",
          "Precisa entender materiais, brocas e preparo seguro antes de atender suas primeiras clientes.",
          "Busca um passo a passo direto para fazer cutilagem limpa e esmaltação sem escorrer.",
        ],
      },
      {
        number: "02",
        title: "Para você que já atende e quer mais precisão",
        points: [
          "Sente que o acabamento próximo à cutícula ainda pode ficar mais limpo e uniforme.",
          "Quer reduzir descolamentos precoces e aumentar o intervalo entre manutenções.",
          "Deseja padronizar a qualidade das fotos para atrair clientes que valorizam o trabalho manual.",
        ],
      },
    ],
  },

  modules: {
    label: "CONTEÚDO PROGRAMÁTICO",
    titlePrefix: "O que você vai ",
    titleItalic: "aprender",
    items: [
      {
        number: "00",
        title: "Boas-vindas",
        lessons: "3 aulas",
        description:
          "Apresentação da metodologia do curso, organização da rotina de estudos e orientações para aproveitar cada módulo na bancada.",
        image: "/images/curso-modulo-00-boas-vindas.jpg",
        imageAlt: "Visão geral da bancada organizada do studio",
      },
      {
        number: "01",
        title: "Materiais e resumo sobre biossegurança",
        lessons: "5 aulas",
        description:
          "Lista enxuta de produtos e instrumentais que realmente funcionam, além do protocolo completo de higienização, esterilização e descarte seguro.",
        image: "/images/curso-modulo-01-biosseguranca.jpg",
        imageAlt: "Instrumentais higienizados em envelope de autoclave",
      },
      {
        number: "02",
        title: "Preparação",
        lessons: "6 aulas",
        description:
          "Leitura da lâmina natural, afastamento e limpeza da área da cutícula sem agressão, e controle de oleosidade para evitar infiltrações.",
        image: "/images/curso-modulo-02-preparacao.jpg",
        imageAlt: "Preparo de cutícula e limpeza da lâmina em macro",
      },
      {
        number: "03",
        title: "Aplicação: alinhamento",
        lessons: "6 aulas",
        description:
          "Controle de produto, criação do ápice na medida certa e nivelamento uniforme para corrigir imperfeições sem deixar a unha pesada.",
        image: "/images/curso-modulo-03-alinhamento.jpg",
        imageAlt: "Aplicação e ponto de tensão no alinhamento de lâmina",
      },
      {
        number: "04",
        title: "Esmaltação em gel",
        lessons: "5 aulas",
        description:
          "Técnica de aproximação com pincel fino, camadas niveladas sem marcas e aplicação uniforme de cores claras, nudes e tons escuros.",
        image: "/images/curso-modulo-04-esmaltacao.jpg",
        imageAlt: "Esmaltação próxima à área da cutícula sem escorrer",
      },
      {
        number: "05",
        title: "Acabamento",
        lessons: "4 aulas",
        description:
          "Lixamento técnico de simetria, vedação correta da borda livre, ponto de luz contínuo e cuidados finais para fotografar na hora.",
        image: "/images/curso-modulo-05-acabamento.jpg",
        imageAlt: "Lixamento técnico de simetria e selamento final",
      },
      {
        number: "Bônus",
        title: "Estilo de fotografia",
        lessons: "3 aulas",
        description:
          "Como posicionar a mão, aproveitar a luz natural lateral da janela e editar com sobriedade usando apenas o celular para valorizar o acabamento.",
        image: "/images/curso-modulo-bonus-fotografia.jpg",
        imageAlt: "Composição de foto de mão com luz lateral de janela",
        isBonus: true,
      },
    ] satisfies CourseModule[],
  },

  teacher: {
    label: "SOBRE A PROFESSORA",
    titlePrefix: "Antoniele ",
    titleItalic: "Santos",
    image: "/images/curso-professora-antoniele.jpg",
    imageAlt: "Retrato de Antoniele Santos, luz natural, fundo neutro",
    imageCaption: "Fundadora do Antoniele Santos Beauty Studio",
    paragraphs: [
      "À frente do Antoniele Santos Beauty Studio, Antoniele construiu sua agenda priorizando o que raramente se ensina com calma: respeito à saúde da lâmina natural, limpeza minuciosa e proporção fiel a cada mão.",
      "Depois de anos refinando processos em mesa de atendimento real e respondendo dúvidas de colegas sobre preparo e alinhamento, reuniu seu método completo em aulas claras, gravadas em câmera macro para mostrar cada ângulo de pincel e broca.",
    ],
  },

  results: {
    label: "RESULTADOS DE ALUNAS",
    titlePrefix: "Antes e ",
    titleItalic: "depois",
    description:
      "Deslize o marcador central para comparar a evolução na limpeza da cutícula, nivelamento da lâmina e alinhamento do brilho.",
    beforeImage: "/images/curso-resultado-antes.jpg",
    beforeAlt: "Antes: lâmina sem alinhamento e cutícula ressecada",
    beforeLabel: "Antes",
    afterImage: "/images/curso-resultado-depois.jpg",
    afterAlt: "Depois: técnica aplicada por aluna, acabamento limpo",
    afterLabel: "Depois do método",
  },

  pricing: {
    label: "INSCRIÇÃO",
    titlePrefix: "Investimento no ",
    titleItalic: "curso",
    courseName: "Curso Manicure Perfeita",
    /** Substitua pelo valor real do curso */
    installmentLabel: "12x de R$ —",
    cashPriceLabel: "ou R$ — à vista",
    cta: "Garantir minha vaga",
    includes: [
      "Acesso completo aos módulos 00 ao 05 em alta definição",
      "Módulo Bônus: Estilo de fotografia para nail designers",
      "Acesso por 1 ano para assistir no seu ritmo",
      "Certificado digital de conclusão assinado por Antoniele Santos",
      "Espaço de dúvidas direto na plataforma de alunas",
      "Atualizações de aulas incluídas durante o período de acesso",
    ],
  },

  faq: {
    label: "DÚVIDAS FREQUENTES",
    titlePrefix: "Perguntas ",
    titleItalic: "comuns",
    items: [
      {
        question: "Por quanto tempo terei acesso às aulas?",
        answer:
          "Você terá acesso integral durante 12 meses a partir da confirmação da inscrição, podendo rever cada módulo quantas vezes precisar pelo celular, tablet ou computador.",
      },
      {
        question: "Qual é a duração total do curso?",
        answer:
          "As aulas são diretas e divididas por etapa, somando cerca de — horas de conteúdo prático em câmera macro para facilitar a aplicação imediata em mesa.",
      },
      {
        question: "Preciso já ter todos os materiais antes de começar?",
        answer:
          "Não. Logo no Módulo 01 você recebe a lista comentada do que realmente vale o investimento para não comprar produtos desnecessários antes de praticar.",
      },
      {
        question: "O curso emite certificado de conclusão?",
        answer:
          "Sim. Ao concluir todas as aulas na plataforma, seu certificado digital em nome completo é liberado automaticamente para download.",
      },
      {
        question: "Como funciona o suporte para dúvidas?",
        answer:
          "Você pode deixar suas perguntas abaixo de cada aula diretamente na área de alunas, com acompanhamento da equipe e da Antoniele.",
      },
      {
        question: "Quais são as formas de pagamento?",
        answer:
          "Você pode pagar no cartão de crédito em até 12 parcelas, no PIX à vista ou por boleto bancário, com liberação imediata para cartão e PIX.",
      },
    ] satisfies FaqItem[],
  },

  finalCta: {
    label: "PRÓXIMA TURMA ABERTA",
    titlePrefix: "Comece hoje a refinar ",
    titleItalic: "cada detalhe",
    description:
      "Entre para o Curso Manicure Perfeita e leve a precisão do acabamento de ateliê para a sua mesa de atendimento.",
    cta: "Quero me inscrever",
  },
};
