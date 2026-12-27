import { usePrerender } from '@/src/hooks/usePrerender';
import { Outlet, Link, useLocation, useOutletContext } from 'react-router-dom';
import { Menu, X, ArrowUpRight, MessageCircle, Mail, Phone, ChevronRight, Instagram, Linkedin } from 'lucide-react';
import { Suspense, useState, useEffect, type SVGProps } from 'react';
import { siteCopy } from '@/src/data/siteCopy';
import { Button } from '@/src/components/ui/Button';
import { BrandMark } from '@/src/components/brand/BrandMark';
import { motion, AnimatePresence, useScroll } from 'motion/react';
import { cn } from '@/src/lib/utils';
import { WHATSAPP_CONFIG, EMAIL_CONFIG } from '@/src/constants';

import { useSiteSettings, type SiteSettings } from '@/src/hooks/useSiteSettings';
import { isMeasurementPage, measure, observePublicPage, measurementConsentKey, readMeasurementConsent, setMeasurementConsent, type MeasurementConsent } from '@/src/lib/measurement';

function ThreadsIcon({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      <path d="M19 12a7 7 0 1 0-2.6 5.45" />
      <path d="M16.5 11.5c0 2.5-1.5 4.2-3.9 4.2-1.8 0-3.1-1-3.1-2.5 0-1.6 1.3-2.5 3.3-2.5 1.3 0 2.4.3 3.2.8" />
      <path d="M15.8 11.5c0-2.7-1.4-4.2-3.8-4.2-1.5 0-2.7.6-3.4 1.6" />
      <path d="M15.8 11.5c.1 2.2 1.1 3.3 2.2 3.3 1.2 0 2-1.1 2-2.8" />
    </svg>
  );
}

const socialLinks = [
  { name: 'Instagram', href: 'https://www.instagram.com/lefreire.ia/', Icon: Instagram },
  { name: 'Threads', href: 'https://www.threads.com/@lefreire.ia', Icon: ThreadsIcon },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/leandro-freire-9b3230450/', Icon: Linkedin },
];

interface PublicSiteContext {
  settings: SiteSettings | null;
  contactEmail: string;
  whatsappUrl: string;
}

export function usePublicSite() {
  return useOutletContext<PublicSiteContext>();
}

