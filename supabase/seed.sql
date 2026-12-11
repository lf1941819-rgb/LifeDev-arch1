-- Institutional content from src/constants.ts and src/data/agents.ts.

-- Stable keys preserve previously imported records and administrative edits.

-- Portfolio entries are architectural references, with no customer attribution.

-- Testimonials and operational records are intentionally left empty.

begin;

insert into public.services (
  slug, code, title, layer, category, short_description, description, content, architecture, deliverables, price_range, status, created_at
) values
  (
    'sistemas-web',
    '01',
    'Sistemas Proprietários & Plataformas',
    'CAMADA DE ENGENHARIA CORE',
    'Sistemas Proprietários',
    'Software sob medida com regras de negócio próprias, bancos relacionais estruturados e controle de acesso multi-perfil.',
    'Desenvolvimento de plataformas SaaS, núcleos operacionais, CRMs e sistemas internos desenhados para dar autonomia tecnológica à sua empresa.',
    'Quando ferramentas genéricas limitam a operação, a empresa perde velocidade e margem. Projetamos sistemas web proprietários com modelagem relacional, APIs dedicadas e regras de negócio exclusivas.',
    'PostgreSQL / Supabase · Controle de acesso por perfil · APIs dedicadas',
    array['Arquitetura de dados e regras operacionais proprietárias', 'Autenticação segura e controle granular de permissões', 'Módulos web de alta responsividade para operação contínua', 'Base documentada e preparada para evoluções de produto'],
    'Desenvolvimento modular',
    'published',
    '2026-04-04T00:00:00.000Z'
  ),
  (
    'automacoes',
    '02',
    'IA Aplicada, Agentes Autônomos & Automação',
    'CAMADA DE INTELIGÊNCIA & AGENTES',
    'IA & Agentes Autônomos',
    'Agentes especializados, orquestração de workflows e modelos conectados aos dados e sistemas reais da empresa.',
    'Construímos agentes autônomos e pipelines de automação que executam triagem, qualificação, atendimento e integração entre sistemas em tempo real.',
    'Inteligência artificial aplicada exige engenharia de contexto, governança e integração segura. Conectamos modelos de IA, webhooks e APIs corporativas para automatizar processos críticos com rastreabilidade.',
    'Agentes Especializados · Orquestração de APIs · Fluxos Auditáveis',
    array['Agentes inteligentes integrados ao atendimento e operação interna', 'Automação de captura, enriquecimento e roteamento de demandas', 'Orquestração via webhooks entre CRM, WhatsApp, e-mail e ERP', 'Controle de falhas, registros de execução e governança de dados'],
    'Projetos específicos',
    'published',
    '2026-04-06T00:00:00.000Z'
  ),
  (
    'paineis-admin',
    '03',
    'Sistemas de Inteligência Operacional & Backoffice',
    'CAMADA DE COMANDO OPERACIONAL',
    'Inteligência Operacional',
    'Centros de comando executivo para gerir leads, pedidos, conteúdos, auditoria e fluxos críticos em uma única interface.',
    'Painéis administrativos e interfaces de gestão construídos para consolidar dados dispersos em decisões rápidas e rastreáveis.',
    'Unificamos a operação da empresa em ambientes administrativos de alta legibilidade, permitindo acompanhamento em tempo real de pipelines comerciais, financeiros e operacionais.',
    'Painéis Executivos · CRM Integrado · Logs & Governança',
    array['Painel consolidado de indicadores operacionais e comerciais', 'Gestão completa de funil de leads e status de atendimento', 'Módulos editoriais e controle de ativos digitais', 'Trilha de auditoria e configurações centralizadas'],
    'Incluso em sistemas',
    'published',
    '2026-04-05T00:00:00.000Z'
  ),
  (
    'sites-profissionais',
    '04',
    'Plataformas Institucionais de Alta Autoridade',
    'CAMADA DE INFRAESTRUTURA DIGITAL',
    'Plataformas Digitais',
    'Presença tecnológica proprietária projetada para comunicar posicionamento avançado e converter decisores.',
    'Construímos interfaces corporativas com design de produto enterprise, performance técnica e integração nativa ao ecossistema comercial.',
    'Uma plataforma institucional na Life DevTech opera como porta de entrada tecnológica: posiciona a marca com precisão, educa o comprador corporativo e alimenta diretamente o sistema de CRM.',
    'React / TypeScript · Arquitetura modular · SEO técnico estruturado',
    array['Arquitetura de posicionamento e conversão corporativa', 'Sistema visual proprietário e responsividade integral', 'Integração nativa com captura de leads e atendimento direto', 'Estrutura preparada para expansão de módulos digitais'],
    'Sob consulta',
    'published',
    '2026-04-01T00:00:00.000Z'
  ),
  (
    'landing-pages',
    '05',
    'Interfaces de Conversão & Captação Qualificada',
    'CAMADA DE AQUISIÇÃO',
    'Aquisição Digital',
    'Páginas de alta precisão focadas em capturar demanda com validação de dados, contexto técnico e baixa fricção.',
    'Estruturas rápidas e objetivas para transformar campanhas de tráfego qualificado em oportunidades comerciais organizadas.',
    'Cada interface de captação é desenhada para explicar propostas complexas com clareza imediata e registrar leads estruturados com contexto completo de origem e escopo.',
    'Validação Zod · Captura de contexto · Integração WhatsApp e CRM',
    array['Narrativa técnica e comercial orientada à decisão', 'Formulários validados com metadados de entrada', 'Roteamento direto para pipeline comercial e WhatsApp', 'Carregamento ágil em conexões móveis e desktop'],
    'A partir de R$ 1.500',
    'published',
    '2026-04-02T00:00:00.000Z'
  ),
  (
    'ecommerce',
    '06',
    'Infraestrutura de Comércio & Checkout Digital',
    'CAMADA TRANSACIONAL',
    'Infraestrutura Transacional',
    'Ambientes transacionais preparados para operar catálogo, pagamentos integrados e controle de pedidos em escala.',
    'Estruturas de venda online conectadas a gateways seguros, gestão de faturamento e fluxo operacional unificado.',
    'Desenvolvemos arquiteturas de venda online com estabilidade no checkout, integração direta com Stripe e visibilidade administrativa completa sobre transações e pedidos.',
    'Checkout integrado (Stripe) · Gestão de pedidos · Banco relacional',
    array['Catálogo estruturado e jornada de checkout sem ruído', 'Integração transacional segura com gateways de pagamento', 'Painel de controle de pedidos, status e faturamento', 'Arquitetura escalável para novas linhas de oferta'],
    'Sob consulta',
    'published',
    '2026-04-03T00:00:00.000Z'
  )
