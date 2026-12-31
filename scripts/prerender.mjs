import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'vite';

import { opensAt, newYearStartsAt, closesAt } from '../src/lib/holidaySeason.js';

// Pick the real hero assets before the browser paints the prerendered homepage.
// Keep the prerendered React tree stable so hydration and crawler-readable content are unchanged.
const homeHeroFirstPaint = [
  '<style>',
  'html[data-season-first-paint] #home:not(.holiday-hero) .home-regular-media{visibility:hidden}',
  'html[data-season-first-paint="christmas"] #home:not(.holiday-hero){background:#2d0c18}',
  'html[data-season-first-paint="new-year"] #home:not(.holiday-hero){background:#07162d}',
  '</style>',
  '<script>(function(){',
  'const now = Date.now();',
  'const christmas = now >= ' + opensAt + ' && now < ' + newYearStartsAt + ';',
  'const newYear = now >= ' + newYearStartsAt + ' && now < ' + closesAt + ';',
  'if (christmas || newYear) document.documentElement.setAttribute("data-season-first-paint",newYear?"new-year":"christmas");',
  'const mobile = window.matchMedia(christmas ? "(max-width: 640px)" : "(max-width: 768px)").matches;',
  'const images = newYear ? [window.matchMedia("(max-width: 767px)").matches ? "/new-year-2027-hero-mobile.webp" : "/new-year-2027-hero.webp"] : christmas ? (mobile ? ["/holiday-ride-backdrop-mobile.webp","/holiday-ride-santa-mobile.webp"] : ["/holiday-ride-backdrop.webp","/holiday-ride-santa.webp"]) : [mobile ? "/led-van-hero-bg-mobile.webp" : "/led-van-hero-bg.webp"];',
  'for (const href of images) { const link = document.createElement("link"); link.rel = "preload"; link.as = "image"; link.type = "image/webp"; link.setAttribute("fetchpriority","high"); link.href = href; document.head.appendChild(link); }',
  '})();</script>',
].join('\n');

const dist = resolve('dist');
const temp = await mkdtemp(resolve('node_modules/.site-render-'));

try {
  await build({
    build: {
      ssr: 'scripts/render-site.jsx',
      outDir: temp,
      copyPublicDir: false,
    },
  });

  const { renderPage } = await import(pathToFileURL(join(temp, 'render-site.js')));
  const [template, sitemap] = await Promise.all([
    readFile(join(dist, 'index.html'), 'utf8'),
    readFile(join(dist, 'sitemap.xml'), 'utf8'),
  ]);
  if (!template.includes('<!-- page-head -->') || !template.includes('<div id="root"></div>')) {
    throw new Error('Run the client build before prerendering.');
  }
  const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)]
    .map(([, url]) => new URL(url));
  urls.push(new URL('/404', urls[0]));

  for (const { pathname, href } of urls) {
    const html = await renderPage(pathname);
    const rootIndex = html.indexOf('<div id="root"');
    if (rootIndex < 0) throw new Error(`Missing app markup for ${pathname}`);
    const head = html.slice(0, rootIndex);
    const body = html.slice(rootIndex);
    const main = body.match(/<main[ >][\s\S]*?<\/main>/)?.[0] ?? '';
    if ((main.match(/<h1[ >]/g) ?? []).length !== 1 || !head.includes(`rel="canonical" href="${href}"`)) {
      throw new Error(`Expected one H1 and a canonical link for ${pathname}`);
    }

    if ((body.match(/id="contact"/g) ?? []).length !== 1) {
      throw new Error(`Expected exactly one contact anchor for ${pathname}`);
    }

    const page = template
      .replace('<!-- page-head -->', () => {
        const pageHead = head.replace(/<(title|meta|link)(?=[\s>])/g, '<$1 data-prerendered-head=""');
        return pathname === '/' ? homeHeroFirstPaint + '\n' + pageHead : pageHead;
      })
      .replace('<div id="root"></div>', () => body);
    const file = join(dist, pathname === '/' ? 'index.html' : `${pathname.slice(1)}.html`);
    await mkdir(dirname(file), { recursive: true });
    await writeFile(file, page);
  }

  console.log(`Prerendered ${urls.length} pages.`);
} finally {
  await rm(temp, { recursive: true, force: true });
}
