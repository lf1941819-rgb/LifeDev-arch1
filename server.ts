import { existsSync } from 'node:fs';
import express from 'express';
import path from 'node:path';
import { createServer as createViteServer } from 'vite';
import health from './api/health';
import leads from './api/leads';
import payments from './api/payments/[action]';

const app = express();
const port = 3000;

app.get('/api/health', health);
app.all('/api/leads', leads);
app.all('/api/payments/:action/:paymentId?', payments);
app.all('/api/*', (_request, response) => response.sendStatus(404));

const SPA_ROUTE_PATTERNS = [
  /^\/$/,
  /^\/solucoes$/,
  /^\/servicos$/,
  /^\/servicos\/(automacoes|sistemas-web|paineis-admin|sites-profissionais|landing-pages|ecommerce)$/,
  /^\/portfolio$/,
  /^\/sobre$/,
  /^\/processo$/,
  /^\/planos$/,
  /^\/orcamento$/,
  /^\/pagamento$/,
  /^\/blog$/,
  /^\/blog\/[^/]+$/,
  /^\/legal\/privacidade$/,
  /^\/legal\/termos$/,
  /^\/admin(\/.*)?$/,
];

const PERMANENT_REDIRECTS: Record<string, { destination: string; status: number }> = {
  '/contato': { destination: '/orcamento', status: 308 },
  '/servicos/sites-institucionais': { destination: '/servicos/sites-profissionais', status: 308 },
  '/servicos/e-commerce': { destination: '/servicos/ecommerce', status: 308 },
  '/servicos/agentes-ia': { destination: '/servicos/automacoes', status: 301 },
};

async function startServer() {
  if (process.env.NODE_ENV === 'production') {
    const dist = path.resolve('dist');
    app.use((request, response, next) => {
      if (request.path.length > 1 && request.path.endsWith('/') && !request.path.startsWith('/api/')) {
        const cleanPath = request.path.replace(/\/+$/, '');
        const query = request.originalUrl.includes('?') ? request.originalUrl.slice(request.originalUrl.indexOf('?')) : '';
        return response.redirect(308, `${cleanPath}${query}`);
      }
      // The generated files are internal rewrite destinations, not alternate public URLs.
      const htmlPath = request.path.endsWith('.html') ? request.path.slice(0, -5) : '';
      if (request.path === '/index.html' || (htmlPath && /^\/[a-z0-9-]+(?:\/[a-z0-9-]+)*$/.test(htmlPath)
          && SPA_ROUTE_PATTERNS.some(pattern => pattern.test(htmlPath))
          && existsSync(path.join(dist, request.path.slice(1))))) {
        const query = request.originalUrl.includes('?') ? request.originalUrl.slice(request.originalUrl.indexOf('?')) : '';
        return response.redirect(308, (request.path === '/index.html' ? '/' : htmlPath) + query);
      }
      const redirectRule = PERMANENT_REDIRECTS[request.path];
      if (redirectRule) {
        const query = request.originalUrl.includes('?') ? request.originalUrl.slice(request.originalUrl.indexOf('?')) : '';
        return response.redirect(redirectRule.status, `${redirectRule.destination}${query}`);
      }
      return next();
    });
    // Exact prerendered HTML takes precedence over directories such as /servicos.
    app.get('*', (request, response, next) => {
      if (request.path !== '/' && /^\/[a-z0-9-]+(?:\/[a-z0-9-]+)*$/.test(request.path)
          && SPA_ROUTE_PATTERNS.some(pattern => pattern.test(request.path))) {
        const file = path.join(dist, request.path.slice(1) + '.html');
        if (existsSync(file)) return response.sendFile(file);
      }
      return next();
    });
    app.use(express.static(dist, { redirect: false }));
    app.get('*', (request, response) => {
      if (/^\/(admin(?:\/|$)|pagamento$)/.test(request.path)) {
        response.set('X-Robots-Tag', 'noindex, nofollow');
        return response.sendFile(path.join(dist, '_spa.html'));
      }
      return response.status(404).sendFile(path.join(dist, '404.html'));
    });
  } else {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(port, '0.0.0.0', () => console.log(`Server running on http://localhost:${port}`));
}

startServer();
