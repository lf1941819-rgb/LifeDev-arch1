import { BrowserRouter, Routes, Route, Link, Navigate, useLocation } from 'react-router-dom';
import { lazy, Suspense, useEffect, type ComponentType } from 'react';
import { MotionConfig } from 'motion/react';
import { ArrowLeft } from 'lucide-react';
import { PublicLayout } from './components/layouts/PublicLayout';
import { Button } from './components/ui/Button';
import { HomePage } from './components/pages/HomePage';
import { AuthGuard } from './components/admin/AuthGuard';
import { applySeoToDocument, resolveRouteSeo } from './lib/seo';

const BudgetPage = lazy(() => import('./components/pages/BudgetPage').then(m => ({ default: m.BudgetPage })));
const PaymentPage = lazy(() => import('./pages/PaymentPage').then(m => ({ default: m.PaymentPage })));
const AdminLayout = lazy(() => import('./components/layouts/AdminLayout').then(m => ({ default: m.AdminLayout })));
const AdminLoginPage = lazy(() => import('./components/pages/AdminPages').then(m => ({ default: m.AdminLoginPage })));
const AdminSectionPlaceholder = lazy(() => import('./components/pages/AdminPages').then(m => ({ default: m.AdminSectionPlaceholder })));
const AdminDashboard = lazy(() => import('./pages/admin/AdminDashboard').then(m => ({ default: m.AdminDashboard })));
const LeadsManagement = lazy(() => import('./pages/admin/LeadsManagement').then(m => ({ default: m.LeadsManagement })));
const PortfolioManagement = lazy(() => import('./pages/admin/PortfolioManagement').then(m => ({ default: m.PortfolioManagement })));
const PostsManagement = lazy(() => import('./pages/admin/PostsManagement').then(m => ({ default: m.PostsManagement })));
const SiteSettings = lazy(() => import('./pages/admin/SiteSettings').then(m => ({ default: m.SiteSettings })));
const ServicesPage = lazy(() => import('./components/pages/ServicesPages').then(m => ({ default: m.ServicesPage })));
const ServiceDetailPage = lazy(() => import('./components/pages/ServicesPages').then(m => ({ default: m.ServiceDetailPage })));
const SolutionsPage = lazy(() => import('./components/pages/ServicesPages').then(m => ({ default: m.SolutionsPage })));
const ProcessPlansPage = lazy(() => import('./components/pages/ServicesPages').then(m => ({ default: m.ProcessPlansPage })));
const PortfolioPage = lazy(() => import('./components/pages/PortfolioAboutPages').then(m => ({ default: m.PortfolioPage })));
const AboutPage = lazy(() => import('./components/pages/PortfolioAboutPages').then(m => ({ default: m.AboutPage })));
const BlogListPage = lazy(() => import('./components/pages/PortfolioAboutPages').then(m => ({ default: m.BlogListPage })));
const BlogDetailPage = lazy(() => import('./components/pages/PortfolioAboutPages').then(m => ({ default: m.BlogDetailPage })));
const LegalPage = lazy(() => import('./components/pages/PortfolioAboutPages').then(m => ({ default: m.LegalPage })));

function SeoManager() {
  const { pathname } = useLocation();

  useEffect(() => {
    applySeoToDocument(resolveRouteSeo(pathname));
  }, [pathname]);

  return null;
}

function PreserveQueryRedirect({ to }: { to: string }) {
  const { search, hash } = useLocation();
  return <Navigate to={`${to}${search}${hash}`} replace />;
}

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView();
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return null;
}

function PageNotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-5 py-20 space-y-6">
      <span className="font-mono text-sm font-semibold text-primary tracking-wider">ERRO 404</span>
      <h1 className="text-3xl sm:text-5xl font-display font-bold text-dark">
        Página não encontrada.
      </h1>
      <p className="text-ink-muted max-w-md text-base leading-relaxed">
        O endereço acessado não existe ou foi reorganizado na arquitetura atual da plataforma.
      </p>
      <Button asChild size="lg" variant="primary">
        <Link to="/">
          <ArrowLeft className="mr-2 w-4 h-4" />
          Voltar para a Página Inicial

        </Link>
      </Button>
    </div>
  );
}

type PublicPages = {
  HomePage: ComponentType;
  BudgetPage: ComponentType;
  ServicesPage: ComponentType;
  ServiceDetailPage: ComponentType;
  SolutionsPage: ComponentType;
  ProcessPlansPage: ComponentType;
  PortfolioPage: ComponentType;
  AboutPage: ComponentType;
  BlogListPage: ComponentType;
  BlogDetailPage: ComponentType;
  LegalPage: ComponentType<{ type: 'privacidade' | 'termos' }>;
};

const defaultPublicPages: PublicPages = { HomePage, BudgetPage, ServicesPage, ServiceDetailPage, SolutionsPage, ProcessPlansPage, PortfolioPage, AboutPage, BlogListPage, BlogDetailPage, LegalPage };

