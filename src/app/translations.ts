export type Idioma = 'pt' | 'en';

export interface ItemLista {
  titulo: string;
  descricao: string;
}

export interface PassoResolucao {
  numero: string;
  titulo: string;
  descricao: string;
}

export interface LinhaComparacao {
  criterio: string;
  autosservico: string;
  consultoria: string;
}

export interface Traducao {
  metaTitle: string;
  langAttr: string;
  nav: {
    desafios: string;
    comoFunciona: string;
    adesao: string;
    preparacao: string;
    contacto: string;
    cta: string;
    abrirMenu: string;
  };
  hero: {
    badge: string;
    titulo: string;
    subtitulo: string;
    ctaPrimario: string;
    ctaSecundario: string;
    videoLabel: string;
    videoLegenda: string;
    videoDuracao: string;
    videoFallback: string;
  };
  desafios: {
    titulo: string;
    subtitulo: string;
    itens: ItemLista[];
  };
  comoFunciona: {
    titulo: string;
    subtitulo: string;
    passos: PassoResolucao[];
  };
  adesao: {
    titulo: string;
    subtitulo: string;
    autosservicoTag: string;
    autosservicoTitulo: string;
    autosservicoDesc: string;
    autosservicoCta: string;
    consultoriaTag: string;
    consultoriaTitulo: string;
    consultoriaDesc: string;
    consultoriaCta: string;
    setupLabel: string;
    mensalidadeLabel: string;
    autosservicoSetup: string;
    autosservicoMensal: string;
    consultoriaSetup: string;
    consultoriaMensal: string;
    colCriterio: string;
    colAutosservico: string;
    colConsultoria: string;
    comparacao: LinhaComparacao[];
  };
  preparacao: {
    titulo: string;
    subtitulo: string;
    itens: ItemLista[];
  };
  limites: {
    titulo: string;
    subtitulo: string;
    itens: ItemLista[];
  };
  contacto: {
    titulo: string;
    subtitulo: string;
    nome: string;
    nomePlaceholder: string;
    empresa: string;
    empresaPlaceholder: string;
    whatsapp: string;
    email: string;
    emailPlaceholder: string;
    necessidade: string;
    opcoesNecessidade: string[];
    descricao: string;
    descricaoPlaceholder: string;
    erroObrigatorio: string;
    botaoEnviar: string;
    sucessoTitulo: string;
    sucessoLink: string;
    waDireto: string;
    waCabecalho: string;
    waAriaLabel: string;
  };
  rodape: {
    assinatura: string;
    descricao: string;
    websiteLabel: string;
    contactosTitulo: string;
    horarioTitulo: string;
    horarioSemana: string;
    horarioSabado: string;
    horarioChat: string;
    undpTitulo: string;
    undpTexto: string;
    direitos: string;
  };
}

