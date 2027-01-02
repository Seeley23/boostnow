import fs from "fs";
import { authorPersonSchema } from "../shared/author";
import { resolveArticleDates } from "../shared/articleDates";
import path from "path";
import { FAQ as AUDIT_FAQ, SEO as AUDIT_SEO } from "../client/src/components/audit/auditCopy";
import { GEO_AGENCY, GEO_FAQ, GEO_FORM_ID, GEO_SEO } from "../shared/geoService";
import { OLSZTYN_FAQ, OLSZTYN_SEO } from "../shared/olsztynPage";
import { DEFAULT_OG_IMAGE } from "../shared/ogImage";
import { DOBRE_MIASTO_FAQ, DOBRE_MIASTO_SEO } from "../shared/dobreMiastoPage";
import { LOCAL_OFFERS, WIZYTOWKA_GOOGLE, SKLEPY_INTERNETOWE, AUDYT_SEO, TWORZENIE_STRON, POZYCJONOWANIE_STRON, SEO_BARCZEWO, type LocalOffer } from "../shared/localOfferPages";

const BASE = "https://boostnow.pl";

const DEFAULT_IMAGE_OBJECT = { "@type": "ImageObject", url: DEFAULT_OG_IMAGE, width: 1200, height: 630 };

export interface PageMeta {
  title: string;
  description: string;
  canonical: string;
  /** JSON-LD schema objects (e.g. Article + FAQPage) for non-JS crawlers. */
  schema?: any[];
  /** Blog posts only: ISO 8601 with time and zone, for meta article:*_time. */
  articleDates?: { published: string; modified: string };
}

// ── Runtime file loaders ──────────────────────────────────────────────────────────────────────

function readJson(candidates: string[]): any {
  for (const p of candidates) {
    if (fs.existsSync(p)) {
      try { return JSON.parse(fs.readFileSync(p, "utf-8")); } catch { /* try next */ }
    }
  }
  return null;
}

function findCmsJson(): any {
  return readJson([
    path.resolve(process.cwd(), "client/src/data/blog/website-cms.json"),
    path.resolve(import.meta.dirname, "../../client/src/data/blog/website-cms.json"),
  ]) ?? { pages: [] };
}

function findArticlesMetadata(): any[] {
  return readJson([
    path.resolve(process.cwd(), "client/src/data/blog/articles-metadata.json"),
    path.resolve(import.meta.dirname, "../../client/src/data/blog/articles-metadata.json"),
  ]) ?? [];
}

// ── Service schema for offer pages (Agency/B2B requires Organization + Service)

const ORG = { "@type": "Organization", name: "BoostNow", url: BASE };

// Articles come from Airtable with older, thinner author objects. Replace any
// Person named like our author with the full one (photo, credentials), so all
// articles carry the same E-E-A-T data without editing every record.
const AUTHOR_PERSON = authorPersonSchema();
function withAuthor(node: any): any {
  if (Array.isArray(node)) return node.map(withAuthor);
  if (!node || typeof node !== "object") return node;
  if (node["@type"] === "Person" && node.name === AUTHOR_PERSON.name) return AUTHOR_PERSON;
  const out: any = {};
  for (const [k, v] of Object.entries(node)) out[k] = withAuthor(v);
  return out;
}

/**
 * Blog post JSON-LD: BlogPosting (narrower than Article), full ISO dates with time zone
 * that match the date shown under the title, and a Person author. Airtable's Schema JSON
 * often carries day-only dates; here they are replaced by the resolved ones.
 */
function normalizeBlogPosting(node: any, dates: { publishedIso: string; modifiedIso: string }): any {
  if (Array.isArray(node)) return node.map((n) => normalizeBlogPosting(n, dates));
  if (!node || typeof node !== "object") return node;
  if (node["@graph"]) return { ...node, "@graph": normalizeBlogPosting(node["@graph"], dates) };
  if (node["@type"] === "Article" || node["@type"] === "BlogPosting") {
    return {
      ...node,
      "@type": "BlogPosting",
      datePublished: dates.publishedIso,
      dateModified: dates.modifiedIso,
      author: node.author?.["@type"] === "Person" ? node.author : AUTHOR_PERSON,
      // Google recommends an image for Article; Airtable's Schema JSON has none.
      image: node.image || DEFAULT_IMAGE_OBJECT,
    };
  }
  return node;
}

