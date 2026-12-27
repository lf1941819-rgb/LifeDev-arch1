import { readFile, writeFile, mkdir, rm, access } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { render, resolveRouteSeo, publicSeoPaths, SITE_ORIGIN } from '../build/prerender/entry-server.js';

const dist = 'dist';
const template = await readFile(join(dist, 'index.html'), 'utf8');
const routes = publicSeoPaths();
if (new Set(routes).size !== routes.length ||
    routes.some(path => !/^\/(?:[a-z0-9-]+(?:\/[a-z0-9-]+)*)?$/.test(path))) {
  throw new Error('Invalid or duplicate public SEO routes.');
}
const config = JSON.parse(await readFile('vercel.json', 'utf8'));
for (const path of routes.filter(path => path !== '/')) {
  const route = path.startsWith('/blog/') ? '/blog/:slug' : path;
  if (!config.redirects.some(rule => rule.source === route + '.html' && rule.destination === route && rule.permanent === true)) {
    throw new Error(`Missing canonical HTML redirect: ${path}`);
  }
  if (!config.rewrites.some(rule => rule.source === route && rule.destination === route + '.html')) {
    throw new Error(`Missing prerender routing in vercel.json: ${path}`);
  }
}

const escape = value => String(value).replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
}[char]));
function withSeo(html, seo) {
  const tags = [
    `<title>${escape(seo.title)}</title>`,
    `<meta name="description" content="${escape(seo.description)}">`,
    `<meta name="robots" content="${escape(seo.robots)}">`,
    `<meta property="og:title" content="${escape(seo.title)}">`,
    `<meta property="og:description" content="${escape(seo.description)}">`,
    `<meta property="og:type" content="${escape(seo.ogType ?? 'website')}">`,
    ...(seo.canonical ? [
      `<link rel="canonical" href="${escape(seo.canonical)}">`,
      `<meta property="og:url" content="${escape(seo.canonical)}">`,
    ] : []),
  ];
  return html.replace(/<title>[\s\S]*?<\/title>/i, '')
    .replace(/<meta\b[^>]*(?:name="(?:description|robots)"|property="og:(?:title|description|type|url)")[^>]*>/gi, '')
    .replace(/<link\b[^>]*rel="canonical"[^>]*>/gi, '')
    .replace('</head>', () => `${tags.join('\n    ')}\n  </head>`);
}
const root = '<div id="root"></div>';
if (!template.includes(root)) throw new Error('Missing prerender root in client template.');

// Keep non-public routes on the same client application, with noindex from the first response.
await writeFile(join(dist, '_spa.html'), withSeo(template, {
  title: 'Life DevTech', description: 'Life DevTech', robots: 'noindex, nofollow',
}));
for (const path of routes) {
  const seo = resolveRouteSeo(path);
  if (!seo.canonical || seo.robots !== 'index, follow') throw new Error(`Non-indexable route: ${path}`);
  const markup = await render(path);
  if (!/<h1(?:\s|>)/i.test(markup) || !/<a\s/i.test(markup) || markup.includes('Carregando…') || /<script\b|<div hidden\b/i.test(markup)) {
    throw new Error(`Incomplete prerender: ${path}`);
  }
  // Asset URLs must point to files emitted by the client build.
  for (const [, url] of markup.matchAll(/(?:src|href)="(\/assets\/[^"#?]+)"/g)) {
    await access(join(dist, url));
  }
  const file = join(dist, path === '/' ? 'index.html' : path.slice(1) + '.html');
  await mkdir(dirname(file), { recursive: true });
  // Static forms are inert in React itself, so the server and hydration markup agree.
  if ([...markup.matchAll(/<form\b[^>]*>/g)].some(([form]) => !/\sinert(?:=|\s|>)/.test(form))) {
    throw new Error(`Interactive form before hydration: ${path}`);
  }
  const html = withSeo(template, seo).replace(root, () => `<div id="root" data-prerendered="true" data-render-year="${new Date().getFullYear()}">${markup}</div>`);
  await writeFile(file, html);
  console.log(`[prerender] ${path} (${Buffer.byteLength(html)} bytes)`);
}
// Verified baseline: significant crawlable HTML/metadata changes deployed on 2026-12-27.
// Update individual dates only when the corresponding page changes significantly.
// Unknown/new routes omit lastmod until a verified date is recorded; never use build time.
const lastmodByPath = new Map([
  ['/', '2026-12-27'],
  ['/solucoes', '2026-12-27'],
  ['/servicos', '2026-12-27'],
  ['/servicos/automacoes', '2026-12-27'],
  ['/servicos/sistemas-web', '2026-12-27'],
  ['/servicos/paineis-admin', '2026-12-27'],
  ['/servicos/sites-profissionais', '2026-12-27'],
  ['/servicos/landing-pages', '2026-12-27'],
  ['/servicos/ecommerce', '2026-12-27'],
  ['/portfolio', '2026-12-27'],
  ['/sobre', '2026-12-27'],
  ['/blog', '2026-12-27'],
  ['/processo', '2026-12-27'],
  ['/planos', '2026-12-27'],
  ['/orcamento', '2026-12-27'],
  ['/legal/privacidade', '2026-12-27'],
  ['/legal/termos', '2026-12-27'],
  ['/blog/por-que-site-profissional-2026', '2026-12-27'],
  ['/blog/landing-page-nao-e-so-design', '2026-12-27'],
  ['/blog/quando-criar-sistema-web-sob-medida', '2026-12-27'],
  ['/blog/erros-site-amador', '2026-12-27'],
  ['/blog/gerar-leads-whatsapp-trafego', '2026-12-27'],
  ['/blog/diferenca-site-lp-sistema', '2026-12-27'],
]);
const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...routes.map(path => {
    const lastmod = lastmodByPath.get(path);
    return `  <url><loc>${escape(SITE_ORIGIN + path)}</loc>${lastmod ? `<lastmod>${escape(lastmod)}</lastmod>` : ''}</url>`;
  }),
  '</urlset>',
].join('\n') + '\n';
await writeFile(join(dist, 'sitemap.xml'), sitemap);
await rm('build/prerender', { recursive: true, force: true });
console.log(`[prerender] ${routes.length} public pages verified.`);
