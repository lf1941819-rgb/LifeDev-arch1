import { usePrerender } from '@/src/hooks/usePrerender';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Check } from 'lucide-react';
import { motion } from 'motion/react';
import { Button } from '@/src/components/ui/Button';
import { cn } from '@/src/lib/utils';

interface InferenceStage {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  description: string;
  pillars: string[];
  activeNodes: number[];
}

const INFERENCE_STAGES: InferenceStage[] = [
  {
    id: 'domain',
    code: 'M-01',
    title: 'Especialização por Domínio Empresarial',
    subtitle: 'Contexto corporativo estruturado',
    description:
      'Adaptamos o processamento inteligente às regras, terminologias, fluxos e critérios de decisão próprios de cada operação.',
    pillars: [
      'Vocabulário e políticas da organização',
      'Leitura contextual de documentos e registros',
      'Alinhamento com restrições operacionais',
    ],
    activeNodes: [0, 1, 3, 4],
  },
  {
    id: 'processing',
    code: 'M-02',
    title: 'Processamento Inteligente & Inferência',
    subtitle: 'Sistemas de decisão e extração',
    description:
      'Transformamos entradas desestruturadas (mensagens, briefings, registros) em objetos validados prontos para uso por sistemas.',
    pillars: [
      'Classificação e triagem determinística',
      'Síntese orientada a tomada de decisão',
      'Validação de formato e consistência',
    ],
    activeNodes: [1, 2, 4, 5],
  },
  {
    id: 'data',
    code: 'M-03',
    title: 'Integração de Dados & Orquestração',
    subtitle: 'Conexão entre bancos, APIs e agentes',
    description:
      'Cada modelo especializado opera conectado a fontes reais de dados e barramentos de APIs com trilha de auditoria.',
    pillars: [
      'Consulta segura a bases relacionais',
      'Acionamento de webhooks e serviços externos',
      'Governança sobre entradas e respostas',
    ],
    activeNodes: [2, 3, 5, 6],
  },
];

const NEURAL_NODES = [
  { id: 0, x: 14, y: 24, label: 'Dados' },
  { id: 1, x: 14, y: 50, label: 'Contexto' },
  { id: 2, x: 14, y: 76, label: 'Eventos' },
  { id: 3, x: 48, y: 32, label: 'Inferência' },
  { id: 4, x: 48, y: 68, label: 'Regras' },
  { id: 5, x: 84, y: 36, label: 'Agentes' },
  { id: 6, x: 84, y: 66, label: 'Sistemas' },
];

const NEURAL_LINKS: [number, number][] = [
  [0, 3],
  [0, 4],
  [1, 3],
  [1, 4],
  [2, 3],
  [2, 4],
  [3, 5],
  [3, 6],
  [4, 5],
  [4, 6],
];

