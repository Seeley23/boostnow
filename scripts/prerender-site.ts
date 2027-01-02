/**
 * Static prerender for every URL in the sitemap.
 *
 * Crawlers that don't run JavaScript (Ahrefs, GPTBot, PerplexityBot, ...) used
 * to get the same empty SPA shell on every URL: one title, no links, canonical
 * pointing at the homepage. This writes one HTML file per sitemap URL with its
 * own title, description, canonical, JSON-LD, the page text, and real <a href>
 * navigation. React replaces the content of <div id="root"> when it mounts.
 *
 * Also writes dist/public/spa.html: the untouched shell, used as the SPA
 * fallback for routes that have no prerendered file (see .htaccess and
 * server/_core/vite.ts). index.html itself becomes the prerendered homepage.
 *
 * React-only pages (AIO, glossary, author, legal...) are rendered from the SSR
 * bundle built by scripts/build-prerender-ssr.mjs (client/src/prerender-entry.tsx).
 *
 * Run after `vite build`, generate-sitemap and build-prerender-ssr:
 *   npx tsx scripts/prerender-site.ts
 */
import fs from "node:fs";
import path from "node:path";
import { renderMarkdown } from "../shared/markdown";
import { resolveArticleDates } from "../shared/articleDates";
import { HERO_VARIANTS } from "../client/src/components/audit/auditCopy";
import { VARIANT_KEY } from "../client/src/components/audit/auditTracking";
import { AUDIT_ARTICLE_LINKS, AUDIT_CTA_HEADING, AUDIT_CTA_TEXT, AUDIT_URL_PATH } from "../shared/auditLinks";
import { GEO_ARTICLE_CTA } from "../shared/geoService";
import { AUTHOR, credentialLabel } from "../shared/author";
import { localArticleLink } from "../shared/olsztynPage";
import { getMetaForPath } from "../server/page-meta";
import { DEFAULT_OG_IMAGE } from "../shared/ogImage";

const ROOT = process.cwd();
const OUT = path.join(ROOT, "dist/public");
const BASE = "https://boostnow.pl";

const read = (p: string) => fs.readFileSync(path.join(ROOT, p), "utf8");
const articles: any[] = JSON.parse(read("client/src/data/blog/articles.json"));
const cms: any = JSON.parse(read("client/src/data/blog/website-cms.json"));
const sitemapPath = fs.existsSync(path.join(OUT, "sitemap.xml"))
  ? "dist/public/sitemap.xml"
  : "client/public/sitemap.xml";
const routes = [...read(sitemapPath).matchAll(/<loc>([^<]+)<\/loc>/g)].map(
  (m) => new URL(m[1]).pathname.replace(/(.)\/$/, "$1")
);

const esc = (s: unknown) =>
  String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const stripBrand = (t: string) => t.replace(/\s*[|–-]\s*BoostNow\s*$/i, "").trim();

// ── Shared navigation (gives every page real outgoing links) ────────────────

const NAV = [
  ["/", "Strona główna"],
  ["/o-nas", "O nas"],
  ["/pozycjonowanie-geo", "Pozycjonowanie GEO"],
  ["/aio", "AIO dla e-commerce"],
  ["/olsztyn", "SEO Olsztyn"],
  ["/dobre-miasto", "SEO Dobre Miasto"],
  ["/strony-internetowe-olsztyn", "Strony internetowe Olsztyn"],
  ["/strony-internetowe-dobre-miasto", "Strony internetowe Dobre Miasto"],
  ["/pozycjonowanie-w-ai-olsztyn", "Pozycjonowanie w AI Olsztyn"],
  ["/wizytowka-google", "Wizytówka Google"],
  ["/pozycjonowanie-sklepow-internetowych", "Pozycjonowanie sklepów internetowych"],
  ["/audyt-seo", "Audyt SEO"],
  ["/tworzenie-stron-internetowych", "Tworzenie stron internetowych"],
  ["/pozycjonowanie-stron", "Pozycjonowanie stron"],
  ["/agencja-seo-barczewo", "Agencja SEO Barczewo"],
  ["/calculator", "Oblicz straty"],
  ["/blog", "Blog"],
  ["/glossary", "Słownik"],
  ["/kontakt", "Kontakt"],
];
const FOOTER = [
  ["/audyt-ai-dla-sklepu", "Audyt sklepu pod AI"],
  ["/mateusz-nowotka", "Mateusz Nowotka"],
  ["/regulamin", "Regulamin"],
  ["/polityka-prywatnosci", "Polityka prywatności"],
  ["/polityka-cookies", "Polityka cookies"],
];
const links = (items: string[][]) =>
  items.map(([href, label]) => `<li><a href="${href}">${esc(label)}</a></li>`).join("");
