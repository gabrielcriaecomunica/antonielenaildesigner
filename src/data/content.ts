export interface ServiceItem {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  duration: string;
  price: string;
  image: string;
  imageAlt: string;
}

export interface ComplementaryServiceItem {
  number: string;
  title: string;
  description: string;
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  service: string;
  aspect: "3/4" | "4/5";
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
  topics: string[];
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
    "Olá, Antoniele. Quero fazer minha inscrição no curso Manicure Perfeita.",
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
    courseTitle: "Curso Manicure Perfeita",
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
 * PÁGINA 1 — STUDIO E SERVIÇOS (/)
 * ============================================================================
 */
export const STUDIO_CONTENT = {
  hero: {
    label: "BEAUTY STUDIO · NAIL DESIGN",
    titleBefore: "Unhas com ",
    titleItalic: "acabamento",
    titleAfter: " de ateliê.",
    subtitle:
      "Alongamento em gel, alinhamento de lâmina e esmaltação com preparo minucioso, biossegurança em autoclave e durabilidade real.",
    primaryCta: "Agendar horário",
    secondaryCta: "Ver serviços",
    image: "/images/hero-alongamento-nude.jpg",
    imageAlt:
      "Close macro de unhas curtas em gel tom porcelana leitoso, cutícula limpa e brilho natural",
    imageCaption: "Esmaltação leitosa · tom porcelana",
    highlights: [
      { label: "Biossegurança", value: "Esterilização em autoclave" },
      { label: "Durabilidade", value: "Manutenção a cada 3 a 4 semanas" },
      { label: "Atendimento", value: "Horário reservado sem pressa" },
    ],
  },

  services: {
    label: "SERVIÇOS DO STUDIO",
    titlePrefix: "Especialidades em ",
    titleItalic: "mãos e pés",
    subtitle:
      "Selecione um procedimento abaixo para ver a técnica aplicada, o tempo médio de mesa e agendar diretamente pelo WhatsApp.",
    items: [
      {
        number: "01",
        title: "Alongamento",
        subtitle: "Extensão sob medida em gel",
        description:
          "Construção com espessura fina, curvatura natural e resistência pensada para acompanhar a rotina sem aspecto pesado.",
        duration: "2h30",
        price: "Sob consulta",
        image: "/images/servico-alongamento.jpg",
        imageAlt: "Unhas em gel vermelho clássico, cutícula limpa com precisão",
      },
      {
        number: "02",
        title: "Alinhamento de lâmina",
        subtitle: "Nivelamento sobre a unha natural",
        description:
          "Estrutura leve aplicada diretamente sobre a sua unha para corrigir ondulações, fortalecer e evitar quebras no crescimento.",
        duration: "1h45",
        price: "Sob consulta",
        image: "/images/servico-alinhamento.jpg",
        imageAlt:
          "Alinhamento de lâmina em tom nude translúcido, brilho natural",
      },
      {
        number: "03",
        title: "Esmaltação em gel",
        subtitle: "Cor próxima à cutícula e alto brilho",
        description:
          "Cutilagem detalhada e aplicação uniforme de gel próximo à área da cutícula, mantendo brilho contínuo por semanas.",
        duration: "1h30",
        price: "Sob consulta",
        image: "/images/servico-esmaltacao-gel.jpg",
        imageAlt: "Esmaltação em gel tom cacau profundo, cutícula limpa",
      },
      {
        number: "04",
        title: "Manicure e pedicure em gel",
        subtitle: "Cuidado completo de mãos e pés",
        description:
          "Combinação de preparo limpo, nivelamento e esmaltação em gel para mãos e pés com acabamento uniforme.",
        duration: "2h30",
        price: "Sob consulta",
        image: "/images/galeria-01-porcelana-leitoso.jpg",
        imageAlt: "Acabamento limpo em gel tom porcelana leitoso",
      },
      {
        number: "05",
        title: "Manicure e pedicure tradicional",
        subtitle: "Cuidado clássico e hidratação",
        description:
          "Remoção cuidadosa, limpeza precisa de cutículas, hidratação e esmaltação tradicional com acabamento limpo.",
        duration: "1h30",
        price: "Sob consulta",
        image: "/images/galeria-02-alinhamento-natural.jpg",
        imageAlt: "Unhas naturais cuidadas e alinhadas com brilho suave",
      },
    ] satisfies ServiceItem[],
    otherServices: {
      label: "TAMBÉM NO STUDIO",
      titlePrefix: "Outros serviços no ",
      titleItalic: "atendimento",
      description:
        "Além das especialidades em unhas, o studio também oferece cuidados para sobrancelhas, cílios e rosto no mesmo espaço.",
      items: [
        {
          number: "01",
          title: "Design de sobrancelhas",
          description:
            "Mapeamento simétrico respeitando o desenho natural do rosto.",
        },
        {
          number: "02",
          title: "Brow lamination",
          description:
            "Alinhamento e fixação dos fios para volume natural e definido.",
        },
        {
          number: "03",
          title: "Lash lifting",
          description:
            "Curvatura e alongamento visual dos cílios naturais sem manutenção.",
        },
        {
          number: "04",
          title: "Extensão de cílios",
          description:
            "Aplicação fio a fio e volumes leves desenhados para o seu olhar.",
        },
        {
          number: "05",
          title: "Depilação facial",
          description:
            "Remoção cuidadosa para pele lisa e contorno facial uniforme.",
        },
      ] satisfies ComplementaryServiceItem[],
    },
  },

  essence: {
    label: "FILOSOFIA DO STUDIO",
    manifesto:
      "Cada atendimento respeita o ritmo e a anatomia da sua mão. Trabalhamos com tempo reservado, esterilização hospitalar em autoclave e técnica fina para que a unha cresça leve e firme até a próxima manutenção.",
    pillars: [
      {
        number: "01",
        title: "Biossegurança de verdade",
        description:
          "Alicates, espátulas e brocas passam por lavagem enzimática, embalagem individual e ciclo completo de autoclave antes de cada atendimento.",
      },
      {
        number: "02",
        title: "Durabilidade sem descolamento",
        description:
          "Preparo químico e mecânico equilibrado para manter a aderência intacta, com retorno programado apenas a cada 3 ou 4 semanas.",
      },
      {
        number: "03",
        title: "Formato para a sua mão",
        description:
          "Comprimento, ponto de tensão e simetria desenhados conforme a proporção natural dos dedos e a rotina de cada cliente.",
      },
    ] satisfies PillarItem[],
  },

  gallery: {
    label: "PORTFÓLIO RECENTE",
    titlePrefix: "Proporção fina, cutícula ",
    titleItalic: "limpa",
    titleSuffix: " e brilho controlado.",
    instagramCta: "Ver mais no Instagram @neli.naildesigner",
    items: [
      {
        id: "g1",
        src: "/images/galeria-01-porcelana-leitoso.jpg",
        alt: "Unhas curtas em gel tom porcelana leitoso, cutícula limpa",
        caption: "Tom porcelana leitoso",
        service: "Esmaltação em gel",
        aspect: "3/4",
      },
      {
        id: "g2",
        src: "/images/galeria-02-alinhamento-natural.jpg",
        alt: "Alinhamento de lâmina translúcido com acabamento natural",
        caption: "Nivelamento sobre lâmina natural",
        service: "Alinhamento de lâmina",
        aspect: "3/4",
      },
      {
        id: "g3",
        src: "/images/galeria-03-cacau-profundo.jpg",
        alt: "Esmaltação em gel marrom cacau em formato quadrado",
        caption: "Tom cacau profundo em gel",
        service: "Esmaltação em gel",
        aspect: "3/4",
      },
      {
        id: "g4",
        src: "/images/galeria-04-vermelho-classico.jpg",
        alt: "Cutilagem de precisão e esmaltação vermelho clássico",
        caption: "Vermelho clássico e cutícula limpa",
        service: "Alongamento",
        aspect: "3/4",
      },
      {
        id: "g5",
        src: "/images/galeria-05-cacau-detalhe.jpg",
        alt: "Detalhe de ponto de luz e cobertura uniforme em tom cacau",
        caption: "Ponto de luz e simetria",
        service: "Esmaltação em gel",
        aspect: "3/4",
      },
      {
        id: "g6",
        src: "/images/galeria-06-lavanda-suave.jpg",
        alt: "Esmaltação em gel tom lavanda suave em formato quadrado",
        caption: "Lavanda suave em formato quadrado",
        service: "Esmaltação em gel",
        aspect: "3/4",
      },
    ] satisfies GalleryItem[],
  },

  testimonials: {
    label: "DEPOIMENTOS",
    note: "Relatos ilustrativos",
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
    label: "FORMAÇÃO ONLINE PARA PROFISSIONAIS",
    titlePrefix: "Aprenda o método. ",
    titleItalic: "Curso Manicure Perfeita.",
    description:
      "Conheça a aba do curso com a grade completa de módulos, do preparo e biossegurança ao alinhamento, esmaltação em gel e fotografia.",
    cta: "Ver módulos do curso",
  },

  contact: {
    label: "AGENDAMENTO E STUDIO",
    titlePrefix: "Reserve seu ",
    titleItalic: "horário",
    description:
      "Os atendimentos acontecem com hora marcada via WhatsApp para garantir preparo cuidadoso e dedicação exclusiva durante toda a sessão.",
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
    label: "FORMAÇÃO ONLINE · ANTONIELE SANTOS",
    titleBefore: "Manicure ",
    titleItalic: "Perfeita",
    subtitle:
      "O método completo da Antoniele Santos — da biossegurança e preparo da lâmina ao alinhamento, esmaltação em gel e fotografia de acabamento.",
    cta: "Quero me inscrever",
    secondaryCta: "Ver grade de módulos",
    image: "/images/galeria-04-vermelho-classico.jpg",
    imageAlt:
      "Acabamento de precisão em manicure em gel vermelho clássico e tesoura de cutícula",
    imageCaption: "Técnica de precisão em mesa · Câmera macro",
    stats: [
      { label: "Estrutura", value: "6 módulos + bônus" },
      { label: "Carga prática", value: "32 aulas em macro" },
      { label: "Acesso", value: "12 meses ilimitado" },
      { label: "Conclusão", value: "Certificado digital" },
    ],
  },

  audience: {
    label: "PARA QUEM É A FORMAÇÃO",
    titlePrefix: "Pensado para quem busca ",
    titleItalic: "precisão",
    columns: [
      {
        number: "01",
        title: "Para quem está começando",
        points: [
          "Construir uma base técnica segura desde o início, sem vícios de lixamento ou cutilagem.",
          "Saber exatamente quais brocas, géis e alicates investir antes de atender as primeiras clientes.",
          "Seguir um roteiro claro de atendimento do preparo ao selamento final.",
        ],
      },
      {
        number: "02",
        title: "Para quem já atende em mesa",
        points: [
          "Deixar a área da cutícula limpa e uniforme, sem degraus ou escorrimento de esmalte.",
          "Eliminar descolamentos precoces e aumentar a retenção entre manutenções.",
          "Padronizar as fotos do portfólio com luz natural para valorizar o próprio trabalho.",
        ],
      },
    ],
  },

  modules: {
    label: "GRADE COMPLETA DO CURSO",
    titlePrefix: "Os módulos ",
    titleItalic: "passo a passo",
    subtitle:
      "Cada módulo foi gravado em ângulo aproximado para mostrar pressão de broca, controle de pincel e ponto de luz em tempo real.",
    items: [
      {
        number: "00",
        title: "Boas-vindas",
        lessons: "3 aulas",
        description:
          "Visão geral da metodologia do curso, organização da rotina de treino em casa e checklist de acompanhamento.",
        topics: [
          "Como aproveitar cada aula prática na bancada",
          "Mentalidade de acabamento de ateliê e postura em mesa",
          "Planejamento de treinos semanais para ganhar segurança",
        ],
        image: "/images/galeria-01-porcelana-leitoso.jpg",
        imageAlt: "Padrão de acabamento limpo do método Manicure Perfeita",
      },
      {
        number: "01",
        title: "Materiais e resumo sobre biossegurança",
        lessons: "5 aulas",
        description:
          "Seleção enxuta de produtos que realmente funcionam e protocolo completo de limpeza e esterilização para proteger você e sua cliente.",
        topics: [
          "Lista comentada de alicates, tesouras, brocas e pincéis",
          "Preparadores químicos e função de cada camada na lâmina",
          "Lavagem enzimática, embalagem individual e ciclo de autoclave",
        ],
        image: "/images/galeria-04-vermelho-classico.jpg",
        imageAlt: "Instrumentais de precisão e controle de cutícula limpa",
      },
      {
        number: "02",
        title: "Preparação",
        lessons: "6 aulas",
        description:
          "A etapa que define a durabilidade do procedimento: leitura correta da lâmina natural, limpeza sem agressão e controle de oleosidade.",
        topics: [
          "Identificação de tipos de lâmina e sensibilidade da pele",
          "Afastamento e limpeza profunda da área da cutícula",
          "Lixamento de aderência na granulação certa sem desgaste",
        ],
        image: "/images/curso-modulo-02-preparacao.jpg",
        imageAlt: "Preparo minucioso da área da cutícula em câmera macro",
      },
      {
        number: "03",
        title: "Aplicação: alinhamento",
        lessons: "6 aulas",
        description:
          "Controle preciso de base e gel para nivelar ondulações, estruturar o ponto de tensão e manter a borda fina.",
        topics: [
          "Dosagem correta de produto para evitar excesso nas laterais",
          "Construção de ápice equilibrado para unhas curtas e médias",
          "Nivelamento automático e correção de assimetrias da lâmina",
        ],
        image: "/images/curso-modulo-03-alinhamento.jpg",
        imageAlt: "Alinhamento translúcido sobre lâmina natural com brilho limpo",
      },
      {
        number: "04",
        title: "Esmaltação em gel",
        lessons: "5 aulas",
        description:
          "Aproximação limpa com pincel fino para que o crescimento demore a aparecer, sem manchas ou escorrimentos.",
        topics: [
          "Aproximação segura da cutícula com pincel liner",
          "Esmaltação leitosa e tons claros sem marcas de pincelada",
          "Cobertura uniforme em tons escuros (cacau e vermelho clássico)",
        ],
        image: "/images/curso-modulo-04-esmaltacao.jpg",
        imageAlt: "Esmaltação em gel marrom cacau próxima à área da cutícula",
      },
      {
        number: "05",
        title: "Acabamento",
        lessons: "4 aulas",
        description:
          "Lixamento técnico de simetria, vedação correta da borda livre e selamento espelhado que resiste às semanas de uso.",
        topics: [
          "Simetria de ponta quadrada, redonda e amendoada curta",
          "Remoção de excessos e acabamento inferior da borda",
          "Selamento com top coat e leitura do ponto de luz contínuo",
        ],
        image: "/images/curso-modulo-05-acabamento.jpg",
        imageAlt: "Reflexo de luz contínuo e acabamento espelhado em gel",
      },
      {
        number: "Bônus",
        title: "Estilo de fotografia",
        lessons: "3 aulas",
        description:
          "Como posicionar a mão, aproveitar a luz natural lateral e editar com sobriedade usando apenas o celular.",
        topics: [
          "Ângulos elegantes que valorizam unhas curtas e alongadas",
          "Aproveitamento de luz natural lateral sem reflexos duros",
          "Ajustes discretos no celular preservando o tom real da pele",
        ],
        image: "/images/curso-modulo-bonus-fotografia.jpg",
        imageAlt: "Enquadramento editorial de mão em luz lateral natural",
        isBonus: true,
      },
    ] satisfies CourseModule[],
  },

  teacher: {
    label: "A PROFESSORA",
    titlePrefix: "Antoniele ",
    titleItalic: "Santos",
    paragraphs: [
      "À frente do Antoniele Santos Beauty Studio, Antoniele construiu sua agenda priorizando o que raramente se ensina com calma: respeito à saúde da lâmina natural, limpeza minuciosa e proporção fiel a cada mão.",
      "Depois de anos refinando processos em mesa de atendimento real e respondendo dúvidas de colegas sobre preparo e alinhamento, organizou seu método completo em aulas diretas, gravadas em câmera macro para mostrar cada ângulo de pincel e broca.",
    ],
    showcaseImages: [
      {
        src: "/images/galeria-01-porcelana-leitoso.jpg",
        alt: "Acabamento porcelana leitoso executado por Antoniele Santos",
        caption: "Acabamento em gel tom porcelana",
      },
      {
        src: "/images/galeria-03-cacau-profundo.jpg",
        alt: "Esmaltação em gel marrom cacau executado por Antoniele Santos",
        caption: "Precisão de cobertura em tom cacau",
      },
    ],
  },

  pricing: {
    label: "MATRÍCULA",
    titlePrefix: "Investimento no ",
    titleItalic: "curso",
    courseName: "Curso Manicure Perfeita",
    installmentLabel: "12x de R$ —",
    cashPriceLabel: "ou R$ — à vista",
    cta: "Garantir minha vaga",
    includes: [
      "Acesso integral aos módulos 00 ao 05 em alta definição",
      "Módulo Bônus: Estilo de fotografia para nail designers",
      "12 meses de acesso para assistir e revisar no seu ritmo",
      "Certificado digital de conclusão assinado por Antoniele Santos",
      "Suporte para dúvidas diretamente na plataforma de alunas",
      "Atualizações incluídas durante todo o período de acesso",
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
        question: "As aulas servem para quem está começando do zero?",
        answer:
          "Sim. A sequência começa pela escolha enxuta de materiais e biossegurança antes de avançar para preparo, alinhamento, esmaltação em gel e acabamento.",
      },
      {
        question: "Preciso já ter todos os materiais antes de me inscrever?",
        answer:
          "Não. Logo no Módulo 01 você recebe a orientação do que realmente vale o investimento para não gastar com produtos desnecessários antes de praticar.",
      },
      {
        question: "O curso emite certificado de conclusão?",
        answer:
          "Sim. Ao concluir todas as aulas na plataforma, seu certificado digital em nome completo é liberado automaticamente.",
      },
      {
        question: "Como funciona o suporte para dúvidas?",
        answer:
          "Você pode enviar suas perguntas abaixo de cada aula na plataforma de alunas, com retorno da Antoniele e da equipe.",
      },
      {
        question: "Quais são as formas de pagamento?",
        answer:
          "Cartão de crédito em até 12 parcelas, PIX à vista ou boleto bancário, com liberação imediata para cartão e PIX.",
      },
    ] satisfies FaqItem[],
  },

  finalCta: {
    label: "INSCRIÇÕES ABERTAS",
    titlePrefix: "Leve a precisão de ateliê para a ",
    titleItalic: "sua mesa",
    description:
      "Entre para o Curso Manicure Perfeita e domine preparo, alinhamento e esmaltação em gel com segurança.",
    cta: "Quero me inscrever",
  },
};
