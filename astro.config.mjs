// Astro 7 config — mysite-3.0
// Stack decisions: docs/HOSTING.md D3 (MPP, real URLs), D11 (build-time
// KaTeX), D12 (Astro), DESIGN §10 (zero JS).
// The markdown pipeline itself lives in src/lib/markdown-pipeline.ts so the
// changelog page can render raw markdown strings with the exact same one.
import { defineConfig } from 'astro/config';
import { markdownProcessor, SITE_ORIGIN } from './src/lib/markdown-pipeline.ts';

export default defineConfig({
  site: SITE_ORIGIN,
  // 'file' format: every page is a plain .html file (projects.html, not
  // projects/index.html), so every URL is an explicit S3 object key.
  // WHY: the site is served from a PRIVATE S3 bucket via CloudFront + OAI
  // (plain S3 origin). A plain S3 origin does no directory indexing —
  // GET /projects/ is a ListObjects request, which 403s (the OAI is granted
  // GetObject only) — and S3 answers 403 (not 404) for nonexistent keys,
  // which the 403 CER maps to the 404 page. See docs/HOSTING.md §3.
  build: { format: 'file' },
  // Keep dev and build URL shapes consistent with the 'file' format.
  trailingSlash: 'never',
  markdown: {
    processor: markdownProcessor,
  },
});