const header = `<header class="pr-nav"><a class="pr-logo" href="/"><img src="/images/logo.svg" alt="BoostNow" width="160" height="40"></a><nav aria-label="Główna nawigacja"><ul>${links(NAV)}</ul></nav></header>`;
const footer = `<footer class="pr-foot"><nav aria-label="Stopka"><ul>${links(FOOTER)}</ul></nav><address class="pr-nap">BoostNow · ul. Marii Konopnickiej 11, 11-040 Dobre Miasto · <a href="mailto:kontakt@boostnow.pl">kontakt@boostnow.pl</a></address><p>BoostNow: widoczność sklepów i firm w Google, ChatGPT, Gemini i Perplexity. Klienci z całej Polski.</p></footer>`;

// ── Content builders ─────────────────────────────────────────────────────────

/** Plain CMS text: blank line = paragraph, single newline = line break. */
function textToHtml(text: string): string {
  return String(text || "")
    .split(/\n{2,}/)
    .map((b) => b.trim())
    .filter(Boolean)
    .map((b) => `<p>${b.split("\n").map(esc).join("<br>")}</p>`)
    .join("\n");
}


const articleBySlug = new Map(articles.filter((a) => a.slug).map((a) => [a.slug, a]));

function articleDatesHtml(a: any): string {
  const d = a ? resolveArticleDates(a) : null;
  if (!d) return "";
  const pub = `Opublikowano: <time datetime="${esc(d.publishedIso)}">${esc(d.publishedLabel)}</time>`;
  const mod = d.sameDay ? "" : ` · Zaktualizowano: <time datetime="${esc(d.modifiedIso)}">${esc(d.modifiedLabel)}</time>`;
  return `${pub}${mod} · `;
}

function articlePage(slug: string, meta: { title: string; description: string }): string {
  const a = articleBySlug.get(slug);
  const title = a?.title || stripBrand(meta.title);
  // Related: next articles in the list, so every article gets incoming links.
  const idx = articles.findIndex((x) => x.slug === slug);
  const related = [1, 2, 3, 4]
    .map((i) => articles[(idx + i) % articles.length])
    .filter((x) => x && x.slug !== slug);
  return `
    <main class="pr-main">
      <nav aria-label="Breadcrumb"><a href="/">Strona główna</a> / <a href="/blog">Blog</a></nav>
      <article>
        <h1>${esc(title)}</h1>
        <p>${articleDatesHtml(a)}Autor: <a href="/mateusz-nowotka">Mateusz Nowotka</a></p>
        <div class="article-body">${a?.content ? renderMarkdown(a.content) : `<p>${esc(meta.description)}</p>`}</div>
        ${AUDIT_ARTICLE_LINKS[slug] ? `<aside><h2>${esc(AUDIT_CTA_HEADING)}</h2><p>${esc(AUDIT_CTA_TEXT)} <a href="${AUDIT_URL_PATH}">${esc(AUDIT_ARTICLE_LINKS[slug])}</a></p></aside>` : ""}
        <aside class="pr-author"><img src="${AUTHOR.photoSmall}" alt="${esc(AUTHOR.name)}, ${esc(AUTHOR.role)}" width="80" height="80" loading="lazy"><p>Autor: <a href="${AUTHOR.path}">${esc(AUTHOR.name)}</a>, ${esc(AUTHOR.role)}. ${esc(AUTHOR.bio)}</p><p>Certyfikaty: ${esc(AUTHOR.credentials.map(credentialLabel).join(" · "))}</p></aside>
        ${(() => { const l = localArticleLink(slug); return l ? `<aside><p>${esc(l.text)} <a href="${l.href}">${esc(l.cta)}</a></p></aside>` : ""; })()}
        <aside><h2>${esc(GEO_ARTICLE_CTA.heading)}</h2><p>${esc(GEO_ARTICLE_CTA.text)} <a href="${GEO_ARTICLE_CTA.href}">${esc(GEO_ARTICLE_CTA.cta)}</a></p></aside>
      </article>
      <aside>
        <h2>Powiązane artykuły</h2>
        <ul>${related.map((r) => `<li><a href="/blog/${r.slug}">${esc(r.title)}</a></li>`).join("")}</ul>
      </aside>
    </main>`;
}