const FOUNDER = authorPersonSchema();

// Homepage LocalBusiness with official NAP + broad areaServed
const HOME_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": BASE + "/#organization",
  name: "BoostNow",
  alternateName: "BoostNow Agencja Marketingowa",
  url: BASE,
  description: "Agencja SEO, GEO i optymalizacji konwersji. Specjalizacja w widoczności w Google, ChatGPT, Perplexity i Google AI Overviews.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "ul. Marii Konopnickiej 11",
    postalCode: "11-040",
    addressLocality: "Dobre Miasto",
    addressRegion: "warmińsko-mazurskie",
    addressCountry: "PL",
  },
  areaServed: [
    { "@type": "City", name: "Olsztyn" },
    { "@type": "City", name: "Dobre Miasto" },
    { "@type": "AdministrativeArea", name: "Warmińsko-Mazurskie" },
    { "@type": "Country", name: "Polska" },
  ],
  founder: { "@id": BASE + "/mateusz-nowotka#person" },
  sameAs: [
    "https://www.linkedin.com/company/boostnowmarketing",
    "https://www.facebook.com/profile.php?id=61585415810749",
    "https://www.instagram.com/boostnow_marketing/",
  ],
  email: "kontakt@boostnow.pl",
  taxID: "7393776527",
};

// /audyt-ai-dla-sklepu: one @graph built from the page copy, so the FAQ and
// texts in JSON-LD always match what the page shows.
const AUDIT_URL = AUDIT_SEO.canonical;
const AUDIT_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": AUDIT_URL + "#webpage",
      url: AUDIT_URL,
      name: AUDIT_SEO.title,
      description: AUDIT_SEO.description,
      inLanguage: "pl-PL",
      datePublished: AUDIT_SEO.datePublished,
      dateModified: AUDIT_SEO.dateModified,
      isPartOf: { "@type": "WebSite", "@id": BASE + "/#website", url: BASE + "/", name: "BoostNow" },
      author: { "@type": "Person", "@id": BASE + "/mateusz-nowotka#person", name: "Mateusz Nowotka", url: BASE + "/mateusz-nowotka" },
      publisher: { "@id": BASE + "/#organization" },
      about: { "@id": AUDIT_URL + "#service" },
      breadcrumb: { "@id": AUDIT_URL + "#breadcrumb" },
    },
    {
      "@type": "Service",
      "@id": AUDIT_URL + "#service",
      name: "Bezpłatny audyt sklepu pod ChatGPT i AI",
      serviceType: "Audyt gotowości sklepu internetowego na wyszukiwarki AI",
      description:
        "Sprawdzenie, czy ChatGPT, Gemini, Perplexity i Google AI Overviews mogą znaleźć, zrozumieć i porównać ofertę sklepu internetowego. Wynik: najważniejszy problem i trzy priorytety.",
      url: AUDIT_URL,
      provider: { "@type": "Organization", "@id": BASE + "/#organization", name: "BoostNow", url: BASE },
      areaServed: { "@type": "Country", name: "Polska" },
      audience: { "@type": "BusinessAudience", audienceType: "Właściciele sklepów internetowych" },
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "PLN",
        url: AUDIT_URL + "#audyt-formularz",
        availability: "https://schema.org/InStock",
      },
    },
    {
      "@type": "FAQPage",
      "@id": AUDIT_URL + "#faq",
      mainEntity: AUDIT_FAQ.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
    {
      "@type": "BreadcrumbList",
      "@id": AUDIT_URL + "#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "BoostNow", item: BASE + "/" },
        { "@type": "ListItem", position: 2, name: "AIO dla e-commerce", item: BASE + "/aio" },
        { "@type": "ListItem", position: 3, name: "Audyt sklepu pod ChatGPT i AI", item: AUDIT_URL },
      ],
    },
  ],
};

