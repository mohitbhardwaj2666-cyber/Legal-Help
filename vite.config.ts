import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath } from 'node:url'

export default defineConfig(({ mode }) => {
  const noticeEnabled = loadEnv(mode, process.cwd(), 'VITE_').VITE_LEGAL_NOTICE_ENABLED === 'true'
  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'legal-notice-entry',
        transformIndexHtml(html) {
          return html.replace('<!-- legal-notice-entry -->', noticeEnabled
            ? '<a href="/legal-notice/request" class="inline-flex rounded-lg bg-slate-950 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-800">Draft a legal notice</a>'
            : '<p class="text-sm text-slate-700">Online drafting and submission are currently unavailable.</p>')
        },
      },
    ],
    build: {
      rolldownOptions: {
        input: [
          fileURLToPath(new URL('./index.html', import.meta.url)),
          fileURLToPath(new URL('./legal-notice.html', import.meta.url)),
        ],
      },
    },
  }
})
