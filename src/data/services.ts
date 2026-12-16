export interface ServiceDetail {
  number: string;
  slug: string;
  title: string;
  shortDescription: string;
  seoTitle: string;
  seoDescription: string;
  schemaType: "Service" | "Course";
  eyebrow: string;
  headline: string;
  subheadline: string;
  whatIs: string;
  problems: { title: string; text: string }[];
  deliverablesTitle: string;
  deliverables: { title: string; text: string }[];
  steps: { title: string; text: string }[];
  stack: { label: string; items: string }[];
  relatedSlugs: string[];
  ctaTitle: string;
  ctaText: string;
  ctaButton: string;
}

export const servicesData: ServiceDetail[] = [
  {
    number: "01",
    slug: "sistemas-integrados",
    title: "Sistemas integrados & gestão",
    shortDescription:
      "Integração de estoque, financeiro, impostos, lucro real, marketing e KPIs automáticos em um único sistema para eliminar tarefas repetitivas.",
    seoTitle: "Sistemas Integrados de Gestão, Financeiro e Estoque | X-Quadrado",
    seoDescription:
      "Integração completa de estoque, financeiro, impostos, lucro real, marketing e KPIs automáticos para pequenos negócios. Elimine tarefas repetitivas com dados.",
    schemaType: "Service",
    eyebrow: "SERVIÇO / 01 · SISTEMAS INTEGRADOS & GESTÃO",
    headline: "Operação, financeiro e marketing em um único sistema.",
    subheadline:
      "Integração sob medida para pequenos e médios negócios: controle automático de estoque, fluxo financeiro, impostos, lucro real e indicadores de marketing sem trabalho manual repetitivo.",
    whatIs:
      "É a arquitetura central da X-Quadrado. Em vez de operar com planilhas soltas, sistemas desconectados e controles paralelos, conectamos a rotina operacional, financeira e comercial da empresa em uma única estrutura orientada por dados. Quando uma venda ocorre, o sistema atualiza automaticamente estoque, fluxo de caixa, previsão de impostos, margem líquida e indicadores de aquisição de clientes.",
    problems: [
      {
        title: "Tempo desperdiçado em tarefas repetitivas",
        text: "Horas semanais consumidas lançando vendas em múltiplos lugares, conferindo estoque manualmente e montando relatórios.",
      },
      {
        title: "Sistemas que não conversam",
        text: "O financeiro não enxerga o estoque, o estoque não enxerga o comercial e o marketing não sabe qual canal gera lucro real.",
      },
      {
        title: "Falta de clareza sobre lucro e impostos",
        text: "Visão apenas do faturamento bruto, sem controle imediato sobre carga tributária, taxas de pagamento, custos fixos e margem líquida.",
      },
    ],
    deliverablesTitle: "03 / O QUE O SISTEMA INTEGRA",
    deliverables: [
      {
        title: "Estoque automático",
        text: "Baixa em tempo real por venda, controle de entradas, custo médio, giro de mercadoria e alertas de reposição.",
      },
      {
        title: "Financeiro e fluxo de caixa",
        text: "Contas a pagar e receber, conciliação, projeção de caixa e separação clara entre receitas, custos variáveis e despesas fixas.",
      },
      {
        title: "Impostos e lucro real",
        text: "Apuração automatizada de tributos, taxas de meios de pagamento, ponto de equilíbrio e DRE gerencial atualizada continuamente.",
      },
      {
        title: "Marketing e comercial",
        text: "Rastreamento da origem do lead até a venda fechada, integrando CRM, WhatsApp, ticket médio, CAC e retorno sobre investimento (ROAS/ROI).",
      },
      {
        title: "KPIs automáticos",
        text: "Painel executivo atualizado sem intervenção manual, permitindo decisões diárias com base em números reais.",
      },
    ],
    steps: [
      {
        title: "Diagnóstico operacional",
        text: "Mapeamento do fluxo atual de vendas, estoque, financeiro, impostos e canais de aquisição.",
      },
      {
        title: "Arquitetura da integração",
        text: "Definição da estrutura de dados, regras de negócio e ferramentas adequadas ao porte da empresa.",
      },
      {
        title: "Construção e conexão",
        text: "Desenvolvimento do sistema sob medida (mini-ERP/painel web) ou integração das ferramentas já utilizadas.",
      },
      {
        title: "Validação e calibração",
        text: "Testes com dados reais da operação para garantir precisão nos cálculos de estoque, impostos e margem.",
      },
      {
        title: "Entrega e autonomia",
        text: "Documentação, treinamento operacional e suporte de estabilização.",
      },
    ],
    stack: [
      { label: "Aplicações e APIs", items: "Next.js, React, Node.js, PHP, FastAPI, Python" },
      { label: "Banco de Dados", items: "PostgreSQL, MySQL, Google Sheets estruturado" },
      { label: "BI e Painéis", items: "Power BI, Streamlit, Looker Studio e interfaces web nativas" },
    ],
    relatedSlugs: ["dados-inteligencia", "automacao-processos", "design-comunicacao"],
    ctaTitle: "Pare de operar sua empresa no braço.",
    ctaText:
      "Envie o contexto da sua rotina atual para desenharmos a integração entre estoque, financeiro, impostos e marketing adequada à sua operação.",
    ctaButton: "Solicitar diagnóstico do sistema ↗",
  },
  {
    number: "02",
    slug: "dados-inteligencia",
    title: "Dados & inteligência",
    shortDescription:
      "Auditoria de bases, arquitetura de KPIs, dashboards automatizados e ciência de dados aplicada à tomada de decisão.",
    seoTitle: "Dados, Dashboards e Inteligência de Negócios (BI) | X-Quadrado",
    seoDescription:
      "Auditoria de bases, arquitetura de KPIs, dashboards executivos e ciência de dados aplicada para decisões financeiras, comerciais e de marketing.",
    schemaType: "Service",
    eyebrow: "SERVIÇO / 02 · DADOS & INTELIGÊNCIA",
    headline: "Decisões melhores começam com estrutura.",
    subheadline:
      "Auditoria de bases, arquitetura de KPIs, dashboards automatizados e ciência de dados aplicada à operação financeira, comercial e de marketing.",
    whatIs:
      "É a camada analítica da empresa. O serviço organiza dados brutos espalhados em planilhas, ERPs, CRMs, sistemas financeiros e plataformas de anúncios, transformando registros dispersos em indicadores confiáveis e painéis de leitura imediata. O objetivo é substituir decisões baseadas em percepção por gestão orientada a evidências.",
    problems: [
      {
        title: "Dados fragmentados",
        text: "Informações isoladas em diferentes planilhas e ferramentas que não cruzam entre si.",
      },
      {
        title: "Métricas de vaidade",
        text: "Relatórios extensos que exibem volume de atividade (curtidas, cliques, faturamento bruto) sem responder margem líquida, CAC ou retorno real.",
      },
      {
        title: "Retrabalho de consolidação",
        text: "Horas semanais gastas copiando e limpando tabelas manualmente para montar relatórios que nascem desatualizados.",
      },
      {
        title: "Decisão sem evidência",
        text: "Definição de preços, verba de mídia e prioridades comerciais sem base estatística ou histórica.",
      },
    ],
    deliverablesTitle: "03 / ESCOPO & ENTREGAS",
    deliverables: [
      {
        title: "Auditoria e modelagem de dados",
        text: "Mapeamento das fontes existentes, limpeza, padronização de campos e criação de uma base única e auditável.",
      },
      {
        title: "Arquitetura de indicadores (KPIs)",
        text: "Definição de métricas diretamente ligadas ao resultado: receita, margem líquida, CAC, CPL, LTV, conversão, giro e eficiência.",
      },
      {
        title: "Dashboards executivos e operacionais",
        text: "Painéis interativos com atualização automática, filtros dinâmicos e alertas visuais de desvio.",
      },
      {
        title: "Análise exploratória e estatística",
        text: "Identificação de padrões, sazonalidade, gargalos no funil comercial e correlações entre variáveis da operação.",
      },
      {
        title: "Modelagem e ciência de dados aplicada",
        text: "Segmentação de clientes, previsão de demanda, análise de cenários e processamento de grandes volumes de texto (NLP).",
      },
    ],
    steps: [
      {
        title: "Levantamento de fontes",
        text: "Identificação dos sistemas, planilhas e perguntas de negócio que precisam ser respondidas.",
      },
      {
        title: "Padronização e ETL",
        text: "Estruturação da coleta, limpeza e cruzamento automático das bases.",
      },
      {
        title: "Construção de KPIs e painéis",
        text: "Desenvolvimento das fórmulas, métricas e interfaces visuais de leitura.",
      },
      {
        title: "Validação",
        text: "Conferência dos números junto à operação real da empresa.",
      },
      {
        title: "Documentação e autonomia",
        text: "Entrega com guia de leitura e rotina de acompanhamento semanal/mensal.",
      },
    ],
    stack: [
      { label: "Engenharia e Análise", items: "Python (Pandas, NumPy, SciPy, Scikit-Learn), SQL" },
      { label: "Visualização e BI", items: "Power BI (DAX, Power Query), Looker Studio, Streamlit, Google Sheets estruturado" },
      { label: "Coleta e Integração", items: "Pipelines automatizados (ETL) conectados a APIs, formulários e bancos relacionais" },
    ],
    relatedSlugs: ["sistemas-integrados", "automacao-processos", "simulacao-matematica-jogos"],
    ctaTitle: "Seus dados já existem. Falta estrutura.",
    ctaText:
      "Envie o contexto da sua operação para avaliarmos as fontes disponíveis e definir a arquitetura de indicadores adequada.",
    ctaButton: "Solicitar diagnóstico de dados ↗",
  },
  {
    number: "03",
    slug: "automacao-processos",
    title: "Automação & processos",
    shortDescription:
      "Automação de fluxos, redução de tarefas repetitivas e integração entre CRM, WhatsApp, planilhas, financeiro e marketing.",
    seoTitle: "Automação de Processos, CRM e Integrações Empresariais | X-Quadrado",
    seoDescription:
      "Elimine tarefas repetitivas integrando formulários, planilhas, CRM, WhatsApp Business, financeiro e relatórios com automação sob medida e IA.",
    schemaType: "Service",
    eyebrow: "SERVIÇO / 03 · AUTOMAÇÃO & PROCESSOS",
    headline: "Automação não é sobre fazer mais. É sobre remover atrito.",
    subheadline:
      "Fluxos integrados que eliminam trabalho manual repetitivo entre captação, atendimento, financeiro e relatórios.",
    whatIs:
      "Antes de automatizar, organizamos o processo. Mapeamos gargalos operacionais e conectamos as ferramentas que sua empresa já utiliza para que leads, pedidos, cobranças e relatórios circulem automaticamente — reduzindo erros humanos e devolvendo horas semanais para a operação.",
    problems: [
      {
        title: "Cópia manual de informações",
        text: "Equipe perdendo horas transferindo dados de formulários, WhatsApp e anúncios para planilhas ou sistemas internos.",
      },
      {
        title: "Perda de leads por demora",
        text: "Contatos sem registro centralizado, ausência de follow-up estruturado e propostas esquecidas no atendimento.",
      },
      {
        title: "Dependência da memória do dono",
        text: "Processos críticos que travam ou falham quando não há conferência manual constante.",
      },
      {
        title: "Erro humano recorrente",
        text: "Falhas de digitação, lançamentos duplicados e quebra de padrão entre canais.",
      },
    ],
    deliverablesTitle: "03 / ESCOPO & ENTREGAS",
    deliverables: [
      {
        title: "Mapeamento e padronização de fluxo",
        text: "Documentação de gargalos, regras de negócio e critérios claros entre o que deve ser automático e o que exige revisão humana.",
      },
      {
        title: "Integração de captação e CRM",
        text: "Conexão direta entre site, anúncios, formulários, planilhas/CRM, alertas internos e WhatsApp Business.",
      },
      {
        title: "Rotinas de pós-venda e relatórios",
        text: "Disparos estruturados de acompanhamento, atualização automática de indicadores e redução mensurável de horas gastas.",
      },
      {
        title: "IA aplicada a processos internos",
        text: "Classificação de dados, triagem de mensagens, resumo de documentos e apoio operacional com revisão controlada.",
      },
    ],
    steps: [
      {
        title: "Inventário de tarefas repetitivas",
        text: "Levantamento de frequência, tempo gasto e risco operacional de cada rotina.",
      },
      {
        title: "Desenho de fluxo",
        text: "Definição de gatilhos, condições, ações e pontos de controle humano.",
      },
      {
        title: "Implementação e integração",
        text: "Conexão via APIs, webhooks, scripts ou ferramentas de orquestração.",
      },
      {
        title: "Testes de carga e exceção",
        text: "Validação de falhas, duplicidades e comportamento em cenários reais.",
      },
      {
        title: "Medição de ganho",
        text: "Comparação de horas economizadas por semana e documentação operacional.",
      },
    ],
    stack: [
      { label: "Orquestração e Scripts", items: "Python, Node.js, Google Apps Script, Webhooks, APIs REST" },
      { label: "Ferramentas de Fluxo", items: "n8n, Make, Zapier, WhatsApp Business, Meta Business Suite" },
      { label: "IA Operacional", items: "Pipelines de LLM, RAG e automação documental" },
    ],
    relatedSlugs: ["sistemas-integrados", "dados-inteligencia", "curso-marketing-digital"],
    ctaTitle: "Recupere horas semanais da sua equipe.",
    ctaText:
      "Identificamos as tarefas repetitivas com maior custo operacional e desenhamos automações simples, estáveis e mensuráveis.",
    ctaButton: "Mapear automações ↗",
  },
  {
    number: "04",
    slug: "design-comunicacao",
    title: "Design & comunicação",
    shortDescription:
      "Identidade visual, sites de alta performance, direção editorial e comunicação estruturada para gerar clareza e conversão.",
    seoTitle: "Design Estratégico, Identidade Visual e Sites Otimizados | X-Quadrado",
    seoDescription:
      "Criação de identidade visual, manuais de marca, sites rápidos com SEO técnico e direção editorial para negócios que buscam posicionamento claro e conversão.",
    schemaType: "Service",
    eyebrow: "SERVIÇO / 04 · DESIGN & COMUNICAÇÃO",
    headline: "Clareza visual também é estratégia.",
    subheadline:
      "Identidade visual, interfaces web rápidas e sistemas editoriais construídos para sustentar posicionamento, autoridade e conversão.",
    whatIs:
      "Design não é ornamentação; é a organização visual da proposta de valor. Construímos identidades escaláveis, sites otimizados para SEO técnico e sistemas gráficos coerentes para que sua empresa seja reconhecida, compreendida em segundos e preparada para converter em qualquer canal.",
    problems: [
      {
        title: "Comunicação desconexa",
        text: "Site, redes sociais, propostas comerciais e materiais impressos sem unidade visual ou hierarquia de leitura.",
      },
      {
        title: "Sites lentos e sem conversão",
        text: "Páginas pesadas, mal adaptadas para celular e sem arquitetura técnica de SEO para ranqueamento orgânico no Google.",
      },
      {
        title: "Dependência de improvisação",
        text: "Ausência de manual de marca, grid e templates que obriga a equipe a criar cada peça do zero.",
      },
    ],
    deliverablesTitle: "03 / ESCOPO & ENTREGAS",
    deliverables: [
      {
        title: "Identidade visual e manual de marca",
        text: "Logotipo escalável, paleta cromática, sistema tipográfico, grid, aplicações digitais/impressas e guia operacional de uso.",
      },
      {
        title: "Websites e landing pages de alta performance",
        text: "Arquitetura moderna em Next.js/React com carregamento rápido, design mobile-first e SEO técnico com dados estruturados.",
      },
      {
        title: "Design editorial e apresentações",
        text: "Catálogos, relatórios técnicos, propostas comerciais e publicações com acabamento editorial rigoroso.",
      },
      {
        title: "Sistemas de templates",
        text: "Biblioteca reutilizável de peças para acelerar a produção de conteúdo mantendo consistência visual.",
      },
    ],
    steps: [
      {
        title: "Posicionamento e diagnóstico",
        text: "Alinhamento de público, proposta de valor, diferenciais e objetivos comerciais.",
      },
      {
        title: "Arquitetura visual e verbal",
        text: "Definição de sistema gráfico, tipografia, paleta e hierarquia de informação.",
      },
      {
        title: "Produção e desenvolvimento",
        text: "Criação dos ativos de marca, protótipos ou código web otimizado para mobile e SEO.",
      },
      {
        title: "Validação e testes",
        text: "Revisão de responsividade, legibilidade, performance e rastreamento de conversão.",
      },
      {
        title: "Entrega e guia de uso",
        text: "Arquivos finais organizados, manual operacional e autonomia para a equipe.",
      },
    ],
    stack: [
      { label: "Web & Front-end", items: "Next.js, React, SCSS, TypeScript, SEO Técnico, Schema JSON-LD" },
      { label: "Design & Editorial", items: "Affinity Suite, Adobe InDesign/Photoshop, Canva Pro" },
    ],
    relatedSlugs: ["sistemas-integrados", "curso-marketing-digital", "automacao-processos"],
    ctaTitle: "Estruture a percepção da sua marca.",
    ctaText:
      "Conte o estágio atual do seu negócio para desenharmos identidade, site ou sistema editorial alinhados ao seu objetivo comercial.",
    ctaButton: "Iniciar projeto de design ↗",
  },
  {
    number: "05",
    slug: "curso-marketing-digital",
    title: "Curso: Marketing Digital na Prática",
    shortDescription:
      "Formação aplicada de 80h (5 meses, 70% prática) para pequenos negócios estruturarem estratégia, conteúdo, tráfego pago, métricas, CRM, automação e IA.",
    seoTitle: "Curso de Marketing Digital na Prática para Pequenos Negócios | X-Quadrado",
    seoDescription:
      "Curso presencial de 80 horas (5 meses, 70% prática) para pequenos negócios: diagnóstico, marca, SEO, conteúdo, Meta/Google Ads, KPIs, CRM, automação e IA.",
    schemaType: "Course",
    eyebrow: "SERVIÇO / 05 · FORMAÇÃO APLICADA",
    headline: "Marketing Digital na Prática para Pequenos Negócios.",
    subheadline:
      "80 horas · 5 meses · 40 encontros (2x/semana) · 30% conceito e 70% oficina prática aplicada ao seu negócio real.",
    whatIs:
      "Formação presencial e personalizada (turmas reduzidas de até 3 participantes) voltada a pequenos empreendedores que precisam planejar, executar, medir, automatizar e otimizar o marketing com baixo orçamento. Todas as atividades são construídas sobre o negócio real do aluno — que sai do curso com o sistema de marketing praticamente implantado.",
    problems: [
      {
        title: "Postar sem estratégia",
        text: "Desperdício de tempo criando conteúdo improvisado sem relação com funil de vendas ou conversão.",
      },
      {
        title: "Impulsionar sem medir retorno",
        text: "Investimento em anúncios focado em curtidas e alcance, sem controle de CPL, CAC ou ROAS.",
      },
      {
        title: "Sobrecarga operacional",
        text: "Ausência de processos, CRM e automações que transforma o marketing em um peso semanal insustentável.",
      },
    ],
    deliverablesTitle: "03 / ESTRUTURA PEDAGÓGICA (10 MÓDULOS · 80H)",
    deliverables: [
      {
        title: "Módulos 01 a 03 — Base, Marca e Estrutura (24h)",
        text: "Diagnóstico digital inicial, jornada, funil, Canvas, guia de marca, ecossistema digital, Google Business Profile, landing page e SEO local.",
      },
      {
        title: "Módulos 04 e 05 — Conteúdo e Redes Sociais (20h)",
        text: "Pilares editoriais, calendário de 30 dias, copywriting, design prático, produção em lote, reaproveitamento de conteúdo e Meta Business Suite.",
      },
      {
        title: "Módulos 06 e 07 — Tráfego Pago e Dados (20h)",
        text: "Economia de aquisição (CPM, CPC, CTR, CPL, CAC, ROAS), Meta Ads, Google Ads, testes A/B, simulação com verba limitada e dashboard de KPIs.",
      },
      {
        title: "Módulos 08 a 10 — CRM, Automação, IA e Plano Final (16h)",
        text: "Pipeline comercial, WhatsApp Business, prompts de IA, automação de tarefas repetitivas, pós-venda, retenção e plano operacional de 90 dias.",
      },
    ],
    steps: [
      {
        title: "Mês 1 — Fundamentos e Marca",
        text: "Diagnóstico inicial do negócio, definição de público prioritário, proposta de valor e guia essencial de marca.",
      },
      {
        title: "Mês 2 — Ecossistema e Conteúdo",
        text: "Estruturação de Google, site/landing page, SEO e sistema de produção de conteúdo em lote.",
      },
      {
        title: "Mês 3 — Redes Sociais e Tráfego Pago",
        text: "Agendamento via Meta Business Suite, crescimento orgânico e campanhas estruturadas em Meta Ads e Google Ads.",
      },
      {
        title: "Mês 4 — Métricas e Dados",
        text: "Rastreamento de origem de leads, planilhas de controle e construção do painel de marketing e vendas.",
      },
      {
        title: "Mês 5 — Automação, Vendas e Projeto Final",
        text: "CRM, WhatsApp Business, IA aplicada, redução de horas semanais e entrega do Plano Operacional de 90 dias.",
      },
    ],
    stack: [
      { label: "Formato", items: "80 horas · 5 meses · 40 aulas de 2h (50 min de oficina prática por aula) · Até 3 alunos por turma" },
      { label: "Ferramentas Trabalhadas", items: "Google Business, Analytics, Looker Studio, Meta Business Suite, Meta/Google Ads, WhatsApp Business, Canva, Google Sheets, Make/n8n e IA" },
    ],
    relatedSlugs: ["sistemas-integrados", "automacao-processos", "design-comunicacao"],
    ctaTitle: "Implante o marketing do seu negócio com método.",
    ctaText:
      "Consulte disponibilidade de turmas reduzidas ou formato personalizado aplicado diretamente à sua empresa.",
    ctaButton: "Consultar próximas turmas ↗",
  },
  {
    number: "06",
    slug: "simulacao-matematica-jogos",
    title: "Simulação & matemática de jogos",
    shortDescription:
      "Modelagem probabilística, balanceamento de economias, teoria de grafos e simulações de Monte Carlo em Python para calibrar sistemas de jogos antes do playtest.",
    seoTitle: "Simulação de Monte Carlo e Matemática para Game Design | X-Quadrado",
    seoDescription:
      "Modelagem probabilística, análise de grafos, detecção de estratégias dominantes e simulações de Monte Carlo em Python para balanceamento de jogos de tabuleiro e digitais.",
    schemaType: "Service",
    eyebrow: "SERVIÇO / 06 · CIÊNCIA DE DADOS & GAME DESIGN",
    headline: "Balanceamento matemático antes do primeiro protótipo impresso.",
    subheadline:
      "Modelagem probabilística, análise de redes e simulações de Monte Carlo em Python para detectar gargalos, loops e estratégias dominantes.",
    whatIs:
      "Serviço técnico voltado a autores, editoras e estúdios de jogos de tabuleiro ou digitais. A matemática não substitui o playtest humano, mas identifica probabilidades quebradas, vantagens excessivas de primeiro jogador, loops de dependência e economias desequilibradas antes de meses de testes manuais e custos de produção.",
    problems: [
      {
        title: "Estratégias dominantes ocultas",
        text: "Cartas, recursos ou rotas que vencem de forma desproporcional e comprometem a rejogabilidade.",
      },
      {
        title: "Curva de sorte mal calibrada",
        text: "Sistemas de dados ou baralhos em que o acaso decide a partida em vez das decisões dos jogadores.",
      },
      {
        title: "Desequilíbrio por número de jogadores",
        text: "Economias e mapas que funcionam em 4 jogadores, mas travam em 2 ou arrastam em 6.",
      },
    ],
    deliverablesTitle: "03 / ESCOPO & ENTREGAS",
    deliverables: [
      {
        title: "Modelagem probabilística exata",
        text: "Cálculo de distribuições (Binomial, Poisson-Binomial), valor esperado, valor marginal de upgrades e curvas de dificuldade.",
      },
      {
        title: "Motor de simulação Monte Carlo (Python)",
        text: "Execução de milhares de partidas simuladas comparando configurações de 2 a 6+ jogadores, taxas de vitória e vantagem de posição (FPA).",
      },
      {
        title: "Análise de grafos e centralidade",
        text: "Auditoria de árvores tecnológicas, rotas de mapa, detecção de loops, distância média e betweenness centrality.",
      },
      {
        title: "Matriz de auditoria e entropia estratégica",
        text: "Medição de diversidade de escolhas (Entropia de Shannon), correlação sorte vs. estratégia e relatório técnico de calibração.",
      },
    ],
    steps: [
      {
        title: "Leitura de regras e economia",
        text: "Mapeamento formal de variáveis, recursos, ações, custos e condições de vitória.",
      },
      {
        title: "Modelagem analítica",
        text: "Cálculo exato de probabilidades, valor esperado e auditoria de grafos/dependências.",
      },
      {
        title: "Construção do simulador em Python",
        text: "Implementação das regras e agentes de decisão para rodadas massivas de Monte Carlo.",
      },
      {
        title: "Detecção de anomalias",
        text: "Identificação de estratégias dominantes, snowball, vantagem de primeiro jogador e variância excessiva.",
      },
      {
        title: "Relatório de calibração",
        text: "Entrega da matriz matemática e recomendações objetivas de ajuste antes do playtest físico.",
      },
    ],
    stack: [
      { label: "Modelagem e Simulação", items: "Python, NumPy, SciPy, Pandas, Simulação de Monte Carlo" },
      { label: "Métodos Quantitativos", items: "Teoria de Grafos, Distribuições Discretas, Entropia de Shannon, Estatística Descritiva" },
    ],
    relatedSlugs: ["dados-inteligencia", "sistemas-integrados", "design-comunicacao"],
    ctaTitle: "Valide a matemática do seu jogo com rigor.",
    ctaText:
      "Envie o resumo das mecânicas do seu jogo de tabuleiro ou digital para estruturarmos a modelagem e simulação.",
    ctaButton: "Solicitar análise matemática ↗",
  },
];

export function getServiceBySlug(slug: string): ServiceDetail | undefined {
  return servicesData.find((s) => s.slug === slug);
}
