import { formatArticleDate } from '@/src/lib/utils';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Plus, Minus, MessageCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { usePublicSite } from '@/src/components/layouts/PublicLayout';
import { Button } from '@/src/components/ui/Button';
import { ResilientImage } from '@/src/components/ui/ResilientImage';
import { CinematicAgentsHero } from '@/src/components/sections/CinematicAgentsHero';
import { AgentTeamExplorerSection } from '@/src/components/sections/AgentTeamExplorerSection';
import { IntelligenceArchitectureSection } from '@/src/components/sections/IntelligenceArchitectureSection';
import { ProprietaryModelsSection } from '@/src/components/sections/ProprietaryModelsSection';
import { EnterpriseSolutionsSection } from '@/src/components/sections/EnterpriseSolutionsSection';
import { AgentDossierModal } from '@/src/components/sections/AgentDossierModal';
import { LeadCaptureSection } from '@/src/components/sections/LeadCaptureSection';
import { AgentProfile } from '@/src/data/agents';
import {
  BLOG_POSTS,
  FAQS,
  ARCHITECTURE_SHOWCASES,
} from '@/src/constants';
import { cn } from '@/src/lib/utils';

export function HomePage() {
  const { settings, whatsappUrl } = usePublicSite();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [modalAgent, setModalAgent] = useState<AgentProfile | null>(null);

  return (
    <div>
      {/* 1. CINEMATIC INTERACTIVE AGENTS HERO */}
      <CinematicAgentsHero settings={settings} onSelectAgent={(agent) => setModalAgent(agent)} />

      {/* 2. OUR TEAM OF 6 AGENTS (Interactive Explorer) */}
      <AgentTeamExplorerSection onOpenDossier={(agent) => setModalAgent(agent)} />

      {/* 3. VISUAL INTELLIGENCE ARCHITECTURE (Interactive Request-to-Result Simulator) */}
      <IntelligenceArchitectureSection onSelectAgent={(agent) => setModalAgent(agent)} />

      {/* 4. PROPRIETARY AI MODELS & INFERENCE TOPOLOGY */}
      <ProprietaryModelsSection />

      {/* 5. ENTERPRISE SOLUTIONS MATRIX (8 Technology Areas) */}
      <EnterpriseSolutionsSection />

      {/* 6. DIGITAL ASSETS & SYSTEM DOSSIERS */}
      <section className="py-20 lg:py-28 bg-dark text-white border-b border-graphite-border">
        <div className="section-container space-y-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="flex flex-col md:flex-row md:items-end justify-between gap-6"
          >
            <div className="max-w-2xl space-y-3">
              <span className="editorial-kicker-dark">
                <span className="w-2 h-2 bg-primary inline-block" aria-hidden="true" />
                Ativos Digitais &amp; Arquiteturas Aplicadas
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-white leading-[1.06]">
                Sistemas, motores de IA e plataformas prontas para operar.
              </h2>
            </div>
            <Button asChild variant="outline-dark" size="md">
              <Link to="/portfolio" className="shrink-0">
                Ver dossiês técnicos
                <ArrowRight className="ml-2 w-4 h-4" />

              </Link>
            </Button>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {ARCHITECTURE_SHOWCASES.map((arch, idx) => (
              <motion.div
                key={arch.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="bg-graphite border border-graphite-border rounded-xl overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="px-5 py-3 border-b border-graphite-border bg-dark flex items-center justify-between text-xs font-mono">
                    <span className="text-primary font-semibold tabular-metrics">{arch.code}</span>
                    <span className="text-zinc-400">{arch.typeLabel}</span>
                  </div>
                  <ResilientImage
                    src={arch.image}
                    alt={arch.title}
                    fallbackTitle={arch.title}
                    className="aspect-[4/3] border-b border-graphite-border"
                  />
                  <div className="p-6 space-y-3">
                    <span className="text-xs font-mono text-zinc-400 block">{arch.category}</span>
                    <h3 className="text-xl font-display font-bold text-white leading-snug">
                      {arch.title}
                    </h3>
                    <p className="text-sm text-zinc-400 leading-relaxed">{arch.summary}</p>
                  </div>
                </div>
                <div className="px-6 pb-6 pt-4 border-t border-graphite-border flex items-center justify-between gap-4">
                  <span className="text-xs font-mono text-zinc-500 truncate">{arch.stack}</span>
                  <Link
                    to="/portfolio"
                    className="text-xs font-semibold text-white hover:text-primary shrink-0 inline-flex items-center"
                  >
                    Inspecionar
                    <ArrowUpRight className="ml-1 w-3.5 h-3.5" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. INSIGHTS / BLOG PREVIEW */}
      <section className="py-20 lg:py-28 bg-surface-low border-b border-surface-border" id="blog">
        <div className="section-container space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <span className="editorial-kicker">
                <span className="w-2 h-2 bg-primary inline-block" aria-hidden="true" />
                Publicações &amp; Visão Técnica
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-dark leading-[1.06]">
                Análises sobre IA aplicada, agentes e engenharia digital.
              </h2>
            </div>
            <Button asChild variant="outline" size="md">
              <Link to="/blog" className="shrink-0">
                Todos os artigos
                <ArrowRight className="ml-2 w-4 h-4" />

              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {BLOG_POSTS.slice(0, 3).map((post) => (
              <Link
                key={post.id}
                to={`/blog/${post.slug}`}
                className="group arch-card-interactive overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <ResilientImage
                    src={post.cover_image}
                    alt={post.title}
                    fallbackTitle={post.title}
                    className="aspect-[16/10] border-b border-surface-border"
                    imgClassName="group-hover:scale-[1.03] transition-transform duration-300"
                  />
                  <div className="p-6 space-y-3">
                    <div className="flex items-center gap-2 text-xs font-mono text-ink-subtle tabular-metrics">
                      <span className="text-primary font-semibold">{post.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{formatArticleDate(post.published_at)}</span>
                    </div>
                    <h3 className="text-lg font-display font-bold text-dark group-hover:text-primary transition-colors leading-snug">
                      {post.title}
                    </h3>
                    <p className="text-sm text-ink-muted leading-relaxed line-clamp-2">
                      {post.excerpt}
                    </p>
                  </div>
                </div>
                <div className="px-6 pb-6 pt-2 flex items-center text-xs font-semibold text-dark group-hover:text-primary">
                  Ler artigo completo
                  <ArrowRight className="ml-1.5 w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FAQ ACCORDION */}
      <section className="py-20 lg:py-28 bg-surface">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4 space-y-5">
              <span className="editorial-kicker">
                <span className="w-2 h-2 bg-primary inline-block" aria-hidden="true" />
                Esclarecimentos Técnicos
              </span>
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-dark leading-[1.1]">
                Dúvidas frequentes sobre agentes, IA e contratação.
              </h2>
              <p className="text-sm text-ink-muted leading-relaxed">
                Respostas objetivas sobre escopo proprietário, integração com sistemas existentes e início de projeto.
              </p>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline pt-2"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Conversar no WhatsApp</span>
              </a>
            </div>

            <div className="lg:col-span-8 bg-surface-low border border-surface-border rounded-xl divide-y divide-surface-border">
              {FAQS.map((item, i) => {
                const isOpen = openFaq === i;
                return (
                  <div key={i} className="px-6 sm:px-8">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : i)}
                      className="w-full flex items-center justify-between py-6 text-left gap-6 group cursor-pointer"
                    >
                      <span className="text-base sm:text-lg font-display font-bold text-dark group-hover:text-primary transition-colors">
                        {item.question}
                      </span>
                      <span
                        className={cn(
                          'w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 transition-colors duration-150',
                          isOpen
                            ? 'bg-dark border-dark text-white'
                            : 'bg-surface border-surface-border text-dark'
                        )}
                      >
                        {isOpen ? <Minus size={15} /> : <Plus size={15} />}
                      </span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.15 }}
                        >
                          <p className="pb-6 text-sm sm:text-base text-ink-muted leading-relaxed max-w-3xl">
                            {item.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 9. EXECUTIVE LEAD CAPTURE */}
      <LeadCaptureSection />

      {/* SHARED AGENT DOSSIER MODAL */}
      <AgentDossierModal
        agent={modalAgent}
        onClose={() => setModalAgent(null)}
        onSelectAgent={(agent) => setModalAgent(agent)}
      />
    </div>
  );
}
