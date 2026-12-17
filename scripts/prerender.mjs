import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'vite';

// Match the homepage <picture> so each viewport prioritizes only its own image.
const homeHeroPreloads = [
  '<link rel="preload" as="image" href="/led-van-hero-bg-mobile.webp" type="image/webp" media="(max-width: 768px)" fetchpriority="high" />',
  '<link rel="preload" as="image" href="/led-van-hero-bg.webp" type="image/webp" media="(width > 768px)" fetchpriority="high" />',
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
        return pathname === '/' ? homeHeroPreloads + '\n' + pageHead : pageHead;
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
