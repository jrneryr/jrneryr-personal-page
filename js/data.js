const projectItems = [
  {
    id: 1,
    name: "Aplicativo J&F Escolas",
    link: "https://play.google.com/store/apps/details?id=br.com.institutojef.escolas&hl=pt_BR",
    period: "fev 2026 – atual",
    company: "Instituto J&F",
    description:
      "Plataforma para responsáveis acompanharem a vida escolar dos alunos. Acompanhamento de notas, notificações de ocorrências, autorização de atividades, informações de saúde e comunicação centralizada com a instituição.",
    background: "assets/project-images/jef-escolas-app.webp",
    techs: ["Flutter", "Firebase"],
  },
  {
    id: 2,
    name: "App Sempre JBS",
    link: "https://play.google.com/store/apps/details?id=br.com.jbs.rh.comvoce&hl=pt_BR",
    period: "ago 2025 – fev 2026",
    company: "Instituto J&F",
    description:
      "Plataforma interna para colaboradores do grupo JBS. Agendamento de férias, emissão de informes de rendimentos, solicitação de equipamentos e visualização de promoções e benefícios.",
    background: "assets/project-images/sempre-jbs-images.webp",
    techs: ["Flutter", "Firebase"],
  },
  {
    id: 3,
    name: "Sempre Educa",
    link: "https://www.linkedin.com/posts/jbs_app-sempre-activity-7137509430903910400-VbkC/?originalSubdomain=pt",
    period: "ago 2023 – ago 2025",
    company: "Instituto J&F",
    description:
      "Ecossistema Sempre JBS — automatização de capacitação de colaboradores, compliance, pesquisas internas e externas a nível mundial e gestão de recursos humanos.",
    background: "assets/project-images/educa-image.png",
    techs: ["React.js", "Next.js"],
  },
  {
    id: 4,
    name: "Plataforma Educacional",
    link: "https://educacional.jef.digital/",
    period: "abr 2022 – ago 2023",
    company: "Instituto J&F",
    description:
      "Sistema LMS de gerenciamento e automação de processos internos no Instituto J&F, composto por 6 plataformas que atuam em conjunto.",
    background: "assets/project-images/educacional-image.png",
    techs: ["React.js", "GraphQL"],
  },
  {
    id: 5,
    name: "Catálogo de PIV's",
    link: "#",
    period: "set 2021 – jan 2022",
    company: "Telefônica Educação Digital Brasil",
    description:
      "Automatização da gestão de cases de sucesso. Criação de gráficos, estatísticas e análise de dados para tomada de decisões e captação de novos cases.",
    background: "assets/project-images/ted-image.png",
    techs: ["React.js"],
  },
  {
    id: 6,
    name: "Masketeer",
    link: "https://github.com/jrneryr/Masketeer",
    period: "set 2024 – atual",
    description:
      "Biblioteca para aplicação de máscaras em inputs, visando facilitar a entrada de dados do usuário.",
    background: "assets/project-images/masketeer-image.png",
    techs: ["React.js", "TypeScript"],
  },
  {
    id: 7,
    name: "Portal RI Cerradinho",
    period: "set 2019 – nov 2019",
    link: "https://www.cerradinhobio.com.br/",
    description:
      "Portal para gestão de informações e serviços para investidores de Cerradinho.",
    background: "assets/project-images/cerradinho-image.png",
    techs: ["PHP", "TypeScript"],
  },
  {
    id: 8,
    name: "Portal RI Grupo Vamos",
    period: "ago 2019 – dez 2019",
    link: "https://ri.grupovamos.com.br/",
    description:
      "Portal para gestão de informações e serviços para investidores do Grupo Vamos.",
    background: "assets/project-images/grupo-vamos-image.png",
    techs: ["PHP", "TypeScript"],
  },
];

