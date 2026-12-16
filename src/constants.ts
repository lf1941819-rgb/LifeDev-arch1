/// <reference types="vite/client" />
import { Service, BlogPost } from './types';
import heroEngineeringImg from './assets/images/hero_engineering_system_1796914246326.jpg';
import softwareArchitectureImg from './assets/images/solution_software_architecture_1796914247118.jpg';
import aiAutomationImg from './assets/images/solution_ai_automation_1796914247976.jpg';
import aboutStudioImg from './assets/images/about_lifedev_studio_1796914249079.jpg';
import digitalInfraImg from './assets/images/insight_digital_infra_1796914247805.jpg';
import systemDesignImg from './assets/images/insight_system_design_1796914249256.jpg';

export const BRAND_ASSETS = {
  agentTeam: "/assets/aistudio/Equipe_de_IA_para_Opera__es_Reais_fed68eb1.png",
  heroEngineering: heroEngineeringImg,
  softwareArchitecture: softwareArchitectureImg,
  aiAutomation: aiAutomationImg,
  aboutStudio: aboutStudioImg,
  digitalInfra: digitalInfraImg,
  systemDesign: systemDesignImg,
};

export function resolveCoverImage(cover: {
  cover_image_url?: string | null;
  cover_asset_key?: keyof typeof BRAND_ASSETS | null;
}): string | undefined {
  return cover.cover_image_url || (cover.cover_asset_key ? BRAND_ASSETS[cover.cover_asset_key] : undefined);
}

export interface ServiceDetail extends Service {
  code: string;
  h1: string;
  headline: string;
  deliverables: string[];
  architecture: string;
  layer: string;
}

