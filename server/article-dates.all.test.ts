import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { dateLine, resolveArticleDates } from "../shared/articleDates";
import { getMetaForPath } from "./page-meta";

/**
 * Pilnuje KAŻDEGO wpisu z articles-metadata.json (także przyszłych po `pnpm sync`):
 * jeden BlogPosting, daty z godziną i strefą zgodne z widoczną linią i z meta article:*,
 * autor Person. Nowy wpis bez tych danych wywala build.
 */
const articles: any[] = JSON.parse(
  fs.readFileSync(path.resolve(import.meta.dirname, "../client/src/data/blog/articles-metadata.json"), "utf8")
);
const ISO = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}[+-]\d{2}:\d{2}$/;

describe("daty we wszystkich wpisach", () => {
  it("jest co sprawdzać", () => expect(articles.length).toBeGreaterThan(50));

  for (const a of articles.filter((x) => x.slug)) {
    it(`/blog/${a.slug}`, () => {
      const meta = getMetaForPath(`/blog/${a.slug}`)!;
      const nodes = (meta.schema || []).flatMap((s: any) => s["@graph"] || [s]);
      const posts = nodes.filter((n: any) => n["@type"] === "BlogPosting");
      expect(nodes.some((n: any) => n["@type"] === "Article")).toBe(false);
      expect(posts).toHaveLength(1);
      const p = posts[0];
      expect(p.datePublished).toMatch(ISO);
      expect(p.dateModified).toMatch(ISO);
      expect(p.dateModified >= p.datePublished).toBe(true);
      expect(p.author["@type"]).toBe("Person");
      expect(meta.articleDates).toEqual({ published: p.datePublished, modified: p.dateModified });
      // widoczna linia pod tytułem liczona z tych samych dat
      const d = resolveArticleDates(a)!;
      expect(d.publishedIso).toBe(p.datePublished);
      expect(dateLine(d)).toContain("Opublikowano:");
    });
  }
});
