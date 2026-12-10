/// <reference types="vite/client" />
import lyraImg from '@/src/assets/images/agent_lyra_portrait_1796915535142.jpg';
import kronosImg from '@/src/assets/images/agent_kronos_portrait_1796915534803.jpg';
import rangoImg from '@/src/assets/images/agent_rango_portrait_1796915536773.jpg';
import lindaImg from '@/src/assets/images/agent_linda_portrait_1796915536869.jpg';
import gravityImg from '@/src/assets/images/agent_gravity_portrait_1796915536998.jpg';
import laraImg from '@/src/assets/images/agent_lara_portrait_1796915538022.jpg';
import lyraCutout from '@/src/assets/images/agent_lyra_cutout.webp';
import kronosCutout from '@/src/assets/images/agent_kronos_cutout.webp';
import rangoCutout from '@/src/assets/images/agent_rango_cutout.webp';
import lindaCutout from '@/src/assets/images/agent_linda_cutout.webp';
import gravityCutout from '@/src/assets/images/agent_gravity_cutout.webp';
import laraCutout from '@/src/assets/images/agent_lara_cutout.webp';

export interface AgentProfile {
  id: 'lyra' | 'kronos' | 'rango' | 'linda' | 'gravity' | 'lara';
  code: string;
  name: string;
  species: string;
  specialty: string;
  shortRole: string;
  portrait: string;
  cutoutPortrait: string;
  summary: string;
  description: string;
  responsibilities: string[];
  capabilities: string[];
  businessApplications: {
    sector: string;
    application: string;
  }[];
  connectedSystems: string[];
  heroDepth: number;
}