export function AppRoutes({ publicPages = defaultPublicPages }: { publicPages?: PublicPages }) {
  const { HomePage, BudgetPage, ServicesPage, ServiceDetailPage, SolutionsPage, ProcessPlansPage, PortfolioPage, AboutPage, BlogListPage, BlogDetailPage, LegalPage } = publicPages;
  return (
    <MotionConfig reducedMotion="user">
      <SeoManager />
      <ScrollManager />
      <Suspense fallback={<div role="status" className="min-h-screen bg-dark text-zinc-200 p-8">Carregando…</div>}>
        <Routes>
          {/* Public Surfaces */}
          <Route element={<PublicLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/solucoes" element={<SolutionsPage />} />
            <Route path="/servicos" element={<ServicesPage />} />
            <Route path="/servicos/sites-institucionais" element={<PreserveQueryRedirect to="/servicos/sites-profissionais" />} />
            <Route path="/servicos/e-commerce" element={<PreserveQueryRedirect to="/servicos/ecommerce" />} />
            <Route path="/servicos/agentes-ia" element={<PreserveQueryRedirect to="/servicos/automacoes" />} />
            <Route path="/servicos/:slug" element={<ServiceDetailPage />} />
            <Route path="/portfolio" element={<PortfolioPage />} />
            <Route path="/sobre" element={<AboutPage />} />
            <Route path="/processo" element={<ProcessPlansPage />} />
            <Route path="/planos" element={<ProcessPlansPage />} />
            <Route path="/orcamento" element={<BudgetPage />} />
            <Route path="/pagamento" element={<PaymentPage />} />
            <Route path="/contato" element={<PreserveQueryRedirect to="/orcamento" />} />
            <Route path="/blog" element={<BlogListPage />} />
            <Route path="/blog/:slug" element={<BlogDetailPage />} />
            <Route path="/legal/privacidade" element={<LegalPage type="privacidade" />} />
            <Route path="/legal/termos" element={<LegalPage type="termos" />} />
            <Route path="*" element={<PageNotFound />} />
          </Route>

          {/* Admin Login */}
          <Route path="/admin/login" element={<AdminLoginPage />} />

          {/* Admin Operational Shell */}
          <Route element={<AuthGuard />}>
            <Route element={<AdminLayout />}>
              <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />
              <Route path="/admin/dashboard" element={<AdminDashboard />} />
              <Route path="/admin/portfolio" element={<PortfolioManagement />} />
              <Route path="/admin/posts" element={<PostsManagement />} />
              <Route path="/admin/settings" element={<Navigate to="/admin/config/settings" replace />} />
              <Route path="/admin/leads" element={<Navigate to="/admin/crm/leads" replace />} />
              <Route path="/admin/crm/leads" element={<LeadsManagement />} />
              <Route
                path="/admin/financeiro/orders"
                element={
                  <AdminSectionPlaceholder
                    title="Pedidos & Vendas"
                    description="Consulta de pedidos registrados na base comercial."
                    mode="orders"
                  />
                }
              />
              <Route
                path="/admin/conteudo/paginas"
                element={
                  <AdminSectionPlaceholder
                    title="Gestão de Páginas"
                    description="Estrutura de páginas institucionais e rotas públicas ativas na plataforma."
                    mode="pages"
                  />
                }
              />
              <Route
                path="/admin/conteudo/servicos"
                element={
                  <AdminSectionPlaceholder
                    title="Catálogo de Serviços"
                    description="Competências técnicas e faixas comerciais publicadas na Life DevTech."
                    mode="services"
                  />
                }
              />
              <Route
                path="/admin/conteudo/blog"
                element={
                  <AdminSectionPlaceholder
                    title="Publicações do Blog"
                    description="Postagens cadastradas na base de conteúdo."
                    mode="blog"
                  />
                }
              />
              <Route
                path="/admin/midia/files"
                element={
                  <AdminSectionPlaceholder
                    title="Biblioteca de Mídia"
                    description="Ativos visuais proprietários gerados e integrados à aplicação."
                    mode="media"
                  />
                }
              />
              <Route
                path="/admin/observabilidade/audit-logs"
                element={
                  <AdminSectionPlaceholder
                    title="Registros de Auditoria"
                    description="Histórico operacional e monitoramento de eventos administrativos."
                    mode="audit"
                  />
                }
              />
              <Route path="/admin/config/settings" element={<SiteSettings />} />
            </Route>
          </Route>
        </Routes>
      </Suspense>
    </MotionConfig>
  );
}

// Preload only the group needed for the initial static route. Other pages remain lazy.
export async function initialPublicPages(path: string): Promise<PublicPages> {
  const normalized = path.replace(/\/+$/, '') || '/';
  if (normalized === '/orcamento') {
    const { BudgetPage } = await import('./components/pages/BudgetPage');
    return { ...defaultPublicPages, BudgetPage };
  }
  if (normalized === '/solucoes' || normalized === '/servicos' || normalized.startsWith('/servicos/') ||
      normalized === '/processo' || normalized === '/planos') {
    const pages = await import('./components/pages/ServicesPages');
    return { ...defaultPublicPages, ...pages };
  }
  if (normalized === '/portfolio' || normalized === '/sobre' || normalized === '/blog' ||
      normalized.startsWith('/blog/') || normalized.startsWith('/legal/')) {
    const pages = await import('./components/pages/PortfolioAboutPages');
    return { ...defaultPublicPages, ...pages };
  }
  return defaultPublicPages;
}

export default function App({ publicPages }: { publicPages?: PublicPages }) {
  return <BrowserRouter><AppRoutes publicPages={publicPages} /></BrowserRouter>;
}