export const SERVICES: ServiceDetail[] = [
  {
    id: '4',
    code: '01',
    slug: 'sistemas-web',
    layer: 'CAMADA DE ENGENHARIA CORE',
    title: 'Sistemas Proprietários & Plataformas',
    h1: 'Desenvolvimento de sistemas web sob medida',
    headline:
      'Você abre a planilha e bate aquela insegurança: será que esse número está certo? Transformamos processos de planilha em sistemas web com dados centralizados e acesso controlado.',
    short_description:
      'Software sob medida com regras de negócio próprias, bancos relacionais estruturados e controle de acesso multi-perfil.',
    description:
      'Desenvolvimento de plataformas SaaS, núcleos operacionais, CRMs e sistemas internos desenhados para dar autonomia tecnológica à sua empresa.',
    content:
      'Quando ferramentas genéricas limitam a operação, a empresa perde velocidade e margem. Projetamos sistemas web proprietários com modelagem relacional, APIs dedicadas e regras de negócio exclusivas.',
    architecture: 'PostgreSQL / Supabase · Controle de acesso por perfil · APIs dedicadas',
    deliverables: [
      'Arquitetura de dados e regras operacionais proprietárias',
      'Autenticação segura e controle granular de permissões',
      'Módulos web de alta responsividade para operação contínua',
      'Base documentada e preparada para evoluções de produto',
    ],
    category: 'Sistemas Proprietários',
    price_range: 'Desenvolvimento modular',
    created_at: '2026-04-04T00:00:00.000Z',
    status: 'published',
  },
  {
    id: '6',
    code: '02',
    slug: 'automacoes',
    layer: 'CAMADA DE INTELIGÊNCIA & AGENTES',
    title: 'IA Aplicada, Agentes Autônomos & Automação',
    h1: 'Automação de processos empresariais',
    headline:
      'Todo dia alguém da sua equipe copia, cola e confere a mesma informação, torcendo para não errar. Automatizamos essas etapas para reduzir retrabalho e erros silenciosos.',
    short_description:
      'Agentes especializados, orquestração de workflows e modelos conectados aos dados e sistemas reais da empresa.',
    description:
      'Construímos agentes autônomos e pipelines de automação que executam triagem, qualificação, atendimento e integração entre sistemas em tempo real.',
    content:
      'Inteligência artificial aplicada exige engenharia de contexto, governança e integração segura. Conectamos modelos de IA, webhooks e APIs corporativas para automatizar processos críticos com rastreabilidade.',
    architecture: 'Agentes Especializados · Orquestração de APIs · Fluxos Auditáveis',
    deliverables: [
      'Agentes inteligentes integrados ao atendimento e operação interna',
      'Automação de captura, enriquecimento e roteamento de demandas',
      'Orquestração via webhooks entre CRM, WhatsApp, e-mail e ERP',
      'Controle de falhas, registros de execução e governança de dados',
    ],
    category: 'IA & Agentes Autônomos',
    price_range: 'Projetos específicos',
    created_at: '2026-04-06T00:00:00.000Z',
    status: 'published',
  },
  {
    id: '5',
    code: '03',
    slug: 'paineis-admin',
    layer: 'CAMADA DE COMANDO OPERACIONAL',
    title: 'Sistemas de Inteligência Operacional & Backoffice',
    h1: 'Painéis administrativos para gestão empresarial',
    headline:
      'Um bom lead some no meio do caminho e você só descobre quando já perdeu a venda. Criamos painéis que mostram os contatos e suas etapas para você acompanhar as oportunidades.',
    short_description:
      'Centros de comando executivo para gerir leads, pedidos, conteúdos, auditoria e fluxos críticos em uma única interface.',
    description:
      'Painéis administrativos e interfaces de gestão construídos para consolidar dados dispersos em decisões rápidas e rastreáveis.',
    content:
      'Unificamos a operação da empresa em ambientes administrativos de alta legibilidade, permitindo acompanhamento em tempo real de pipelines comerciais, financeiros e operacionais.',
    architecture: 'Painéis Executivos · CRM Integrado · Logs & Governança',
    deliverables: [
      'Painel consolidado de indicadores operacionais e comerciais',
      'Gestão completa de funil de leads e status de atendimento',
      'Módulos editoriais e controle de ativos digitais',
      'Trilha de auditoria e configurações centralizadas',
    ],
    category: 'Inteligência Operacional',
    price_range: 'Incluso em sistemas',
    created_at: '2026-04-05T00:00:00.000Z',
    status: 'published',
  },
  {
    id: '1',
    code: '04',
    slug: 'sites-profissionais',
    layer: 'CAMADA DE INFRAESTRUTURA DIGITAL',
    title: 'Plataformas Institucionais de Alta Autoridade',
    h1: 'Criação de sites profissionais para empresas',
    headline:
      'Alguém indica sua empresa, a pessoa entra no seu site e sai sem chamar. Criamos sites profissionais que transmitem confiança e facilitam o primeiro contato.',
    short_description:
      'Presença tecnológica proprietária projetada para comunicar posicionamento avançado e converter decisores.',
    description:
      'Construímos interfaces corporativas com design de produto enterprise, performance técnica e integração nativa ao ecossistema comercial.',
    content:
      'Uma plataforma institucional na Life DevTech opera como porta de entrada tecnológica: posiciona a marca com precisão, educa o comprador corporativo e alimenta diretamente o sistema de CRM.',
    architecture: 'React / TypeScript · Arquitetura modular · SEO técnico estruturado',
    deliverables: [
      'Arquitetura de posicionamento e conversão corporativa',
      'Sistema visual proprietário e responsividade integral',
      'Integração nativa com captura de leads e atendimento direto',
      'Estrutura preparada para expansão de módulos digitais',
    ],
    category: 'Plataformas Digitais',
    price_range: 'Sob consulta',
    created_at: '2026-04-01T00:00:00.000Z',
    status: 'published',
  },
  {
    id: '2',
    code: '05',
    slug: 'landing-pages',
    layer: 'CAMADA DE AQUISIÇÃO',
    title: 'Interfaces de Conversão & Captação Qualificada',
    h1: 'Criação de landing pages',
    headline:
      'Você paga pelo clique, a pessoa chega e some sem deixar nem o telefone. Criamos landing pages que apresentam a oferta com clareza e encaminham os contatos captados ao seu CRM ou WhatsApp.',
    short_description:
      'Páginas de alta precisão focadas em capturar demanda com validação de dados, contexto técnico e baixa fricção.',
    description:
      'Estruturas rápidas e objetivas para transformar campanhas de tráfego qualificado em oportunidades comerciais organizadas.',
    content:
      'Cada interface de captação é desenhada para explicar propostas complexas com clareza imediata e registrar leads estruturados com contexto completo de origem e escopo.',
    architecture: 'Validação Zod · Captura de contexto · Integração WhatsApp e CRM',
    deliverables: [
      'Narrativa técnica e comercial orientada à decisão',
      'Formulários validados com metadados de entrada',
      'Roteamento direto para pipeline comercial e WhatsApp',
      'Carregamento ágil em conexões móveis e desktop',
    ],
    category: 'Aquisição Digital',
    price_range: 'A partir de R$ 1.500',
    created_at: '2026-04-02T00:00:00.000Z',
    status: 'published',
  },
  {
    id: '3',
    code: '06',
    slug: 'ecommerce',
    layer: 'CAMADA TRANSACIONAL',
    title: 'Infraestrutura de Comércio & Checkout Digital',
    h1: 'Desenvolvimento de e-commerce',
    headline:
      'O cliente quer comprar, pede pelo direct, espera resposta e desiste. Criamos sua loja virtual com catálogo e checkout integrado para facilitar a compra sem depender de atendimento manual em cada pedido.',
    short_description:
      'Ambientes transacionais preparados para operar catálogo, pagamentos integrados e controle de pedidos em escala.',
    description:
      'Estruturas de venda online conectadas a gateways seguros, gestão de faturamento e fluxo operacional unificado.',
    content:
      'Desenvolvemos arquiteturas de venda online com estabilidade no checkout, integração direta com Stripe e visibilidade administrativa completa sobre transações e pedidos.',
    architecture: 'Checkout integrado (Stripe) · Gestão de pedidos · Banco relacional',
    deliverables: [
      'Catálogo estruturado e jornada de checkout sem ruído',
      'Integração transacional segura com gateways de pagamento',
      'Painel de controle de pedidos, status e faturamento',
      'Arquitetura escalável para novas linhas de oferta',
    ],
    category: 'Infraestrutura Transacional',
    price_range: 'Sob consulta',
    created_at: '2026-04-03T00:00:00.000Z',
    status: 'published',
  },
];