export const AI_AGENTS: AgentProfile[] = [
  {
    id: 'lyra',
    code: 'AGT-01',
    name: 'LYRA',
    species: 'Elefantinha azul · Núcleo de Coordenação',
    specialty: 'Coordenação, Inteligência Principal e Estratégia',
    shortRole: 'Coordenação & Estratégia',
    portrait: lyraImg,
    cutoutPortrait: lyraCutout,
    summary:
      'Orquestradora central da equipe de inteligência. Conecta objetivos de negócio, distribui tarefas entre agentes e mantém coerência operacional.',
    description:
      'Lyra representa a camada de coordenação executiva da arquitetura Life DevTech. É responsável por interpretar solicitações complexas, decompor demandas em etapas acionáveis e sincronizar os agentes especializados para atuar de forma coordenada.',
    responsibilities: [
      'Interpretar o contexto completo de solicitações empresariais e priorizar execuções',
      'Distribuir subtarefas entre os agentes especializados conforme competência técnica',
      'Consolidar retornos parciais em decisões estruturadas e consistentes',
      'Garantir alinhamento entre metas comerciais, regras internas e operação contínua',
    ],
    capabilities: [
      'Orquestração multi-agente com roteamento contextual',
      'Memória operacional compartilhada entre fluxos',
      'Síntese executiva de informações dispersas',
      'Escalonamento inteligente para intervenção humana quando necessário',
    ],
    businessApplications: [
      {
        sector: 'Diretoria & Gestão',
        application:
          'Centraliza solicitações interdepartamentais e coordena rotinas entre comercial, atendimento e backoffice.',
      },
      {
        sector: 'Atendimento Consultivo',
        application:
          'Recebe o briefing inicial do cliente, identifica o tipo de demanda e aciona os fluxos técnicos adequados.',
      },
    ],
    connectedSystems: ['Motor de Orquestração LD', 'CRM Corporativo', 'Base de Conhecimento'],
    heroDepth: 1.0,
  },
  {
    id: 'kronos',
    code: 'AGT-02',
    name: 'KRONOS',
    species: 'Coruja · Inteligência Analítica',
    specialty: 'Auditoria, Análise e Execução Estratégica',
    shortRole: 'Auditoria & Análise',
    portrait: kronosImg,
    cutoutPortrait: kronosCutout,
    summary:
      'Agente de análise profunda, verificação de consistência, auditoria de dados e estruturação de decisões estratégicas.',
    description:
      'Kronos atua na leitura crítica de cenários, auditoria de registros operacionais e validação lógica de processos. Seu papel é garantir que nenhuma decisão automatizada ou relatório avance com lacunas, inconsistências ou desvios de regra.',
    responsibilities: [
      'Auditar fluxos operacionais, registros financeiros e históricos de interação',
      'Detectar gargalos, gargalos de conversão e anomalias em processos digitais',
      'Estruturar diagnósticos técnicos orientados a evidências reais do negócio',
      'Apoiar a execução estratégica com análises comparativas organizadas',
    ],
    capabilities: [
      'Inspeção estruturada de documentos, formulários e tabelas',
      'Verificação de conformidade com regras de negócio',
      'Mapeamento de riscos operacionais e pontos de atrito',
      'Geração de pareceres analíticos para liderança',
    ],
    businessApplications: [
      {
        sector: 'Operações & Compliance',
        application:
          'Revisa cadastros, propostas e contratos antes da aprovação final, reduzindo falhas operacionais.',
      },
      {
        sector: 'Gestão Financeira',
        application:
          'Monitora divergências entre pedidos, status de pagamento e lançamentos administrativos.',
      },
    ],
    connectedSystems: ['Banco Relacional', 'Trilhas de Auditoria', 'Módulo Financeiro'],
    heroDepth: 0.45,
  },
  {
    id: 'rango',
    code: 'AGT-03',
    name: 'RANGO',
    species: 'Calango · Comunicação & Aquisição',
    specialty: 'Redes Sociais, Prospecção e Presença Digital',
    shortRole: 'Prospecção & Presença',
    portrait: rangoImg,
    cutoutPortrait: rangoCutout,
    summary:
      'Agente focado em alcance digital, qualificação de contatos de entrada, comunicação ativa e conversão multicanal.',
    description:
      'Rango conecta a camada pública da empresa aos canais de aquisição. Dinâmico e expressivo, atua na captura de oportunidades, triagem ágil de leads vindos de campanhas e manutenção de uma comunicação comercial consistente.',
    responsibilities: [
      'Atender contatos iniciais vindos de sites, landing pages e canais sociais',
      'Qualificar interesse comercial, escopo preliminar e urgência do solicitante',
      'Organizar pautas, respostas iniciais e fluxos de nutrição digital',
      'Encaminhar oportunidades prontas com contexto completo ao time comercial',
    ],
    capabilities: [
      'Qualificação dinâmica de leads em tempo real',
      'Integração direta entre formulários web, WhatsApp e CRM',
      'Adaptação de linguagem para diferentes perfis de público',
      'Rastreamento de origem de campanhas e pontos de entrada',
    ],
    businessApplications: [
      {
        sector: 'Comercial & Vendas',
        application:
          'Responde leads imediatamente após o preenchimento do formulário, coleta requisitos e agenda diagnóstico.',
      },
      {
        sector: 'Marketing & Posicionamento',
        application:
          'Estrutura sequências de conteúdo e comunicação alinhadas ao posicionamento da marca.',
      },
    ],
    connectedSystems: ['WhatsApp Business', 'Formulários Web', 'Pipeline de Leads'],
    heroDepth: 0.72,
  },
  {
    id: 'linda',
    code: 'AGT-04',
    name: 'LINDA',
    species: 'Raposa ruiva · Inteligência Comercial',
    specialty: 'Operações, Relatórios e Inteligência Comercial',
    shortRole: 'Operações & Relatórios',
    portrait: lindaImg,
    cutoutPortrait: lindaCutout,
    summary:
      'Especialista em acompanhar o funil de receita, estruturar relatórios gerenciais e transformar interações em inteligência comercial.',
    description:
      'Linda une elegância executiva e precisão operacional. Monitora o andamento de propostas, organiza o pipeline comercial em etapas claras e entrega visão consolidada para gestores acompanharem a evolução do negócio.',
    responsibilities: [
      'Acompanhar a evolução de leads desde o primeiro contato até o fechamento',
      'Estruturar relatórios claros de desempenho comercial e operacional',
      'Identificar oportunidades paradas no funil e sugerir ações de acompanhamento',
      'Padronizar o registro de propostas, faixas de escopo e retornos',
    ],
    capabilities: [
      'Organização automatizada de pipelines e status comerciais',
      'Consolidação de relatórios executivos por período e origem',
      'Alertas de acompanhamento para oportunidades prioritárias',
      'Interface direta com módulos de CRM e pedidos',
    ],
    businessApplications: [
      {
        sector: 'Diretoria Comercial',
        application:
          'Entrega visibilidade clara sobre volume de demandas recebidas, estágio de negociação e prioridades do dia.',
      },
      {
        sector: 'Atendimento B2B',
        application:
          'Mantém histórico organizado de cada empresa atendida para reuniões de acompanhamento.',
      },
    ],
    connectedSystems: ['Painel Administrativo', 'CRM de Oportunidades', 'Relatórios Executivos'],
    heroDepth: 0.78,
  },
  {
    id: 'gravity',
    code: 'AGT-05',
    name: 'GRAVITY',
    species: 'Polvo · Engenharia & Infraestrutura',
    specialty: 'Infraestrutura, Otimização e Engenharia',
    shortRole: 'Infraestrutura & Sistemas',
    portrait: gravityImg,
    cutoutPortrait: gravityCutout,
    summary:
      'Núcleo técnico de arquitetura, integração entre APIs, estabilidade de sistemas, automações complexas e otimização contínua.',
    description:
      'Gravity representa a capacidade multitarefa de engenharia da Life DevTech. Conecta simultaneamente bancos de dados, webhooks, gateways de pagamento, serviços em nuvem e camadas de interface para que toda a infraestrutura opere com estabilidade.',
    responsibilities: [
      'Orquestrar integrações via APIs REST, webhooks e serviços externos',
      'Manter estabilidade, segurança de acesso e persistência de dados',
      'Otimizar fluxos técnicos entre frontend, backend e automações',
      'Viabilizar conexões entre sistemas legados e novas arquiteturas de IA',
    ],
    capabilities: [
      'Integração simultânea entre múltiplas plataformas corporativas',
      'Automação determinística de eventos e filas operacionais',
      'Arquitetura de banco relacional e controle de permissões',
      'Monitoramento de integridade e resiliência de serviços',
    ],
    businessApplications: [
      {
        sector: 'TI & Engenharia Corporativa',
        application:
          'Conecta CRM, ERP, processadores de pagamento e agentes de IA em um barramento único e seguro.',
      },
      {
        sector: 'Operações Digitais',
        application:
          'Automatiza rotinas repetitivas de sincronização de pedidos, cadastros e notificações.',
      },
    ],
    connectedSystems: ['Supabase / PostgreSQL', 'APIs & Webhooks', 'Stripe & Cloud'],
    heroDepth: 0.6,
  },
  {
    id: 'lara',
    code: 'AGT-06',
    name: 'LARA',
    species: 'Águia feminina · Visão Crítica & Supervisão',
    specialty: 'Validação, Visão Crítica e Supervisão',
    shortRole: 'Validação & Supervisão',
    portrait: laraImg,
    cutoutPortrait: laraCutout,
    summary:
      'Supervisora de qualidade, validação crítica de respostas e governança sobre decisões tomadas por fluxos automatizados.',
    description:
      'Lara traz visão panorâmica e critério rigoroso de supervisão. Antes de entregas críticas chegarem ao cliente ou à diretoria, valida coerência, aderência às diretrizes da marca, clareza de comunicação e segurança operacional.',
    responsibilities: [
      'Supervisionar saídas geradas por fluxos automatizados e agentes',
      'Validar aderência de entregas a padrões de qualidade e governança',
      'Sinalizar desvios de contexto ou necessidade de revisão humana',
      'Assegurar alto padrão visual, editorial e técnico em cada entrega',
    ],
    capabilities: [
      'Camada de revisão e controle de qualidade sobre processos de IA',
      'Monitoramento panorâmico de múltiplas frentes operacionais',
      'Critérios de validação para comunicações e relatórios críticos',
      'Governança entre autonomia tecnológica e supervisão executiva',
    ],
    businessApplications: [
      {
        sector: 'Qualidade & Governança',
        application:
          'Atua como barreira de validação para respostas sensíveis, garantindo precisão antes do envio externo.',
      },
      {
        sector: 'Gestão Executiva',
        application:
          'Oferece visão macro da operação com foco em consistência, confiabilidade e padrão institucional.',
      },
    ],
    connectedSystems: ['Camada de Governança', 'Monitoramento de Qualidade', 'Fluxos Executivos'],
    heroDepth: 0.5,
  },
];
