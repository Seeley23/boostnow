import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { getMetaForPath } from "./page-meta";
import { DEFAULT_OG_IMAGE } from "../shared/ogImage";

const root = path.resolve(import.meta.dirname, "..");
const read = (p: string) => fs.readFileSync(path.join(root, p), "utf8");

const nodes = (route: string): any[] =>
  (getMetaForPath(route)?.schema ?? []).flatMap((s: any) => (s["@graph"] ? s["@graph"] : [s]));

describe("GEO audit 29.12.2026: structured data and social tags", () => {
  it("gives every blog post a BlogPosting with an image that exists", () => {
    const articles = JSON.parse(read("client/src/data/blog/articles-metadata.json"));
    expect(articles.length).toBeGreaterThan(50);
    for (const a of articles) {
      const posting = nodes(`/blog/${a.slug}`).find((n) => n["@type"] === "BlogPosting");
      expect(posting, a.slug).toBeTruthy();
      expect(posting.image?.url ?? posting.image, a.slug).toMatch(/^https:\/\/boostnow\.pl\/.+\.(png|jpg|webp)$/);
    }
    const file = DEFAULT_OG_IMAGE.replace("https://boostnow.pl/", "client/public/");
    expect(fs.existsSync(path.join(root, file))).toBe(true);
  });

  it("describes the author page as ProfilePage with the same Person as the articles", () => {
    const n = nodes("/mateusz-nowotka");
    const profile = n.find((x) => x["@type"] === "ProfilePage");
    expect(profile.mainEntity["@id"]).toBe("https://boostnow.pl/mateusz-nowotka#person");
    expect(n.some((x) => x["@type"] === "BreadcrumbList")).toBe(true);
  });

  it("marks /kontakt, /o-nas and /blog with their page types", () => {
    expect(nodes("/kontakt").some((x) => x["@type"] === "ContactPage")).toBe(true);
    expect(nodes("/o-nas").some((x) => x["@type"] === "AboutPage")).toBe(true);
    const blog = nodes("/blog").find((x) => x["@type"] === "CollectionPage");
    expect(blog.mainEntity.itemListElement.length).toBe(blog.mainEntity.numberOfItems);
  });

  it("prerender writes og:image and twitter:card into every page head", () => {
    const src = read("scripts/prerender-site.ts");
    expect(src).toContain('name="twitter:card" content="summary_large_image"');
    expect(src).toContain('property="og:image"');
  });

  it("the article component no longer points og:image at slug-named files that do not exist", () => {
    expect(read("client/src/components/BlogArticle.tsx")).not.toMatch(/og-images\/\$\{id\}\.png/);
  });
});
