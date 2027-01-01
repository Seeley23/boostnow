import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { HelmetProvider } from "react-helmet-async";
import { Router } from "wouter";
import WizytowkaGooglePage from "../client/src/pages/WizytowkaGooglePage";
import PozycjonowanieSklepowPage from "../client/src/pages/PozycjonowanieSklepowPage";
import AudytSeoPage from "../client/src/pages/AudytSeoPage";
import TworzenieStronPage from "../client/src/pages/TworzenieStronPage";
import PozycjonowanieStronPage from "../client/src/pages/PozycjonowanieStronPage";
import { WIZYTOWKA_GOOGLE, SKLEPY_INTERNETOWE, AUDYT_SEO, TWORZENIE_STRON, POZYCJONOWANIE_STRON } from "../shared/localOfferPages";
import { getMetaForPath } from "./page-meta";

const root = path.resolve(import.meta.dirname, "..");
const read = (p: string) => fs.readFileSync(path.join(root, p), "utf8");

const cases = [
  { o: WIZYTOWKA_GOOGLE, Page: WizytowkaGooglePage, phrase: "pozycjonowanie wizytówki google" },
  { o: SKLEPY_INTERNETOWE, Page: PozycjonowanieSklepowPage, phrase: "pozycjonowanie sklepu internetowego" },
  { o: AUDYT_SEO, Page: AudytSeoPage, phrase: "audyt seo" },
  { o: TWORZENIE_STRON, Page: TworzenieStronPage, phrase: "tworzenie stron internetowych" },
  { o: POZYCJONOWANIE_STRON, Page: PozycjonowanieStronPage, phrase: "pozycjonowanie stron" },
] as const;

for (const { o, Page, phrase } of cases) describe(`${o.path} landing page`, () => {
  const html = renderToStaticMarkup(
    createElement(HelmetProvider, { context: {} }, createElement(Router, { ssrPath: o.path }, createElement(Page)))
  );
  it("has answer box, H1 with the phrase, form and source note, and no guarantees", () => {
    expect(html).toContain("Krótka odpowiedź");
    expect(html).toContain("<h1");
    expect(o.hero.h1.toLowerCase()).toContain(phrase);
    expect(html).toContain('id="formularz"');
    expect(html).toContain(o.pain.note!.slice(0, 20));
    expect(html).not.toMatch(/gwarantujemy|GSC/);
  });
  it("title <= 60, meta <= 135, schema matches FAQ, routed, prerendered, in sitemap and menu", () => {
    expect(o.seo.title.length).toBeLessThanOrEqual(60);
    expect(o.seo.description.length).toBeLessThanOrEqual(135);
    const meta = getMetaForPath(o.path) as any;
    expect(meta.title).toBe(o.seo.title);
    expect(JSON.stringify(meta.schema)).toContain(o.faq[0].q);
    expect(read("client/src/App.tsx")).toContain(`"${o.path}"`);
    expect(read("client/src/prerender-entry.tsx")).toContain(`"${o.path}"`);
    expect(read("client/public/sitemap.xml")).toContain(`https://boostnow.pl${o.path}`);
    // The Airtable sync regenerates sitemap.xml from this script, so the page must be listed there too.
    expect(read("scripts/generate-sitemap.cjs")).toContain(`https://boostnow.pl${o.path}`);
    expect(read("client/src/data/services-menu.ts")).toContain(`href: "${o.path}"`);
  });
});