// /pozycjonowanie-geo: service with the real price (free audit, then from 800 PLN/month).
const GEO_URL = GEO_SEO.canonical;
const GEO_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": GEO_URL + "#webpage",
      url: GEO_URL,
      name: GEO_SEO.title,
      description: GEO_SEO.description,
      inLanguage: "pl-PL",
      datePublished: GEO_SEO.datePublished,
      dateModified: GEO_SEO.dateModified,
      isPartOf: { "@type": "WebSite", "@id": BASE + "/#website", url: BASE + "/", name: "BoostNow" },
      publisher: { "@id": BASE + "/#organization" },
      about: { "@id": GEO_URL + "#service" },
      breadcrumb: { "@id": GEO_URL + "#breadcrumb" },
    },
    {
      "@type": "Service",
      "@id": GEO_URL + "#service",
      name: "Pozycjonowanie GEO",
      alternateName: ["Generative Engine Optimization", "Pozycjonowanie w ChatGPT i AI"],
      serviceType: "Generative Engine Optimization (GEO)",
      description:
        "Widoczność firmy w odpowiedziach ChatGPT, Gemini, Perplexity i Trybu AI Google. Start od bezpłatnego audytu, potem miesięczna obsługa.",
      url: GEO_URL,
      provider: { "@type": "Organization", "@id": BASE + "/#organization", name: "BoostNow", url: BASE },
      areaServed: { "@type": "Country", name: "Polska" },
      offers: [
        {
          "@type": "Offer",
          name: "Bezpłatny audyt GEO",
          price: "0",
          priceCurrency: "PLN",
          url: GEO_URL + "#" + GEO_FORM_ID,
          availability: "https://schema.org/InStock",
        },
        {
          "@type": "Offer",
          name: "Pozycjonowanie GEO",
          priceCurrency: "PLN",
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            minPrice: 800,
            priceCurrency: "PLN",
            unitText: "miesiąc",
            valueAddedTaxIncluded: false,
          },
          url: GEO_URL + "#" + GEO_FORM_ID,
          availability: "https://schema.org/InStock",
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": GEO_URL + "#faq",
      mainEntity: [...GEO_AGENCY.items, ...GEO_FAQ].map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
    {
      "@type": "BreadcrumbList",
      "@id": GEO_URL + "#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "BoostNow", item: BASE + "/" },
        { "@type": "ListItem", position: 2, name: "Pozycjonowanie GEO", item: GEO_URL },
      ],
    },
  ],
};

// /olsztyn: local service page (one @graph from the page copy).
const OLSZTYN_URL = OLSZTYN_SEO.canonical;
const OLSZTYN_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": OLSZTYN_URL + "#business",
      name: "BoostNow – agencja SEO i GEO Olsztyn",
      url: OLSZTYN_URL,
      description: OLSZTYN_SEO.description,
      address: {
        "@type": "PostalAddress",
        streetAddress: "ul. Marii Konopnickiej 11",
        postalCode: "11-040",
        addressLocality: "Dobre Miasto",
        addressRegion: "warmińsko-mazurskie",
        addressCountry: "PL",
      },
      areaServed: [
        { "@type": "City", name: "Olsztyn" },
        { "@type": "City", name: "Barczewo" },
        { "@type": "City", name: "Dywity" },
        { "@type": "City", name: "Stawiguda" },
        { "@type": "City", name: "Olsztynek" },
        { "@type": "City", name: "Dobre Miasto" },
        { "@type": "AdministrativeArea", name: "Warmińsko-Mazurskie" },
        { "@type": "Country", name: "Polska" },
      ],
      founder: { "@id": BASE + "/mateusz-nowotka#person" },
      sameAs: ["https://www.linkedin.com/company/boostnowmarketing"],
      makesOffer: [
        { "@type": "Offer", name: "Bezpłatny audyt widoczności w Google i AI", price: "0", priceCurrency: "PLN" },
        {
          "@type": "Offer",
          name: "Pozycjonowanie w Google i ChatGPT (SEO + GEO)",
          priceSpecification: { "@type": "UnitPriceSpecification", minPrice: 800, priceCurrency: "PLN", unitText: "miesiąc", valueAddedTaxIncluded: false },
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": OLSZTYN_URL + "#faq",
      mainEntity: OLSZTYN_FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Strona główna", item: BASE + "/" },
        { "@type": "ListItem", position: 2, name: "Agencja SEO Olsztyn", item: OLSZTYN_URL },
      ],
    },
  ],
};

