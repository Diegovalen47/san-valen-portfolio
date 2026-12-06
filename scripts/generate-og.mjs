// Renders the 1200x630 link-preview images public/og-{en,es}.png. Run: node scripts/generate-og.mjs .
import { chromium } from 'playwright';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
const root = process.argv[2] ?? '.';
const b64 = (p) => readFileSync(resolve(root, p)).toString('base64');
const bg = `data:image/webp;base64,${b64('src/assets/setup-dark.webp')}`;
const memoji = `data:image/webp;base64,${b64('src/assets/san_valen_memoji.webp')}`;
const copy = {
  en: { role: 'Software Engineer', line: 'Large-scale backend systems, data & AI pipelines and frontends — from architecture to production.' },
  es: { role: 'Ingeniero de Software', line: 'Sistemas backend a gran escala, pipelines de datos e IA y frontends — de la arquitectura a producción.' },
};
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const [lang, c] of Object.entries(copy)) {
  await page.setContent(`<!doctype html><html><head><style>
    *{margin:0;box-sizing:border-box} body{width:1200px;height:630px;font-family:-apple-system,"Helvetica Neue",Arial,sans-serif;position:relative;overflow:hidden;background:#111827}
    .bg{position:absolute;inset:-20px;background:url(${bg}) center/cover;filter:blur(6px)}
    .veil{position:absolute;inset:0;background:rgba(17,24,39,.72)}
    .content{position:relative;height:100%;display:flex;align-items:center;gap:56px;padding:0 88px}
    img{width:300px;height:auto;flex:none}
    h1{color:#fff;font-size:76px;font-weight:800;letter-spacing:-1.5px;line-height:1.05}
    h2{color:#eab308;font-size:40px;font-weight:700;margin-top:16px}
    p{color:#d1d5db;font-size:28px;line-height:1.35;margin-top:24px;max-width:640px}
    .url{color:#9ca3af;font-size:22px;margin-top:32px}
  </style></head><body><div class="bg"></div><div class="veil"></div>
  <div class="content"><img src="${memoji}"><div><h1>Valentín Osorio</h1><h2>${c.role}</h2><p>${c.line}</p><div class="url">sanvalenjs.netlify.app</div></div></div></body></html>`);
  await page.waitForLoadState('networkidle');
  await page.screenshot({ path: resolve(root, `public/og-${lang}.png`) });
}
await browser.close();
