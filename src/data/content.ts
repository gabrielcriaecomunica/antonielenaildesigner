export interface ServiceProcedure {
  name: string;
  description: string;
  duration: string;
  price: string;
}

export interface ServiceCategory {
  number: string;
  name: string;
  tagline: string;
  image: string;
  imageAlt: string;
  procedures: ServiceProcedure[];
}

export type GalleryCategory = "Todos" | "Unhas" | "Sobrancelhas" | "Cílios";

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: Exclude<GalleryCategory, "Todos">;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  client: string;
  service: string;
  rating: number;
}

export interface CoursePillar {
  number: string;
  title: string;
  description: string;
}

export interface CourseModuleItem {
  number: string;
  label: string;
  title: string;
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
 * CONFIGURAÇÕES GERAIS E CONTATO — EDITE AQUI TODOS OS LINKS E DADOS
 * ============================================================================
 */
export const SITE_CONFIG = {
  brandName: "Antoniele Santos Beauty Studio",
  shortName: "Antoniele Santos",
  siteUrl: "https://antonielenaildesigner.vercel.app",
  instagramHandle: "@neli.naildesigner",
  instagramUrl: "https://instagram.com/neli.naildesigner",
  /** Apenas dígitos: 55 + DDD + número */
  whatsappNumber: "5511999999999",
  whatsappDisplay: "(11) 99999-9999",
  whatsappStudioMessage:
    "Olá, Antoniele. Gostaria de agendar um horário no studio.",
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
    studioTitle: "Antoniele Santos Beauty Studio · Unhas, Sobrancelhas e Cílios",
    studioDescription:
      "Nail design, sobrancelhas, cílios e depilação facial com técnica, biossegurança e acabamento impecável.",
    courseTitle: "Curso Manicure Perfeita",
    courseDescription:
      "O método da Antoniele para preparar, alinhar e finalizar unhas com precisão de studio.",
  },
};