function blogIndex(meta: { title: string; description: string }): string {
  return `
    <main class="pr-main">
      <h1>${esc(stripBrand(meta.title))}</h1>
      <p>${esc(meta.description)}</p>
      <ul>${articles
        .filter((a) => a.slug)
        .map(
          (a) =>
            `<li><article><h2><a href="/blog/${a.slug}">${esc(a.title)}</a></h2><p>${esc(a.excerpt || "")}</p></article></li>`
        )
        .join("\n")}</ul>
    </main>`;
}

function cmsPage(slug: string, meta: { title: string; description: string }): string | null {
  const page = (cms.pages || []).find((p: any) => p.slug === slug);
  if (!page || !Array.isArray(page.sections)) return null;
  let h1Done = false;
  const parts = page.sections.map((s: any) => {
    // Section titles like "Hero" / "Problem" are internal labels, not headings.
    const label = s.title && s.title !== s.type ? s.title : "";
    let heading = "";
    if (label) {
      heading = h1Done ? `<h2>${esc(label)}</h2>` : `<h1>${esc(label)}</h1>`;
      h1Done = true;
    }
    return `<section>${heading}${textToHtml(s.content)}</section>`;
  });
  const h1 = h1Done ? "" : `<h1>${esc(stripBrand(meta.title))}</h1>`;
  return `<main class="pr-main">${h1}${parts.join("\n")}</main>`;
}

function genericPage(meta: { title: string; description: string }): string {
  return `<main class="pr-main"><h1>${esc(stripBrand(meta.title))}</h1><p>${esc(meta.description)}</p></main>`;
}

// React-only pages rendered by the SSR bundle (optional: falls back to genericPage).
const ssrEntry = path.join(ROOT, "dist/ssr/prerender-entry.js");
let renderReact: ((route: string) => string | null) | null = null;
let fullPages: Set<string> = new Set();
if (fs.existsSync(ssrEntry)) {
  const ssr = await import(ssrEntry);
  renderReact = ssr.render;
  fullPages = ssr.FULL_PAGES ?? new Set();
} else {
  console.warn("dist/ssr/prerender-entry.js missing: React-only pages get title + description only.");
}

