import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const pairs: { from: string; to: string }[] = JSON.parse(
  fs.readFileSync(path.join(root, "scripts/airtable-replacements.json"), "utf8")
);
const dir = path.join(root, "client/public/blog-articles");
const articles = JSON.parse(fs.readFileSync(path.join(root, "client/src/data/blog/articles-metadata.json"), "utf8"));
const texts: string[] = articles.map((a: { slug: string }) => fs.readFileSync(path.join(dir, a.slug + ".md"), "utf8"));

// Empty after "Reset replacements"; while a batch is pending, each pair must still match something.
describe("scripts/airtable-replacements.json", () => {
  it("has pairs that match current article text and never put an unverified claim back", () => {
    for (const p of pairs) {
      expect(typeof p.from === "string" && p.from.length > 0).toBe(true);
      expect(texts.some((t) => t.includes(p.from)), p.from.slice(0, 60)).toBe(true);
      expect(p.to).not.toMatch(/12 421|151 000|Statista|Search Engine Land/);
    }
  });

  it("renames the answer box label only together with a rewritten box, and keeps the price standard", () => {
    for (const p of pairs.filter((x) => x.from.startsWith("> **BEZPOŚREDNIA ODPOWIEDŹ**"))) {
      expect(p.to.startsWith("> **Krótka odpowiedź**")).toBe(true);
      expect(p.to).not.toMatch(/\d+ ?(PLN|zł)(?! netto miesięcznie)/);
      expect(p.to).not.toMatch(/TOP 1|zerow\w+ konkurencj/);
    }
  });
});