export interface ArchitectureLayer {
  id: string;
  code: string;
  label: string;
  title: string;
  summary: string;
  components: string[];
  outcome: string;
}

export const PROPRIETARY_ARCHITECTURE_LAYERS: ArchitectureLayer[] = [
  {
    id: 'agents',
    code: 'L-01',
    label: 'Agentes Autônomos',
    title: 'Orquestração de agentes especializados conectados à operação',
    summary:
      'Projetamos agentes orientados a tarefas reais: qualificação técnica de leads, triagem de atendimento, consulta a bases estruturadas e acionamento automático de fluxos internos.',
    components: [
      'Roteamento contextual entre IA e equipe especialista',
      'Memória operacional e regras de validação determinísticas',
      'Execução conectada a WhatsApp, e-mail e APIs corporativas',
    ],
    outcome: 'Velocidade de resposta comercial e redução de gargalos operacionais manuais.',
  },
  {
    id: 'systems',
    code: 'L-02',
    label: 'Sistemas Proprietários',
    title: 'Núcleos de software e backoffice desenhados para a regra do negócio',
    summary:
      'Construímos aplicações web críticas que substituem planilhas fragmentadas por software único, com autenticação, controle de permissões e persistência relacional.',
    components: [
      'Modelagem relacional em PostgreSQL / Supabase',
      'Interfaces de comando para operação, CRM e financeiro',
      'Arquitetura modular preparada para crescimento contínuo',
    ],
    outcome: 'Propriedade tecnológica real sobre processos, dados e fluxos da empresa.',
  },
  {
    id: 'ai-models',
    code: 'L-03',
    label: 'IA Aplicada & Dados',
    title: 'Inteligência aplicada com governança sobre dados empresariais',
    summary:
      'Estruturamos pipelines que transformam entradas não padronizadas em dados acionáveis, alimentando painéis de decisão, automações e atendimento inteligente.',
    components: [
      'Classificação e extração estruturada de solicitações',
      'Integração controlada com modelos de linguagem via API',
      'Rastreabilidade de entradas, saídas e contexto de origem',
    ],
    outcome: 'Decisões mais precisas e integração prática de IA sem caixas-pretas.',
  },
  {
    id: 'infra',
    code: 'L-04',
    label: 'Infraestrutura & Conversão',
    title: 'Camada pública e transacional integrada ao núcleo operacional',
    summary:
      'Da interface pública de alta autoridade ao checkout e captura de leads, toda a experiência externa conversa nativamente com o backoffice da organização.',
    components: [
      'Plataformas digitais de alta legibilidade e baixa latência',
      'Captura validada com envio direto para banco e CRM',
      'Integração transacional e preparo para escala de tráfego',
    ],
    outcome: 'Alinhamento total entre posicionamento tecnológico, aquisição e entrega.',
  },
];