on conflict do nothing;

insert into public.content_posts (
  slug, title, summary, content, cover_asset_key, author, category, status, published_at
) values
  (
    'por-que-site-profissional-2026',
    'Por que sua empresa precisa de infraestrutura digital proprietária em 2026',
    'O mercado digital mudou. Ter apenas uma página estática não sustenta autoridade tecnológica nem inteligência comercial.',
    'A presença digital de uma organização funciona como seu principal ativo de validação técnica e comercial. Antes de iniciar uma conversa, decisores avaliam clareza de proposta, solidez de arquitetura e integração com o atendimento.

Uma plataforma desenvolvida sob medida alinha narrativa institucional, arquitetura de software e conexão direta com o CRM e fluxos automatizados da empresa.',
    'aboutStudio',
    'Equipe Life DevTech',
    'Estratégia',
    'published',
    '2026-04-15T00:00:00-03:00'
  ),
  (
    'landing-page-nao-e-so-design',
    'Interfaces de conversão não são só design: são engenharia de decisão',
    'Entenda como hierarquia visual, copy objetiva e validação de dados transformam tráfego em demandas qualificadas.',
    'Muitas empresas investem em estética isolada, mas ignoram a sequência lógica que leva o visitante à ação. Uma página de conversão eficiente combina proposição de valor imediata, detalhamento claro de escopo e remoção de atritos no formulário.

Na engenharia da Life DevTech, cada ponto de contato registra informações realmente úteis ao time técnico e comercial — como tipo de solução, faixa de investimento e objetivo operacional.',
    'systemDesign',
    'Leonardo Freire',
    'Conversão',
    'published',
    '2026-04-18T00:00:00-03:00'
  ),
  (
    'quando-criar-sistema-web-sob-medida',
    'Quando substituir planilhas por um sistema proprietário e automação com IA',
    'Ferramentas genéricas têm limites claros. Saiba identificar o momento de construir software e inteligência operacional própria.',
    'Quando a operação cresce, o excesso de processos manuais, retrabalho entre planilhas e falta de visibilidade gerencial passam a custar mais caro do que o desenvolvimento de um sistema próprio.

Um sistema web customizado combinado com automação inteligente consolida regras de negócio específicas da organização, oferece painéis por perfil de acesso e integra dados financeiros, comerciais e operacionais em um ambiente seguro.',
    'softwareArchitecture',
    'Engenharia Life DevTech',
    'Engenharia',
    'published',
    '2026-04-20T00:00:00-03:00'
  ),
  (
    'erros-site-amador',
    '5 falhas arquiteturais que comprometem a autoridade tecnológica de uma empresa',
    'Inconsistência visual, lentidão e ausência de fluxo integrado reduzem a confiança de compradores corporativos.',
    'Lentidão no carregamento, inconsistência tipográfica, formulários sem validação e ausência de resposta clara em dispositivos móveis afastam compradores qualificados nos primeiros segundos.

Corrigir esses pontos exige disciplina de engenharia e design de produto: sistema visual coeso, contraste adequado, rotas funcionais e infraestrutura preparada para responder com estabilidade.',
    'digitalInfra',
    'Design de Produto',
    'Arquitetura',
    'published',
    '2026-04-22T00:00:00-03:00'
  ),
  (
    'gerar-leads-whatsapp-trafego',
    'Como conectar aquisição digital, automação e WhatsApp em um funil único',
    'A estrutura prática para transformar investimentos em mídia em conversas comerciais rastreadas.',
    'Anúncios precisam apontar para ambientes preparados para responder rápido às dúvidas do comprador. Quando a interface apresenta claramente a capacidade técnica e oferece caminhos tanto para diagnóstico detalhado quanto para atendimento imediato via WhatsApp, a eficiência comercial aumenta de forma consistente.',
    'aiAutomation',
    'Estratégia Digital',
    'Operação',
    'published',
    '2026-04-25T00:00:00-03:00'
  ),
  (
    'diferenca-site-lp-sistema',
    'Diferença entre Plataforma Institucional, Interface de Conversão e Sistema Web',
    'Escolha a arquitetura tecnológica adequada para o estágio e objetivo atual da sua organização.',
    'Cada ativo digital cumpre um papel específico: a plataforma institucional estabelece autoridade e apresenta todo o ecossistema tecnológico; a interface de conversão concentra a atenção em uma oferta específica; e o sistema web automatiza operações internas, portais de clientes e fluxos complexos de dados e IA.',
    'heroEngineering',
    'Arquitetura de Soluções',
    'Sistemas',
    'published',
    '2026-04-27T00:00:00-03:00'
  )
