import { Helmet } from "react-helmet-async";
import { Link } from "wouter";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import { AUTHOR, authorPersonSchema } from "@shared/author";

const personSchema = { "@context": "https://schema.org", ...authorPersonSchema() };

export default function AuthorPage() {
  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Mateusz Nowotka – Ekspert GEO & SEO | BoostNow</title>
        <meta
          name="description"
          content="Mateusz Nowotka, założyciel BoostNow: 3 lata SEO i GEO, pozycjonowanie firm w Google i ChatGPT. Certyfikaty Google i PARP."
        />
        <link rel="canonical" href="https://boostnow.pl/mateusz-nowotka" />
        <script type="application/ld+json">{JSON.stringify(personSchema)}</script>
      </Helmet>
      <BreadcrumbSchema
        items={[
          { name: "Strona główna", url: "https://boostnow.pl" },
          { name: "Mateusz Nowotka", url: "https://boostnow.pl/mateusz-nowotka" },
        ]}
      />
      <Navigation />
      <main className="container py-16 lg:py-24 max-w-3xl">
        <div className="mb-8">
          <Link href="/" className="text-sm text-muted-foreground hover:text-mint-ink transition-colors">
            ← Strona główna
          </Link>
        </div>

        <article>
          <header className="mb-10">
            <div className="flex items-center gap-6 mb-6">
              <img
                src={AUTHOR.photo}
                alt={`${AUTHOR.name}, ${AUTHOR.role}`}
                width={128}
                height={128}
                className="w-32 h-32 rounded-full object-cover border-2 border-primary/30"
              />
              <div>
                <h1 className="text-3xl font-heading font-bold text-foreground">{AUTHOR.name}</h1>
                <p className="text-mint-ink font-medium mt-1">{AUTHOR.role}</p>
              </div>
            </div>

            <a
              href={AUTHOR.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary text-sm text-muted-foreground hover:text-mint-ink transition-colors"
            >
              LinkedIn →
            </a>
          </header>

          <section className="prose prose-invert max-w-none space-y-6">
            <div>
              <h2 className="text-xl font-heading font-semibold text-foreground mb-3">O mnie</h2>
              <p className="text-muted-foreground leading-relaxed">
                Jestem założycielem agencji <strong className="text-foreground">BoostNow</strong>. W marketingu pracuję ponad 4 lata,
                od 3 lat pozycjonuję firmy w Google i w odpowiedziach ChatGPT, Gemini i Perplexity (GEO – Generative Engine Optimization).
                Robimy też <Link href="/tworzenie-stron-internetowych" className="text-mint-ink hover:underline">strony internetowe</Link>:
                strony firmowe i sklepy, od początku przygotowane pod Google i ChatGPT.
              </p>
              <p className="text-muted-foreground leading-relaxed mt-3">
                Prowadziłem wdrożenia dla Carumy (cyfrowe paszporty produktów, B2B): między 20 lutego a 20 maja 2026 strona miała
                151 795 wyświetleń w Google wobec 1 209 w poprzednich 90 dniach i trafiła do Przeglądu od AI Google obok KPMG.
                Sklep SU-2 Kiteboards w 120 dni doszedł do TOP 1 w Google na świecie na frazy zakupowe.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-heading font-semibold text-foreground mb-3">Certyfikaty</h2>
              <ul className="space-y-2 text-muted-foreground">
                {AUTHOR.credentials.map((c) => (
                  <li key={c.name}>
                    • <strong className="text-foreground">{c.name}</strong>
                    {c.issuer ? ` – ${c.issuer}` : ""}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-xl font-heading font-semibold text-foreground mb-3">Specjalizacja</h2>
              <ul className="space-y-2 text-muted-foreground">
                <li>• <strong className="text-foreground">GEO</strong> – Generative Engine Optimization: optymalizacja pod ChatGPT, Perplexity, Gemini</li>
                <li>• <strong className="text-foreground">AEO</strong> – Answer Engine Optimization: pozycjonowanie w odpowiedziach AI</li>
                <li>• <strong className="text-foreground">SEO</strong> – klasyczne pozycjonowanie w Google z naciskiem na dane strukturalne</li>
                <li>• <strong className="text-foreground">AIO</strong> – AI Optimization dla sklepów e-commerce</li>
                <li>• <strong className="text-foreground">Google AI Overviews</strong> – obecność sklepów w podsumowaniach AI nad wynikami Google</li>
                <li>
                  • <Link href="/tworzenie-stron-internetowych" className="text-mint-ink hover:underline font-semibold">Tworzenie stron internetowych</Link>{" "}
                  – strony firmowe i sklepy pod SEO i GEO
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-xl font-heading font-semibold text-foreground mb-3">Firma</h2>
              <p className="text-muted-foreground leading-relaxed">
                BoostNow Agencja Marketingowa, NIP: 7393776527, ul. Marii Konopnickiej 11, 11-040 Dobre Miasto (20 km od Olsztyna).
                Obsługujemy firmy z Olsztyna, Warmii i Mazur oraz klientów z całej Polski.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-heading font-semibold text-foreground mb-3">Artykuły i wiedza</h2>
              <p className="text-muted-foreground mb-4">
                Piszę o strategiach widoczności w erze AI, optymalizacji konwersji i przyszłości SEO:
              </p>
              <ul className="space-y-2 text-muted-foreground">
                <li>
                  <Link href="/blog/pozycjonowanie-geo" className="text-mint-ink hover:underline">
                    Pozycjonowanie GEO – kompletny przewodnik
                  </Link>
                </li>
                <li>
                  <Link href="/blog/jak-pojawic-sie-w-chatgpt" className="text-mint-ink hover:underline">
                    Jak zwiększyć widoczność w ChatGPT
                  </Link>
                </li>
                <li>
                  <Link href="/blog/jak-zwiekszac-konwersje-ecommerce" className="text-mint-ink hover:underline">
                    Jak zwiększać konwersje w e-commerce
                  </Link>
                </li>
                <li>
                  <Link href="/blog" className="text-mint-ink hover:underline">
                    Wszystkie artykuły →
                  </Link>
                </li>
              </ul>
            </div>
          </section>
        </article>
      </main>
      <Footer />
    </div>
  );
}
