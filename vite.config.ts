import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath } from 'node:url'
import { legalToolPages, renderChambersPaymentQr, renderLegalToolPage, toolsDisclaimer } from './site/legalTools.ts'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'legal-tools-html',
      transformIndexHtml: {
        order: 'pre',
        handler(html) {
          const page = html.match(/<!-- legal-tools-page: ([a-z-]+) -->/)
          if (page) return renderLegalToolPage(page[1])
          return html
            .replace('<!-- legal-tools-disclaimer -->', toolsDisclaimer)
            .replace('<!-- legal-notice-payment-qr -->', () => renderChambersPaymentQr('₹1,000'))
        },
      },
    },
  ],
  build: {
    rolldownOptions: {
      input: [
        fileURLToPath(new URL('./index.html', import.meta.url)),
        fileURLToPath(new URL('./legal-notice.html', import.meta.url)),
        ...legalToolPages.map(page => fileURLToPath(new URL(page === 'index' ? './legal-tools.html' : `./legal-tools/${page}.html`, import.meta.url))),
      ],
    },
  },
})