on conflict do nothing;

insert into public.faqs (
  slug, question, answer, display_order, status
) values
  (
    'escopo',
    'Qual o escopo de atuação da Life DevTech?',
    'Atuamos na engenharia de sistemas web proprietários, inteligência artificial aplicada, agentes autônomos, automação operacional, plataformas institucionais de alto padrão e infraestruturas de venda digital.',
    1,
    'published'
  ),
  (
    'agentes-integrados',
    'Vocês desenvolvem agentes autônomos e soluções de IA integradas a sistemas existentes?',
    'Sim. Projetamos agentes e fluxos inteligentes conectados por APIs e webhooks ao CRM, atendimento (como WhatsApp), bancos de dados e sistemas internos já utilizados pela empresa.',
    2,
    'published'
  ),
  (
    'investimento-e-prazo',
    'Qual o investimento e prazo médio dos projetos?',
    'Interfaces de conversão começam em R$ 1.500 (prazo típico de 7 a 15 dias). Plataformas institucionais variam de 20 a 45 dias. Sistemas proprietários e automações com IA trabalham em desenvolvimento modular após diagnóstico técnico.',
    3,
    'published'
  ),
  (
    'propriedade-do-software',
    'As soluções desenvolvidas pertencem à empresa contratante?',
    'Sim. Desenvolvemos arquiteturas proprietárias alinhadas às regras de negócio da organização, com base técnica documentada, segurança de acesso e autonomia evolutiva.',
    4,
    'published'
  ),
  (
    'diagnostico',
    'Como funciona o diagnóstico técnico inicial?',
    'Você envia os objetivos e requisitos pelo formulário de diagnóstico ou nos aciona pelo WhatsApp. Analisamos a arquitetura necessária e respondemos com uma proposta técnica e comercial em até 24 horas úteis.',
    5,
    'published'
  ),
  (
    'acompanhamento',
    'Vocês oferecem acompanhamento e evolução pós-implantação?',
    'Sim. Mantemos planos de sustentação e evolução contínua para expandir módulos, ajustar integrações e acompanhar o crescimento operacional da plataforma.',
    6,
    'published'
  )
