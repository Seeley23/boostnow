/**
 * The one author of BoostNow articles. Single source for the author box under
 * every article (React + static prerender), the author page and Person JSON-LD.
 */
const BASE = "https://boostnow.pl";

export const AUTHOR = {
  name: "Mateusz Nowotka",
  role: "Założyciel i CEO BoostNow",
  url: BASE + "/mateusz-nowotka",
  path: "/mateusz-nowotka",
  linkedin: "https://www.linkedin.com/in/mateusz-nowotka-34aa1018a/",
  photo: "/images/mateusz-nowotka.webp", // 400×400
  photoSmall: "/images/mateusz-nowotka-160.webp", // 160×160, author box
  photoJpg: BASE + "/images/mateusz-nowotka-800.jpg", // JSON-LD image
  bio:
    "Ponad 4 lata w marketingu, od 3 lat pozycjonuje firmy w Google i w odpowiedziach ChatGPT, Gemini i Perplexity. Prowadził wdrożenia SEO i GEO dla Carumy (B2B) i sklepu SU-2 Kiteboards.",
  credentials: [
    { name: "AI in business development", issuer: "" },
    { name: "Media społecznościowe w biznesie", issuer: "Polska Agencja Rozwoju Przedsiębiorczości (PARP)" },
    { name: "Fundamentals of Digital Marketing", issuer: "Google Digital Academy (Skillshop)" },
  ],
  knowsAbout: [
    "SEO",
    "Generative Engine Optimization (GEO)",
    "Answer Engine Optimization (AEO)",
    "pozycjonowanie w ChatGPT",
    "tworzenie stron internetowych",
    "marketing cyfrowy",
    "social media w biznesie",
    "AI w rozwoju biznesu",
  ],
};

/** Person JSON-LD with photo and credentials (E-E-A-T). */
export function authorPersonSchema() {
  return {
    "@type": "Person",
    "@id": AUTHOR.url + "#person",
    name: AUTHOR.name,
    jobTitle: AUTHOR.role,
    description: AUTHOR.bio,
    url: AUTHOR.url,
    image: AUTHOR.photoJpg,
    sameAs: [AUTHOR.linkedin],
    worksFor: { "@type": "Organization", name: "BoostNow", url: BASE },
    knowsAbout: AUTHOR.knowsAbout,
    hasCredential: AUTHOR.credentials.map((c) => ({
      "@type": "EducationalOccupationalCredential",
      name: c.name,
      credentialCategory: "certificate",
      ...(c.issuer ? { recognizedBy: { "@type": "Organization", name: c.issuer } } : {}),
    })),
  };
}

export const credentialLabel = (c: { name: string; issuer: string }) =>
  c.issuer ? `${c.name} (${c.issuer})` : c.name;