export interface ArchitectureShowcase {
  id: string;
  code: string;
  typeLabel: string;
  category: 'IA & Agentes' | 'Sistemas Proprietários' | 'Infraestrutura Digital';
  title: string;
  subtitle: string;
  summary: string;
  capabilities: string[];
  stack: string;
  image: string;
}

export const ARCHITECTURE_SHOWCASES: ArchitectureShowcase[] = [
  {
    id: 'arch-01',
    code: 'SYS-01',
    typeLabel: 'Arquitetura Proprietária',
    category: 'Sistemas Proprietários',
    title: 'Núcleo Corporativo Unificado: Aquisição, CRM e Backoffice',
    subtitle: 'Plataforma integrada que conecta camada pública comercial ao painel de operação.',
    summary:
      'Sistema desenvolvido para consolidar presença de alto impacto, qualificação de leads com captura de contexto de entrada e gestão operacional em banco de dados relacional com controle de acesso.',
    capabilities: [
      'Portal público orientado à conversão executiva B2B',
      'Painel administrativo com módulos de CRM, Conteúdo e Financeiro',
      'Persistência relacional e segurança por políticas de acesso',
    ],
    stack: 'React · TypeScript · Supabase · PostgreSQL',
    image: BRAND_ASSETS.softwareArchitecture,
  },
  {
    id: 'arch-02',
    code: 'AGT-02',
    typeLabel: 'Motor de Automação & IA',
    category: 'IA & Agentes',
    title: 'Pipeline de Agentes Autônomos & Roteamento Comercial',
    subtitle: 'Orquestração inteligente entre formulários, modelos de IA, webhooks e atendimento.',
    summary:
      'Arquitetura aplicada para receber demandas em tempo real, validar parâmetros técnicos, estruturar o diagnóstico inicial e acionar fluxos automáticos entre sistemas internos e canais diretos.',
    capabilities: [
      'Validação determinística de entradas e metadados de origem',
      'Integração entre rotinas automatizadas de IA e equipe humana',
      'Rastreabilidade de eventos e logs de execução operacional',
    ],
    stack: 'APIs REST · Webhooks · Modelos de IA · Orquestração',
    image: BRAND_ASSETS.aiAutomation,
  },
  {
    id: 'arch-03',
    code: 'INF-03',
    typeLabel: 'Ativo Transacional',
    category: 'Infraestrutura Digital',
    title: 'Infraestrutura Digital de Receita e Checkout Integrado',
    subtitle: 'Arquitetura de vendas online conectada a processamento financeiro e gestão de pedidos.',
    summary:
      'Estrutura modular projetada para operar ofertas digitais com estabilidade no fluxo de pagamento, conciliação de pedidos no painel administrativo e escalabilidade de catálogo.',
    capabilities: [
      'Processamento integrado de pagamentos via Stripe',
      'Controle completo de pedidos, status e faturamento',
      'Interface responsiva de baixa fricção para decisão de compra',
    ],
    stack: 'TypeScript · Stripe · Banco Relacional · Cloud',
    image: BRAND_ASSETS.digitalInfra,
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'b1',
    slug: 'por-que-site-profissional-2026',
    title: 'Por que sua empresa precisa de infraestrutura digital proprietária em 2026',
    excerpt:
      'Uma página estática pode limitar o atendimento e a captura de informações. Entenda como infraestrutura digital própria conecta presença institucional e fluxo comercial.',
    content:
      'A presença digital de uma organização funciona como seu principal ativo de validação técnica e comercial. Antes de iniciar uma conversa, decisores avaliam clareza de proposta, solidez de arquitetura e integração com o atendimento.\n\nUma plataforma desenvolvida sob medida alinha narrativa institucional, arquitetura de software e conexão direta com o CRM e fluxos automatizados da empresa.',
    author: 'Equipe Life DevTech',
    category: 'Estratégia',
    cover_image: BRAND_ASSETS.aboutStudio,
    published_at: '2026-04-15',
    status: 'published',
  },
  {
    id: 'b2',
    slug: 'landing-page-nao-e-so-design',
    title: 'Interfaces de conversão não são só design: são engenharia de decisão',
    excerpt:
      'Uma página bonita não basta quando a oferta é confusa. Entenda como narrativa, hierarquia visual e formulário validado orientam a decisão do visitante.',
    content:
      'Muitas empresas investem em estética isolada, mas ignoram a sequência lógica que leva o visitante à ação. Uma página de conversão eficiente combina proposição de valor imediata, detalhamento claro de escopo e remoção de atritos no formulário.\n\nNa engenharia da Life DevTech, cada ponto de contato registra informações realmente úteis ao time técnico e comercial — como tipo de solução, faixa de investimento e objetivo operacional.',
    author: 'Leonardo Freire',
    category: 'Conversão',
    cover_image: BRAND_ASSETS.systemDesign,
    published_at: '2026-04-18',
    status: 'published',
  },
  {
    id: 'b3',
    slug: 'quando-criar-sistema-web-sob-medida',
    title: 'Quando substituir planilhas por um sistema proprietário e automação com IA',
    excerpt:
      'Retrabalho, versões divergentes e falta de controle são sinais para avaliar um sistema web. Saiba quais critérios justificam substituir planilhas por software próprio.',
    content:
      'Quando a operação cresce, o excesso de processos manuais, retrabalho entre planilhas e falta de visibilidade gerencial passam a custar mais caro do que o desenvolvimento de um sistema próprio.\n\nUm sistema web customizado combinado com automação inteligente consolida regras de negócio específicas da organização, oferece painéis por perfil de acesso e integra dados financeiros, comerciais e operacionais em um ambiente seguro.',
    author: 'Engenharia Life DevTech',
    category: 'Engenharia',
    cover_image: BRAND_ASSETS.softwareArchitecture,
    published_at: '2026-04-20',
    status: 'published',
  },
  {
    id: 'b4',
    slug: 'erros-site-amador',
    title: '5 falhas arquiteturais que comprometem a autoridade tecnológica de uma empresa',
    excerpt:
      'Lentidão e inconsistências dificultam a navegação. Conheça falhas de arquitetura e princípios de engenharia para melhorar a experiência digital.',
    content:
      'Lentidão no carregamento, inconsistência tipográfica, formulários sem validação e ausência de resposta clara em dispositivos móveis afastam compradores qualificados nos primeiros segundos.\n\nCorrigir esses pontos exige disciplina de engenharia e design de produto: sistema visual coeso, contraste adequado, rotas funcionais e infraestrutura preparada para responder com estabilidade.',
    author: 'Design de Produto',
    category: 'Arquitetura',
    cover_image: BRAND_ASSETS.digitalInfra,
    published_at: '2026-04-22',
    status: 'published',
  },
  {
    id: 'b5',
    slug: 'gerar-leads-whatsapp-trafego',
    title: 'Como conectar aquisição digital, automação e WhatsApp em um funil único',
    excerpt:
      'Campanhas sem fluxo de atendimento dificultam acompanhar oportunidades. Entenda como conectar aquisição, formulários e WhatsApp em um processo rastreável.',
    content:
      'Anúncios precisam apontar para ambientes preparados para responder rápido às dúvidas do comprador. Quando a interface apresenta claramente a capacidade técnica e oferece caminhos tanto para diagnóstico detalhado quanto para atendimento imediato via WhatsApp, a eficiência comercial aumenta de forma consistente.',
    author: 'Estratégia Digital',
    category: 'Operação',
    cover_image: BRAND_ASSETS.aiAutomation,
    published_at: '2026-04-25',
    status: 'published',
  },
  {
    id: 'b6',
    slug: 'diferenca-site-lp-sistema',
    title: 'Diferença entre Plataforma Institucional, Interface de Conversão e Sistema Web',
    excerpt:
      'Escolher a tecnologia errada para um objetivo gera retrabalho. Entenda a diferença entre site institucional, landing page e sistema web para decidir com clareza.',
    content:
      'Cada ativo digital cumpre um papel específico: a plataforma institucional estabelece autoridade e apresenta todo o ecossistema tecnológico; a interface de conversão concentra a atenção em uma oferta específica; e o sistema web automatiza operações internas, portais de clientes e fluxos complexos de dados e IA.',
    author: 'Arquitetura de Soluções',
    category: 'Sistemas',
    cover_image: BRAND_ASSETS.heroEngineering,
    published_at: '2026-04-27',
    status: 'published',
  },
];

