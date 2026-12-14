import type { IncomingMessage, ServerResponse } from 'node:http';

const publicOrigin = 'https://www.lifedevtech.com.br';
const restrictedPath = /^\/(?:admin|auth|login)(?:\/|$)/i;
const authParameter = /^(?:access_token|refresh_token|id_token|token_hash|token|code|password)$/i;

export default function gtmNoscript(request: IncomingMessage, response: ServerResponse) {
  response.setHeader('Cache-Control', 'no-store');
  response.setHeader('Referrer-Policy', 'no-referrer');
  response.statusCode = 204;

  // The SPA serves the same HTML for public, admin and preview routes.
  if (request.method === 'GET' && request.headers.host === 'www.lifedevtech.com.br' && request.headers.referer) {
    try {
      const page = new URL(request.headers.referer);
      if (page.origin === publicOrigin && !restrictedPath.test(decodeURIComponent(page.pathname))
        && !Array.from(page.searchParams.keys()).some(key => authParameter.test(key))) {
        response.statusCode = 200;
        response.setHeader('Content-Type', 'text/html; charset=utf-8');
        response.end(`<!doctype html><html lang="pt-BR"><head><meta charset="UTF-8"><title>Google Tag Manager</title></head><body><!-- Google Tag Manager (noscript) -->
<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-TGNS39L6" title="Google Tag Manager" height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
<!-- End Google Tag Manager (noscript) --></body></html>`);
        return;
      }
    } catch {
      // An invalid or missing parent URL leaves GTM disabled.
    }
  }

  response.end();
}