// Olsztyn offer pages (shared/localOfferPages.ts): service, FAQ and breadcrumb schema.
function localOfferSchema(o: LocalOffer) {
  const url = o.seo.canonical;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": url + "#service",
        name: o.schemaName,
        url,
        description: o.seo.description,
        provider: { "@type": "ProfessionalService", name: "BoostNow", url: BASE },
        areaServed: o.nationwide
          ? [{ "@type": "Country", name: "Polska" }]
          : [
              { "@type": "City", name: o.areaCity ?? "Olsztyn" },
              { "@type": "AdministrativeArea", name: "Warmińsko-Mazurskie" },
            ],
        ...(o.offer.minPrice
          ? { offers: { "@type": "Offer", name: o.offer.name, priceSpecification: { "@type": "UnitPriceSpecification", minPrice: o.offer.minPrice, priceCurrency: "PLN", ...(o.offer.net ? { valueAddedTaxIncluded: false } : {}), ...(o.offer.oneTime ? {} : { unitText: "miesiąc" }) } } }
          : {}),
      },
      {
        "@type": "FAQPage",
        "@id": url + "#faq",
        mainEntity: o.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Strona główna", item: BASE + "/" },
          { "@type": "ListItem", position: 2, name: o.breadcrumb, item: url },
        ],
      },
    ],
  };
}

// /dobre-miasto: local offer page for BoostNow's home town.
const DM_URL = DOBRE_MIASTO_SEO.canonical;
const DOBRE_MIASTO_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": DM_URL + "#business",
      name: "BoostNow – agencja SEO i GEO Dobre Miasto",
      url: DM_URL,
      description: DOBRE_MIASTO_SEO.description,
      address: {
        "@type": "PostalAddress",
        streetAddress: "ul. Marii Konopnickiej 11",
        postalCode: "11-040",
        addressLocality: "Dobre Miasto",
        addressRegion: "warmińsko-mazurskie",
        addressCountry: "PL",
      },
      areaServed: [
        { "@type": "City", name: "Dobre Miasto" },
        { "@type": "City", name: "Olsztyn" },
        { "@type": "AdministrativeArea", name: "Warmińsko-Mazurskie" },
        { "@type": "Country", name: "Polska" },
      ],
      founder: { "@id": BASE + "/mateusz-nowotka#person" },
      sameAs: ["https://www.linkedin.com/company/boostnowmarketing"],
      makesOffer: [
        { "@type": "Offer", name: "Bezpłatny audyt widoczności w Google i AI", price: "0", priceCurrency: "PLN" },
        {
          "@type": "Offer",
          name: "Pozycjonowanie w Google i ChatGPT (SEO + GEO)",
          priceSpecification: { "@type": "UnitPriceSpecification", minPrice: 800, priceCurrency: "PLN", unitText: "miesiąc", valueAddedTaxIncluded: false },
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": DM_URL + "#faq",
      mainEntity: DOBRE_MIASTO_FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Strona główna", item: BASE + "/" },
        { "@type": "ListItem", position: 2, name: "SEO Dobre Miasto", item: DM_URL },
      ],
    },
  ],
};

function serviceSchema(name: string, description: string, routePath: string): any {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: BASE + routePath,
    areaServed: { "@type": "Country", name: "Polska" },
    provider: { ...ORG, founder: FOUNDER },
  };
}