on conflict do nothing;

insert into public.portfolio_items (
  slug, title, category, short_description, full_description, cover_asset_key, entry_kind, status
) values
  (
    'sys-01',
    'Núcleo Corporativo Unificado: Aquisição, CRM e Backoffice',
    'Sistemas Proprietários',
    'Sistema desenvolvido para consolidar presença de alto impacto, qualificação de leads com captura de contexto de entrada e gestão operacional em banco de dados relacional com controle de acesso.',
    'SYS-01 · Arquitetura Proprietária

Plataforma integrada que conecta camada pública comercial ao painel de operação.

Sistema desenvolvido para consolidar presença de alto impacto, qualificação de leads com captura de contexto de entrada e gestão operacional em banco de dados relacional com controle de acesso.

- Portal público orientado à conversão executiva B2B
- Painel administrativo com módulos de CRM, Conteúdo e Financeiro
- Persistência relacional e segurança por políticas de acesso

Tecnologias
React · TypeScript · Supabase · PostgreSQL',
    'softwareArchitecture',
    'architecture_reference',
    'published'
  ),
  (
    'agt-02',
    'Pipeline de Agentes Autônomos & Roteamento Comercial',
    'IA & Agentes',
    'Arquitetura aplicada para receber demandas em tempo real, validar parâmetros técnicos, estruturar o diagnóstico inicial e acionar fluxos automáticos entre sistemas internos e canais diretos.',
    'AGT-02 · Motor de Automação & IA

Orquestração inteligente entre formulários, modelos de IA, webhooks e atendimento.

Arquitetura aplicada para receber demandas em tempo real, validar parâmetros técnicos, estruturar o diagnóstico inicial e acionar fluxos automáticos entre sistemas internos e canais diretos.

- Validação determinística de entradas e metadados de origem
- Integração entre rotinas automatizadas de IA e equipe humana
- Rastreabilidade de eventos e logs de execução operacional

Tecnologias
APIs REST · Webhooks · Modelos de IA · Orquestração',
    'aiAutomation',
    'architecture_reference',
    'published'
  ),
  (
    'inf-03',
    'Infraestrutura Digital de Receita e Checkout Integrado',
    'Infraestrutura Digital',
    'Estrutura modular projetada para operar ofertas digitais com estabilidade no fluxo de pagamento, conciliação de pedidos no painel administrativo e escalabilidade de catálogo.',
    'INF-03 · Ativo Transacional

Arquitetura de vendas online conectada a processamento financeiro e gestão de pedidos.

Estrutura modular projetada para operar ofertas digitais com estabilidade no fluxo de pagamento, conciliação de pedidos no painel administrativo e escalabilidade de catálogo.

- Processamento integrado de pagamentos via Stripe
- Controle completo de pedidos, status e faturamento
- Interface responsiva de baixa fricção para decisão de compra

Tecnologias
TypeScript · Stripe · Banco Relacional · Cloud',
    'digitalInfra',
    'architecture_reference',
    'published'
  )
