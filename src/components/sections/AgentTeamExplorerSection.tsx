import { usePrerender } from '@/src/hooks/usePrerender';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Check, Cpu, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { AI_AGENTS, AgentProfile } from '@/src/data/agents';
import { Button } from '@/src/components/ui/Button';
import { ResilientImage } from '@/src/components/ui/ResilientImage';
import { cn } from '@/src/lib/utils';

interface AgentTeamExplorerSectionProps {
  onOpenDossier: (agent: AgentProfile) => void;
}

export function AgentTeamExplorerSection({
  onOpenDossier,
}: AgentTeamExplorerSectionProps) {
  const prerender = usePrerender();
  const [selectedId, setSelectedId] = useState<AgentProfile['id']>('lyra');
  const activeIndex = AI_AGENTS.findIndex((a) => a.id === selectedId);
  const activeAgent = AI_AGENTS[activeIndex] || AI_AGENTS[0];

  const handleCycle = (dir: -1 | 1) => {
    const nextIdx = (activeIndex + dir + AI_AGENTS.length) % AI_AGENTS.length;
    setSelectedId(AI_AGENTS[nextIdx].id);
  };

  return (
    <section
      id="equipe-agentes"
      className="py-20 lg:py-28 bg-surface border-b border-surface-border overflow-hidden"
    >
      <div className="section-container space-y-12">
        {/* Section Header */}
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
              Nossa Equipe de Agentes Autônomos
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-dark leading-[1.06]">
              Seis inteligências especializadas operando como um sistema único.
            </h2>
          </div>
          <p className="lg:col-span-5 text-sm sm:text-base text-ink-muted leading-relaxed">
            Cada agente da Life DevTech representa um domínio funcional real que projetamos e implantamos em operações empresariais: coordenação, auditoria, prospecção, inteligência comercial, infraestrutura e supervisão.
          </p>
        </motion.div>

        {/* 6-Agent Selector Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {AI_AGENTS.map((agent) => {
            const isSelected = agent.id === activeAgent.id;
            return (
              <button
                key={agent.id}
                type="button"
                onClick={() => setSelectedId(agent.id)}
                className={cn(
                  'group relative rounded-xl border p-3 text-left transition-all duration-200 cursor-pointer flex flex-col gap-3',
                  isSelected
                    ? 'bg-dark text-white border-primary shadow-[var(--shadow-card)]'
                    : 'bg-surface-low text-dark border-surface-border hover:border-dark/40'
                )}
              >
                <div className="relative aspect-[4/4] w-full rounded-lg overflow-hidden bg-dark">
                  <img
                    src={agent.portrait}
                    alt={`${agent.name} — ${agent.specialty}`}
                    className={cn(
                      'w-full h-full object-cover object-top transition-transform duration-300',
                      isSelected ? 'scale-[1.04]' : 'group-hover:scale-[1.03]'
                    )}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                  <span className="absolute bottom-2 left-2.5 font-mono text-[10px] font-semibold text-primary">
                    {agent.code}
                  </span>
                </div>

                <div className="space-y-0.5 min-w-0">
                  <p
                    className={cn(
                      'font-display font-bold text-sm leading-tight truncate',
                      isSelected ? 'text-white' : 'text-dark'
                    )}
                  >
                    {agent.name}
                  </p>
                  <p
                    className={cn(
                      'text-[11px] truncate',
                      isSelected ? 'text-zinc-300' : 'text-ink-muted'
                    )}
                  >
                    {agent.shortRole}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Agent Spotlight Panel */}
        <div className="rounded-2xl bg-dark text-white border border-graphite-border overflow-hidden shadow-[var(--shadow-elevated)]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeAgent.id}
              initial={prerender ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.24 }}
              className="grid grid-cols-1 lg:grid-cols-12 items-stretch"
            >
              {/* Left Character Portrait Stage */}
              <div className="lg:col-span-5 relative bg-graphite border-b lg:border-b-0 lg:border-r border-graphite-border flex flex-col justify-between">
                <div className="relative min-h-[340px] lg:min-h-[480px] flex-grow overflow-hidden bg-dark">
                  <ResilientImage
                    src={activeAgent.portrait}
                    alt={`${activeAgent.name} — ${activeAgent.specialty}`}
                    fallbackTitle={activeAgent.name}
                    className="w-full h-full min-h-[340px] lg:min-h-[480px]"
                    imgClassName="object-top"
                  />
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background:
                        'linear-gradient(to top, rgba(7,7,9,0.95) 0%, rgba(7,7,9,0.2) 45%, transparent 100%)',
                    }}
                  />
                  <div className="absolute inset-x-0 bottom-0 p-6 space-y-1">
                    <span className="font-mono text-xs text-primary font-semibold block">
                      {activeAgent.code} · {activeAgent.species}
                    </span>
                    <h3 className="font-display font-extrabold text-3xl sm:text-4xl text-white">
                      {activeAgent.name}
                    </h3>
                    <p className="text-sm text-zinc-300">{activeAgent.specialty}</p>
                  </div>
                </div>
              </div>

              {/* Right Agent Technical & Business Dossier */}
              <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between gap-8">
                <div className="space-y-6">
                  <div className="flex items-center justify-between gap-4 border-b border-graphite-border pb-4">
                    <span className="text-xs font-mono uppercase tracking-wider text-zinc-400">
                      Perfil Operacional do Agente
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleCycle(-1)}
                        aria-label="Agente anterior"
                        className="w-9 h-9 rounded-lg border border-graphite-border bg-graphite text-zinc-300 hover:text-white hover:border-zinc-500 flex items-center justify-center cursor-pointer transition-colors"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleCycle(1)}
                        aria-label="Próximo agente"
                        className="w-9 h-9 rounded-lg border border-graphite-border bg-graphite text-zinc-300 hover:text-white hover:border-zinc-500 flex items-center justify-center cursor-pointer transition-colors"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <p className="text-base sm:text-lg text-zinc-200 leading-relaxed">
                    {activeAgent.description}
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-400">
                        Responsabilidades Diretas
                      </h4>
                      <ul className="space-y-2">
                        {activeAgent.responsibilities.slice(0, 3).map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2.5 text-sm text-zinc-300">
                            <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-3">
                      <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-400">
                        Aplicação em Negócios
                      </h4>
                      <div className="space-y-2.5">
                        {activeAgent.businessApplications.map((app, idx) => (
                          <div
                            key={idx}
                            className="p-3.5 rounded-lg bg-graphite border border-graphite-border space-y-1"
                          >
                            <span className="text-[11px] font-mono text-primary font-semibold block">
                              {app.sector}
                            </span>
                            <p className="text-xs text-zinc-300 leading-relaxed">
                              {app.application}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-5 border-t border-graphite-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <Cpu className="w-4 h-4 text-primary shrink-0" />
                    <span className="text-xs font-mono text-zinc-400">
                      {activeAgent.connectedSystems.join(' · ')}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-3 shrink-0">
                    <Button
                      variant="outline-dark"
                      size="md"
                      onClick={() => onOpenDossier(activeAgent)}
                    >
                      Ficha Completa
                    </Button>
                    <Button asChild variant="primary" size="md">
                      <Link to="/orcamento">
                        Implantar Agente
                        <ArrowUpRight className="ml-1.5 w-4 h-4" />

                      </Link>
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
