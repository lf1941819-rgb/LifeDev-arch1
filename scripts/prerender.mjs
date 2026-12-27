import { readFile, writeFile, mkdir, rm, access } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { render, resolveRouteSeo, publicSeoPaths, SITE_ORIGIN } from '../build/prerender/entry-server.js';

const dist = 'dist';
const template = await readFile(join(dist, 'index.html'), 'utf8');
const sitemap = await readFile(join(dist, 'sitemap.xml'), 'utf8');
const routes = publicSeoPaths();
const sitemapPaths = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => {
  const parsed = new URL(url);
  if (parsed.origin !== SITE_ORIGIN || parsed.search || parsed.hash) throw new Error(`Invalid sitemap URL: ${url}`);
  return parsed.pathname;
});
if (new Set(routes).size !== routes.length || new Set(sitemapPaths).size !== sitemapPaths.length ||
    routes.length !== sitemapPaths.length || routes.some(path => !sitemapPaths.includes(path))) {
  throw new Error('Public SEO routes and sitemap must match.');
}
const config = JSON.parse(await readFile('vercel.json', 'utf8'));
for (const path of routes.filter(path => path !== '/')) {
  if (!config.rewrites.some(rule => rule.source === path && rule.destination === path + '.html')) {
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
  // Forms require React handlers: prevent native submission before the client mounts.
  const staticMarkup = markup.replace(/<form(?=\s|>)/g, '<form inert=""');
  const html = withSeo(template, seo).replace(root, () => `<div id="root">${staticMarkup}</div>`);
  await writeFile(file, html);
  console.log(`[prerender] ${path} (${Buffer.byteLength(html)} bytes)`);
}
await rm('build/prerender', { recursive: true, force: true });
console.log(`[prerender] ${routes.length} public pages verified.`);
