import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { X, ChevronLeft, ChevronRight, ArrowUpRight, Check, Cpu } from 'lucide-react';
import { motion } from 'motion/react';
import { AgentProfile, AI_AGENTS } from '@/src/data/agents';
import { Button } from '@/src/components/ui/Button';
import { ResilientImage } from '@/src/components/ui/ResilientImage';

interface AgentDossierModalProps {
  agent: AgentProfile | null;
  onClose: () => void;
  onSelectAgent: (agent: AgentProfile) => void;
}

export function AgentDossierModal({
  agent,
  onClose,
  onSelectAgent,
}: AgentDossierModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const isOpen = agent !== null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!isOpen || !dialog) return;
    const opener = document.activeElement;
    dialog.showModal();
    return () => {
      dialog.close();
      if (opener instanceof HTMLElement && opener.isConnected) {
        opener.focus({ preventScroll: true });
      }
    };
  }, [isOpen]);

  if (!agent) return null;

  const currentIdx = AI_AGENTS.findIndex((a) => a.id === agent.id);
  const prevAgent = AI_AGENTS[(currentIdx - 1 + AI_AGENTS.length) % AI_AGENTS.length];
  const nextAgent = AI_AGENTS[(currentIdx + 1) % AI_AGENTS.length];

  return (
    <dialog
      ref={dialogRef}
      className="agent-dialog fixed inset-0 m-auto w-[calc(100%-2rem)] max-w-4xl max-h-[calc(100dvh-2rem)] bg-transparent overflow-visible"
      aria-labelledby="agent-modal-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
        className="relative flex flex-col max-h-[calc(100dvh-2rem)] bg-dark text-white border border-graphite-border rounded-2xl overflow-hidden shadow-[var(--shadow-elevated)]"
      >
          {/* Top Bar */}
          <div className="px-3 sm:px-6 py-4 shrink-0 border-b border-graphite-border bg-graphite flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-xs font-mono min-w-0">
              <span className="w-2 h-2 bg-primary inline-block" aria-hidden="true" />
              <span className="text-primary font-semibold tabular-metrics">{agent.code}</span>
              <span className="text-zinc-500">/</span>
              <span className="text-zinc-300 truncate">{agent.species}</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onSelectAgent(prevAgent)}
                aria-label={`Agente anterior: ${prevAgent.name}`}
                className="w-9 h-9 rounded-lg border border-graphite-border bg-dark text-zinc-300 hover:text-white hover:border-zinc-500 flex items-center justify-center cursor-pointer transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onSelectAgent(nextAgent)}
                aria-label={`Próximo agente: ${nextAgent.name}`}
                className="w-9 h-9 rounded-lg border border-graphite-border bg-dark text-zinc-300 hover:text-white hover:border-zinc-500 flex items-center justify-center cursor-pointer transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                autoFocus
                onClick={onClose}
                aria-label="Fechar ficha do agente"
                className="w-9 h-9 rounded-lg border border-graphite-border bg-dark text-zinc-300 hover:text-white hover:border-primary flex items-center justify-center cursor-pointer transition-colors ml-1"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Content Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 min-h-0 overflow-y-auto custom-scrollbar">
            {/* Portrait Column */}
            <div className="md:col-span-5 bg-dark relative border-b md:border-b-0 md:border-r border-graphite-border p-6 flex flex-col justify-between gap-4">
              <div className="relative rounded-xl overflow-hidden border border-graphite-border bg-dark">
                <ResilientImage
                  src={agent.portrait}
                  alt={`${agent.name} — ${agent.specialty}`}
                  fallbackTitle={agent.name}
                  className="aspect-[3/4] w-full"
                />
                <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/90 via-black/45 to-transparent">
                  <p className="font-mono text-[11px] text-primary font-semibold">{agent.code}</p>
                  <p className="font-display font-extrabold text-2xl text-white">{agent.name}</p>
                </div>
              </div>

              <div className="space-y-2">
                <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 block">
                  Integrações Típicas
                </span>
                <div className="flex flex-wrap gap-2">
                  {agent.connectedSystems.map((sys) => (
                    <span
                      key={sys}
                      className="text-xs font-mono text-zinc-300 bg-graphite border border-graphite-border px-2.5 py-1 rounded-md"
                    >
                      {sys}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Detailed Capabilities Column */}
            <div className="md:col-span-7 p-6 sm:p-8 space-y-6">
              <div className="space-y-2">
                <span className="text-xs font-mono text-primary font-semibold uppercase tracking-wider">
                  {agent.specialty}
                </span>
                <h2
                  id="agent-modal-title"
                  className="text-2xl sm:text-3xl font-display font-bold text-white"
                >
                  {agent.name} na Operação Empresarial
                </h2>
                <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                  {agent.description}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2 border-t border-graphite-border">
                <div className="space-y-3">
                  <h3 className="text-xs font-mono uppercase tracking-wider text-zinc-400">
                    Responsabilidades
                  </h3>
                  <ul className="space-y-2">
                    {agent.responsibilities.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-zinc-200">
                        <Check className="w-3.5 h-3.5 text-primary shrink-0 mt-1" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-3">
                  <h3 className="text-xs font-mono uppercase tracking-wider text-zinc-400">
                    Capacidades Técnicas
                  </h3>
                  <ul className="space-y-2">
                    {agent.capabilities.map((cap, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-zinc-200">
                        <Cpu className="w-3.5 h-3.5 text-primary shrink-0 mt-1" />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="space-y-3 pt-2 border-t border-graphite-border">
                <h3 className="text-xs font-mono uppercase tracking-wider text-zinc-400">
                  Aplicações Empresariais Reais
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {agent.businessApplications.map((app, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-lg bg-graphite border border-graphite-border space-y-1.5"
                    >
                      <span className="text-xs font-mono text-primary font-semibold block">
                        {app.sector}
                      </span>
                      <p className="text-xs text-zinc-300 leading-relaxed">{app.application}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-graphite-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <span className="text-xs text-zinc-400">
                  Quer implementar um agente com o perfil de {agent.name}?
                </span>
                <Button asChild variant="primary" size="md">
                  <Link to="/orcamento" onClick={onClose}>
                    Solicitar Diagnóstico
                    <ArrowUpRight className="ml-1.5 w-4 h-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
      </motion.div>
    </dialog>
  );
}