export interface FaqItem {
  id: string;
  route: string;
  question: string;
  answer: string;
  links?: Array<{ label: string; to: string }>;
}

export const ALL_FAQS: FaqItem[] = [
  {
    id: 'F01',
    route: '/',
    question: 'O que a Life DevTech desenvolve?',
    answer:
      'A Life DevTech desenvolve sistemas web, agentes de IA, automação de processos, painéis administrativos, sites, landing pages e e-commerce sob medida. O diagnóstico define qual arquitetura atende à operação e quais integrações serão necessárias.',
    links: [
      { label: 'Ver todos os serviços', to: '/servicos' },
      { label: 'Solicitar orçamento', to: '/orcamento' },
    ],
  },
  {
    id: 'F02',
    route: '/',
    question: 'Quanto custa um agente de IA para empresas?',
    answer:
      'O investimento depende dos canais de atendimento, integrações, regras de execução e volume de utilização. A Life DevTech avalia esses requisitos no diagnóstico e apresenta proposta com escopo definido. Não existe preço único para todos os agentes.',
    links: [
      { label: 'Solicitar diagnóstico e orçamento', to: '/orcamento' },
    ],
  },
  {
    id: 'F03',
    route: '/servicos/automacoes',
    question: 'Agentes de IA para atendimento podem integrar WhatsApp e CRM?',
    answer:
      'Sim. Projetamos agentes que podem classificar solicitações, consultar dados autorizados, registrar contatos no CRM e encaminhar demandas pelo canal definido. A integração depende das APIs e permissões disponíveis, com encaminhamento humano para as situações previstas.',
    links: [
      { label: 'Ver painéis administrativos e CRM', to: '/servicos/paineis-admin' },
      { label: 'Solicitar orçamento', to: '/orcamento' },
    ],
  },
  {
    id: 'F04',
    route: '/servicos/automacoes',
    question: 'Como funciona a automação de processos empresariais?',
    answer:
      'A automação conecta tarefas, regras e eventos de um processo para reduzir etapas manuais. Mapeamos entradas, sistemas, decisões e tratamento de falhas; depois implementamos as etapas acordadas com registros de execução.',
    links: [
      { label: 'Solicitar diagnóstico', to: '/orcamento' },
    ],
  },
  {
    id: 'F05',
    route: '/servicos/sistemas-web',
    question: 'Quanto custa o desenvolvimento de sistemas web sob medida?',
    answer:
      'O investimento depende dos módulos, perfis de acesso, regras de negócio, volume de dados e integrações. O diagnóstico permite definir escopo e estimativa de investimento antes da execução.',
  },
  {
    id: 'F06',
    route: '/servicos/sistemas-web',
    question: 'É possível substituir planilhas por um sistema web sob medida?',
    answer:
      'Sim. Um sistema web pode centralizar dados, regras e permissões antes distribuídos em planilhas. A migração depende da estrutura e qualidade dos dados existentes, que são avaliadas no diagnóstico.',
    links: [
      { label: 'Conhecer painéis administrativos', to: '/servicos/paineis-admin' },
    ],
  },
  {
    id: 'F07',
    route: '/servicos/paineis-admin',
    question: 'Como funciona um painel administrativo para gestão de leads?',
    answer:
      'O painel reúne contatos, etapas de negociação e informações de acompanhamento em uma interface. Integrações com fontes autorizadas permitem atualizar os registros conforme a disponibilidade dos dados, com permissões de acesso definidas.',
  },
  {
    id: 'F08',
    route: '/servicos/sites-profissionais',
    question: 'A criação de sites para empresas garante aparecer no Google?',
    answer:
      'Nenhum fornecedor pode garantir posição ou indexação. Desenvolvemos sites com estrutura semântica, metadados, navegação responsiva, SEO técnico e captação de leads integrada quando prevista no projeto. O desempenho orgânico depende também da demanda, concorrência e qualidade do conteúdo.',
    links: [
      { label: 'Ver criação de landing pages', to: '/servicos/landing-pages' },
    ],
  },
  {
    id: 'F09',
    route: '/servicos/landing-pages',
    question: 'Uma landing page para captação de leads pode enviar dados diretamente ao CRM?',
    answer:
      'Sim. A landing page pode validar os campos de um formulário e encaminhar os dados ao CRM ou atendimento configurado, incluindo a origem quando disponível. A medição respeita as regras de consentimento e integrações definidas.',
    links: [
      { label: 'Ver painéis administrativos e CRM', to: '/servicos/paineis-admin' },
    ],
  },
  {
    id: 'F10',
    route: '/servicos/ecommerce',
    question: 'A criação de uma loja virtual inclui checkout e gestão de pedidos?',
    answer:
      'Sim, no escopo de desenvolvimento de e-commerce da Life DevTech é possível integrar catálogo, gateway de checkout e acompanhamento de pedidos. Recursos adicionais dependem dos requisitos e das integrações contratadas.',
    links: [
      { label: 'Solicitar orçamento', to: '/orcamento' },
    ],
  },
  {
    id: 'F11',
    route: '/processo',
    question: 'Qual é o prazo de desenvolvimento de um projeto?',
    answer:
      'O prazo é definido de acordo com o escopo e as integrações necessárias, por etapas de entrega e homologação. O diagnóstico estabelece o cronograma adequado antes da execução; a proposta comercial é a referência do prazo contratado.',
    links: [
      { label: 'Comparar modelos de contratação', to: '/planos' },
    ],
  },
  {
    id: 'F12',
    route: '/',
    question: 'O código e a arquitetura pertencem à empresa contratante?',
    answer:
      'As condições de entrega, uso e propriedade do código são definidas no contrato. Projetamos bases documentadas, regras de negócio próprias e controles de acesso para favorecer a autonomia prevista no escopo.',
  },
  {
    id: 'F13',
    route: '/',
    question: 'Como funciona o diagnóstico técnico inicial?',
    answer:
      'A empresa envia o problema, requisitos e contexto pelo formulário ou WhatsApp. A equipe avalia os sistemas envolvidos, requisitos e arquitetura para apresentar uma proposta técnica e comercial.',
    links: [
      { label: 'Abrir formulário de orçamento', to: '/orcamento' },
    ],
  },
  {
    id: 'F14',
    route: '/',
    question: 'Existe acompanhamento depois da implantação?',
    answer:
      'Sim. Há possibilidade de contratar sustentação e evolução contínua conforme o escopo, para ajustar integrações e desenvolver módulos adicionais. A contratação define atividades, limites e prazos de atendimento.',
  },
  {
    id: 'F15',
    route: '/servicos/landing-pages',
    question: 'Quanto custa criar uma landing page?',
    answer:
      'O preço de referência atualmente informado no catálogo é a partir de R$ 1.500, com prazo típico de 7 a 15 dias informado na FAQ. O valor e o prazo finais dependem do conteúdo, formulário e integrações acordados.',
  },
  {
    id: 'F16',
    route: '/servicos/sites-profissionais',
    question: 'Quanto tempo leva a criação de um site institucional?',
    answer:
      'A referência atual informada na FAQ é de 20 a 45 dias para plataformas institucionais. O prazo definitivo depende do escopo, conteúdo, integrações e etapas de aprovação.',
  },
];

