import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { AppRoutes } from './App';
import { HomePage } from './components/pages/HomePage';
import { BudgetPage } from './components/pages/BudgetPage';
import { ServicesPage, ServiceDetailPage, SolutionsPage, ProcessPlansPage } from './components/pages/ServicesPages';
import { PortfolioPage, AboutPage, BlogListPage, BlogDetailPage, LegalPage } from './components/pages/PortfolioAboutPages';
export { publicSeoPaths, resolveRouteSeo, SITE_ORIGIN } from './lib/seo';

// Eager public imports keep the static response independent of Suspense streaming scripts.
// The client continues to use its original lazy-loaded route components.
const publicPages = {
  HomePage, BudgetPage, ServicesPage, ServiceDetailPage, SolutionsPage, ProcessPlansPage,
  PortfolioPage, AboutPage, BlogListPage, BlogDetailPage, LegalPage,
};

export function render(path: string): string {
  return renderToString(
    <StrictMode><StaticRouter location={path}><AppRoutes publicPages={publicPages} /></StaticRouter></StrictMode>,
  );
}