on conflict do nothing;

insert into public.ai_agents (
  slug, code, name, species, specialty, short_role, summary, description, responsibilities, capabilities, business_applications, connected_systems, portrait_asset, cutout_asset, hero_depth, display_order, status
) values
  (
    'lyra',
    'AGT-01',
    'LYRA',
    'Elefantinha azul · Núcleo de Coordenação',
    'Coordenação, Inteligência Principal e Estratégia',
    'Coordenação & Estratégia',
    'Orquestradora central da equipe de inteligência. Conecta objetivos de negócio, distribui tarefas entre agentes e mantém coerência operacional.',
    'Lyra representa a camada de coordenação executiva da arquitetura Life DevTech. É responsável por interpretar solicitações complexas, decompor demandas em etapas acionáveis e sincronizar os agentes especializados para atuar de forma coordenada.',
    array['Interpretar o contexto completo de solicitações empresariais e priorizar execuções', 'Distribuir subtarefas entre os agentes especializados conforme competência técnica', 'Consolidar retornos parciais em decisões estruturadas e consistentes', 'Garantir alinhamento entre metas comerciais, regras internas e operação contínua'],
    array['Orquestração multi-agente com roteamento contextual', 'Memória operacional compartilhada entre fluxos', 'Síntese executiva de informações dispersas', 'Escalonamento inteligente para intervenção humana quando necessário'],
    '[{"sector":"Diretoria & Gestão","application":"Centraliza solicitações interdepartamentais e coordena rotinas entre comercial, atendimento e backoffice."},{"sector":"Atendimento Consultivo","application":"Recebe o briefing inicial do cliente, identifica o tipo de demanda e aciona os fluxos técnicos adequados."}]',
    array['Motor de Orquestração LD', 'CRM Corporativo', 'Base de Conhecimento'],
    'src/assets/images/agent_lyra_portrait_1796915535142.jpg',
    'src/assets/images/agent_lyra_cutout.webp',
    1,
    1,
    'published'
  ),
  (
    'kronos',
    'AGT-02',
    'KRONOS',
    'Coruja · Inteligência Analítica',
    'Auditoria, Análise e Execução Estratégica',
    'Auditoria & Análise',
    'Agente de análise profunda, verificação de consistência, auditoria de dados e estruturação de decisões estratégicas.',
    'Kronos atua na leitura crítica de cenários, auditoria de registros operacionais e validação lógica de processos. Seu papel é garantir que nenhuma decisão automatizada ou relatório avance com lacunas, inconsistências ou desvios de regra.',
    array['Auditar fluxos operacionais, registros financeiros e históricos de interação', 'Detectar gargalos, gargalos de conversão e anomalias em processos digitais', 'Estruturar diagnósticos técnicos orientados a evidências reais do negócio', 'Apoiar a execução estratégica com análises comparativas organizadas'],
    array['Inspeção estruturada de documentos, formulários e tabelas', 'Verificação de conformidade com regras de negócio', 'Mapeamento de riscos operacionais e pontos de atrito', 'Geração de pareceres analíticos para liderança'],
    '[{"sector":"Operações & Compliance","application":"Revisa cadastros, propostas e contratos antes da aprovação final, reduzindo falhas operacionais."},{"sector":"Gestão Financeira","application":"Monitora divergências entre pedidos, status de pagamento e lançamentos administrativos."}]',
    array['Banco Relacional', 'Trilhas de Auditoria', 'Módulo Financeiro'],
    'src/assets/images/agent_kronos_portrait_1796915534803.jpg',
    'src/assets/images/agent_kronos_cutout.webp',
    0.45,
    2,
    'published'
  ),
  (
    'rango',
    'AGT-03',
    'RANGO',
    'Calango · Comunicação & Aquisição',
    'Redes Sociais, Prospecção e Presença Digital',
    'Prospecção & Presença',
    'Agente focado em alcance digital, qualificação de contatos de entrada, comunicação ativa e conversão multicanal.',
    'Rango conecta a camada pública da empresa aos canais de aquisição. Dinâmico e expressivo, atua na captura de oportunidades, triagem ágil de leads vindos de campanhas e manutenção de uma comunicação comercial consistente.',
    array['Atender contatos iniciais vindos de sites, landing pages e canais sociais', 'Qualificar interesse comercial, escopo preliminar e urgência do solicitante', 'Organizar pautas, respostas iniciais e fluxos de nutrição digital', 'Encaminhar oportunidades prontas com contexto completo ao time comercial'],
    array['Qualificação dinâmica de leads em tempo real', 'Integração direta entre formulários web, WhatsApp e CRM', 'Adaptação de linguagem para diferentes perfis de público', 'Rastreamento de origem de campanhas e pontos de entrada'],
    '[{"sector":"Comercial & Vendas","application":"Responde leads imediatamente após o preenchimento do formulário, coleta requisitos e agenda diagnóstico."},{"sector":"Marketing & Posicionamento","application":"Estrutura sequências de conteúdo e comunicação alinhadas ao posicionamento da marca."}]',
    array['WhatsApp Business', 'Formulários Web', 'Pipeline de Leads'],
    'src/assets/images/agent_rango_portrait_1796915536773.jpg',
    'src/assets/images/agent_rango_cutout.webp',
    0.72,
    3,
    'published'
  ),
  (
    'linda',
    'AGT-04',
    'LINDA',
    'Raposa ruiva · Inteligência Comercial',
    'Operações, Relatórios e Inteligência Comercial',
    'Operações & Relatórios',
    'Especialista em acompanhar o funil de receita, estruturar relatórios gerenciais e transformar interações em inteligência comercial.',
    'Linda une elegância executiva e precisão operacional. Monitora o andamento de propostas, organiza o pipeline comercial em etapas claras e entrega visão consolidada para gestores acompanharem a evolução do negócio.',
    array['Acompanhar a evolução de leads desde o primeiro contato até o fechamento', 'Estruturar relatórios claros de desempenho comercial e operacional', 'Identificar oportunidades paradas no funil e sugerir ações de acompanhamento', 'Padronizar o registro de propostas, faixas de escopo e retornos'],
    array['Organização automatizada de pipelines e status comerciais', 'Consolidação de relatórios executivos por período e origem', 'Alertas de acompanhamento para oportunidades prioritárias', 'Interface direta com módulos de CRM e pedidos'],
    '[{"sector":"Diretoria Comercial","application":"Entrega visibilidade clara sobre volume de demandas recebidas, estágio de negociação e prioridades do dia."},{"sector":"Atendimento B2B","application":"Mantém histórico organizado de cada empresa atendida para reuniões de acompanhamento."}]',
    array['Painel Administrativo', 'CRM de Oportunidades', 'Relatórios Executivos'],
    'src/assets/images/agent_linda_portrait_1796915536869.jpg',
    'src/assets/images/agent_linda_cutout.webp',
    0.78,
    4,
    'published'
  ),
  (
    'gravity',
    'AGT-05',
    'GRAVITY',
    'Polvo · Engenharia & Infraestrutura',
    'Infraestrutura, Otimização e Engenharia',
    'Infraestrutura & Sistemas',
    'Núcleo técnico de arquitetura, integração entre APIs, estabilidade de sistemas, automações complexas e otimização contínua.',
    'Gravity representa a capacidade multitarefa de engenharia da Life DevTech. Conecta simultaneamente bancos de dados, webhooks, gateways de pagamento, serviços em nuvem e camadas de interface para que toda a infraestrutura opere com estabilidade.',
    array['Orquestrar integrações via APIs REST, webhooks e serviços externos', 'Manter estabilidade, segurança de acesso e persistência de dados', 'Otimizar fluxos técnicos entre frontend, backend e automações', 'Viabilizar conexões entre sistemas legados e novas arquiteturas de IA'],
    array['Integração simultânea entre múltiplas plataformas corporativas', 'Automação determinística de eventos e filas operacionais', 'Arquitetura de banco relacional e controle de permissões', 'Monitoramento de integridade e resiliência de serviços'],
    '[{"sector":"TI & Engenharia Corporativa","application":"Conecta CRM, ERP, processadores de pagamento e agentes de IA em um barramento único e seguro."},{"sector":"Operações Digitais","application":"Automatiza rotinas repetitivas de sincronização de pedidos, cadastros e notificações."}]',
    array['Supabase / PostgreSQL', 'APIs & Webhooks', 'Stripe & Cloud'],
    'src/assets/images/agent_gravity_portrait_1796915536998.jpg',
    'src/assets/images/agent_gravity_cutout.webp',
    0.6,
    5,
    'published'
  ),
  (
    'lara',
    'AGT-06',
    'LARA',
    'Águia feminina · Visão Crítica & Supervisão',
    'Validação, Visão Crítica e Supervisão',
    'Validação & Supervisão',
    'Supervisora de qualidade, validação crítica de respostas e governança sobre decisões tomadas por fluxos automatizados.',
    'Lara traz visão panorâmica e critério rigoroso de supervisão. Antes de entregas críticas chegarem ao cliente ou à diretoria, valida coerência, aderência às diretrizes da marca, clareza de comunicação e segurança operacional.',
    array['Supervisionar saídas geradas por fluxos automatizados e agentes', 'Validar aderência de entregas a padrões de qualidade e governança', 'Sinalizar desvios de contexto ou necessidade de revisão humana', 'Assegurar alto padrão visual, editorial e técnico em cada entrega'],
    array['Camada de revisão e controle de qualidade sobre processos de IA', 'Monitoramento panorâmico de múltiplas frentes operacionais', 'Critérios de validação para comunicações e relatórios críticos', 'Governança entre autonomia tecnológica e supervisão executiva'],
    '[{"sector":"Qualidade & Governança","application":"Atua como barreira de validação para respostas sensíveis, garantindo precisão antes do envio externo."},{"sector":"Gestão Executiva","application":"Oferece visão macro da operação com foco em consistência, confiabilidade e padrão institucional."}]',
    array['Camada de Governança', 'Monitoramento de Qualidade', 'Fluxos Executivos'],
    'src/assets/images/agent_lara_portrait_1796915538022.jpg',
    'src/assets/images/agent_lara_cutout.webp',
    0.5,
    6,
    'published'
  )
on conflict do nothing;

insert into public.site_settings (
  id, company_display_name, main_email, main_whatsapp, instagram_url
) values
  (
    true,
    'Life Dev | Sites & Sistemas',
    'lefreiregeranuncios@gmail.com',
    '5511920559685',
    'https://www.instagram.com/leandro.estrategia/'
  )
on conflict do nothing;

commit;