function reactPage(route: string): string | null {
  const html = renderReact?.(route);
  if (!html) return null;
  // framer-motion renders its initial state (opacity:0 and an offset transform);
  // show the final state so nothing jumps when React takes over.
  return html.replace(/opacity:0;?/g, "").replace(/transform:[^;"]*;?/g, "");
}

// ── HTML assembly ────────────────────────────────────────────────────────────

const templatePath = path.join(OUT, "index.html");
if (!fs.existsSync(templatePath)) {
  console.error('dist/public/index.html not found. Run "vite build" first.');
  process.exit(1);
}
// On a re-run index.html is already prerendered; always start from the shell.
const spaPath = path.join(OUT, "spa.html");
const template = fs.existsSync(spaPath)
  ? fs.readFileSync(spaPath, "utf8")
  : fs.readFileSync(templatePath, "utf8");
if (!template.includes('<div id="root"></div>')) {
  console.error('Template has no empty <div id="root"></div>; refusing to prerender.');
  process.exit(1);
}
// The shell must not claim any canonical: it is served for every unknown route.
const shell = template.replace(/<link rel="canonical"[^>]*>\s*/g, "");
fs.writeFileSync(spaPath, shell);

function render(route: string): string | null {
  const meta = getMetaForPath(route);
  if (!meta) return null;
  let body: string | null;
  const full = fullPages.has(route) ? reactPage(route) : null;
  if (full) body = full;
  else if (route.startsWith("/blog/")) body = articlePage(route.slice(6), meta);
  else if (route === "/blog") body = blogIndex(meta);
  else
    body =
      reactPage(route) ??
      cmsPage(route === "/" ? "home" : route.slice(1), meta) ??
      genericPage(meta);

  const head = [
    `<title>${esc(meta.title)}</title>`,
    `<meta name="description" content="${esc(meta.description)}" />`,
    // data-rh: react-helmet-async adopts the tag and replaces it on client-side
    // navigation instead of leaving a stale second canonical in the DOM.
    `<link rel="canonical" href="${BASE}${route === "/" ? "/" : route}" data-rh="true" />`,
    `<meta property="og:title" content="${esc(meta.title)}" />`,
    `<meta property="og:description" content="${esc(meta.description)}" />`,
    `<meta property="og:url" content="${BASE}${route}" />`,
    `<meta property="og:type" content="${route.startsWith("/blog/") ? "article" : "website"}" data-rh="true" />`,
    `<meta property="og:image" content="${DEFAULT_OG_IMAGE}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(meta.title)}" />`,
    `<meta name="twitter:description" content="${esc(meta.description)}" />`,
    `<meta name="twitter:image" content="${DEFAULT_OG_IMAGE}" />`,
    ...(meta.articleDates
      ? [
          `<meta property="article:published_time" content="${esc(meta.articleDates.published)}" />`,
          `<meta property="article:modified_time" content="${esc(meta.articleDates.modified)}" />`,
        ]
      : []),
    ...(meta.schema || []).map(
      (s) =>
        `<script type="application/ld+json">${JSON.stringify(s).replace(/<\/script/gi, "<\\/script")}</script>`
    ),
  ].join("\n    ");

  return shell
    .replace(/<title>[\s\S]*?<\/title>\s*/i, "")
    .replace(/<meta\s+name="description"[^>]*>\s*/gi, "")
    .replace(/<meta\s+property="og:(title|description|url|type|image|image:width|image:height)"[^>]*>\s*/gi, "")
    .replace(/<meta\s+name="twitter:[a-z:]+"[^>]*>\s*/gi, "")
    .replace("</head>", `  ${head}\n  </head>`)
    // data-prerender: styled by index.css and kept on screen by main.tsx until
    // React has rendered the page, so visitors never see unstyled text.
    .replace(
      '<div id="root"></div>',
      full
        ? // The real page (own Navigation/Footer, site CSS): looks the same as after React mounts.
          `<div id="root"><div data-prerender>${body}</div></div>`
        : `<div id="root"><div data-prerender class="pr">${header}${body}${footer}</div></div>`
    );
}

/**
 * /audyt-ai-dla-sklepu runs an A/B test on the hero. The static HTML holds
 * variant A; this inline script (runs during parsing, before first paint)
 * applies the visitor's variant with the same storage key and ?wariant=
 * override as auditTracking.ts. React then renders identical text, so the
 * swap causes no flash and no late LCP.
 */
function auditHeroScript(): string {
  const b = HERO_VARIANTS.B;
  const data = JSON.stringify({ h1: b.h1, lead: b.lead, supporting: b.supporting, cta: b.cta, microcopy: b.microcopy })
    .replace(/</g, "\\u003c");
  return `<script>(function(){try{var k=${JSON.stringify(VARIANT_KEY)},q=(new URLSearchParams(location.search).get("wariant")||"").toUpperCase(),v=q==="A"||q==="B"?q:null;if(!v){v=localStorage.getItem(k);if(v!=="A"&&v!=="B"){v=Math.random()<0.5?"A":"B";localStorage.setItem(k,v)}}if(v!=="B")return;var t=${data};document.querySelectorAll("[data-hero]").forEach(function(e){var n=t[e.getAttribute("data-hero")];if(n)e.textContent=n})}catch(e){}})();</script>`;
}

function withAuditHeroScript(route: string, html: string): string {
  if (route !== "/audyt-ai-dla-sklepu") return html;
  const heroEnd = html.indexOf("</section>", html.indexOf('id="audit-h1"'));
  if (heroEnd < 0) return html;
  const at = heroEnd + "</section>".length;
  return html.slice(0, at) + auditHeroScript() + html.slice(at);
}

let ok = 0;
const skipped: string[] = [];
for (const route of routes) {
  const rendered = render(route);
  const html = rendered && withAuditHeroScript(route, rendered);
  if (!html) {
    skipped.push(route);
    continue;
  }
  const file = route === "/" ? path.join(OUT, "index.html") : path.join(OUT, route.slice(1), "index.html");
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
  ok++;
}
console.log(`Prerendered ${ok}/${routes.length} sitemap URLs.`);
if (skipped.length) {
  console.error(`No page data for: ${skipped.join(", ")}`);
  process.exit(1);
}
