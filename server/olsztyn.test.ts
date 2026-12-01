import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { HelmetProvider } from "react-helmet-async";
import { Router } from "wouter";
import OlsztynPage from "../client/src/pages/OlsztynPage";
import { OLSZTYN_FAQ, OLSZTYN_PATH, OLSZTYN_SEO, OLSZTYN_ARTICLE_LINK } from "../shared/olsztynPage";
import { getMetaForPath } from "./page-meta";

const root = path.resolve(import.meta.dirname, "..");
const read = (p: string) => fs.readFileSync(path.join(root, p), "utf8");

describe("/olsztyn local page", () => {
  const html = renderToStaticMarkup(
    createElement(HelmetProvider, { context: {} }, createElement(Router, { ssrPath: OLSZTYN_PATH }, createElement(OlsztynPage)))
  );

  it("shows the same price as the GEO offer, SU-2 case and monthly AI check", () => {
    expect(html).toContain("od 800 zł netto miesięcznie");
    expect(html).toContain("SU-2 Kiteboards");
    expect(html).toContain("Co miesiąc zadajemy ChatGPT");
    expect(html).toContain('id="formularz"');
    expect(html).not.toMatch(/Elite GEO|1 200 zł|2–4 tygodnie/);
  });

  it("has its own meta and JSON-LD matching the FAQ on the page", () => {
    const meta = getMetaForPath(OLSZTYN_PATH)!;
    expect(meta.title).toBe(OLSZTYN_SEO.title);
    const json = JSON.stringify(meta.schema);
    expect(json).toContain('"minPrice":800');
    for (const f of OLSZTYN_FAQ) {
      expect(json).toContain(f.q);
      expect(html).toContain(f.q);
    }
  });

  it("is routed before the CMS catch-all, prerendered, and linked from local articles", () => {
    const app = read("client/src/App.tsx");
    expect(app.indexOf('path={"/olsztyn"}')).toBeGreaterThan(-1);
    expect(app.indexOf('path={"/olsztyn"}')).toBeLessThan(app.indexOf('path={"/:slug"}'));
    expect(read("client/src/prerender-entry.tsx")).toContain('"/olsztyn": OlsztynPage');
    expect(OLSZTYN_ARTICLE_LINK.match.test("pozycjonowanie-stron-olsztyn-seo-dla-istniejacych-stron-firm-2026")).toBe(true);
    expect(OLSZTYN_ARTICLE_LINK.match.test("seo-dla-hoteli-zbieraj-rezerwacje-bezposrednie-plac-mniej-ota")).toBe(false);
  });
});
