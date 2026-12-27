import { usePrerender } from '@/src/hooks/usePrerender';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ENTERPRISE_SOLUTIONS } from '@/src/constants';
import { Button } from '@/src/components/ui/Button';
import { cn } from '@/src/lib/utils';

export function EnterpriseSolutionsSection() {
  const prerender = usePrerender();
  const [selectedId, setSelectedId] = useState<string>(ENTERPRISE_SOLUTIONS[0].id);
  const active =
    ENTERPRISE_SOLUTIONS.find((s) => s.id === selectedId) || ENTERPRISE_SOLUTIONS[0];

  return (
    <section
      id="solucoes-empresariais"
      className="py-20 lg:py-28 bg-surface border-b border-surface-border overflow-hidden"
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
              Soluções Empresariais Integradas
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-dark leading-[1.06]">
              Oito frentes tecnológicas para construir vantagem operacional.
            </h2>
          </div>
          <div className="lg:col-span-5 lg:text-right">
            <Button asChild variant="outline" size="md">
              <Link to="/servicos">
                Ver catálogo detalhado
                <ArrowRight className="ml-2 w-4 h-4" />

              </Link>
            </Button>
          </div>
        </motion.div>

        {/* Interactive Asymmetric Command Matrix (8 Enterprise Capabilities) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left 8-Area Selector Matrix */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {ENTERPRISE_SOLUTIONS.map((area) => {
              const isSelected = area.id === active.id;
              return (
                <button
                  key={area.id}
                  type="button"
                  onClick={() => setSelectedId(area.id)}
                  onMouseEnter={() => setSelectedId(area.id)}
                  className={cn(
                    'group text-left p-5 rounded-xl border transition-all duration-150 cursor-pointer flex flex-col justify-between gap-4',
                    isSelected
                      ? 'bg-dark text-white border-dark shadow-[var(--shadow-card)]'
                      : 'bg-surface-low text-dark border-surface-border hover:border-dark/40'
                  )}
                >
                  <div className="flex items-center justify-between gap-2 text-xs font-mono">
                    <span className="text-primary font-semibold tabular-metrics">
                      {area.code}.
                    </span>
                    <span className={isSelected ? 'text-zinc-400' : 'text-ink-subtle'}>
                      {area.tag}
                    </span>
                  </div>
                  <div className="space-y-1">
                    <h3
                      className={cn(
                        'font-display font-bold text-base sm:text-lg leading-snug',
                        isSelected ? 'text-white' : 'text-dark'
                      )}
                    >
                      {area.title}
                    </h3>
                    <p
                      className={cn(
                        'text-xs leading-relaxed line-clamp-2',
                        isSelected ? 'text-zinc-300' : 'text-ink-muted'
                      )}
                    >
                      {area.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Contextual Detail & Animated Schematic Panel */}
          <div className="lg:col-span-5 bg-dark text-white border border-graphite-border rounded-2xl p-7 sm:p-8 flex flex-col justify-between gap-6 relative overflow-hidden">
            <div className="absolute inset-0 arch-grid-dark opacity-60 pointer-events-none" />

            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={prerender ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.18 }}
                className="relative z-10 space-y-6"
              >
                <div className="flex items-center justify-between border-b border-graphite-border pb-4 text-xs font-mono">
                  <span className="text-primary font-semibold">
                    DOMÍNIO {active.code} · {active.tag}
                  </span>
                </div>

                {/* Contextual Vector Schematic Graphic */}
                <div className="h-28 rounded-xl bg-graphite border border-graphite-border px-5 flex items-center justify-between">
                  <div className="space-y-1">
                    <span className="text-[11px] font-mono text-zinc-500 block">
                      CAPACIDADE APLICADA
                    </span>
                    <p className="font-display font-bold text-xl text-white">{active.title}</p>
                  </div>
                  <svg
                    width="64"
                    height="64"
                    viewBox="0 0 64 64"
                    fill="none"
                    aria-hidden="true"
                    className="shrink-0"
                  >
                    <rect
                      x="8"
                      y="8"
                      width="48"
                      height="48"
                      rx="6"
                      stroke="#2E2E38"
                      strokeWidth="1.5"
                    />
                    <path
                      d="M16 32H48M32 16V48"
                      stroke="#E31C2D"
                      strokeWidth="1.5"
                      className="animate-signal-flow"
                    />
                    <circle cx="32" cy="32" r="5" fill="#070709" stroke="#E31C2D" strokeWidth="1.8" />
                  </svg>
                </div>

                <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                  {active.description}
                </p>

                <div className="space-y-3">
                  <span className="text-xs font-mono uppercase tracking-wider text-zinc-400 block">
                    Aplicações Práticas
                  </span>
                  <ul className="space-y-2.5">
                    {active.applications.map((app, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm text-zinc-200">
                        <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                        <span>{app}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="relative z-10 pt-5 border-t border-graphite-border flex flex-wrap gap-3">
              <Button asChild variant="primary" size="md" className="w-full sm:w-auto">
                <Link to={active.href} className="w-full sm:w-auto">
                  {active.ctaLabel}
                  <ArrowRight className="ml-2 w-4 h-4" />

                </Link>
              </Button>
              <Button asChild variant="outline-dark" size="md" className="w-full sm:w-auto">
                <Link to="/orcamento" className="w-full sm:w-auto">
                  Solicitar Diagnóstico
                  <ArrowUpRight className="ml-1.5 w-4 h-4" />

                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
