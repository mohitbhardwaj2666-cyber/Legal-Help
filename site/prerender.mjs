import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import react from '@vitejs/plugin-react';
import { createServer } from 'vite';

const output = 'dist';
const server = await createServer({
  configFile: false,
  appType: 'custom',
  server: { middlewareMode: true, watch: null, ws: false },
  plugins: [
    react(),
    {
      name: 'prerender-without-database',
      enforce: 'pre',
      resolveId(id) {
        if (/\/lib\/supabase(?:\.ts)?$/.test(id)) return '\0prerender-database';
      },
      load(id) {
        if (id === '\0prerender-database') {
          return 'export const supabase = new Proxy({}, { get() { throw new Error("Database access during prerender"); } });';
        }
      },
    },
  ],
});

const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' };
const escapeHtml = value => value.replace(/[&<>"]/g, char => entities[char]);

function renderHead(template, meta, isHome) {
  if (!isHome) template = template.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g, '');
  const title = escapeHtml(meta.title);
  const description = escapeHtml(meta.description);
  const canonical = escapeHtml(meta.canonical);
  return template
    .replace('<html lang="en">', `<html lang="${meta.language ?? 'en'}">`)
    .replace(/<title>.*?<\/title>/, () => `<title>${title}</title>`)
    .replace(/(<meta (?:name|property)="(?:description|og:description|twitter:description)" content=")[^"]*/, (_, tag) => tag + description)
    .replace(/(<meta (?:name|property)="(?:og:title|twitter:title)" content=")[^"]*/, (_, tag) => tag + title)
    .replace(/(<meta property="og:type" content=")[^"]*/, (_, tag) => tag + (meta.type ?? 'website'))
    .replace(/(<meta property="og:url" content=")[^"]*/, (_, tag) => tag + canonical)
    .replace(/(<meta name="robots" content=")[^"]*/, (_, tag) => tag + (canonical ? 'index, follow' : 'noindex, follow'))
    .replace(/<link rel="canonical"[^>]+>/, () => canonical ? `<link rel="canonical" href="${canonical}" />` : '')
    .replace('</head>', () => {
      const alternates = Object.entries(meta.alternates ?? {}).map(([lang, url]) =>
        `<link rel="alternate" hreflang="${lang}" href="${escapeHtml(url)}" />`).join('\n');
      const structuredData = meta.structuredData
        ? `<script type="application/ld+json">${JSON.stringify(meta.structuredData).replace(/</g, '\\u003c')}</script>`
        : '';
      return `${alternates}\n${structuredData}\n</head>`;
    });
}

try {
  const { pageSeo, publicPages, siteUrl } = await server.ssrLoadModule('/src/data/pageSeo.ts');
  const { renderPublicPage } = await server.ssrLoadModule('/site/renderPublicPage.tsx');
  const { legalToolPages } = await server.ssrLoadModule('/site/legalTools.ts');
  const template = await readFile(join(output, 'index.html'), 'utf8');
  if (!template.includes('<div id="root"></div>')) throw new Error('Missing app root in build output');

  for (const path of Object.keys(publicPages)) {
    const file = join(output, path === '/' ? 'index.html' : `${path.slice(1)}.html`);
    const head = renderHead(template, pageSeo(path), path === '/');
    const markup = renderPublicPage(path);
    await mkdir(dirname(file), { recursive: true });
    await writeFile(file, head.replace('<div id="root"></div>', () => `<div id="root">${markup}</div>`));
  }

  for (const path of ['/dashboard', '/admin-messages', '/booking', '/terms', '/privacy']) {
    await writeFile(join(output, `${path.slice(1)}.html`), renderHead(template, pageSeo(path), false));
  }

  const paths = [
    ...Object.keys(publicPages),
    '/legal-notice',
    ...legalToolPages.map(slug => slug === 'index' ? '/legal-tools' : `/legal-tools/${slug}`),
  ];
  const urls = paths.map(path => `  <url><loc>${escapeHtml(siteUrl + path)}</loc></url>`).join('\n');
  await writeFile(join(output, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
  console.log(`Prerendered ${Object.keys(publicPages).length} pages and listed ${paths.length} URLs in the sitemap.`);
} finally {
  await server.close();
}