export function PublicLayout() {
  const prerender = usePrerender();
  const { settings } = useSiteSettings();
  const year = prerender && typeof document !== 'undefined'
    ? Number(document.getElementById('root')?.dataset.renderYear) || new Date().getFullYear()
    : new Date().getFullYear();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname, search } = useLocation();
  const measurementAvailable = !prerender && isMeasurementPage();
  const [showMeasurementChoice, setShowMeasurementChoice] = useState(() => measurementAvailable && !readMeasurementConsent());
  const [personalizing, setPersonalizing] = useState(false);
  const [analyticsEnabled, setAnalyticsEnabled] = useState(false);

  useEffect(() => {
    const restoreConsent = () => {
      if (!isMeasurementPage()) return;
      const saved = readMeasurementConsent();
      if (saved) setMeasurementConsent(saved);
      setAnalyticsEnabled(saved === 'granted');
      setShowMeasurementChoice(!saved);
    };
    restoreConsent();
    const syncConsent = (event: StorageEvent) => {
      if (event.key === measurementConsentKey) restoreConsent();
    };
    window.addEventListener('storage', syncConsent);
    return () => window.removeEventListener('storage', syncConsent);
  }, []);

  useEffect(() => { observePublicPage(); }, [pathname, search]);

  function chooseMeasurement(choice: MeasurementConsent) {
    setMeasurementConsent(choice);
    setAnalyticsEnabled(choice === 'granted');
    setPersonalizing(false);
    setShowMeasurementChoice(false);
  }
  function openMeasurementPreferences() {
    setAnalyticsEnabled(readMeasurementConsent() === 'granted');
    setPersonalizing(false);
    setShowMeasurementChoice(true);
  }
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  const navLinks = [
    { name: 'Soluções', href: '/solucoes' },
    { name: 'Serviços', href: '/servicos' },
    { name: 'Portfólio', href: '/portfolio' },
    { name: 'Sobre', href: '/sobre' },
    { name: 'Blog', href: '/blog' },
  ];

  const isLinkActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  const configuredEmail = settings?.main_email?.trim();
  const contactEmail = !configuredEmail || configuredEmail.toLowerCase() === EMAIL_CONFIG.previousAddress
    ? EMAIL_CONFIG.address
    : configuredEmail;
  const whatsapp = settings?.main_whatsapp?.replace(/\D/g, '');
  const whatsappNumber = whatsapp?.length === 11 || whatsapp?.length === 10 ? '55' + whatsapp : whatsapp;
  const whatsappUrl = `https://wa.me/${whatsappNumber || WHATSAPP_CONFIG.number}?text=${encodeURIComponent(
    WHATSAPP_CONFIG.defaultMessage
  )}`;

  return (
    <div className="flex flex-col min-h-screen bg-surface text-dark">
      {/* Monolithic Obsidian 3-Zone Top Bar */}
      <header
        className={cn(
          'sticky top-0 z-50 h-[72px] flex items-center border-b border-graphite-border transition-colors duration-200',
          scrolled
            ? 'bg-dark/95 backdrop-blur-md shadow-[var(--shadow-elevated)]'
            : 'bg-dark'
        )}
      >
        <motion.div
          style={{ scaleX: scrollYProgress }}
          className="absolute bottom-0 left-0 right-0 h-[2px] bg-primary origin-left pointer-events-none"
          aria-hidden="true"
        />
        <div className="section-container flex items-center justify-between gap-3 lg:gap-8">
          {/* Zone 1: Single-line Brand Mark */}
          <Link to="/" aria-label="Life DevTech — Página inicial" className="shrink-0">
            <BrandMark variant="dark" />
          </Link>

          {/* Zone 2: 5 concise single-line text links */}
          <nav aria-label="Navegação principal" className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => {
              const active = isLinkActive(link.href);
              return (
                <Link
                  key={link.href}
                  to={link.href}
                  className={cn(
                    'relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150',
                    active
                      ? 'text-white font-semibold'
                      : 'text-zinc-400 hover:text-white'
                  )}
                >
                  {link.name}
                  <span
                    className={cn(
                      'absolute left-0 right-0 -bottom-1 h-[2px] bg-primary transition-transform duration-200 origin-left',
                      active ? 'scale-x-100' : 'scale-x-0'
                    )}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Zone 3: 1 Primary Action + Mobile Drawer Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <Button asChild size="md" variant="primary" className="hidden md:inline-flex">
              <Link to="/orcamento" onClick={() => measure('click_cta', { cta: 'orcamento' })}>
                Iniciar Projeto
                <ArrowUpRight className="ml-1.5 w-4 h-4" />

              </Link>
            </Button>

            <button
              type="button"
              aria-label={isMenuOpen ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-navigation"
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-graphite-border bg-graphite text-white hover:border-zinc-500 transition-colors"
              onClick={() => setIsMenuOpen((prev) => !prev)}
            >
              {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              id="mobile-navigation"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
              className="lg:hidden absolute top-[72px] left-0 w-full bg-dark border-b border-graphite-border shadow-[var(--shadow-elevated)]"
            >
              <div className="section-container py-6 space-y-2">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    to={link.href}
                    className={cn(
                      'flex items-center justify-between py-3 px-3 rounded-lg text-base font-display font-semibold transition-colors',
                      isLinkActive(link.href)
                        ? 'text-white bg-primary/15 border border-primary/30'
                        : 'text-zinc-300 hover:bg-white/5 hover:text-white'
                    )}
                  >
                    <span>{link.name}</span>
                    <ChevronRight className="w-4 h-4 text-zinc-500" />
                  </Link>
                ))}
                <div className="pt-4 mt-4 border-t border-graphite-border flex flex-col gap-3">
                  <Button asChild className="w-full" size="lg">
                    <Link to="/orcamento" onClick={() => measure('click_cta', { cta: 'orcamento' })}>
                      Iniciar Projeto

                    </Link>
                  </Button>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] rounded-lg border border-graphite-border text-sm font-semibold text-white hover:bg-white/5 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-primary" />
                    <span>Atendimento via WhatsApp</span>
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        <Suspense fallback={<div role="status" className="min-h-[55vh] px-5 py-16 text-zinc-200 bg-dark arch-grid-dark">Carregando página…</div>}>
          <Outlet context={{ settings, contactEmail, whatsappUrl } satisfies PublicSiteContext} />
        </Suspense>
      </main>

      {/* Compact WhatsApp Floating Action */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noreferrer"
        aria-label="Falar com a Life DevTech no WhatsApp"
        onClick={() => measure('click_cta', { cta: 'whatsapp' })}
        className="fixed bottom-5 right-5 z-40 h-12 w-12 sm:h-13 sm:w-13 rounded-xl bg-dark text-white border border-graphite-border shadow-[var(--shadow-elevated)] flex items-center justify-center hover:bg-primary hover:border-primary transition-colors duration-150"
      >
        <MessageCircle className="w-5 h-5" />
      </a>

      {/* Institutional Footer */}
      <footer className="bg-dark text-white border-t border-graphite-border">
        <div className="section-container py-16 lg:py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-14 border-b border-graphite-border">
            {/* Brand & Positioning Column */}
            <div className="lg:col-span-4 space-y-6">
              <Link to="/" aria-label="Life DevTech">
                <BrandMark variant="dark" />
              </Link>
              <p className="text-zinc-400 text-sm leading-relaxed max-w-sm">
                {settings?.about_text_short?.trim() || siteCopy.about_text_short}
              </p>
              <div className="space-y-2.5 text-sm text-zinc-300">
                <a
                  href={`mailto:${contactEmail}`}
                  className="flex items-center gap-2.5 hover:text-white transition-colors"
                >
                  <Mail className="w-4 h-4 text-primary shrink-0" />
                  <span>{contactEmail}</span>
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2.5 hover:text-white transition-colors"
                >
                  <Phone className="w-4 h-4 text-primary shrink-0" />
                  <span className="tabular-metrics">+55 11 92055-9685</span>
                </a>
                <nav aria-label="Redes sociais" className="flex gap-2 pt-1">
                  {socialLinks.map(({ name, href, Icon }) => (
                    <a
                      key={name}
                      href={href}
                      aria-label={name}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex size-11 items-center justify-center rounded-lg border border-graphite-border text-zinc-300 transition-colors hover:border-primary hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                    >
                      <Icon aria-hidden="true" className="size-5" />
                    </a>
                  ))}
                </nav>
              </div>
            </div>

            {/* Competences */}
            <div className="lg:col-span-3 space-y-4">
              <h4 className="text-xs font-mono font-semibold uppercase tracking-widest text-zinc-400">
                Engenharia &amp; IA
              </h4>
              <ul className="space-y-3 text-sm text-zinc-300">
                <li>
                  <Link to="/servicos/automacoes" className="hover:text-white transition-colors">
                    Agentes Autônomos &amp; IA Aplicada
                  </Link>
                </li>
                <li>
                  <Link to="/servicos/sistemas-web" className="hover:text-white transition-colors">
                    Sistemas Proprietários
                  </Link>
                </li>
                <li>
                  <Link to="/servicos/paineis-admin" className="hover:text-white transition-colors">
                    Inteligência Operacional
                  </Link>
                </li>
                <li>
                  <Link to="/servicos/sites-profissionais" className="hover:text-white transition-colors">
                    Plataformas Digitais Premium
                  </Link>
                </li>
                <li>
                  <Link to="/servicos/landing-pages" className="hover:text-white transition-colors">
                    Landing Pages
                  </Link>
                </li>
                <li>
                  <Link to="/servicos/ecommerce" className="hover:text-white transition-colors">
                    Infraestrutura de Venda Digital
                  </Link>
                </li>
              </ul>
            </div>

            {/* Institutional */}
            <div className="lg:col-span-2 space-y-4">
              <h4 className="text-xs font-mono font-semibold uppercase tracking-widest text-zinc-400">
                Empresa
              </h4>
              <ul className="space-y-3 text-sm text-zinc-300">
                <li>
                  <Link to="/solucoes" className="hover:text-white transition-colors">
                    Arquitetura de IA
                  </Link>
                </li>
                <li>
                  <Link to="/portfolio" className="hover:text-white transition-colors">
                    Ativos &amp; Sistemas
                  </Link>
                </li>
                <li>
                  <Link to="/sobre" className="hover:text-white transition-colors">
                    Sobre a Empresa
                  </Link>
                </li>
                <li>
                  <Link to="/processo" className="hover:text-white transition-colors">
                    Método Técnico
                  </Link>
                </li>
                <li>
                  <Link to="/blog" className="hover:text-white transition-colors">
                    Publicações
                  </Link>
                </li>
              </ul>
            </div>

            {/* Commercial & Ecosystem */}
            <div className="lg:col-span-3 space-y-5">
              <h4 className="text-xs font-mono font-semibold uppercase tracking-widest text-zinc-400">
                Diagnóstico &amp; Acesso
              </h4>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Atendimento executivo e técnico de segunda a sexta, das 09h às 18h. Análise de escopo e retorno em até 24h úteis.
              </p>
              <div className="flex flex-col gap-2.5">
                <Button asChild variant="primary" size="md" className="w-full">
                  <Link to="/orcamento" onClick={() => measure('click_cta', { cta: 'orcamento' })}>
                    Solicitar Diagnóstico

                  </Link>
                </Button>
                <Link
                  to="/admin/login"
                  reloadDocument
                  className="text-xs font-mono text-zinc-400 hover:text-white transition-colors py-1"
                >
                  Acesso Administrativo →
                </Link>
              </div>
            </div>
          </div>

          {/* Ecosystem & Legal Bottom Row */}
          <div className="pt-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <p className="text-xs text-zinc-400">
                © {year} Life DevTech | Engenharia de Software, Sistemas e Inteligência Aplicada.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-xs text-zinc-400">
              <Link to="/planos" className="hover:text-white transition-colors">
                Modelos de Projeto
              </Link>
              <Link to="/legal/privacidade" className="hover:text-white transition-colors">
                Privacidade
              </Link>
              {measurementAvailable && (
                <button type="button" className="hover:text-white transition-colors" onClick={openMeasurementPreferences}>
                  Preferências de medição
                </button>
              )}
              <Link to="/legal/termos" className="hover:text-white transition-colors">
                Termos de Uso
              </Link>
            </div>
          </div>
        </div>
      </footer>
      {measurementAvailable && showMeasurementChoice && (
        <section aria-label="Preferências de cookies" className="fixed bottom-3 left-3 right-3 z-[60] space-y-3 rounded-xl border border-graphite-border bg-dark p-4 text-white shadow-xl sm:bottom-4 sm:left-4 sm:right-auto sm:max-w-lg">
          <h2 className="font-display text-base font-semibold">Privacidade e cookies</h2>
          <p className="text-sm leading-relaxed text-zinc-300">
            A medição de desempenho nos permite aprimorar continuamente nossos sistemas, evoluir nossos produtos digitais e otimizar nossas estratégias.
          </p>
          <p className="text-xs text-zinc-400">Cookies necessários mantêm o site funcionando. A medição analítica é opcional. Consulte a <Link className="underline hover:text-white" to="/legal/privacidade">Política de Privacidade</Link>.</p>
          {personalizing && (
            <div className="space-y-3 rounded-lg border border-graphite-border p-3 text-sm">
              <div className="flex items-center justify-between gap-3"><span>Necessários <span className="block text-xs text-zinc-400">Funcionamento e registro da sua escolha</span></span><span className="text-xs text-zinc-300">Sempre ativos</span></div>
              <label className="flex items-center justify-between gap-3 border-t border-graphite-border pt-3">
                <span>Analíticos <span className="block text-xs text-zinc-400">Google Analytics e origem de campanha no CRM</span></span>
                <input type="checkbox" className="h-5 w-5 accent-primary" checked={analyticsEnabled} onChange={event => setAnalyticsEnabled(event.target.checked)} aria-label="Ativar cookies analíticos" />
              </label>
            </div>
          )}
          <div className="flex flex-wrap gap-2">
            <Button type="button" size="sm" variant="outline-dark" onClick={() => chooseMeasurement('granted')}>Aceitar todos</Button>
            <Button type="button" size="sm" variant="outline-dark" onClick={() => chooseMeasurement('denied')}>Rejeitar não necessários</Button>
            {personalizing
              ? <Button type="button" size="sm" variant="outline-dark" onClick={() => chooseMeasurement(analyticsEnabled ? 'granted' : 'denied')}>Salvar preferências</Button>
              : <Button type="button" size="sm" variant="outline-dark" onClick={() => setPersonalizing(true)}>Personalizar</Button>}
          </div>
        </section>
      )}
    </div>
  );
}
