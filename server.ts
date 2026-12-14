import express from 'express';
import path from 'node:path';
import { createServer as createViteServer } from 'vite';
import health from './api/health';
import gtmNoscript from './api/gtm-noscript.ts';
import leads from './api/leads';
import payments from './api/payments/[action]';

const app = express();
const port = 3000;

app.get('/api/health', health);
app.get('/api/gtm-noscript', gtmNoscript);
app.all('/api/leads', leads);
app.all('/api/payments/:action/:paymentId?', payments);
app.all('/api/*', (_request, response) => response.sendStatus(404));

async function startServer() {
  if (process.env.NODE_ENV === 'production') {
    const dist = path.resolve('dist');
    app.use(express.static(dist));
    app.get('*', (_request, response) => response.sendFile(path.join(dist, 'index.html')));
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