export function buildWhatsAppUrl(customMessage?: string): string {
  const message = encodeURIComponent(
    customMessage ?? SITE_CONFIG.whatsappStudioMessage
  );
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${message}`;
}

export function buildCategoryWhatsAppUrl(categoryName: string): string {
  return buildWhatsAppUrl(
    `Olá, Antoniele. Gostaria de agendar um horário na categoria ${categoryName}.`
  );
}

/**
 * ============================================================================
 * PÁGINA 1 — STUDIO (/)
 * ============================================================================
 */
export const STUDIO_CONTENT = {
  hero: {
    eyebrow: "BEAUTY STUDIO · UNHAS, SOBRANCELHAS E CÍLIOS",
    titlePrefix: "Beleza nos ",
    titleItalic: "detalhes",
    titleSuffix: ", do olhar às mãos.",
    supporting:
      "Nail design, sobrancelhas, cílios e depilação facial com técnica, biossegurança e acabamento impecável.",
    primaryCta: "AGENDAR HORÁRIO",
    secondaryCta: "VER SERVIÇOS",
    image: "/images/hero-alongamento-nude.jpg",
    imageAlt:
      "Mão finalizada por Antoniele Santos com esmaltação em gel tom porcelana e cutícula limpa",
    highlights: [
      { number: "01", text: "Materiais esterilizados" },
      { number: "02", text: "Atendimento com hora marcada" },
      { number: "03", text: "Resultado natural e duradouro" },
    ],
  },

  services: {
    eyebrow: "NOSSOS SERVIÇOS",
    titlePrefix: "Tudo o que você precisa em um só ",
    titleItalic: "lugar",
    titleSuffix: ".",
    supporting: "Escolha a categoria e conheça cada procedimento.",
    ctaLabel: "AGENDAR ESTE SERVIÇO",
    categories: [
      {
        number: "01",
        name: "Nail Design",
        tagline: "Unhas alinhadas, resistentes e com acabamento de vitrine.",
        image: "/images/servico-alongamento.jpg",
        imageAlt: "Unhas em gel com cutícula limpa e acabamento de vitrine",
        procedures: [
          {
            name: "Alongamento",
            description:
              "Extensão em gel com curvatura leve e espessura fina para o dia a dia.",
            duration: "2h30",
            price: "a partir de R$ —",
          },
          {
            name: "Alinhamento de lâmina",
            description:
              "Nivelamento sobre a unha natural para corrigir ondulações e evitar quebras.",
            duration: "1h45",
            price: "a partir de R$ —",
          },
          {
            name: "Esmaltação em gel",
            description:
              "Cutilagem detalhada e cor próxima à cutícula com brilho prolongado.",
            duration: "1h30",
            price: "a partir de R$ —",
          },
          {
            name: "Manicure e pedicure em gel",
            description:
              "Preparo completo para mãos e pés com acabamento uniforme e duradouro.",
            duration: "2h30",
            price: "a partir de R$ —",
          },
          {
            name: "Manicure e pedicure tradicional",
            description:
              "Limpeza cuidadosa, hidratação e esmaltação clássica de acabamento limpo.",
            duration: "1h30",
            price: "a partir de R$ —",
          },
        ],
      },
      {
        number: "02",
        name: "Sobrancelhas",
        tagline: "Design que respeita o formato do seu rosto.",
        image: "/images/servico-sobrancelhas.jpg",
        imageAlt: "Design de sobrancelhas e brow lamination em luz natural",
        procedures: [
          {
            name: "Design de sobrancelhas",
            description:
              "Mapeamento simétrico e remoção precisa respeitando o desenho natural.",
            duration: "45min",
            price: "a partir de R$ —",
          },
          {
            name: "Design com henna",
            description:
              "Preenchimento suave de falhas com tonalidade natural e duração equilibrada.",
            duration: "1h",
            price: "a partir de R$ —",
          },
          {
            name: "Design com tintura",
            description:
              "Coloração específica para realçar os fios claros sem marcar a pele.",
            duration: "50min",
            price: "a partir de R$ —",
          },
          {
            name: "Brow Lamination",
            description:
              "Alinhamento direcionado dos fios para sobrancelhas cheias e definidas.",
            duration: "1h15",
            price: "a partir de R$ —",
          },
        ],
      },
      {
        number: "03",
        name: "Cílios",
        tagline: "Olhar marcante, do natural ao volume.",
        image: "/images/servico-cilios-lash-lifting.jpg",
        imageAlt: "Lash lifting e extensão de cílios com acabamento natural",
        procedures: [
          {
            name: "Lash Lifting",
            description:
              "Curvatura e coloração dos cílios naturais sem necessidade de manutenção.",
            duration: "1h15",
            price: "a partir de R$ —",
          },
          {
            name: "Extensão de cílios",
            description:
              "Aplicação fio a fio ou volume leve desenhada conforme o formato dos olhos.",
            duration: "2h",
            price: "a partir de R$ —",
          },
        ],
      },
      {
        number: "04",
        name: "Depilação Facial",
        tagline: "Pele lisa com cera quente, mais confortável e precisa.",
        image: "/images/servico-depilacao-facial.jpg",
        imageAlt: "Depilação facial com cera quente e preparo cuidadoso da pele",
        procedures: [
          {
            name: "Depilação de buço com cera quente",
            description:
              "Aplicação pontual em temperatura confortável seguida de loção calmante.",
            duration: "20min",
            price: "a partir de R$ —",
          },
          {
            name: "Depilação facial com cera quente",
            description:
              "Remoção uniforme de pelos faciais preservando a hidratação da pele.",
            duration: "40min",
            price: "a partir de R$ —",
          },
        ],
      },
    ] satisfies ServiceCategory[],
  },

  results: {
    eyebrow: "RESULTADOS",
    titlePrefix: "Trabalhos que ",
    titleItalic: "falam",
    titleSuffix: " por si.",
    supporting:
      "Cada atendimento segue o mesmo cuidado de preparo, simetria e acabamento.",
    cta: "Veja mais no Instagram @neli.naildesigner",
    filters: ["Todos", "Unhas", "Sobrancelhas", "Cílios"] as GalleryCategory[],
    items: [
      {
        id: "r1",
        src: "/images/galeria-01-porcelana-leitoso.jpg",
        alt: "Esmaltação em gel tom porcelana leitoso e cutícula limpa",
        caption: "Esmaltação em gel · Tom porcelana",
        category: "Unhas",
      },
      {
        id: "r2",
        src: "/images/galeria-02-alinhamento-natural.jpg",
        alt: "Alinhamento de lâmina translúcido com brilho natural",
        caption: "Alinhamento de lâmina natural",
        category: "Unhas",
      },
      {
        id: "r3",
        src: "/images/galeria-sobrancelha-design.jpg",
        alt: "Design de sobrancelhas com acabamento natural",
        caption: "Design de sobrancelhas simétrico",
        category: "Sobrancelhas",
      },
      {
        id: "r4",
        src: "/images/galeria-03-cacau-profundo.jpg",
        alt: "Esmaltação em gel marrom cacau em formato quadrado",
        caption: "Esmaltação em gel · Tom cacau",
        category: "Unhas",
      },
      {
        id: "r5",
        src: "/images/galeria-cilios-lash-lifting.jpg",
        alt: "Lash lifting com curvatura natural",
        caption: "Lash Lifting · Curvatura natural",
        category: "Cílios",
      },
      {
        id: "r6",
        src: "/images/galeria-04-vermelho-classico.jpg",
        alt: "Unhas em gel vermelho clássico e cutilagem limpa",
        caption: "Vermelho clássico · Cutilagem limpa",
        category: "Unhas",
      },
      {
        id: "r7",
        src: "/images/galeria-sobrancelha-brow-lamination.jpg",
        alt: "Brow lamination com fios alinhados",
        caption: "Brow Lamination · Fios alinhados",
        category: "Sobrancelhas",
      },
      {
        id: "r8",
        src: "/images/galeria-05-cacau-detalhe.jpg",
        alt: "Detalhe de ponto de luz em esmaltação gel cacau",
        caption: "Nivelamento e ponto de luz",
        category: "Unhas",
      },
      {
        id: "r9",
        src: "/images/galeria-06-lavanda-suave.jpg",
        alt: "Esmaltação em gel lavanda suave em formato quadrado",
        caption: "Esmaltação em gel · Tom lavanda",
        category: "Unhas",
      },
    ] satisfies GalleryItem[],
  },

  about: {
    eyebrow: "QUEM ATENDE VOCÊ",
    titlePrefix: "Por trás de cada atendimento, uma ",
    titleItalic: "história",
    titleSuffix: ".",
    supporting:
      "Técnica construída na prática e dedicação ao acabamento limpo em cada sessão.",
    image: "/images/sobre-antoniele-studio.jpg",
    imageAlt: "Retrato de Antoniele Santos no beauty studio",
    imageQuote:
      "Cuidar de cada detalhe é a minha forma de cuidar de você.",
    paragraphs: [
      "Sou Antoniele Santos, nail designer e especialista em beleza. Ao longo da minha trajetória, aperfeiçoei processos que priorizam saúde da lâmina natural, biossegurança rigorosa e acabamento limpo, sem pressa ou fórmulas padronizadas.",
      "No studio, cada cliente encontra um ambiente calmo e atendimento completo para sair com mãos, sobrancelhas, cílios e pele cuidados com a mesma precisão técnica.",
    ],
    stats: [
      { value: "+ — anos", label: "de experiência em mesa" },
      { value: "+ —", label: "clientes atendidas" },
      { value: "—", label: "cursos de especialização" },
    ],
    cta: "AGENDAR COM A ANTONIELE",
  },

  process: {
    eyebrow: "SEU ATENDIMENTO",
    titlePrefix: "Simples do agendamento ao ",
    titleItalic: "resultado",
    titleSuffix: ".",
    supporting:
      "Cada etapa foi organizada para oferecer clareza, pontualidade e conforto.",
    steps: [
      {
        number: "01",
        title: "Agende pelo WhatsApp",
        description:
          "Escolha o procedimento e confirme o melhor horário disponível com a equipe.",
      },
      {
        number: "02",
        title: "Avaliação e escolha do formato",
        description:
          "Alinhamos juntas proporção, cor ou desenho conforme o seu estilo e rotina.",
      },
      {
        number: "03",
        title: "Procedimento com materiais esterilizados",
        description:
          "Atendimento individual com instrumentais higienizados e embalados em autoclave.",
      },
      {
        number: "04",
        title: "Orientações de cuidado e manutenção",
        description:
          "Recomendações práticas para manter o resultado firme e bonito por semanas.",
      },
    ],
    cta: "AGENDAR MEU HORÁRIO",
  },

  testimonials: {
    eyebrow: "DEPOIMENTOS",
    titlePrefix: "O que dizem as ",
    titleItalic: "clientes",
    titleSuffix: ".",
    supporting:
      "Depoimentos ilustrativos marcados para substituição pelos relatos reais do studio.",
    items: [
      {
        id: "t1",
        quote:
          "É a primeira vez que passo três semanas com esmaltação em gel sem nenhuma pontinha levantada. A cutícula continua limpa e o acabamento parece recém-feito.",
        client: "Mariana Albuquerque",
        service: "Alinhamento de lâmina",
        rating: 5,
      },
      {
        id: "t2",
        quote:
          "O design de sobrancelhas respeitou totalmente o meu rosto e o alongamento ficou leve na medida certa. Atendimento calmo e muito cuidadoso.",
        client: "Camila Ferreira",
        service: "Alongamento e Sobrancelhas",
        rating: 5,
      },
      {
        id: "t3",
        quote:
          "Os materiais embalados e esterilizados dão muita confiança. Sempre saio com o lash lifting natural e as unhas impecáveis.",
        client: "Renata Moraes",
        service: "Lash Lifting e Esmaltação em gel",
        rating: 5,
      },
    ] satisfies TestimonialItem[],
    cta: "AGENDAR ATENDIMENTO",
  },

  courseCallout: {
    eyebrow: "CURSO ONLINE",
    titlePrefix: "Aprenda o ",
    titleItalic: "método",
    titleSuffix: " da Antoniele.",
    supporting:
      "Manicure Perfeita: do preparo ao acabamento, no seu ritmo.",
    cta: "CONHECER O CURSO",
    image: "/images/chamada-curso-aula.jpg",
    imageAlt: "Aula prática de esmaltação em gel em câmera macro",
  },

  contact: {
    eyebrow: "CONTATO E LOCALIZAÇÃO",
    titlePrefix: "Visite o ",
    titleItalic: "studio",
    titleSuffix: ".",
    supporting:
      "Atendimento com hora marcada. Fale pelo WhatsApp para consultar datas disponíveis.",
    cta: "AGENDAR PELO WHATSAPP",
  },
};

/**
 * ============================================================================
 * PÁGINA 2 — CURSO MANICURE PERFEITA (/curso)
 * ============================================================================
 */
export const COURSE_CONTENT = {
  /** Link único de checkout para todos os botões da página do curso */
  checkoutUrl: buildWhatsAppUrl(
    "Olá, Antoniele. Quero fazer minha inscrição no curso Manicure Perfeita."
  ),

  hero: {
    eyebrow: "CURSO ONLINE · NAIL DESIGN",
    titlePrefix: "Manicure ",
    titleItalic: "Perfeita",
    supporting:
      "O método da Antoniele para preparar, alinhar e finalizar unhas com precisão de studio. Aulas gravadas para assistir no seu ritmo e rever quando precisar.",
    primaryCta: "QUERO ME INSCREVER",
    secondaryCta: "VER O CONTEÚDO",
    image: "/images/curso-hero-antoniele.jpg",
    imageAlt: "Antoniele Santos para o curso online Manicure Perfeita",
  },

  proposal: {
    eyebrow: "A PROPOSTA",
    titlePrefix: "Perfeição é a soma de pequenos ",
    titleItalic: "detalhes",
    titleSuffix: ".",
    supporting:
      "Quando cada etapa tem técnica clara, o resultado na mão da cliente se sustenta por semanas.",
    pillars: [
      {
        number: "01",
        title: "Preparação",
        description: "Base bem feita é o que garante durabilidade.",
      },
      {
        number: "02",
        title: "Alinhamento",
        description:
          "Lâmina reta, curvatura certa, estrutura que não quebra.",
      },
      {
        number: "03",
        title: "Acabamento",
        description: "O olhar treinado que separa o bom do impecável.",
      },
    ] satisfies CoursePillar[],
    cta: "QUERO APRENDER COM A ANTONIELE",
  },

  modules: {
    eyebrow: "CONTEÚDO",
    titlePrefix: "O passo a passo do seu novo ",
    titleItalic: "padrão",
    titleSuffix: ".",
    supporting:
      "Seis módulos principais e um bônus de fotografia gravados com foco no que acontece na mesa real.",
    items: [
      {
        number: "01",
        label: "Módulo 01",
        title: "Boas-vindas",
        description:
          "Apresentação do método, organização de estudo e preparo da rotina de prática.",
        image: "/images/curso-modulo-01-boas-vindas.jpg",
        imageAlt: "Bancada organizada para o módulo de boas-vindas",
      },
      {
        number: "02",
        label: "Módulo 02",
        title: "Materiais e resumo sobre biossegurança",
        description:
          "Escolha enxuta de brocas e géis e protocolo completo de esterilização em autoclave.",
        image: "/images/curso-modulo-02-biosseguranca.jpg",
        imageAlt: "Instrumentais embalados para esterilização em autoclave",
      },
      {
        number: "03",
        label: "Módulo 03",
        title: "Preparação",
        description:
          "Leitura da lâmina natural, cutilagem segura e controle de oleosidade sem agressão.",
        image: "/images/curso-modulo-03-preparacao.jpg",
        imageAlt: "Preparação cuidadosa da área da cutícula",
      },
      {
        number: "04",
        label: "Módulo 04",
        title: "Aplicação: Alinhamento",
        description:
          "Controle de produto, ponto de tensão equilibrado e nivelamento sem peso.",
        image: "/images/curso-modulo-04-alinhamento.jpg",
        imageAlt: "Aplicação e alinhamento de lâmina translúcido",
      },
      {
        number: "05",
        label: "Módulo 05",
        title: "Esmaltação em gel",
        description:
          "Aproximação limpa com pincel fino e cobertura uniforme de tons claros e escuros.",
        image: "/images/curso-modulo-05-esmaltacao.jpg",
        imageAlt: "Esmaltação em gel tom cacau uniforme",
      },
      {
        number: "06",
        label: "Módulo 06",
        title: "Acabamento",
        description:
          "Simetria de lixamento, vedação da borda livre e ponto de luz contínuo.",
        image: "/images/curso-modulo-06-acabamento.jpg",
        imageAlt: "Acabamento espelhado em gel porcelana",
      },
    ] satisfies CourseModuleItem[],
    bonus: {
      number: "Bônus",
      label: "CONTEÚDO EXTRA",
      title: "Estilo de fotografia",
      description:
        "Aprenda a fotografar seus trabalhos para atrair mais clientes.",
      isBonus: true,
    },
    cta: "QUERO ACESSAR O CURSO",
  },

  audience: {
    eyebrow: "PARA QUEM É",
    titlePrefix: "Feito para o seu ",
    titleItalic: "momento",
    titleSuffix: " profissional.",
    supporting:
      "Conteúdo estruturado para dar segurança a quem começa e precisão a quem já atende.",
    columns: [
      {
        title: "Para quem está começando",
        points: [
          "Aprender o método completo desde a primeira aula, sem vícios de técnica.",
          "Investir apenas nos materiais necessários antes dos primeiros atendimentos.",
          "Seguir um passo a passo organizado para ganhar confiança em mesa.",
        ],
      },
      {
        title: "Para quem já atende e quer evoluir",
        points: [
          "Entregar cutilagem e esmaltação mais limpas, próximas à área da cutícula.",
          "Reduzir descolamentos precoces e padronizar a durabilidade do serviço.",
          "Melhorar a apresentação e as fotos do portfólio para valorizar seu trabalho.",
        ],
      },
    ],
    cta: "QUERO GARANTIR MINHA VAGA",
  },

  teacher: {
    eyebrow: "TRAJETÓRIA",
    titlePrefix: "Quem vai te ",
    titleItalic: "ensinar",
    titleSuffix: ".",
    supporting:
      "Do atendimento diário no studio para aulas gravadas com foco no detalhe.",
    image: "/images/sobre-antoniele-studio.jpg",
    imageAlt: "Retrato de Antoniele Santos, professora do curso Manicure Perfeita",
    imageQuote:
      "Técnica clara é o que traz tranquilidade para cada atendimento.",
    paragraphs: [
      "Sou Antoniele Santos, nail designer à frente do Antoniele Santos Beauty Studio. Minha rotina em mesa me ensinou que resultado bonito e duradouro vem de processos bem executados, não de improviso.",
      "No Manicure Perfeita, reuni exatamente o que aplico todos os dias com minhas clientes: preparo seguro, alinhamento leve, esmaltação limpa e fotografia fiel ao trabalho manual.",
    ],
    cta: "QUERO EVOLUIR COM A ANTONIELE",
  },

  format: {
    eyebrow: "COMO FUNCIONA",
    titlePrefix: "Aprenda no seu ",
    titleItalic: "ritmo",
    titleSuffix: ".",
    supporting:
      "Plataforma organizada para você assistir, pausar e praticar ao lado da sua bancada.",
    items: [
      {
        number: "01",
        title: "Aulas gravadas e exclusivas",
        description:
          "Demonstrações em ângulo próximo para visualizar ângulo de broca, pincel e nivelamento.",
      },
      {
        number: "02",
        title: "Acesso online pelo celular ou computador",
        description:
          "Assista de onde preferir, em qualquer horário, assim que a inscrição for confirmada.",
      },
      {
        number: "03",
        title: "Assista quantas vezes precisar",
        description:
          "Revise cada etapa sempre que surgir dúvida antes ou depois de um atendimento.",
      },
    ],
    cta: "QUERO COMEÇAR AGORA",
  },

  enrollment: {
    eyebrow: "INSCRIÇÃO",
    titlePrefix: "Garanta sua vaga no ",
    titleItalic: "curso",
    titleSuffix: ".",
    supporting:
      "Acesso completo aos módulos, bônus de fotografia e certificado digital.",
    courseName: "Curso Manicure Perfeita",
    installmentPrice: "12x de R$ —",
    cashPrice: "ou R$ — à vista",
    includes: [
      "7 módulos completos (01 ao 06 + Bônus Estilo de fotografia)",
      "Acesso online por 12 meses para assistir no seu ritmo",
      "Certificado digital de conclusão assinado por Antoniele Santos",
      "Espaço de suporte para dúvidas na área de alunas",
      "Atualizações de conteúdo incluídas durante o acesso",
    ],
    cta: "QUERO GARANTIR MINHA VAGA",
    securityNote: "Pagamento seguro",
    paymentMethods: ["Cartão em até 12x", "PIX", "Boleto"],
  },

  faq: {
    eyebrow: "DÚVIDAS FREQUENTES",
    titlePrefix: "Perguntas sobre o ",
    titleItalic: "curso",
    titleSuffix: ".",
    supporting:
      "Respostas diretas sobre acesso, prática e inscrição para você decidir com tranquilidade.",
    items: [
      {
        question: "O que é o Manicure Perfeita?",
        answer:
          "É o curso online da Antoniele Santos com o método completo de preparo, biossegurança, alinhamento de lâmina, esmaltação em gel, acabamento e fotografia.",
      },
      {
        question: "Para quem é indicado?",
        answer:
          "Para iniciantes que querem aprender uma base segura do zero e para manicures que já atendem e desejam melhorar acabamento, durabilidade e fotos.",
      },
      {
        question: "Por quanto tempo terei acesso?",
        answer:
          "Você terá acesso completo às aulas por 12 meses a partir da confirmação da inscrição, podendo rever todos os módulos quantas vezes precisar.",
      },
      {
        question: "Preciso ter experiência?",
        answer:
          "Não. Os módulos iniciais explicam materiais, preparação e biossegurança passo a passo antes de avançar para a aplicação e finalização.",
      },
      {
        question: "Quais materiais vou precisar?",
        answer:
          "Logo no Módulo 02 você recebe a lista comentada do que realmente precisa na bancada para não gastar com itens desnecessários.",
      },
      {
        question: "Tem certificado?",
        answer:
          "Sim. Ao finalizar as aulas na plataforma, seu certificado digital de conclusão é liberado automaticamente para download.",
      },
      {
        question: "Como faço minha inscrição?",
        answer:
          "Basta clicar em qualquer botão QUERO ME INSCREVER nesta página para seguir diretamente para a confirmação da vaga.",
      },
    ] satisfies FaqItem[],
    whatsappPrompt: "Ainda com dúvida? Fale com a Antoniele no WhatsApp.",
    whatsappMessage:
      "Olá, Antoniele. Tenho uma dúvida antes de me inscrever no curso Manicure Perfeita.",
  },
};
