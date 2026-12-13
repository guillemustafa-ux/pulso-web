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
      // Multi-page: the home SPA plus the static Supabase RLS pages.
      input: {
        index: resolve(root, 'index.html'),
        'en-supabase-rls': resolve(root, 'en/supabase-rls/index.html'),
      },
    },
  },
})
