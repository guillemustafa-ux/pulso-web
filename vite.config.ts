import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const root = dirname(fileURLToPath(import.meta.url))

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      // Multi-page: the home SPA plus the static Supabase RLS pages (EN, ES and the chooser)
      // and the backtest audit pages (EN and ES).
      input: {
        index: resolve(root, 'index.html'),
        'en-backtest-audit': resolve(root, 'en/backtest-audit/index.html'),
        'es-backtest-audit': resolve(root, 'es/backtest-audit/index.html'),
        'en-supabase-rls': resolve(root, 'en/supabase-rls/index.html'),
        'es-supabase-rls': resolve(root, 'es/supabase-rls/index.html'),
        'supabase-rls': resolve(root, 'supabase-rls/index.html'),
      },
    },
  },
})