function withServiceSchema(
  map: Record<string, PageMeta>,
  routePath: string,
  name: string
): void {
  const m = map[routePath];
  if (!m || m.schema?.length) return;
  m.schema = [serviceSchema(name, m.description || name, routePath)];
}

/** Adds JSON-LD to a page whose title and description come from the CMS (does not replace existing schema). */
function addSchema(map: Record<string, PageMeta>, routePath: string, nodes: any[]): void {
  const m = map[routePath];
  if (!m) return;
  m.schema = [...(m.schema || []), ...nodes];
}

function breadcrumb(routePath: string, name: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": BASE + routePath + "#breadcrumb",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "BoostNow", item: BASE + "/" },
      { "@type": "ListItem", position: 2, name: name, item: BASE + routePath },
    ],
  };
}

// ── Meta map builder ──────────────────────────────────────────────────────────────────

function buildMetaMap(): Record<string, PageMeta> {
  // 1. CMS pages (source of truth: Airtable → website-cms.json)
  const cmsData = findCmsJson();
  const cmsMeta: Record<string, PageMeta> = {};
  (cmsData.pages ?? []).forEach((page: any) => {
    const slug: string | undefined = page.slug;
    if (!slug || slug === "?") return;
    const routePath = slug === "home" ? "/" : "/" + slug;
    const seo = page.seo ?? {};
    cmsMeta[routePath] = {
      title: seo.title || page.name || "BoostNow",
      description: seo.description || "",
      canonical: BASE + routePath,
    };
  });

  // 2. Blog articles — dynamic from articles-metadata.json (Airtable → sync → file)
  //    Any new article added in Airtable with a Slug field will appear here
  //    automatically after npm run sync, without touching this file.
  const articles = findArticlesMetadata();
  const articlesMeta: Record<string, PageMeta> = {};
  articles.forEach((a: any) => {
    if (!a.slug) return;
    const routePath = `/blog/${a.slug}`;
    // schemaJson may be a single object, an array, or a {"@graph": [...]} wrapper
    let schema: any[] | undefined;
    if (a.schemaJson) {
      schema = Array.isArray(a.schemaJson)
        ? a.schemaJson
        : a.schemaJson["@graph"]
          ? [a.schemaJson] // keep @graph wrapper intact as one script
          : [a.schemaJson];
    }
    const dates = resolveArticleDates(a);
    if (schema) schema = schema.map(withAuthor);
    if (schema && dates) schema = schema.map((n) => normalizeBlogPosting(n, dates));
    // Wpisy, których Schema JSON w Airtable nie ma węzła Article (jest FAQ albo nic):
    // budujemy BlogPosting z danych wpisu, żeby KAŻDY wpis miał daty w danych strukturalnych.
    if (dates && !JSON.stringify(schema || []).includes('"BlogPosting"')) {
      schema = [
        ...(schema || []),
        {
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: a.title || a.slug,
          description: a.meta_description || "",
          inLanguage: "pl-PL",
          datePublished: dates.publishedIso,
          dateModified: dates.modifiedIso,
          mainEntityOfPage: { "@type": "WebPage", "@id": BASE + routePath },
          image: DEFAULT_IMAGE_OBJECT,
          author: AUTHOR_PERSON,
          publisher: { "@type": "Organization", name: "BoostNow", url: BASE },
        },
      ];
    }
    // BreadcrumbList in the server HTML (the React one exists only after JS runs).
    // Skip if the Airtable schema already carries one.
    if (!JSON.stringify(schema || []).includes('"BreadcrumbList"')) {
      schema = [
        ...(schema || []),
        {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "BoostNow", item: BASE + "/" },
            { "@type": "ListItem", position: 2, name: "Blog", item: BASE + "/blog" },
            { "@type": "ListItem", position: 3, name: a.title || a.slug, item: BASE + routePath },
          ],
        },
      ];
    }
    articlesMeta[routePath] = {
      title: (a.seoTitle && a.seoTitle !== a.title ? a.seoTitle : a.title) || "BoostNow Blog",
      description: a.meta_description || "",
      canonical: BASE + routePath,
      schema,
      ...(dates ? { articleDates: { published: dates.publishedIso, modified: dates.modifiedIso } } : {}),
    };
  });

  // 3. Hardcoded static pages (not in Airtable)
  const staticMeta: Record<string, PageMeta> = {
    "/": {
      title: "Agencja SEO AI: pozycjonowanie w Google i ChatGPT | BoostNow",
      description: "Agencja SEO AI: pozycjonowanie w Google i ChatGPT. Case Caruma: 151 tys. wyświetleń w 90 dni. Zamów bezpłatną analizę.",
      canonical: BASE + "/",
      schema: [HOME_SCHEMA],
    },
    "/aio": {
      title: "AIO – AI Optimization dla E-commerce | BoostNow",
      description:
        "AIO dla sklepu: dane produktów i treści, dzięki którym ChatGPT, Gemini i Perplexity polecają Twój sklep. Zacznij od darmowego audytu.",
      canonical: BASE + "/aio",
    },
    "/audyt-ai-dla-sklepu": {
      title: AUDIT_SEO.title,
      description: AUDIT_SEO.description,
      canonical: AUDIT_SEO.canonical,
      schema: [AUDIT_SCHEMA],
    },
    "/olsztyn": {
      title: OLSZTYN_SEO.title,
      description: OLSZTYN_SEO.description,
      canonical: OLSZTYN_SEO.canonical,
      schema: [OLSZTYN_SCHEMA],
    },
    ...Object.fromEntries(
      [...LOCAL_OFFERS, WIZYTOWKA_GOOGLE, SKLEPY_INTERNETOWE, AUDYT_SEO, TWORZENIE_STRON, POZYCJONOWANIE_STRON, SEO_BARCZEWO].map((o) => [o.path, { title: o.seo.title, description: o.seo.description, canonical: o.seo.canonical, schema: [localOfferSchema(o)] }])
    ),
    "/dobre-miasto": {
      title: DOBRE_MIASTO_SEO.title,
      description: DOBRE_MIASTO_SEO.description,
      canonical: DOBRE_MIASTO_SEO.canonical,
      schema: [DOBRE_MIASTO_SCHEMA],
    },
    "/pozycjonowanie-geo": {
      title: GEO_SEO.title,
      description: GEO_SEO.description,
      canonical: GEO_SEO.canonical,
      schema: [GEO_SCHEMA],
    },
    "/calculator": {
      title: "Kalkulator ROI Marketingowego | BoostNow",
      description:
        "Oblicz zwrot z inwestycji w marketing i SEO. Bezpłatny kalkulator ROI dla e-commerce i firm usługowych.",
      canonical: BASE + "/calculator",
    },
    "/mateusz-nowotka": {
      title: "Mateusz Nowotka – Ekspert GEO & SEO | BoostNow",
      description:
        "Mateusz Nowotka, założyciel BoostNow: 3 lata SEO i GEO, pozycjonowanie firm w Google i ChatGPT. Certyfikaty Google i PARP.",
      canonical: BASE + "/mateusz-nowotka",
    },
    "/glossary": {
      title: "Słownik AI i SEO | BoostNow",
      description:
        "Słownik pojęć GEO, SEO i AI: sprawdź, co znaczą AEO, schema, Tryb AI i inne terminy, które słyszysz od agencji.",
      canonical: BASE + "/glossary",
    },
    "/regulamin": {
      title: "Regulamin | BoostNow",
      description: "Regulamin świadczenia usług agencji BoostNow: warunki współpracy i zamawiania usług. Aktualna wersja.",
      canonical: BASE + "/regulamin",
    },
    "/polityka-prywatnosci": {
      title: "Polityka Prywatności | BoostNow",
      description:
        "Polityka prywatności serwisu boostnow.pl. Dowiedz się, jak przetwarzamy Twoje dane osobowe.",
      canonical: BASE + "/polityka-prywatnosci",
    },
    "/polityka-cookies": {
      title: "Polityka Cookies | BoostNow",
      description:
        "Polityka plików cookies serwisu boostnow.pl: jakich cookies używamy i jak zarządzać zgodą w przeglądarce.",
      canonical: BASE + "/polityka-cookies",
    },
    "/blog/jak-zwiekszac-konwersje-ecommerce": {
      title: "Jak Zwiększać Konwersje w E-commerce | BoostNow",
      description:
        "Sprawdzone strategie zwiększania konwersji w sklepie internetowym. Psychologia decyzji, CRO, UX i AI.",
      canonical: BASE + "/blog/jak-zwiekszac-konwersje-ecommerce",
    },
  };

  // Priority: static > articles (Airtable) > CMS pages
  // Articles override static only for /blog/* routes — intentional
  const merged = { ...cmsMeta, ...articlesMeta, ...staticMeta };
  withServiceSchema(merged, "/aio", "AIO – AI Optimization dla e-commerce");
  withServiceSchema(merged, "/aio-ecommerce", "AIO dla e-commerce");
  withServiceSchema(merged, "/olsztyn", "Agencja SEO i GEO Olsztyn");

  // Author, contact, about and blog index pages: a page type instead of the bare WebSite from the shell.
  const orgRef = { "@id": BASE + "/#organization" };
  addSchema(merged, "/mateusz-nowotka", [
    {
      "@context": "https://schema.org",
      "@type": "ProfilePage",
      "@id": BASE + "/mateusz-nowotka#profilepage",
      url: BASE + "/mateusz-nowotka",
      name: merged["/mateusz-nowotka"]?.title,
      inLanguage: "pl-PL",
      mainEntity: AUTHOR_PERSON,
    },
    breadcrumb("/mateusz-nowotka", "Mateusz Nowotka"),
  ]);
  addSchema(merged, "/kontakt", [
    {
      "@context": "https://schema.org",
      "@type": "ContactPage",
      "@id": BASE + "/kontakt#contactpage",
      url: BASE + "/kontakt",
      name: merged["/kontakt"]?.title,
      inLanguage: "pl-PL",
      about: orgRef,
      mainEntity: orgRef,
    },
    breadcrumb("/kontakt", "Kontakt"),
  ]);
  addSchema(merged, "/o-nas", [
    {
      "@context": "https://schema.org",
      "@type": "AboutPage",
      "@id": BASE + "/o-nas#aboutpage",
      url: BASE + "/o-nas",
      name: merged["/o-nas"]?.title,
      inLanguage: "pl-PL",
      about: orgRef,
    },
    breadcrumb("/o-nas", "O nas"),
  ]);
  addSchema(merged, "/blog", [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "@id": BASE + "/blog#collection",
      url: BASE + "/blog",
      name: merged["/blog"]?.title,
      inLanguage: "pl-PL",
      isPartOf: { "@type": "WebSite", name: "BoostNow", url: BASE },
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: articles.filter((a: any) => a.slug).length,
        itemListElement: articles
          .filter((a: any) => a.slug)
          .map((a: any, i: number) => ({
            "@type": "ListItem",
            position: i + 1,
            url: BASE + "/blog/" + a.slug,
            name: a.title || a.slug,
          })),
      },
    },
    breadcrumb("/blog", "Blog"),
  ]);
  withServiceSchema(merged, "/dobre-miasto", "Agencja SEO i GEO Dobre Miasto");
  return merged;
}

// ── Public API ──────────────────────────────────────────────────────────────────

let currentMap: Record<string, PageMeta> = buildMetaMap();

export function getMetaForPath(reqPath: string): PageMeta | undefined {
  const norm = reqPath.endsWith("/") && reqPath !== "/" ? reqPath.slice(0, -1) : reqPath;
  return currentMap[norm] ?? currentMap[norm + "/"];
}

/** Call after sync-airtable runs to pick up new slugs without server restart. */
export function reloadMetaMap(): void {
  currentMap = buildMetaMap();
  console.log("[page-meta] Meta map reloaded —", Object.keys(currentMap).length, "routes");
}
