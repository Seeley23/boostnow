/**
 * Blog link hygiene used by sync-airtable.cjs.
 * - drops articles merged into another one (shared/blog-redirects.json);
 * - rewrites internal links in article content so they point at a page that
 *   exists: merged slugs go to their target, shortened slugs
 *   (/blog/seo-dla-firm-barczewo) go to the one full slug that starts with them.
 */
const fs = require('fs');
const path = require('path');

const REDIRECTS = Object.fromEntries(
  Object.entries(
    JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'shared', 'blog-redirects.json'), 'utf8'))
  ).filter(([k]) => !k.startsWith('_'))
);

// Blog paths served by React routes rather than by articles.
const EXTRA_BLOG_SLUGS = new Set(['jak-zwiekszac-konwersje-ecommerce']);

function resolveBlogPath(slug, slugs) {
  const clean = slug.replace(/\/$/, '');
  if (slugs.has(clean) || EXTRA_BLOG_SLUGS.has(clean)) return `/blog/${clean}`;
  if (REDIRECTS[clean]) return REDIRECTS[clean];
  const candidates = [...slugs].filter((s) => s.startsWith(`${clean}-`));
  if (candidates.length === 1) return `/blog/${candidates[0]}`;
  return null; // unknown: leave the link as it is
}

function cleanBlogData(blogData) {
  const kept = blogData.filter((a) => !REDIRECTS[a.slug]);
  const slugs = new Set(kept.map((a) => a.slug));
  const unresolved = new Set();
  for (const article of kept) {
    article.content = (article.content || '').replace(
      /\]\(\/blog\/([^)#\s?]+)([#?][^)\s]*)?\)/g,
      (match, slug, suffix = '') => {
        const target = resolveBlogPath(slug, slugs);
        if (!target) {
          unresolved.add(slug);
          return match;
        }
        return `](${target}${suffix})`;
      }
    );
  }
  return { articles: kept, unresolved: [...unresolved] };
}

module.exports = { REDIRECTS, resolveBlogPath, cleanBlogData };
