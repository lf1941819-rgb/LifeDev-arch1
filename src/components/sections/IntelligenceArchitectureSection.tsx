import { usePrerender } from '@/src/hooks/usePrerender';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Play, RotateCcw, ArrowRight, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from '@/src/components/ui/Button';
import { AI_AGENTS, AgentProfile } from '@/src/data/agents';
import { cn } from '@/src/lib/utils';

interface Scenario {
  id: string;
  title: string;
  requestText: string;
  orchestrationNote: string;
  activeAgentIds: AgentProfile['id'][];
  tools: string[];
  outcomeText: string;
  stageDetails: {
    step: number;
    label: string;
    detail: string;
  }[];
}

const SCENARIOS: Scenario[] = [
  {
    id: 'commercial',
    title: 'Qualificação Comercial & CRM',
    requestText:
      'Lead solicita orçamento para plataforma web integrada com atendimento automatizado.',
    orchestrationNote:
      'O núcleo interpreta o escopo, extrai urgência e roteia a demanda para os agentes comerciais e de coordenação.',
    activeAgentIds: ['lyra', 'rango', 'linda'],
    tools: ['Formulário Validado', 'WhatsApp Business', 'CRM de Leads'],
    outcomeText:
      'Lead qualificado, contexto estruturado salvo no banco relacional e pauta pronta para diagnóstico executivo.',
    stageDetails: [
      {
        step: 0,
        label: 'Solicitação Empresarial',
        detail: 'Entrada capturada com dados do solicitante, empresa, escopo e origem.',
      },
      {
        step: 1,
        label: 'Núcleo de Orquestração',
        detail: 'Decomposição da demanda em triagem inicial, enriquecimento e registro comercial.',
      },
      {
        step: 2,
        label: 'Agentes Especializados',
        detail: 'Lyra coordena o fluxo · Rango conduz a qualificação inicial · Linda organiza o pipeline.',
      },
      {
        step: 3,
        label: 'Ferramentas e Sistemas',
        detail: 'Sincronização com formulário web, canal WhatsApp e registros de CRM.',
      },
      {
        step: 4,
        label: 'Execução e Resultados',
        detail: 'Atendimento acelerado, histórico organizado e equipe humana acionada com contexto completo.',
      },
    ],
  },
  {
    id: 'audit',
    title: 'Auditoria Operacional & Governança',
    requestText:
      'Diretoria precisa consolidar pedidos, detectar divergências de cadastro e validar entregas.',
    orchestrationNote:
      'O orquestrador distribui leitura de registros para auditoria analítica, consolidação e revisão crítica.',
    activeAgentIds: ['lyra', 'kronos', 'lara'],
    tools: ['Banco PostgreSQL', 'Módulo Financeiro', 'Camada de Auditoria'],
    outcomeText:
      'Relatório consolidado com inconsistências sinalizadas e validação crítica antes da aprovação.',
    stageDetails: [
      {
        step: 0,
        label: 'Solicitação Empresarial',
        detail: 'Gatilho de fechamento operacional ou solicitação direta da gestão.',
      },
      {
        step: 1,
        label: 'Núcleo de Orquestração',
        detail: 'Abertura de rotina de inspeção cruzada entre pedidos, cadastros e regras.',
      },
      {
        step: 2,
        label: 'Agentes Especializados',
        detail: 'Lyra coordena etapas · Kronos audita consistência · Lara valida qualidade final.',
      },
      {
        step: 3,
        label: 'Ferramentas e Sistemas',
        detail: 'Consulta estruturada em tabelas de pedidos, leads e logs operacionais.',
      },
      {
        step: 4,
        label: 'Execução e Resultados',
        detail: 'Visibilidade executiva segura com redução de falhas operacionais e retrabalho.',
      },
    ],
  },
  {
    id: 'infra',
    title: 'Integração de Sistemas & APIs',
    requestText:
      'Empresa precisa conectar portal digital, pagamentos e rotinas internas sem planilhas.',
    orchestrationNote:
      'O núcleo aciona engenharia de infraestrutura, validação de segurança e acompanhamento contínuo.',
    activeAgentIds: ['lyra', 'gravity', 'lara'],
    tools: ['APIs REST & Webhooks', 'Stripe & Checkout', 'Painel Administrativo'],
    outcomeText:
      'Fluxo ponta a ponta entre entrada do cliente, processamento transacional e operação no backoffice.',
    stageDetails: [
      {
        step: 0,
        label: 'Solicitação Empresarial',
        detail: 'Evento transacional ou necessidade de sincronização entre plataformas distintas.',
      },
      {
        step: 1,
        label: 'Núcleo de Orquestração',
        detail: 'Roteamento de eventos com controle de contrato de dados e tratamento de falhas.',
      },
      {
        step: 2,
        label: 'Agentes Especializados',
        detail: 'Lyra alinha dependências · Gravity executa integrações · Lara supervisiona integridade.',
      },
      {
        step: 3,
        label: 'Ferramentas e Sistemas',
        detail: 'Comunicação entre webhooks, processador financeiro e painel de gestão.',
      },
      {
        step: 4,
        label: 'Execução e Resultados',
        detail: 'Infraestrutura coesa operando sem intervenção manual entre etapas.',
      },
    ],
  },
];

