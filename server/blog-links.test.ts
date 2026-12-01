import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const root = path.resolve(import.meta.dirname, "..");
const require = createRequire(import.meta.url);
const { cleanBlogData, REDIRECTS } = require(path.join(root, "scripts/blog-links.cjs"));
const read = (p: string) => fs.readFileSync(path.join(root, p), "utf8");

describe("blog link hygiene", () => {
  it("has a 301 in .htaccess for every merged or shortened slug", () => {
    const htaccess = read("client/public/.htaccess");
    for (const [from, to] of Object.entries(REDIRECTS)) {
      expect(htaccess).toContain(`RewriteRule ^blog/${from}/?$ ${to} [R=301,L]`);
    }
  });

  it("drops merged articles and leaves no internal link to a missing article", () => {
    const articles = JSON.parse(read("client/src/data/blog/articles.json"));
    const { articles: kept, unresolved } = cleanBlogData(articles);
    expect(unresolved).toEqual([]);
    const slugs = new Set(kept.map((a: { slug: string }) => a.slug));
    for (const slug of Object.keys(REDIRECTS)) expect(slugs.has(slug)).toBe(false);
    const broken: string[] = [];
    for (const a of kept) {
      for (const m of a.content.matchAll(/\]\(\/blog\/([^)#\s?]+)/g)) {
        const s = m[1].replace(/\/$/, "");
        if (!slugs.has(s) && s !== "jak-zwiekszac-konwersje-ecommerce") broken.push(`${a.slug} -> ${s}`);
      }
    }
    expect(broken).toEqual([]);
  });

  it("rewrites a shortened slug to the one full slug that starts with it", () => {
    const { articles } = cleanBlogData([
      { slug: "seo-dla-firm-barczewo-strategia-2026", content: "" },
      { slug: "a", content: "[x](/blog/seo-dla-firm-barczewo) [y](/blog/generative-engine-optimization#faq)" },
    ]);
    expect(articles[1].content).toBe("[x](/blog/seo-dla-firm-barczewo-strategia-2026) [y](/blog/geo-co-to-jest#faq)");
  });
});
