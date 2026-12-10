import type { IncomingMessage, ServerResponse } from 'node:http';

const knownActions = new Set(['create', 'webhook', 'status']);

export default function payments(request: IncomingMessage, response: ServerResponse) {
  const action = request.url?.split('?')[0].split('/')[3];
  const knownAction = action !== undefined && knownActions.has(action);
  response.statusCode = knownAction ? 503 : 404;
  response.setHeader('Content-Type', 'application/json');
  response.setHeader('Cache-Control', 'no-store');
  response.end(JSON.stringify({
    success: false,
    message: knownAction ? 'Pagamentos online indisponíveis.' : 'Rota não encontrada.',
  }));
}
