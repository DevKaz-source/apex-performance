export const siteConfig = {
  name: "Apex Performance",
  shortName: "APEX",
  description:
    "Estética automotiva de alta performance para quem exige precisão em cada detalhe.",

  nav: [
    { label: "Serviços", href: "#servicos" },
    { label: "Resultados", href: "#resultados" },
    { label: "Processo", href: "#processo" },
    { label: "Sobre", href: "#sobre" },
  ],

  metrics: [
    { value: "350+", label: "Veículos entregues" },
    { value: "4.9/5", label: "Avaliação média" },
    { value: "5 anos", label: "Proteção selecionada" },
  ],

  services: [
    {
      number: "01",
      name: "Vitrificação cerâmica",
      description:
        "Camada de proteção de alta performance, brilho profundo e manutenção simplificada da pintura.",
      detail: "Proteção prolongada",
    },
    {
      number: "02",
      name: "PPF premium",
      description:
        "Película transparente aplicada em áreas críticas para reduzir danos causados por detritos e atrito.",
      detail: "Proteção invisível",
    },
    {
      number: "03",
      name: "Correção de pintura",
      description:
        "Processo técnico para recuperar profundidade, reflexo e uniformidade, reduzindo marcas e microrriscos.",
      detail: "Acabamento de precisão",
    },
    {
      number: "04",
      name: "Detalhamento interno",
      description:
        "Higienização minuciosa e tratamento dedicado para couro, tecidos, plásticos e superfícies sensíveis.",
      detail: "Interior revitalizado",
    },
  ],

  differentials: [
    {
      number: "01",
      title: "Diagnóstico técnico",
      description:
        "Cada superfície é avaliada sob iluminação dedicada antes da definição do serviço.",
    },
    {
      number: "02",
      title: "Processo controlado",
      description:
        "Produtos, ferramentas e etapas são selecionados de acordo com o material e o objetivo.",
    },
    {
      number: "03",
      title: "Entrega inspecionada",
      description:
        "O acabamento passa por uma revisão final antes de o veículo retornar ao proprietário.",
    },
  ],

  process: [
    {
      number: "01",
      title: "Avaliação",
      description:
        "Inspeção do veículo, leitura das superfícies e alinhamento do resultado esperado.",
    },
    {
      number: "02",
      title: "Plano de cuidado",
      description:
        "Definição dos produtos, ferramentas e etapas adequadas para cada material.",
    },
    {
      number: "03",
      title: "Execução",
      description:
        "Tratamento técnico conduzido em ambiente controlado, sem atalhos no processo.",
    },
    {
      number: "04",
      title: "Entrega técnica",
      description:
        "Inspeção final, orientações de manutenção e apresentação do acabamento concluído.",
    },
  ],

  testimonials: [
    {
      quote:
        "O brilho voltou sem deixar o carro com aparência artificial. O cuidado na entrega foi tão bom quanto o resultado.",
      name: "Rafael M.",
      vehicle: "Porsche Macan",
    },
    {
      quote:
        "Recebi uma explicação clara de cada etapa e o acabamento superou o que eu imaginava para a pintura.",
      name: "Marina A.",
      vehicle: "BMW M340i",
    },
    {
      quote:
        "A diferença aparece nos detalhes: reflexo uniforme, interior impecável e um atendimento muito preciso.",
      name: "Daniel C.",
      vehicle: "Audi RS Q3",
    },
  ],
  faq: [
    {
      question: "Quanto tempo leva um serviço?",
      answer:
        "O prazo depende do estado do veículo e do tratamento escolhido. Após a avaliação, cada etapa e a previsão de entrega são apresentadas com clareza.",
    },
    {
      question: "PPF e vitrificação são a mesma proteção?",
      answer:
        "Não. O PPF é uma película física aplicada em áreas selecionadas. A vitrificação cria uma camada química que intensifica o brilho e facilita a manutenção.",
    },
    {
      question: "Preciso levar o veículo já lavado?",
      answer:
        "Não. A preparação correta da superfície faz parte do processo e é executada de acordo com o serviço contratado.",
    },
    {
      question: "Como o orçamento é definido?",
      answer:
        "O valor considera dimensões, materiais, condição das superfícies e objetivo do proprietário. A avaliação evita pacotes genéricos e cobranças imprecisas.",
    },
    {
      question: "Como funciona a manutenção depois da entrega?",
      answer:
        "Na entrega, o proprietário recebe orientações compatíveis com o tratamento aplicado para preservar acabamento, proteção e durabilidade.",
    },
  ],

  contact: {
    phone: "(11) 00000-0000",
    email: "contato@apexperformance.demo",
    address: "Av. Europa · Jardim Europa",
    city: "São Paulo — SP",
    hours: [
      "Segunda a sexta · 08h às 18h",
      "Sábado · 08h às 14h",
    ],
    mapHref:
      "https://www.google.com/maps/search/?api=1&query=Avenida+Europa+Jardim+Europa+Sao+Paulo",
    mapEmbed:
      "https://www.google.com/maps?q=Avenida+Europa,+Jardim+Europa,+Sao+Paulo,+SP&output=embed",
    whatsappMessage:
      "Olá! Vi o projeto demonstrativo Apex Performance e gostaria de solicitar uma avaliação.",
  },
} as const;