export const FAQS: FaqItem[] = ALL_FAQS.filter((item) => item.route === '/');

export function getFaqsByRoute(route: string): FaqItem[] {
  return ALL_FAQS.filter((item) => item.route === route);
}

export const WHATSAPP_CONFIG = {
  number: '5511920559685',
  defaultMessage:
    'Olá Life DevTech! Gostaria de solicitar um diagnóstico técnico para um projeto de sistema, IA ou plataforma digital.',
};

export const EMAIL_CONFIG = {
  address: 'lefreiregeranuncios@gmail.com',
  previousAddress: 'contato@lifedevtech.com.br',
};

export interface EnterpriseSolutionArea {
  id: string;
  code: string;
  title: string;
  tag: string;
  description: string;
  applications: string[];
  ctaLabel: string;
  href: string;
}

export const ENTERPRISE_SOLUTIONS: EnterpriseSolutionArea[] = [
  {
    id: 'autonomous-agents',
    code: '01',
    title: 'Agentes Autônomos',
    tag: 'Execução & Coordenação',
    description:
      'Equipes digitais com papéis definidos que qualificam demandas, consultam bases e acionam fluxos entre áreas.',
    applications: [
      'Triagem e qualificação comercial em tempo real',
      'Coordenação automática de demandas entre atendimento e operação',
    ],
    ctaLabel: 'Explorar agentes',
    href: '/#equipe-agentes',
  },
  {
    id: 'specialized-ai',
    code: '02',
    title: 'Inteligência Artificial Especializada',
    tag: 'Contexto Corporativo',
    description:
      'Sistemas de IA calibrados para o vocabulário, documentos, catálogo e regras de negócio da sua empresa.',
    applications: [
      'Assistentes conectados à base interna e procedimentos',
      'Análise estruturada de solicitações e relatórios',
    ],
    ctaLabel: 'Ver aplicação em IA',
    href: '/solucoes',
  },
  {
    id: 'proprietary-models',
    code: '03',
    title: 'Modelos Proprietários & Inferência',
    tag: 'Tecnologia Própria',
    description:
      'Arquiteturas de processamento inteligente sob medida com governança de dados e regras determinísticas.',
    applications: [
      'Pipelines dedicados de classificação e síntese de dados',
      'Arquitetura sem dependência de soluções engessadas',
    ],
    ctaLabel: 'Conhecer arquitetura',
    href: '/#modelos-proprietarios',
  },
  {
    id: 'operational-automation',
    code: '04',
    title: 'Automação Operacional',
    tag: 'Eficiência & Fluxos',
    description:
      'Eliminação de trabalho manual repetitivo por meio de workflows conectados a eventos reais do negócio.',
    applications: [
      'Sincronização entre formulários, CRM, WhatsApp e e-mail',
      'Alertas, roteamento e atualização automática de status',
    ],
    ctaLabel: 'Automatizar fluxos',
    href: '/servicos/automacoes',
  },
  {
    id: 'system-development',
    code: '05',
    title: 'Desenvolvimento de Sistemas',
    tag: 'Engenharia Sob Medida',
    description:
      'Softwares web proprietários, portais corporativos e sistemas internos projetados para regras complexas.',
    applications: [
      'Substituição de planilhas por plataformas relacionais seguras',
      'Controle de acesso por perfil e trilhas de auditoria',
    ],
    ctaLabel: 'Projetar sistema',
    href: '/servicos/sistemas-web',
  },
  {
    id: 'digital-platforms',
    code: '06',
    title: 'Plataformas Digitais',
    tag: 'Presença & Conversão',
    description:
      'Interfaces corporativas de alto impacto, páginas de conversão e ambientes transacionais integrados ao backoffice.',
    applications: [
      'Plataformas institucionais orientadas a autoridade B2B',
      'Estruturas de venda digital com checkout integrado',
    ],
    ctaLabel: 'Ver plataformas',
    href: '/servicos/sites-profissionais',
  },
  {
    id: 'infra-integration',
    code: '07',
    title: 'Integração de Infraestrutura',
    tag: 'APIs & Dados',
    description:
      'Conexão segura entre CRM, ERP, gateways financeiros, bancos de dados e camadas de inteligência.',
    applications: [
      'Barramentos de integração via APIs REST e webhooks',
      'Consolidação de eventos e persistência estruturada',
    ],
    ctaLabel: 'Integrar sistemas',
    href: '/portfolio',
  },
  {
    id: 'business-intelligence',
    code: '08',
    title: 'Inteligência Empresarial',
    tag: 'Comando & Decisão',
    description:
      'Painéis executivos e relatórios consolidados para dar visibilidade imediata sobre operação, leads e receita.',
    applications: [
      'Centros de comando com visão de funil e pedidos',
      'Acompanhamento de métricas e auditoria operacional',
    ],
    ctaLabel: 'Solicitar diagnóstico',
    href: '/orcamento',
  },
];


export const COMPANY_INFO = {
  name: "Life Dev",
  displayName: "Life Dev | Sites & Sistemas",
  domain: "https://www.lifedevtech.com.br",
  instagram: "@lifedev.br",
  email: {
    main: "contato@lifedevtech.com.br",
    support: "suporte@lifedevtech.com.br",
    sales: "vendas@lifedevtech.com.br",
    commercial: "comercial@lifedevtech.com.br",
    financial: "financeiro@lifedevtech.com.br",
  },
  whatsapp: "11920559685",
  whatsappLink: "https://wa.me/5511920559685",
};