export function ProprietaryModelsSection() {
  const prerender = usePrerender();
  const [stageId, setStageId] = useState<string>('domain');
  const stage = INFERENCE_STAGES.find((s) => s.id === stageId) || INFERENCE_STAGES[0];

  return (
    <section
      id="modelos-proprietarios"
      className="py-20 lg:py-28 bg-surface-low border-b border-surface-border overflow-hidden"
    >
      <div className="section-container space-y-12">
        <motion.div
          initial={prerender ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end"
        >
          <div className="lg:col-span-7 space-y-3">
            <span className="editorial-kicker">
              <span className="w-2 h-2 bg-primary inline-block" aria-hidden="true" />
              Modelos Proprietários &amp; Inferência
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-dark leading-[1.06]">
              Arquiteturas de IA moldadas à realidade de cada operação.
            </h2>
          </div>
          <p className="lg:col-span-5 text-sm sm:text-base text-ink-muted leading-relaxed">
            Não vendemos promessas genéricas de IA. Projetamos pipelines computacionais especializados que conectam processamento inteligente, integração de dados e orquestração segura.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Interactive Neural Processing Visualizer */}
          <div className="lg:col-span-6 bg-dark text-white border border-graphite-border rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-6 relative overflow-hidden">
            <div className="absolute inset-0 arch-grid-dark opacity-70 pointer-events-none" />

            <div className="relative z-10 flex items-center justify-between border-b border-graphite-border pb-4 text-xs font-mono">
              <span className="text-primary font-semibold">
                {stage.code} · TOPOLOGIA DE PROCESSAMENTO
              </span>
              <span className="text-zinc-500">COMPUTAÇÃO APLICADA</span>
            </div>

            <div className="relative z-10 h-[280px] sm:h-[310px] w-full">
              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="w-full h-full"
                aria-label="Diagrama interativo de processamento e inferência em rede"
              >
                {NEURAL_LINKS.map(([from, to], idx) => {
                  const a = NEURAL_NODES[from];
                  const b = NEURAL_NODES[to];
                  const isActive =
                    stage.activeNodes.includes(from) && stage.activeNodes.includes(to);
                  return (
                    <g key={idx}>
                      <line
                        x1={a.x}
                        y1={a.y}
                        x2={b.x}
                        y2={b.y}
                        stroke={isActive ? '#E31C2D' : '#27272F'}
                        strokeWidth={isActive ? '0.65' : '0.3'}
                      />
                      {isActive && (
                        <line
                          x1={a.x}
                          y1={a.y}
                          x2={b.x}
                          y2={b.y}
                          stroke="#FF707B"
                          strokeWidth="0.7"
                          className="animate-signal-flow"
                        />
                      )}
                    </g>
                  );
                })}

                {NEURAL_NODES.map((node) => {
                  const isActive = stage.activeNodes.includes(node.id);
                  return (
                    <g key={node.id}>
                      <circle
                        cx={node.x}
                        cy={node.y}
                        r={isActive ? 4.2 : 3.2}
                        fill="#070709"
                        stroke={isActive ? '#E31C2D' : '#3F3F46'}
                        strokeWidth={isActive ? '0.8' : '0.5'}
                      />
                      {isActive && (
                        <circle cx={node.x} cy={node.y} r="1.5" fill="#E31C2D" />
                      )}
                      <text
                        x={node.x}
                        y={node.y + 8.5}
                        textAnchor="middle"
                        fill={isActive ? '#FFFFFF' : '#71717A'}
                        fontSize="3.4"
                        fontFamily="JetBrains Mono, monospace"
                      >
                        {node.label}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="relative z-10 pt-4 border-t border-graphite-border grid grid-cols-3 gap-3 text-xs font-mono text-zinc-400">
              <div>
                <span className="text-white block font-semibold">Ingestão</span>
                <span>Dados &amp; Contexto</span>
              </div>
              <div>
                <span className="text-white block font-semibold">Inferência</span>
                <span>Modelos &amp; Regras</span>
              </div>
              <div>
                <span className="text-white block font-semibold">Orquestração</span>
                <span>Agentes &amp; APIs</span>
              </div>
            </div>
          </div>

          {/* Right Interactive Stage Selector & Specification */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-4">
            {INFERENCE_STAGES.map((item) => {
              const isSelected = item.id === stage.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setStageId(item.id)}
                  className={cn(
                    'w-full text-left p-6 rounded-xl border transition-all duration-200 cursor-pointer space-y-3',
                    isSelected
                      ? 'bg-surface border-dark shadow-[var(--shadow-card)]'
                      : 'bg-surface/60 border-surface-border hover:border-dark/35'
                  )}
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-xs font-semibold text-primary">
                      {item.code} · {item.subtitle}
                    </span>
                    <span
                      className={cn(
                        'w-2 h-2 rounded-xs',
                        isSelected ? 'bg-primary' : 'bg-zinc-300'
                      )}
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="text-xl font-display font-bold text-dark">{item.title}</h3>
                  <p className="text-sm text-ink-muted leading-relaxed">{item.description}</p>
                  {isSelected && (
                    <ul className="space-y-2 pt-2 border-t border-surface-border">
                      {item.pillars.map((pillar, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-xs sm:text-sm text-dark">
                          <Check className="w-3.5 h-3.5 text-primary shrink-0" />
                          <span>{pillar}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </button>
              );
            })}

            <div className="pt-2 flex justify-end">
              <Button asChild variant="primary" size="lg">
                <Link to="/orcamento">
                  Desenvolver Arquitetura de IA
                  <ArrowUpRight className="ml-2 w-4 h-4" />

                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
