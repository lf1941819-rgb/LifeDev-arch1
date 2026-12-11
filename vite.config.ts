import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig, loadEnv} from 'vite';

function isPublicSupabaseKey(key: string): boolean {
  if (/^sb_publishable_[\w-]+$/.test(key)) return true;

  const parts = key.split('.');
  if (parts.length !== 3 || parts.some(part => !part)) return false;

  try {
    const claims = JSON.parse(Buffer.from(parts[1], 'base64url').toString('utf8'));
    return claims?.role === 'anon';
  } catch {
    return false;
  }
}

export default defineConfig(({mode}) => {
  const {VITE_SUPABASE_ANON_KEY} = loadEnv(mode, process.cwd(), 'VITE_SUPABASE_');
  if (VITE_SUPABASE_ANON_KEY && !isPublicSupabaseKey(VITE_SUPABASE_ANON_KEY.trim())) {
    throw new Error('VITE_SUPABASE_ANON_KEY deve conter uma chave pública do Supabase.');
  }

  return {
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: { '@': path.resolve(__dirname, '.') },
    },
    build: {
      rollupOptions: {
        output: {
          manualChunks(id: string) {
            if (/\/node_modules\/(?:motion|framer-motion|motion-dom|motion-utils)\//.test(id)) {
              return 'motion';
            }
          },
        },
      },
    },
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
    },
  };
});
