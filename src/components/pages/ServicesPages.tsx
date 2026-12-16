import { measure } from '@/src/lib/measurement';
import { Link, Navigate, useLocation, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Check } from 'lucide-react';
import { Button } from '@/src/components/ui/Button';
import { ResilientImage } from '@/src/components/ui/ResilientImage';
import { LeadCaptureSection } from '@/src/components/sections/LeadCaptureSection';
import { ProprietaryModelsSection } from '@/src/components/sections/ProprietaryModelsSection';
import { EnterpriseSolutionsSection } from '@/src/components/sections/EnterpriseSolutionsSection';
import {
  SERVICES,
  BRAND_ASSETS,
} from '@/src/constants';

const SLUG_ALIASES: Record<string, string> = {
  'sites-institucionais': 'sites-profissionais',
  'e-commerce': 'ecommerce',
};

export function ServicesPage() {
  return (
    <div>
      <section className="bg-dark text-white border-b border-graphite-border py-16 lg:py-24 arch-grid-dark">
        <div className="section-container space-y-6">
          <span className="editorial-kicker-dark">
            <span className="w-2 h-2 bg-primary inline-block" aria-hidden="true" />
            Matriz de Engenharia &amp; IA
          </span>
          <h1 className="text-4xl lg:text-6xl font-display font-extrabold text-white max-w-4xl leading-[1.05]">
            Capacidades tecnológicas desenhadas para operação empresarial real.
          </h1>
          <p className="text-lg text-zinc-300 max-w-2xl leading-relaxed">
            Estruturamos sistemas proprietários, agentes autônomos, inteligência aplicada e plataformas digitais conectadas ao fluxo real do seu negócio.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-surface-low border-b border-surface-border">
        <div className="section-container space-y-6">
          {SERVICES.map((service) => (
            <div
              key={service.id}
              className="bg-surface border border-surface-border rounded-xl p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              <div className="lg:col-span-5 space-y-3">
                <div className="flex items-center gap-2 text-xs font-mono text-ink-subtle tabular-metrics">
                  <span className="text-primary font-semibold">{service.code}.</span>
                  <span>{service.layer}</span>
                </div>
                <h2 className="text-2xl lg:text-3xl font-display font-bold text-dark">
                  {service.title}
                </h2>
                <p className="text-sm lg:text-base text-ink-muted leading-relaxed">
                  {service.description}
                </p>
              </div>

              <div className="lg:col-span-4 space-y-3">
                <p className="text-xs font-mono uppercase tracking-wider text-ink-subtle">
                  Componentes entregues
                </p>
                <ul className="space-y-2.5">
                  {service.deliverables.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-dark">
                      <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-3 flex flex-col gap-3 lg:items-end justify-between h-full">
                <div className="lg:text-right space-y-1">
                  <span className="text-xs font-mono text-dark font-semibold block">
                    {service.price_range}
                  </span>
                  <span className="text-xs font-mono text-ink-subtle block">
                    {service.architecture}
                  </span>
                </div>
                <div className="flex flex-wrap gap-3 pt-2">
                  <Button asChild variant="outline" size="md">
                    <Link to={`/servicos/${service.slug}`}>
                      Especificação

                    </Link>
                  </Button>
                  <Button asChild variant="primary" size="md">
                    <Link to="/orcamento" onClick={() => measure('click_cta', { cta: 'orcamento' })}>
                      Iniciar Escopo
                      <ArrowUpRight className="ml-1.5 w-4 h-4" />

                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <LeadCaptureSection />
    </div>
  );
}

export function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { search, hash } = useLocation();

  if (slug && SLUG_ALIASES[slug]) {
    return <Navigate to={`/servicos/${SLUG_ALIASES[slug]}${search}${hash}`} replace />;
  }

  const service = SERVICES.find((s) => s.slug === slug);

  if (!service) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-5 py-20 space-y-6">
        <span className="font-mono text-sm font-semibold text-primary tracking-wider">ERRO 404</span>
        <h1 className="text-3xl sm:text-5xl font-display font-bold text-dark">
          Serviço não encontrado.
        </h1>
        <p className="text-ink-muted max-w-md text-base leading-relaxed">
          O endereço acessado não corresponde a um serviço ativo na arquitetura atual da Life DevTech.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Button asChild size="lg" variant="primary">
            <Link to="/servicos">
              <ArrowLeft className="mr-2 w-4 h-4" />
              Ver Serviços
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link to="/">Voltar para a Página Inicial</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <section className="bg-dark text-white border-b border-graphite-border py-16 lg:py-24 arch-grid-dark">
        <div className="section-container space-y-8">
          <div className="flex items-center gap-2 text-xs font-mono text-zinc-400">
            <Link to="/servicos" className="hover:text-white transition-colors">
              Competências
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-primary font-semibold">{service.title}</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7 space-y-6">
              <span className="text-xs font-mono text-primary font-semibold block">
                {service.code}. {service.layer}
              </span>
              <h1 className="text-4xl lg:text-5xl font-display font-extrabold text-white leading-[1.06]">
                {service.title}
              </h1>
              <p className="text-lg text-zinc-300 leading-relaxed">{service.description}</p>
              <p className="text-base text-zinc-400 leading-relaxed">{service.content}</p>
              <div className="pt-2 flex flex-wrap gap-4">
                <Button asChild size="lg" variant="primary">
                  <Link to="/orcamento" onClick={() => measure('click_cta', { cta: 'orcamento' })}>
                    Solicitar Diagnóstico
                    <ArrowUpRight className="ml-2 w-4 h-4" />

                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline-dark">
                  <Link to="/servicos">
                    Todas as Competências

                  </Link>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-5 bg-graphite border border-graphite-border rounded-xl p-7 space-y-6">
              <div className="space-y-1 border-b border-graphite-border pb-4">
                <span className="text-xs font-mono uppercase tracking-wider text-zinc-400">
                  Arquitetura Base
                </span>
                <p className="text-sm font-semibold text-white">{service.architecture}</p>
              </div>

              <div className="space-y-3">
                <p className="text-xs font-mono uppercase tracking-wider text-zinc-400">
                  Escopo de Entrega
                </p>
                <ul className="space-y-3">
                  {service.deliverables.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-zinc-200">
                      <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-graphite-border flex items-center justify-between text-xs font-mono">
                <span className="text-zinc-400">Modelo Comercial</span>
                <span className="font-semibold text-white">{service.price_range}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <LeadCaptureSection />
    </div>
  );
}

export function SolutionsPage() {
  return (
    <div>
      <section className="bg-dark text-white border-b border-graphite-border py-20 lg:py-28 arch-grid-dark relative overflow-hidden">
        <div className="absolute inset-0 hero-radial-aura pointer-events-none" />
        <div className="section-container relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <span className="editorial-kicker-dark">
              <span className="w-2 h-2 bg-primary inline-block" aria-hidden="true" />
              Soluções Proprietárias &amp; IA Aplicada
            </span>
            <h1 className="text-4xl lg:text-6xl font-display font-extrabold text-white leading-[1.05]">
              Agentes autônomos, modelos especializados e sistemas de inteligência operacional.
            </h1>
            <p className="text-lg text-zinc-300 leading-relaxed max-w-2xl">
              Construímos arquiteturas próprias que conectam inteligência artificial, APIs e software sob medida diretamente à rotina comercial e operacional da organização.
            </p>
            <div className="pt-2">
              <Button asChild size="lg" variant="primary">
                <Link to="/orcamento" onClick={() => measure('click_cta', { cta: 'orcamento' })}>
                  Solicitar Diagnóstico Arquitetural
                  <ArrowUpRight className="ml-2 w-4 h-4" />

                </Link>
              </Button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <ResilientImage
              src={BRAND_ASSETS.aiAutomation}
              alt="Arquitetura modular de servidores, automação e inteligência artificial Life DevTech"
              fallbackTitle="Arquitetura de IA & Agentes"
              className="aspect-[4/3] rounded-xl border border-graphite-border"
            />
          </div>
        </div>
      </section>

      <ProprietaryModelsSection />
      <EnterpriseSolutionsSection />

      <LeadCaptureSection />
    </div>
  );
}

export function ProcessPlansPage() {
  return (
    <div>
      <section className="bg-dark text-white border-b border-graphite-border py-16 lg:py-24 arch-grid-dark">
        <div className="section-container space-y-6">
          <span className="editorial-kicker-dark">
            <span className="w-2 h-2 bg-primary inline-block" aria-hidden="true" />
            Processo &amp; Modelos de Contratação
          </span>
          <h1 className="text-4xl lg:text-5xl font-display font-extrabold text-white max-w-3xl leading-[1.08]">
            Transparência de engenharia do diagnóstico à evolução contínua.
          </h1>
          <p className="text-lg text-zinc-300 max-w-2xl leading-relaxed">
            Formatos objetivos para cada nível de complexidade: interfaces rápidas de captação, plataformas corporativas ou sistemas proprietários com IA.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24 bg-surface-low border-b border-surface-border">
        <div className="section-container grid grid-cols-1 lg:grid-cols-3 gap-6">
          {[
            {
              code: 'MODELO 01',
              title: 'Interfaces de Conversão',
              price: 'A partir de R$ 1.500',
              desc: 'Para campanhas, lançamentos e validação comercial com prazo típico de 7 a 15 dias.',
              items: [
                'Design orientado à decisão',
                'Formulário validado + WhatsApp',
                'Responsividade integral',
              ],
            },
            {
              code: 'MODELO 02',
              title: 'Plataformas & Infraestrutura Digital',
              price: 'Sob consulta',
              desc: 'Presença tecnológica completa ou ambiente transacional conectado a pagamentos e CRM.',
              items: [
                'Arquitetura multipágina proprietária',
                'SEO técnico e baixa latência',
                'Integração com CRM e checkout',
              ],
            },
            {
              code: 'MODELO 03',
              title: 'Sistemas Proprietários & IA Aplicada',
              price: 'Desenvolvimento modular',
              desc: 'Engenharia sob medida para agentes autônomos, painéis internos, APIs e automações.',
              items: [
                'Modelagem relacional e permissões',
                'Entregas modulares em ciclos curtos',
                'Sustentação e evolução contínua',
              ],
            },
          ].map((plan) => (
            <div key={plan.code} className="arch-card p-8 flex flex-col justify-between gap-8">
              <div className="space-y-4">
                <span className="font-mono text-xs text-primary font-semibold">{plan.code}</span>
                <h2 className="text-2xl font-display font-bold text-dark">{plan.title}</h2>
                <p className="text-lg font-display font-bold text-dark tabular-metrics">
                  {plan.price}
                </p>
                <p className="text-sm text-ink-muted leading-relaxed">{plan.desc}</p>
                <ul className="space-y-2.5 pt-2 border-t border-surface-border">
                  {plan.items.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-dark">
                      <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <Button asChild variant="primary" size="md" className="w-full">
                <Link to="/orcamento" onClick={() => measure('click_cta', { cta: 'orcamento' })}>
                  Solicitar Proposta

                </Link>
              </Button>
            </div>
          ))}
        </div>
      </section>

      <LeadCaptureSection />
    </div>
  );
}
