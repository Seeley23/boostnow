import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { AUTHOR, authorPersonSchema } from "../shared/author";
import { getMetaForPath } from "./page-meta";

const root = path.resolve(import.meta.dirname, "..");

describe("author E-E-A-T", () => {
  it("photo files exist", () => {
    for (const p of [AUTHOR.photo, AUTHOR.photoSmall]) {
      expect(fs.existsSync(path.join(root, "client/public", p))).toBe(true);
    }
    expect(fs.existsSync(path.join(root, "client/public/images/mateusz-nowotka-800.jpg"))).toBe(true);
  });

  it("Person schema has photo, 4+ years and credentials", () => {
    const p = authorPersonSchema();
    expect(p.image).toBe(AUTHOR.photoJpg);
    expect(p.description).toContain("Ponad 4 lata");
    expect(p.hasCredential.length).toBe(3);
    expect(JSON.stringify(p)).toContain("Skillshop");
  });

  it("article JSON-LD uses the full author", () => {
    const json = JSON.stringify(getMetaForPath("/blog/gabinet-w-chatgpt").schema);
    expect(json).toContain("mateusz-nowotka-800.jpg");
    expect(json).toContain("hasCredential");
  });

  it("no old '3 lata doświadczenia' bio left", () => {
    const box = fs.readFileSync(path.join(root, "client/src/components/BlogArticle.tsx"), "utf8");
    expect(box).not.toContain("3 lata doświadczenia");
    expect(box).toContain("AUTHOR.photoSmall");
  });
});

describe("article breadcrumbs", () => {
  it("every article has BreadcrumbList in server JSON-LD", () => {
    const json = JSON.stringify(getMetaForPath("/blog/search-console-raport-ai").schema);
    expect(json).toContain('"BreadcrumbList"');
    expect(json).toContain("https://boostnow.pl/blog/search-console-raport-ai");
    expect(json.match(/"BreadcrumbList"/g)?.length).toBe(1);
  });
});

describe("NAP", () => {
  it("homepage schema has address and email, no phone", () => {
    const json = JSON.stringify(getMetaForPath("/").schema);
    expect(json).toContain("ul. Marii Konopnickiej 11");
    expect(json).toContain("kontakt@boostnow.pl");
    expect(json).not.toContain("telephone");
    expect(json).not.toContain("667");
  });
  it("static footer has address and email", () => {
    const src = fs.readFileSync(path.join(root, "scripts/prerender-site.ts"), "utf8");
    expect(src).toContain("ul. Marii Konopnickiej 11, 11-040 Dobre Miasto");
    expect(src).toContain("mailto:kontakt@boostnow.pl");
  });
});