const PIPELINE_STEPS = [
  'Solicitação Empresarial',
  'Núcleo de Orquestração',
  'Agentes Especializados',
  'Ferramentas e Sistemas',
  'Execução e Resultados',
];

interface IntelligenceArchitectureSectionProps {
  onSelectAgent: (agent: AgentProfile) => void;
}

export function IntelligenceArchitectureSection({
  onSelectAgent,
}: IntelligenceArchitectureSectionProps) {
  const prerender = usePrerender();
  const [scenarioId, setScenarioId] = useState<string>(SCENARIOS[0].id);
  const [activeStep, setActiveStep] = useState<number>(2);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const scenario = SCENARIOS.find((s) => s.id === scenarioId) || SCENARIOS[0];
  const activeAgents = AI_AGENTS.filter((a) => scenario.activeAgentIds.includes(a.id));
  const currentStageInfo = scenario.stageDetails[activeStep] || scenario.stageDetails[0];

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setActiveStep((prev) => {
        if (prev >= 4) {
          setIsPlaying(false);
          return 4;
        }
        return prev + 1;
      });
    }, 1100);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const handleSimulate = () => {
    setActiveStep(0);
    setIsPlaying(true);
  };

  return (
    <section
      id="arquitetura-ia"
      className="py-20 lg:py-28 bg-dark text-white border-b border-graphite-border relative overflow-hidden"
    >
      <div className="absolute inset-0 arch-grid-dark opacity-70 pointer-events-none" />

      <div className="section-container relative z-10 space-y-10">
        {/* Section Header + Demo Clarifier */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7 space-y-3">
            <span className="editorial-kicker-dark">
              <span className="w-2 h-2 bg-primary inline-block" aria-hidden="true" />
              Arquitetura Visual de Inteligência
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-white leading-[1.06]">
              Como uma solicitação é orquestrada entre agentes e sistemas.
            </h2>
          </div>
          <div className="lg:col-span-5 space-y-2 lg:text-right">
            <span className="inline-block text-[11px] font-mono uppercase tracking-wider text-primary font-semibold">
              Demonstração Arquitetural Interativa
            </span>
            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
              Simulação visual do roteamento entre núcleo de orquestração, agentes especializados e ferramentas conectadas.
            </p>
          </div>
        </div>

        {/* Scenario Switcher & Controls */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 p-4 rounded-xl bg-graphite border border-graphite-border">
          <div className="flex flex-wrap items-center gap-2">
            {SCENARIOS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setIsPlaying(false);
                  setScenarioId(item.id);
                  setActiveStep(2);
                }}
                className={cn(
                  'px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap',
                  scenarioId === item.id
                    ? 'bg-primary text-white'
                    : 'bg-dark text-zinc-300 border border-graphite-border hover:border-zinc-500'
                )}
              >
                {item.title}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <Button size="sm" variant="primary" onClick={handleSimulate}>
              <Play className="w-3.5 h-3.5 mr-1.5" />
              Simular Distribuição
            </Button>
            <Button
              size="sm"
              variant="outline-dark"
              onClick={() => {
                setIsPlaying(false);
                setActiveStep(0);
              }}
            >
              <RotateCcw className="w-3.5 h-3.5 mr-1.5" />
              Reiniciar
            </Button>
          </div>
        </div>

        {/* 5-Stage Visual Orchestration Pipeline */}
        <div className="rounded-2xl bg-graphite/95 border border-graphite-border p-6 sm:p-8 lg:p-10 space-y-8">
          {/* Top Pipeline Nodes Row */}
          <div className="grid grid-cols-1 sm:grid-cols-5 gap-3 items-stretch">
            {PIPELINE_STEPS.map((label, idx) => {
              const isCurrent = activeStep === idx;
              const isCompleted = activeStep > idx;
              return (
                <button
                  key={label}
                  type="button"
                  onClick={() => {
                    setIsPlaying(false);
                    setActiveStep(idx);
                  }}
                  className={cn(
                    'relative p-4 rounded-xl border text-left transition-all duration-200 cursor-pointer flex flex-col justify-between gap-3',
                    isCurrent
                      ? 'bg-dark border-primary shadow-[0_0_24px_rgba(227,28,45,0.22)]'
                      : isCompleted
                      ? 'bg-dark/80 border-primary/45'
                      : 'bg-dark/50 border-graphite-border hover:border-zinc-500'
                  )}
                >
                  <div className="flex items-center justify-between text-[11px] font-mono">
                    <span
                      className={cn(
                        'font-semibold tabular-metrics',
                        isCurrent || isCompleted ? 'text-primary' : 'text-zinc-500'
                      )}
                    >
                      0{idx + 1}
                    </span>
                    <span
                      className={cn(
                        'w-2 h-2 rounded-xs',
                        isCurrent ? 'bg-primary' : isCompleted ? 'bg-primary/60' : 'bg-zinc-700'
                      )}
                      aria-hidden="true"
                    />
                  </div>
                  <p
                    className={cn(
                      'font-display font-bold text-xs sm:text-sm leading-snug',
                      isCurrent || isCompleted ? 'text-white' : 'text-zinc-400'
                    )}
                  >
                    {label}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Interactive SVG Signal Routing Map */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch pt-2">
            {/* Request & Orchestrator Node */}
            <div className="lg:col-span-4 space-y-4">
              <div
                className={cn(
                  'p-5 rounded-xl border transition-colors',
                  activeStep === 0
                    ? 'bg-dark border-primary'
                    : 'bg-dark/70 border-graphite-border'
                )}
              >
                <span className="text-[11px] font-mono text-primary font-semibold uppercase block mb-1.5">
                  01 · Solicitação Empresarial
                </span>
                <p className="text-sm text-zinc-200 leading-relaxed">{scenario.requestText}</p>
              </div>

              <div className="flex justify-center" aria-hidden="true">
                <svg width="24" height="28" viewBox="0 0 24 28">
                  <line
                    x1="12"
                    y1="0"
                    x2="12"
                    y2="28"
                    stroke={activeStep >= 1 ? '#E31C2D' : '#2E2E38'}
                    strokeWidth="2"
                    className={activeStep >= 1 ? 'animate-signal-flow' : ''}
                  />
                </svg>
              </div>

              <div
                className={cn(
                  'p-5 rounded-xl border transition-colors',
                  activeStep === 1
                    ? 'bg-dark border-primary'
                    : 'bg-dark/70 border-graphite-border'
                )}
              >
                <span className="text-[11px] font-mono text-primary font-semibold uppercase block mb-1.5">
                  02 · Núcleo de Orquestração LD
                </span>
                <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                  {scenario.orchestrationNote}
                </p>
              </div>
            </div>

            {/* Distributed Agents Column */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-4">
              <div
                className={cn(
                  'flex-grow p-5 rounded-xl border transition-colors space-y-4',
                  activeStep === 2
                    ? 'bg-dark border-primary'
                    : 'bg-dark/70 border-graphite-border'
                )}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono text-primary font-semibold uppercase">
                    03 · Agentes Ativados no Fluxo
                  </span>
                  <span className="text-[11px] font-mono text-zinc-500">
                    Clique para inspecionar
                  </span>
                </div>

                <div className="space-y-3">
                  {activeAgents.map((agent) => (
                    <button
                      key={agent.id}
                      type="button"
                      onClick={() => onSelectAgent(agent)}
                      className="w-full p-3 rounded-lg bg-graphite border border-graphite-border hover:border-primary transition-colors flex items-center gap-3.5 text-left cursor-pointer group"
                    >
                      <img
                        src={agent.portrait}
                        alt={agent.name}
                        className="w-12 h-12 rounded-lg object-cover object-top shrink-0 border border-graphite-border"
                      />
                      <div className="min-w-0 flex-grow">
                        <div className="flex items-center gap-2">
                          <span className="font-display font-bold text-sm text-white group-hover:text-primary transition-colors">
                            {agent.name}
                          </span>
                          <span className="font-mono text-[10px] text-zinc-500">
                            {agent.code}
                          </span>
                        </div>
                        <p className="text-xs text-zinc-400 truncate">{agent.specialty}</p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-zinc-500 group-hover:text-primary shrink-0" />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Systems & Execution Result Column */}
            <div className="lg:col-span-3 flex flex-col justify-between gap-4">
              <div
                className={cn(
                  'p-5 rounded-xl border transition-colors space-y-3',
                  activeStep === 3
                    ? 'bg-dark border-primary'
                    : 'bg-dark/70 border-graphite-border'
                )}
              >
                <span className="text-[11px] font-mono text-primary font-semibold uppercase block">
                  04 · Ferramentas &amp; Sistemas
                </span>
                <div className="space-y-2">
                  {scenario.tools.map((tool) => (
                    <div
                      key={tool}
                      className="px-3 py-2 rounded-md bg-graphite border border-graphite-border text-xs font-mono text-zinc-200"
                    >
                      {tool}
                    </div>
                  ))}
                </div>
              </div>

              <div
                className={cn(
                  'p-5 rounded-xl border transition-colors space-y-2 flex-grow',
                  activeStep === 4
                    ? 'bg-dark border-primary'
                    : 'bg-dark/70 border-graphite-border'
                )}
              >
                <span className="text-[11px] font-mono text-primary font-semibold uppercase block">
                  05 · Execução &amp; Resultado
                </span>
                <p className="text-xs sm:text-sm text-zinc-200 leading-relaxed">
                  {scenario.outcomeText}
                </p>
              </div>
            </div>
          </div>

          {/* Active Stage Readout Footer */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`${scenario.id}-${activeStep}`}
              initial={prerender ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="p-4 sm:p-5 rounded-xl bg-dark border border-graphite-border flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <span className="text-xs font-mono text-primary font-semibold">
                  ETAPA 0{currentStageInfo.step + 1} · {currentStageInfo.label}
                </span>
                <p className="text-sm text-zinc-200">{currentStageInfo.detail}</p>
              </div>
              <Button asChild variant="primary" size="sm">
                <Link to="/orcamento" className="shrink-0">
                  Arquitetar na Minha Empresa
                  <ArrowUpRight className="ml-1.5 w-3.5 h-3.5" />

                </Link>
              </Button>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
