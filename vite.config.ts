import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { localApi } from './src/server/infrastructure/local-api.js'

const siteUrl = process.env.VITE_SITE_URL?.replace(/\/$/, '')

if (process.env.VERCEL && !siteUrl) {
  throw new Error('VITE_SITE_URL precisa ser configurada no ambiente da Vercel.')
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    {
      name: 'portfolio-site-metadata',
      transformIndexHtml(html) {
        return html.replaceAll('__SITE_URL__', siteUrl ?? 'http://localhost:5173')
      },
    },
    react(),
    tailwindcss(),
    localApi(),
  ],
})
