import {StrictMode} from 'react';
import {createRoot, hydrateRoot} from 'react-dom/client';
import App, {initialPublicPages} from './App.tsx';
import '@fontsource-variable/inter';
import '@fontsource-variable/outfit';
import '@fontsource-variable/jetbrains-mono';
import './index.css';

const root = document.getElementById('root')!;

async function start() {
  if (root.dataset.prerendered === 'true') {
    // Keep the server HTML on screen until its route chunk is available.
    const publicPages = await initialPublicPages(window.location.pathname);
    hydrateRoot(root, <StrictMode><App publicPages={publicPages} /></StrictMode>);
  } else {
    createRoot(root).render(<StrictMode><App /></StrictMode>);
  }
}
void start();
