import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { execFileSync } from 'node:child_process';

/* lastmod, Build Bible 11.3: "Set lastmod honestly."
 *
 * The sitemap shipped with none at all. The tempting fix is to stamp every URL
 * with the build time, which is worse than omitting it: every page would claim
 * to change on every deploy, and a lastmod that always says "just now" is one
 * a crawler learns to ignore.
 *
 * So each URL is dated from the last commit that touched the file behind it.
 *
 * That needs real history. On a shallow clone every file reports the same
 * commit date, which would stamp all seventeen URLs with one identical value:
 * the uniform fake this is written to avoid. So a shallow repository is
 * detected and every lastmod is dropped, with a warning in the build log,
 * rather than shipping dates that differentiate nothing. Same where git
 * cannot answer at all. An absent lastmod costs nothing. A wrong one costs
 * trust, and is only unlearned slowly.
 */
const gitDate = (file) => {
  try {
    const out = execFileSync('git', ['log', '-1', '--format=%cI', '--', file], {
      encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
    return out || null;
  } catch { return null; }
};

/* True on a CI clone made with --depth. Checked once, not per URL. */
const shallow = (() => {
  try {
    return execFileSync('git', ['rev-parse', '--is-shallow-repository'], {
      encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'],
    }).trim() === 'true';
  } catch { return true; }   // no git, no history, no dates
})();

if (shallow) {
  console.warn(
    '[sitemap] shallow clone or no git history: lastmod omitted from every URL.\n' +
    '          Dates need full history at build time. Nothing else is affected.',
  );
}

/** The source file behind a built route. */
const sourceOf = (pathname) => {
  const work = pathname.match(/^\/work\/([^/]+)\/$/);
  if (work) return `src/content/work/${work[1]}.md`;
  const insight = pathname.match(/^\/insights\/([^/]+)\/$/);
  if (insight) return `src/content/insights/${insight[1]}.md`;
  if (pathname === '/') return 'src/pages/index.astro';
  const page = pathname.replace(/^\/|\/$/g, '');
  if (page === 'work' || page === 'insights') return `src/pages/${page}/index.astro`;
  return `src/pages/${page}.astro`;
};

/* The page's own source, not site.ts as well. site.ts touches every page, so
   folding it in would flatten all seventeen dates to whichever commit moved it
   last, which is the uniform value this is trying not to emit. The cost is
   that an edit to copy held in site.ts, the FAQ for instance, does not move
   the page's date. That is the lesser error. */
const lastmodFor = (url) => {
  if (shallow) return undefined;
  const { pathname } = new URL(url);
  return gitDate(sourceOf(pathname)) || undefined;
};

export default defineConfig({
  site: 'https://mavelogxdigital.com',
  trailingSlash: 'always',
  build: { format: 'directory' },        // /work/ not /work.html
  /* The styleguide is noindex and unlinked (5.4), so listing it in the sitemap
     asks Google to crawl a page it is then told to ignore. 11.3 wants the real
     pages and nothing else. */
  integrations: [sitemap({
    filter: (page) => !page.includes('/styleguide/'),
    serialize(item) {
      const lastmod = lastmodFor(item.url);
      /* 11.3 drops priority and changefreq: Google has ignored both for years. */
      return lastmod ? { ...item, lastmod } : item;
    },
  })],
  image: { domains: [] },
  compressHTML: true,
});
