// The site as the build writes it (vite build into .work/): every page in both languages, as crawlers read it.
import { readFileSync, readdirSync, rmSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';
import { build } from 'vite';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { ROUTES } from './modules/room/routes';
import { personLd } from './services/seo';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const OUT = join(ROOT, '.work', 'built-pages-test');

const files = (dir: string): string[] =>
  readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? files(join(dir, e.name)) : [join(dir, e.name)],
  );

let pages: { path: string; html: string }[] = [];
const out = (path: string): string => readFileSync(join(OUT, path), 'utf8');

beforeAll(async () => {
  rmSync(OUT, { recursive: true, force: true });
  await build({ root: ROOT, logLevel: 'silent', build: { outDir: OUT, emptyOutDir: true } });
  pages = files(OUT)
    // not the pages built beside the room (offgrid/, see PAGES in vite.config.ts): they are no routes of the room
    .filter((f) => f.endsWith('index.html') && !relative(OUT, f).startsWith(`offgrid${sep}`))
    .map((f) => ({
      path: `/${relative(OUT, f)
        .split(sep)
        .join('/')
        .replace(/index\.html$/, '')}`,
      html: readFileSync(f, 'utf8'),
    }));
}, 120_000);

afterAll(() => {
  rmSync(OUT, { recursive: true, force: true });
});

const count = (s: string, re: RegExp): number => s.match(new RegExp(re.source, 'g'))?.length ?? 0;

describe('the built pages', () => {
  it('are every route in both languages', () => {
    const names = ['', ...Object.keys(ROUTES)];
    const want = names.flatMap((n) => [n ? `/${n}/` : '/', n ? `/ru/${n}/` : '/ru/']);
    expect(pages.map((p) => p.path).sort()).toEqual(want.sort());
  });
  it('each have one <h1>, the language of their address, and their own canonical and alternates', () => {
    for (const { path, html } of pages) {
      const lang = path.startsWith('/ru/') ? 'ru' : 'en';
      const bare = lang === 'ru' ? path.slice(3) : path;
      expect(count(html, /<h1[\s>]/), path).toBe(1);
      expect(html, path).toContain(`<html lang="${lang}">`);
      expect(html, path).toMatch(new RegExp(`<div class="cv-lang" lang="${lang}">[\\s\\S]*?<h1 `));
      expect(html, path).toContain(`<link rel="canonical" href="https://donya.dev${path}">`);
      expect(html, path).toContain(`<meta property="og:url" content="https://donya.dev${path}">`);
      expect(html, path).toContain(`<link rel="alternate" hreflang="en" href="https://donya.dev${bare}">`);
      expect(html, path).toContain(`<link rel="alternate" hreflang="ru" href="https://donya.dev/ru${bare}">`);
      expect(html, path).toContain(`<link rel="alternate" hreflang="x-default" href="https://donya.dev${bare}">`);
      const ld = /<script type="application\/ld\+json">([^<]*)<\/script>/.exec(html)?.[1] ?? '';
      expect(JSON.parse(ld), path).toEqual(personLd(lang));
    }
  });
  it('carry no phone number, and every image has an alt', () => {
    for (const { path, html } of pages) {
      expect(html, path).not.toMatch(/tel:|902|057-43/);
      for (const img of html.match(/<img\b[^>]*>/g) ?? []) expect(img, path).toMatch(/\salt="[^"]*"/);
    }
  });
  it('come with the sitemap and robots.txt', () => {
    expect(out('sitemap.xml')).toContain('<loc>https://donya.dev/ru/resume/</loc>');
    expect(out('robots.txt')).toMatch(/^User-agent: \*\nAllow: \/\n[\s\S]*Sitemap: https:\/\/donya\.dev\/sitemap\.xml/);
  });
});

describe('the Offgrid preview page', () => {
  it('is light: its own small scripts and styles, no fonts, and nothing of the room', () => {
    const html = out('offgrid/index.html');
    const refs = [...html.matchAll(/(?:src|href)="\/(assets\/[^"]+)"/g)].map((m) => m[1] ?? '');
    expect(refs.some((r) => r.endsWith('.js'))).toBe(true);
    expect(refs.some((r) => r.endsWith('.css'))).toBe(true);
    const sizes = [html, ...refs.map(out)].map((s) => gzipSync(s).length);
    // the host is slow from where many visitors are: the whole page stays far below the room's first request
    expect(sizes.reduce((a, b) => a + b, 0)).toBeLessThan(50_000);
    for (const r of refs) expect(out(r)).not.toMatch(/@font-face|room\.json|THREE/);
  });
});