export const TRADUCOES: Record<Idioma, Traducao> = {
  pt: {
    metaTitle: 'DadosClaros — Os seus dados, à distância de uma pergunta',
    langAttr: 'pt-MZ',
    nav: {
      desafios: 'Desafios',
      comoFunciona: 'Como funciona',
      adesao: 'Adesão',
      preparacao: 'Preparação',
      contacto: 'Contacto',
      cta: 'Falar connosco',
      abrirMenu: 'Abrir ou fechar menu de navegação',
    },
    hero: {
      badge: 'Consulta inteligente para empresas em Moçambique',
      titulo: 'Os seus dados, à distância de uma pergunta.',
      subtitulo:
        'Transformamos os dados da sua empresa em informação acessível e estratégica — consulte, explore e obtenha insights em linguagem natural, com IA.',
      ctaPrimario: 'Solicitar diagnóstico gratuito',
      ctaSecundario: 'Ver como funciona',
      videoLabel: 'Demonstração em vídeo do DadosClaros com duração de 25 segundos',
      videoLegenda: 'Demonstração rápida do DadosClaros',
      videoDuracao: '~25 seg',
      videoFallback: 'O seu navegador não suporta a reprodução de vídeo HTML5.',
    },
    desafios: {
      titulo: 'Por que os projetos de consulta com IA falham',
      subtitulo:
        'Ligar uma ferramenta de inteligência artificial diretamente aos ficheiros da empresa sem preparação costuma gerar respostas confusas e perda de confiança.',
      itens: [
        {
          titulo: 'Dados dispersos',
          descricao:
            'Informação espalhada por folhas de cálculo, sistemas internos e relatórios isolados dificulta uma visão única do negócio.',
        },
        {
          titulo: 'Significado pouco claro',
          descricao:
            'Colunas e códigos internos sem explicação fazem com que diferentes equipas interpretem o mesmo número de formas distintas.',
        },
        {
          titulo: 'Regras não documentadas',
          descricao:
            'Cálculos de margens, descontos ou metas existem apenas na cabeça de alguns colaboradores e nunca ficam registados.',
        },
        {
          titulo: 'Perguntas incompletas',
          descricao:
            'Sem contexto sobre períodos, filiais ou critérios de filtragem, qualquer ferramenta de IA devolve respostas genéricas ou imprecisas.',
        },
      ],
    },
    comoFunciona: {
      titulo: 'Como o DadosClaros resolve',
      subtitulo:
        'Um processo direto em três etapas para garantir que o mecanismo de consulta compreende o negócio antes de responder à sua equipa.',
      passos: [
        {
          numero: '01',
          titulo: 'Diagnóstico',
          descricao:
            'Avaliamos onde estão os dados da sua empresa, quais as perguntas mais frequentes da gestão e alinhamos o significado dos dados críticos.',
        },
        {
          numero: '02',
          titulo: 'Organização',
          descricao:
            'Construímos o documento de referência da sua organização, reunindo definições de indicadores, termos de negócio e critérios de leitura num único lugar.',
        },
        {
          numero: '03',
          titulo: 'Ativação',
          descricao:
            'Ligamos o documento de referência ao mecanismo de consulta em linguagem natural, permitindo à equipa fazer perguntas e obter respostas fiáveis em segundos.',
        },
      ],
    },
    adesao: {
      titulo: 'Duas formas de adesão',
      subtitulo:
        'Escolha o modelo que melhor se adapta à maturidade dos dados e à disponibilidade da sua equipa. Valores indicativos em Meticais (MZN).',
      autosservicoTag: 'Autosserviço',
      autosservicoTitulo: 'Para equipas autónomas',
      autosservicoDesc:
        'A sua equipa prepara o documento de referência com os nossos modelos guiados e ativa o mecanismo de consulta rapidamente.',
      autosservicoCta: 'Solicitar Autosserviço',
      consultoriaTag: 'Consultoria · Mais completo',
      consultoriaTitulo: 'Acompanhamento completo',
      consultoriaDesc:
        'A nossa equipa conduz o diagnóstico, estrutura o documento de referência e acompanha a ativação com os seus gestores.',
      consultoriaCta: 'Solicitar Consultoria',
      setupLabel: 'Setup:',
      mensalidadeLabel: 'Mensalidade:',
      autosservicoSetup: '5.000 – 10.000 MZN',
      autosservicoMensal: '3.000 – 8.000 MZN/mês',
      consultoriaSetup: '30.000 – 60.000 MZN',
      consultoriaMensal: '5.000 – 10.000 MZN/mês',
      colCriterio: 'Critério',
      colAutosservico: 'Autosserviço',
      colConsultoria: 'Consultoria',
      comparacao: [
        {
          criterio: 'Implementação inicial',
          autosservico: '5.000 – 10.000 MZN',
          consultoria: '30.000 – 60.000 MZN',
        },
        {
          criterio: 'Mensalidade',
          autosservico: '3.000 – 8.000 MZN/mês',
          consultoria: '5.000 – 10.000 MZN/mês',
        },
        {
          criterio: 'Perfil indicado',
          autosservico: 'Equipas com dados já organizados e autonomia interna',
          consultoria: 'Empresas que precisam de acompanhamento ponta a ponta',
        },
        {
          criterio: 'Documento de referência',
          autosservico: 'Guias e modelos preenchidos pela sua equipa',
          consultoria: 'Levantamento e elaboração conduzidos pela nossa equipa',
        },
        {
          criterio: 'Suporte na ativação',
          autosservico: 'Sessão de arranque e suporte via chat',
          consultoria: 'Formação dedicada e validação assistida com gestores',
        },
      ],
    },
    preparacao: {
      titulo: 'O que precisa de preparar',
      subtitulo:
        'Para acelerar o arranque, estes são os quatro elementos que ajudam a alinhar o seu documento de referência desde o primeiro dia.',
      itens: [
        {
          titulo: 'Estrutura dos dados',
          descricao:
            'Listagem das principais fontes de informação da empresa (vendas, stock, finanças, operações) e respetivos ficheiros ou sistemas.',
        },
        {
          titulo: 'Descrição dos campos',
          descricao:
            'Explicação simples do que significa cada coluna ou registo utilizado nos relatórios do dia a dia.',
        },
        {
          titulo: 'Regras de relacionamento',
          descricao:
            'Indicação de como clientes, faturas, produtos, lojas ou centros de custo se ligam entre si.',
        },
        {
          titulo: 'Definições de indicadores',
          descricao:
            'Fórmulas e critérios oficiais usados pela gestão para medir faturação, rentabilidade, atrasos ou desempenho.',
        },
      ],
    },
    limites: {
      titulo: 'Limites de responsabilidade',
      subtitulo:
        'Transparência desde o início sobre o papel da ferramenta e da sua equipa na tomada de decisão.',
      itens: [
        {
          titulo: 'Verificação humana obrigatória',
          descricao:
            'As respostas geradas pelo mecanismo de consulta servem de apoio analítico e devem ser sempre validadas antes de ações críticas.',
        },
        {
          titulo: 'Responsável de negócio',
          descricao:
            'A empresa cliente mantém um ponto focal interno responsável pela exatidão das fontes e pela atualização das regras de negócio.',
        },
        {
          titulo: 'Sem responsabilidade por decisões',
          descricao:
            'O DadosClaros e a Phanda Tech Solutions não assumem responsabilidade por decisões comerciais, fiscais, financeiras ou operacionais tomadas com base nas consultas.',
        },
      ],
    },
    contacto: {
      titulo: 'Solicite o seu diagnóstico gratuito',
      subtitulo:
        'Preencha os dados abaixo. Ao enviar, abriremos o WhatsApp com a sua mensagem pronta para iniciar a conversa com a nossa equipa.',
      nome: 'Nome',
      nomePlaceholder: 'Ex.: Maria Nhantumbo',
      empresa: 'Empresa',
      empresaPlaceholder: 'Nome da sua organização',
      whatsapp: 'WhatsApp',
      email: 'E-mail',
      emailPlaceholder: 'nome@empresa.co.mz',
      necessidade: 'Tipo de necessidade',
      opcoesNecessidade: [
        'Diagnóstico gratuito',
        'Adesão Autosserviço',
        'Adesão Consultoria',
        'Demonstração personalizada',
        'Outro assunto',
      ],
      descricao: 'Descrição',
      descricaoPlaceholder:
        'Conte-nos brevemente que tipo de dados utiliza e que perguntas gostaria de responder mais depressa.',
      erroObrigatorio:
        'Por favor, preencha todos os campos obrigatórios (nome, empresa, WhatsApp, e-mail válido e uma breve descrição).',
      botaoEnviar: 'Enviar pedido via WhatsApp',
      sucessoTitulo: 'Mensagem preparada com sucesso.',
      sucessoLink: 'Clique aqui caso o WhatsApp não tenha aberto automaticamente',
      waDireto: 'Olá! Gostaria de saber mais sobre o DadosClaros para a minha empresa.',
      waCabecalho: '*Novo pedido via DadosClaros*',
      waAriaLabel: 'Conversar no WhatsApp com a equipa DadosClaros',
    },
    rodape: {
      assinatura: 'DadosClaros — Um produto da Phanda Tech Solutions',
      descricao:
        'Transformação de dados empresariais em informação acessível e estratégica para equipas de gestão.',
      websiteLabel: 'Website institucional:',
      contactosTitulo: 'Contactos',
      horarioTitulo: 'Horário',
      horarioSemana: 'Seg–Sex: 8h–18h',
      horarioSabado: 'Sáb: 8h–13h',
      horarioChat: 'Chat: 24/7',
      undpTitulo: 'Nota institucional (UNDP):',
      undpTexto:
        'Iniciativa desenvolvida em alinhamento com os princípios de transformação digital inclusiva e boas práticas promovidas no ecossistema de inovação apoiado pelo Programa das Nações Unidas para o Desenvolvimento (UNDP).',
      direitos: 'Todos os direitos reservados.',
    },
  },

  en: {
    metaTitle: 'DadosClaros — Your data, just one question away',
    langAttr: 'en',
    nav: {
      desafios: 'Challenges',
      comoFunciona: 'How it works',
      adesao: 'Pricing',
      preparacao: 'Preparation',
      contacto: 'Contact',
      cta: 'Talk to us',
      abrirMenu: 'Toggle navigation menu',
    },
    hero: {
      badge: 'Intelligent data queries for businesses in Mozambique',
      titulo: 'Your data, just one question away.',
      subtitulo:
        'We turn your company data into accessible, strategic information — query, explore, and get insights in natural language with AI.',
      ctaPrimario: 'Request a free assessment',
      ctaSecundario: 'See how it works',
      videoLabel: '25-second DadosClaros video demonstration',
      videoLegenda: 'Quick DadosClaros walkthrough',
      videoDuracao: '~25 sec',
      videoFallback: 'Your browser does not support HTML5 video playback.',
    },
    desafios: {
      titulo: 'Why AI data query projects fail',
      subtitulo:
        'Connecting an AI tool directly to company files without preparation usually leads to confusing answers and a loss of trust.',
      itens: [
        {
          titulo: 'Scattered data',
          descricao:
            'Information spread across spreadsheets, internal systems, and isolated reports prevents a single view of the business.',
        },
        {
          titulo: 'Unclear meaning',
          descricao:
            'Unexplained columns and internal codes cause different teams to interpret the exact same number in different ways.',
        },
        {
          titulo: 'Undocumented rules',
          descricao:
            'Margin calculations, discounts, or targets live only in the heads of a few staff members and are never written down.',
        },
        {
          titulo: 'Incomplete questions',
          descricao:
            'Without context on time periods, branches, or filtering criteria, any AI tool returns generic or inaccurate answers.',
        },
      ],
    },
    comoFunciona: {
      titulo: 'How DadosClaros solves it',
      subtitulo:
        'A straightforward three-step process to ensure the query engine understands your business before answering your team.',
      passos: [
        {
          numero: '01',
          titulo: 'Assessment',
          descricao:
            'We map where your company data lives, identify management’s most frequent questions, and align on the meaning of your critical data.',
        },
        {
          numero: '02',
          titulo: 'Organization',
          descricao:
            'We build your organization’s reference document, bringing indicator definitions, business terms, and reading criteria together in one place.',
        },
        {
          numero: '03',
          titulo: 'Activation',
          descricao:
            'We connect the reference document to the natural-language query engine, enabling your team to ask questions and get reliable answers in seconds.',
        },
      ],
    },
    adesao: {
      titulo: 'Two ways to get started',
      subtitulo:
        'Choose the model that best fits your data maturity and team availability. Indicative pricing in Mozambican Meticais (MZN).',
      autosservicoTag: 'Self-Service',
      autosservicoTitulo: 'For autonomous teams',
      autosservicoDesc:
        'Your team prepares the reference document using our guided templates and activates the query engine quickly.',
      autosservicoCta: 'Request Self-Service',
      consultoriaTag: 'Consulting · Most complete',
      consultoriaTitulo: 'End-to-end support',
      consultoriaDesc:
        'Our team leads the assessment, structures the reference document, and guides activation alongside your managers.',
      consultoriaCta: 'Request Consulting',
      setupLabel: 'Setup:',
      mensalidadeLabel: 'Monthly:',
      autosservicoSetup: '5,000 – 10,000 MZN',
      autosservicoMensal: '3,000 – 8,000 MZN/month',
      consultoriaSetup: '30,000 – 60,000 MZN',
      consultoriaMensal: '5,000 – 10,000 MZN/month',
      colCriterio: 'Criteria',
      colAutosservico: 'Self-Service',
      colConsultoria: 'Consulting',
      comparacao: [
        {
          criterio: 'Initial setup',
          autosservico: '5,000 – 10,000 MZN',
          consultoria: '30,000 – 60,000 MZN',
        },
        {
          criterio: 'Monthly fee',
          autosservico: '3,000 – 8,000 MZN/month',
          consultoria: '5,000 – 10,000 MZN/month',
        },
        {
          criterio: 'Best suited for',
          autosservico: 'Teams with organized data and internal autonomy',
          consultoria: 'Companies seeking end-to-end hands-on guidance',
        },
        {
          criterio: 'Reference document',
          autosservico: 'Guides and templates completed by your team',
          consultoria: 'Discovery and preparation led by our team',
        },
        {
          criterio: 'Activation support',
          autosservico: 'Kickoff session and chat support',
          consultoria: 'Dedicated training and assisted validation with managers',
        },
      ],
    },
    preparacao: {
      titulo: 'What you need to prepare',
      subtitulo:
        'To speed up onboarding, these four elements help align your reference document from day one.',
      itens: [
        {
          titulo: 'Data structure',
          descricao:
            'A list of your main business information sources (sales, inventory, finance, operations) and their files or systems.',
        },
        {
          titulo: 'Field descriptions',
          descricao:
            'A plain explanation of what each column or record means in your day-to-day reports.',
        },
        {
          titulo: 'Relationship rules',
          descricao:
            'How customers, invoices, products, stores, or cost centers connect to one another.',
        },
        {
          titulo: 'Indicator definitions',
          descricao:
            'Official formulas and criteria management uses to measure revenue, profitability, delays, or performance.',
        },
      ],
    },
    limites: {
      titulo: 'Limits of liability',
      subtitulo:
        'Full transparency from the start about the role of the tool and your team in decision-making.',
      itens: [
        {
          titulo: 'Mandatory human verification',
          descricao:
            'Answers generated by the query engine serve as analytical support and must always be verified before critical actions.',
        },
        {
          titulo: 'Business owner',
          descricao:
            'The client company maintains an internal focal point responsible for source accuracy and keeping business rules up to date.',
        },
        {
          titulo: 'No liability for decisions',
          descricao:
            'DadosClaros and Phanda Tech Solutions assume no liability for commercial, tax, financial, or operational decisions made based on queries.',
        },
      ],
    },
    contacto: {
      titulo: 'Request your free assessment',
      subtitulo:
        'Fill in the details below. Upon submission, WhatsApp will open with your message ready to start the conversation with our team.',
      nome: 'Name',
      nomePlaceholder: 'e.g., Maria Nhantumbo',
      empresa: 'Company',
      empresaPlaceholder: 'Your organization name',
      whatsapp: 'WhatsApp',
      email: 'Email',
      emailPlaceholder: 'name@company.co.mz',
      necessidade: 'Type of need',
      opcoesNecessidade: [
        'Free assessment',
        'Self-Service plan',
        'Consulting plan',
        'Personalized demo',
        'Other inquiry',
      ],
      descricao: 'Description',
      descricaoPlaceholder:
        'Briefly tell us what kind of data you use and which questions you would like to answer faster.',
      erroObrigatorio:
        'Please fill in all required fields (name, company, WhatsApp, valid email, and a brief description).',
      botaoEnviar: 'Send request via WhatsApp',
      sucessoTitulo: 'Message prepared successfully.',
      sucessoLink: 'Click here if WhatsApp did not open automatically',
      waDireto: 'Hello! I would like to learn more about DadosClaros for my company.',
      waCabecalho: '*New inquiry via DadosClaros*',
      waAriaLabel: 'Chat on WhatsApp with the DadosClaros team',
    },
    rodape: {
      assinatura: 'DadosClaros — A product by Phanda Tech Solutions',
      descricao:
        'Turning business data into accessible, strategic information for management teams.',
      websiteLabel: 'Corporate website:',
      contactosTitulo: 'Contact',
      horarioTitulo: 'Business Hours',
      horarioSemana: 'Mon–Fri: 8am–6pm',
      horarioSabado: 'Sat: 8am–1pm',
      horarioChat: 'Chat: 24/7',
      undpTitulo: 'Institutional note (UNDP):',
      undpTexto:
        'Initiative developed in alignment with inclusive digital transformation principles and best practices promoted within the innovation ecosystem supported by the United Nations Development Programme (UNDP).',
      direitos: 'All rights reserved.',
    },
  },
};
