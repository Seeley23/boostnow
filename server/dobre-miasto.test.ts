import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { HelmetProvider } from "react-helmet-async";
import { Router } from "wouter";
import DobreMiastoPage from "../client/src/pages/DobreMiastoPage";
import { DOBRE_MIASTO_FAQ, DOBRE_MIASTO_PATH, DOBRE_MIASTO_SEO } from "../shared/dobreMiastoPage";
import { localArticleLink } from "../shared/olsztynPage";
import { getMetaForPath } from "./page-meta";

const root = path.resolve(import.meta.dirname, "..");
const read = (p: string) => fs.readFileSync(path.join(root, p), "utf8");

describe("/dobre-miasto local page", () => {
  const html = renderToStaticMarkup(
    createElement(HelmetProvider, { context: {} }, createElement(Router, { ssrPath: DOBRE_MIASTO_PATH }, createElement(DobreMiastoPage)))
  );

  it("shows the same price as the GEO offer, the NAP and the form", () => {
    expect(html).toContain("od 800 zł netto miesięcznie");
    expect(html).toContain("Krótka odpowiedź");
    expect(html).toContain("Konopnickiej 11");
    expect(html).toContain("29.12.2026 wpisaliśmy w Mapy Google");
    expect(html).toContain("Ograniczenia: jedno zapytanie");
    expect(html).toContain("1 535");
    expect(html).toContain("Rynek lokalny");
    expect(html).toContain('id="formularz"');
    expect(html).not.toMatch(/Elite GEO|1 200 zł|2–4 tygodnie|gwarantujemy/);
  });

  it("has title within 60 characters, meta within 135, and JSON-LD matching the FAQ", () => {
    expect(DOBRE_MIASTO_SEO.title.length).toBeLessThanOrEqual(60);
    expect(DOBRE_MIASTO_SEO.description.length).toBeLessThanOrEqual(135);
    const meta = getMetaForPath(DOBRE_MIASTO_PATH)!;
    expect(meta.title).toBe(DOBRE_MIASTO_SEO.title);
    const json = JSON.stringify(meta.schema);
    expect(json).toContain('"minPrice":800');
    for (const f of DOBRE_MIASTO_FAQ) {
      expect(json).toContain(f.q);
      expect(html).toContain(f.q);
    }
  });

  it("is routed before the CMS catch-all, prerendered, in the sitemap, and linked from the Dobre Miasto article", () => {
    const app = read("client/src/App.tsx");
    expect(app.indexOf('path={"/dobre-miasto"}')).toBeGreaterThan(-1);
    expect(app.indexOf('path={"/dobre-miasto"}')).toBeLessThan(app.indexOf('path={"/:slug"}'));
    expect(read("client/src/prerender-entry.tsx")).toContain('"/dobre-miasto": DobreMiastoPage');
    expect(read("client/public/sitemap.xml")).toContain("https://boostnow.pl/dobre-miasto");
    expect(localArticleLink("strony-internetowe-dobre-miasto")?.href).toBe("/dobre-miasto");
    expect(localArticleLink("pozycjonowanie-wroclaw")?.href).toBeUndefined();
  });
});
