import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { HelmetProvider } from "react-helmet-async";
import { Router } from "wouter";
import StronyOlsztynPage from "../client/src/pages/StronyOlsztynPage";
import StronyDobreMiastoPage from "../client/src/pages/StronyDobreMiastoPage";
import PozycjonowanieAiOlsztynPage from "../client/src/pages/PozycjonowanieAiOlsztynPage";
import { LOCAL_OFFERS } from "../shared/localOfferPages";
import { getMetaForPath } from "./page-meta";

const root = path.resolve(import.meta.dirname, "..");
const read = (p: string) => fs.readFileSync(path.join(root, p), "utf8");
const pages = { "strony-olsztyn": StronyOlsztynPage, "strony-dobre-miasto": StronyDobreMiastoPage, "ai-olsztyn": PozycjonowanieAiOlsztynPage } as const;

describe("Olsztyn local offer pages", () => {
  for (const o of LOCAL_OFFERS) {
    const html = renderToStaticMarkup(
      createElement(HelmetProvider, { context: {} }, createElement(Router, { ssrPath: o.path }, createElement(pages[o.id as keyof typeof pages])))
    );
    it(`${o.path}: answer box, GUS numbers with sources, form, no guarantees or weak own numbers`, () => {
      expect(html).toContain("Krótka odpowiedź");
      expect(html).toContain("26 367");
      expect(html).toContain("Źródła: GUS");
      expect(html).toContain('id="formularz"');
      expect(html).not.toMatch(/gwarantujemy|GSC|0 kliknięć|2 opinie/);
    });
    it(`${o.path}: title <= 60, meta <= 135, schema matches FAQ, routed, prerendered, in sitemap`, () => {
      expect(o.seo.title.length).toBeLessThanOrEqual(60);
      expect(o.seo.description.length).toBeLessThanOrEqual(135);
      const meta = getMetaForPath(o.path) as any;
      expect(meta.title).toBe(o.seo.title);
      expect(JSON.stringify(meta.schema)).toContain(o.faq[0].q);
      expect(read("client/src/App.tsx")).toContain(`"${o.path}"`);
      expect(read("client/src/prerender-entry.tsx")).toContain(`"${o.path}"`);
      expect(read("client/public/sitemap.xml")).toContain(`https://boostnow.pl${o.path}`);
    });
  }
});