const participationItems = [
  {
    id: 1,
    name: "Portal RI Vivo",
    sector: "saude-tecnologia",
    link: "https://ri.telefonica.com.br/",
    period: "jan 2022 – ago 2023",
    description:
      "Portal de Relações com Investidores da Vivo (Telefônica Brasil), com divulgação de resultados, governança e comunicados ao mercado.",
    background: "assets/project-images/educa-image.png",
  },
  {
    id: 3,
    name: "Portal RI Cosan",
    sector: "industria",
    link: "https://www.cosan.com.br/relacoes-com-investidores/informacoes-financeiras/central-de-resultados",
    period: "jan 2022 – ago 2023",
    description:
      "Portal de RI da Cosan, conglomerado de energia e logística, com resultados trimestrais e ESG.",
    background: "#",
  },
  {
    id: 4,
    name: "Portal RI Ambev",
    sector: "industria",
    link: "https://ri.ambev.com.br",
    period: "jan 2022 – ago 2023",
    description:
      "Portal de RI da Ambev com relatórios de desempenho, teleconferências de resultados e informações para acionistas.",
    background: "#",
  },
  {
    id: 5,
    name: "Portal RI Banco BMG",
    sector: "financeiro",
    link: "https://bancobmg.mzweb.com.br/",
    period: "jan 2022 – ago 2023",
    description:
      "Portal de Relações com Investidores do Banco BMG com publicação de resultados, fatos relevantes e governança corporativa.",
    background: "#",
  },
  {
    id: 6,
    name: "Portal RI Petrobras",
    sector: "industria",
    link: "https://www.investidorpetrobras.com.br/",
    period: "jan 2022 – ago 2023",
    description:
      "Portal de RI da Petrobras com divulgação de resultados trimestrais, estratégia corporativa e ESG.",
    background: "#",
  },
  {
    id: 7,
    name: "Portal RI Bradesco",
    sector: "financeiro",
    link: "https://www.bradescori.com.br/",
    period: "jan 2022 – ago 2023",
    description:
      "Portal de RI do Bradesco com informações financeiras, relatórios anuais e comunicados ao mercado.",
    background: "#",
  },
  {
    id: 8,
    name: "Portal RI Mills",
    sector: "imobiliario-outros",
    link: "https://ri.mills.com.br/",
    period: "jan 2022 – ago 2023",
    description:
      "Portal de RI da Mills Engenharia com resultados operacionais, fatos relevantes e informações para investidores.",
    background: "#",
  },
  {
    id: 9,
    name: "Portal RI EDP",
    sector: "industria",
    link: "https://ri.edp.com.br/",
    period: "jan 2022 – ago 2023",
    description:
      "Portal de RI da EDP Energias do Brasil com publicação de resultados, estratégia de energia renovável e governança.",
    background: "#",
  },
  {
    id: 10,
    name: "Portal RI Natura",
    sector: "varejo",
    link: "https://ri.natura.com.br/",
    period: "jan 2022 – ago 2023",
    description:
      "Portal de RI da Natura &Co com foco em sustentabilidade, resultados financeiros e governança.",
    background: "#",
  },
  {
    id: 11,
    name: "Portal RI Mirae Asset",
    sector: "financeiro",
    link: "#",
    period: "jan 2022 – ago 2023",
    description:
      "Portal de RI da Mirae Asset com informações sobre fundos, gestão de ativos e comunicados ao mercado.",
    background: "#",
  },
  {
    id: 12,
    name: "Portal RI SulAmérica",
    sector: "financeiro",
    link: "#",
    period: "jan 2022 – ago 2023",
    description:
      "Portal de RI da SulAmérica Seguros com relatórios de resultados, governança e área do acionista.",
    background: "#",
  },
  {
    id: 13,
    name: "Portal RI JSL",
    sector: "industria",
    link: "https://ri.jsl.com.br/",
    period: "jan 2022 – ago 2023",
    description:
      "Portal de RI da JSL Logística com divulgação de resultados, estratégia de expansão e fatos relevantes.",
    background: "#",
  },
  {
    id: 14,
    name: "Portal RI BRK Ambiental",
    sector: "industria",
    link: "https://www.ri.brkambiental.com.br/",
    period: "jan 2022 – ago 2023",
    description:
      "Portal de RI da BRK Ambiental com foco em saneamento, resultados financeiros e relatórios de sustentabilidade.",
    background: "#",
  },
  {
    id: 15,
    name: "Portal RI Caixa Seguradora",
    sector: "financeiro",
    link: "#",
    period: "jan 2022 – ago 2023",
    description:
      "Portal de RI da Caixa Seguradora com informações sobre produtos, resultados e governança corporativa.",
    background: "#",
  },
  {
    id: 16,
    name: "Portal RI AgriBrasil",
    sector: "varejo",
    link: "#",
    period: "jan 2022 – ago 2023",
    description:
      "Portal de RI da AgriBrasil com divulgação de resultados do agronegócio, fatos relevantes e comunicados.",
    background: "#",
  },
  {
    id: 17,
    name: "Portal RI Aegea",
    sector: "industria",
    link: "https://ri.aegea.com.br/",
    period: "jan 2022 – ago 2023",
    description:
      "Portal de RI da Aegea Saneamento com resultados operacionais, expansão de concessões e governança.",
    background: "#",
  },
  {
    id: 18,
    name: "Portal RI Azul",
    sector: "industria",
    link: "https://ri.voeazul.com.br/",
    period: "jan 2022 – ago 2023",
    description:
      "Portal de RI da Azul Linhas Aéreas com divulgação de resultados, malha aérea e informações para acionistas.",
    background: "#",
  },
  {
    id: 19,
    name: "Portal RI CSU",
    sector: "imobiliario-outros",
    link: "https://ri.csu.com.br/",
    period: "jan 2022 – ago 2023",
    description:
      "Portal de RI da CSU Digital com resultados de serviços financeiros digitais e governança corporativa.",
    background: "#",
  },
  {
    id: 20,
    name: "Portal RI GPA",
    sector: "varejo",
    link: "https://www.gpari.com.br/",
    period: "jan 2022 – ago 2023",
    description:
      "Portal de RI do Grupo Pão de Açúcar com resultados de varejo, estratégia e comunicados ao mercado.",
    background: "#",
  },
  {
    id: 21,
    name: "Portal RI Hapvida",
    sector: "saude-tecnologia",
    link: "https://ri.hapvida.com.br/",
    period: "jan 2022 – ago 2023",
    description:
      "Portal de RI da Hapvida NotreDame Intermédica com comunicados, fatos relevantes e área do acionista.",
    background: "#",
  },
  {
    id: 22,
    name: "Portal RI Helbor",
    sector: "imobiliario-outros",
    link: "https://ri.helbor.com.br/",
    period: "jan 2022 – ago 2023",
    description:
      "Portal de RI da Helbor Empreendimentos com resultados imobiliários, lançamentos e governança.",
    background: "#",
  },
  {
    id: 23,
    name: "Portal RI Heringer",
    sector: "varejo",
    link: "https://ri.heringer.com.br/",
    period: "jan 2022 – ago 2023",
    description:
      "Portal de RI da Fertilizantes Heringer com resultados do setor de insumos agrícolas e comunicados.",
    background: "#",
  },
  {
    id: 24,
    name: "Portal RI JBFO",
    sector: "financeiro",
    link: "#",
    period: "jan 2022 – ago 2023",
    description:
      "Portal de RI da JBFO com informações sobre investimentos, estratégia corporativa e resultados.",
    background: "#",
  },
  {
    id: 25,
    name: "Portal RI Light",
    sector: "industria",
    link: "https://ri.light.com.br/",
    period: "jan 2022 – ago 2023",
    description:
      "Portal de RI da Light Energia com resultados do setor elétrico, concessões e governança corporativa.",
    background: "#",
  },
  {
    id: 26,
    name: "Portal RI Linx",
    sector: "saude-tecnologia",
    link: "#",
    period: "jan 2022 – ago 2023",
    description:
      "Portal de RI da Linx Tecnologia com resultados de software para varejo e comunicados ao mercado.",
    background: "#",
  },
  {
    id: 27,
    name: "Portal RI Log CP",
    sector: "industria",
    link: "https://ri.logcp.com.br/",
    period: "jan 2022 – ago 2023",
    description:
      "Portal de RI da Log Commercial Properties com resultados de galpões logísticos e fatos relevantes.",
    background: "#",
  },
  {
    id: 28,
    name: "Portal RI MRS Logística",
    sector: "industria",
    link: "https://ri.mrs.com.br/",
    period: "jan 2022 – ago 2023",
    description:
      "Portal de RI da MRS Logística com divulgação de resultados ferroviários, estratégia e governança.",
    background: "#",
  },
  {
    id: 29,
    name: "Portal RI OdontoPrev",
    sector: "saude-tecnologia",
    link: "https://www.saud3.com.br/",
    period: "jan 2022 – ago 2023",
    description:
      "Portal de RI da OdontoPrev com resultados de planos odontológicos, expansão e comunicados.",
    background: "#",
  },
  {
    id: 30,
    name: "Portal RI PetroRio",
    sector: "industria",
    link: "https://ri.prio3.com.br/",
    period: "jan 2022 – ago 2023",
    description:
      "Portal de RI da PetroRio com resultados de exploração de petróleo, estratégia e fatos relevantes.",
    background: "#",
  },
  {
    id: 31,
    name: "Portal RI RB Asset",
    sector: "financeiro",
    link: "https://www.rbasset.com/",
    period: "jan 2022 – ago 2023",
    description:
      "Portal de RI da RB Asset com informações sobre gestão de fundos, resultados e comunicados ao mercado.",
    background: "#",
  },
  {
    id: 32,
    name: "Portal RI Renner",
    sector: "varejo",
    link: "https://ri.lojasrenner.com.br/",
    period: "jan 2022 – ago 2023",
    description:
      "Portal de RI das Lojas Renner com resultados de varejo de moda, expansão e governança corporativa.",
    background: "#",
  },
  {
    id: 33,
    name: "Portal RI São Carlos",
    sector: "imobiliario-outros",
    link: "https://ri.scsa.com.br/",
    period: "jan 2022 – ago 2023",
    description:
      "Portal de RI da São Carlos Empreendimentos com resultados imobiliários comerciais e fatos relevantes.",
    background: "#",
  },
  {
    id: 34,
    name: "Portal RI Sinqia",
    sector: "saude-tecnologia",
    link: "#",
    period: "jan 2022 – ago 2023",
    description:
      "Portal de RI da Sinqia com resultados de tecnologia para o mercado financeiro e comunicados.",
    background: "#",
  },
  {
    id: 35,
    name: "Portal RI Totvs",
    sector: "saude-tecnologia",
    link: "https://ri.totvs.com/",
    period: "jan 2022 – ago 2023",
    description:
      "Portal de RI da Totvs com resultados de software de gestão empresarial, estratégia e governança.",
    background: "#",
  },
  {
    id: 36,
    name: "Portal RI Tronox",
    sector: "imobiliario-outros",
    link: "#",
    period: "jan 2022 – ago 2023",
    description:
      "Portal de RI da Tronox com resultados de mineração e dióxido de titânio e comunicados ao mercado.",
    background: "#",
  },
  {
    id: 37,
    name: "Portal RI Usiminas",
    sector: "industria",
    link: "https://ri.usiminas.com/",
    period: "jan 2022 – ago 2023",
    description:
      "Portal de RI da Usiminas com resultados siderúrgicos, estratégia industrial e governança corporativa.",
    background: "#",
  },
  {
    id: 38,
    name: "Portal RI Vinci",
    sector: "financeiro",
    link: "https://ir.vincicompass.com/",
    period: "jan 2022 – ago 2023",
    description:
      "Portal de RI da Vinci Partners com resultados de gestão de ativos alternativos e comunicados.",
    background: "#",
  },
  {
    id: 39,
    name: "Portal RI Wiz",
    sector: "financeiro",
    link: "https://ri.wiz.co/",
    period: "jan 2022 – ago 2023",
    description:
      "Portal de RI da Wiz Co com resultados de distribuição de seguros e comunicados ao mercado.",
    background: "#",
  },
];

const sectorItems = [
  { id: "financeiro", label: "Financeiro e Seguros" },
  { id: "industria", label: "Indústria, Energia e Logística" },
  { id: "varejo", label: "Varejo e Consumo" },
  { id: "saude-tecnologia", label: "Saúde e Tecnologia" },
  { id: "imobiliario-outros", label: "Imobiliário e Outros" },
];

const stackItems = [
  "React.js",
  "Next.js",
  "TypeScript",
  "Flutter",
  "Firebase",
  "Node.js",
  "NestJS",
  "Prisma",
  "GraphQL",
  "PHP",
];
