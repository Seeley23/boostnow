import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { HelmetProvider } from "react-helmet-async";
import { Router } from "wouter";
import AgencjaSeoBarczewoPage from "../client/src/pages/AgencjaSeoBarczewoPage";
import { SEO_BARCZEWO } from "../shared/localOfferPages";
import { localArticleLink } from "../shared/olsztynPage";
import { getMetaForPath } from "./page-meta";

const root = path.resolve(import.meta.dirname, "..");
const read = (p: string) => fs.readFileSync(path.join(root, p), "utf8");
const o = SEO_BARCZEWO;
const html = renderToStaticMarkup(
  createElement(HelmetProvider, { context: {} }, createElement(Router, { ssrPath: o.path }, createElement(AgencjaSeoBarczewoPage)))
);

describe("/agencja-seo-barczewo sales page", () => {
  it("keeps the passages the old article was cited for, with a CTA at the top and in the middle", () => {
    expect(html).toContain("Krótka odpowiedź");
    expect(html).toContain("<h1");
    expect(o.hero.h1.toLowerCase()).toContain("agencja seo barczewo");
    for (const t of ["Profil Firmy w Google", "Strona zoptymalizowana pod region", "Lokalne katalogi", "Widoczność w odpowiedziach AI", "5 kryteriów", "Ile kosztuje pozycjonowanie w Barczewie"]) expect(html).toContain(t);
    expect(html).toContain('id="formularz"');
    expect(html).toContain('data-cta-zone="hero"');
    expect((html.match(/href="#formularz"/g) ?? []).length).toBeGreaterThanOrEqual(3);
  });
  it("has no guarantees and none of the unsourced numbers from the old article", () => {
    // Sekcje wspólne (Mierzalne dowody, opinie) mają własne dane klientów: sprawdzamy tylko treść oferty.
    const own = html.split('<section id="results"')[0];
    expect(own).not.toMatch(/gwarantujemy|GSC|78%|42%|1 500|3 000|monopol|Princeton|\bRUD\b/i);
  });
  it("title <= 60, meta <= 135, schema matches FAQ, routed, prerendered, in sitemaps", () => {
    expect(o.seo.title.length).toBeLessThanOrEqual(60);
    expect(o.seo.description.length).toBeLessThanOrEqual(135);
    const meta = getMetaForPath(o.path) as any;
    expect(meta.title).toBe(o.seo.title);
    expect(JSON.stringify(meta.schema)).toContain(o.faq[0].q);
    expect(read("client/src/App.tsx")).toContain(`"${o.path}"`);
    expect(read("client/src/prerender-entry.tsx")).toContain(`"${o.path}"`);
    expect(read("client/public/sitemap.xml")).toContain(`https://boostnow.pl${o.path}`);
    expect(read("scripts/generate-sitemap.cjs")).toContain(`https://boostnow.pl${o.path}`);
  });
  it("301s the old article, drops it from the blog and sitemap, and Barczewo articles link here", () => {
    const old = "agencja-seo-barczewo-pozycjonowanie";
    expect(read("client/public/.htaccess")).toContain(`RewriteRule ^blog/${old}/?$ ${o.path} [R=301,L]`);
    expect(JSON.parse(read("shared/blog-redirects.json"))[old]).toBe(o.path);
    expect(read("client/src/data/blog/articles.json")).not.toContain(`"slug": "${old}"`);
    expect(read("client/public/sitemap.xml")).not.toContain(`/blog/${old}`);
    expect(fs.existsSync(path.join(root, `client/public/blog-articles/${old}.md`))).toBe(false);
    expect(localArticleLink("seo-dla-firm-barczewo-strategia-pozycjonowania-malych-firm-2026")?.href).toBe(o.path);
  });
});
