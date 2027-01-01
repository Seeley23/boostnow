import { AnimatePresence, motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";

/* ResultsSection Component
   Design: "Precision Strike" - Military-Grade Minimalism
   - Case studies with Problem → Strategy → Result format
   - Mierzalne dane i statystyki
   - Social proof
*/

const caseStudies = [
  {
    id: 1,
    client: "Caruma",
    industry: "B2B · cyfrowe paszporty produktów",
    logo: { src: "/images/clients/caruma.svg", width: 372, height: 74, className: "h-8 w-auto" },
    problem: "Nowa strona B2B bez żadnego ruchu organicznego.",
    strategy: "SEO i GEO od zera: treści odpowiadające na pytania o regulacje UE, struktura pod cytowania w odpowiedziach AI.",
    results: [
      { label: "Wyświetlenia w AI Google (12 mies.)", value: "35,3 tys." },
      { label: "Kliknięcia z AI Google (12 mies.)", value: "554" },
      { label: "Kluczowe zdarzenia w 90 dni", value: "910" },
      { label: "Wizyty z Gemini i Perplexity", value: "50" },
    ],
  },
  {
    id: 2,
    client: "SU-2 Kiteboards",
    industry: "E-commerce · sprzęt kitesurfingowy",
    logo: { src: "/images/clients/su-2-boards-factory.png", width: 180, height: 69, className: "h-9 w-auto" },
    problem: "Sklep potrzebował widoczności na frazy zakupowe w globalnym Google.",
    strategy: "SEO pod frazy zakupowe i pod cytowania w Google AI Overviews.",
    results: [
      { label: "Frazy zakupowe na 1. miejscu", value: "3" },
      { label: "Pozycja na „split kiteboard”", value: "#2" },
      { label: "Cytowania w jednym AI Overview", value: "4" },
    ],
  },
  {
    id: 3,
    client: "RUD Studio",
    industry: "Upcykling tekstyliów · B2B",
    logo: { src: "/images/clients/rud-studio.png", width: 240, height: 240, className: "h-12 w-12" },
    problem: "Treści strony nie pojawiały się w odpowiedziach AI w Google.",
    strategy: "Aktualizacja treści pod pytania, na które odpowiada Google AI Overview.",
    results: [
      { label: "Strony cytowane w AI Overview (12 mies.)", value: "29" },
      { label: "Kliknięcia z AI Overview (12 mies.)", value: "67" },
    ],
  },
];

/* Klienci bez opisu przypadku: tylko logo w pasku (bez rozwijania). */
const logoOnlyClients = [
  { id: "321job", client: "321 job", dark: false, logo: { src: "/images/clients/321job.svg", width: 610, height: 249, className: "h-12 w-auto" } },
  { id: "go2nft", client: "GO2NFT", dark: false, logo: { src: "/images/clients/go2nft.svg", width: 179, height: 64, className: "h-9 w-auto" } },
  { id: "skey", client: "Skey Network", dark: false, logo: { src: "/images/clients/skey.svg", width: 104, height: 36, className: "h-8 w-auto" } },
  { id: "kwiaciarnia-rose", client: "Kwiaciarnia Rose", dark: false, logo: { src: "/images/clients/kwiaciarnia-rose.svg", width: 420, height: 59, className: "h-8 w-auto" } },
  { id: "anna-uszler", client: "Anna Uszler", dark: false, logo: { src: "/images/clients/anna-uszler.svg", width: 300, height: 47, className: "h-7 w-auto" } },
];

type StudyId = (typeof caseStudies)[number]["id"];
type Logo = { src: string; width: number; height: number; className: string };

/* Pasek logo: najpierw klienci z przypadkiem, potem bez opisu. */
const marqueeItems = [
  ...caseStudies.map((s) => ({ key: `case-${s.id}`, caseId: s.id as StudyId | null, client: s.client, dark: false, logo: s.logo as Logo | null })),
  ...logoOnlyClients.map((c) => ({ key: c.id, caseId: null as StudyId | null, client: c.client, dark: c.dark, logo: c.logo as Logo | null })),
];

const MARQUEE_COPIES = 4;

const builtSites = [
  { name: "annaubiuro.pl", url: "https://www.annaubiuro.pl/" },
  { name: "kwiaciarniarose.pl", url: "https://kwiaciarniarose.pl/" },
  { name: "walcz-z-rakiem.pl", url: "https://walcz-z-rakiem.pl/" },
];

interface ResultsSectionProps {
  title?: string;
  description?: string;
}

export default function ResultsSection({ title, description }: ResultsSectionProps = {}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [openId, setOpenId] = useState<StudyId | null>(null);
  const openStudy = caseStudies.find((s) => s.id === openId) ?? null;

  useEffect(() => {
    if (openId === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenId(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openId]);

  return (
    <section id="results" className="py-24 lg:py-32 relative">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-card/20 to-background" />

      <div className="container relative z-10" ref={ref}>
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <span className="inline-block text-sm font-medium text-mint-ink tracking-wider uppercase mb-4">
            Rezultaty
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Mierzalne{" "}
            <span className="text-gradient-lime">dowody</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Wyniki naszych klientów z Google Search Console i Google Analytics,
            z nazwami firm.
          </p>
        </motion.div>

        {/* Logo marquee: najedź, żeby zatrzymać; kliknij logo, żeby zobaczyć wyniki */}
        <div
          className="logo-marquee"
          data-paused={openId !== null}
          aria-label="Klienci BoostNow"
        >
          <div className="logo-marquee-track">
            {Array.from({ length: MARQUEE_COPIES }).map((_, copy) =>
              marqueeItems.map((item) => {
                const selected = item.caseId !== null && item.caseId === openId;
                const hidden = copy > 0;
                const tileClass = [
                  "logo-tile mr-4 h-16 px-6 rounded-xl flex items-center justify-center shrink-0 border transition-all duration-300",
                  item.dark ? "bg-[#0b0d14] border-border" : "bg-white border-transparent",
                  selected ? "is-selected ring-2 ring-primary" : "",
                ].join(" ");
                const inner = item.logo ? (
                  <img
                    src={item.logo.src}
                    alt={hidden ? "" : `Logo ${item.client}`}
                    width={item.logo.width}
                    height={item.logo.height}
                    loading="lazy"
                    draggable={false}
                    className={`${item.logo.className} object-contain select-none`}
                  />
                ) : (
                  <span className="font-heading font-semibold text-lg tracking-tight text-[#1B1A17] whitespace-nowrap">
                    {item.client}
                  </span>
                );
                if (item.caseId === null) {
                  return (
                    <div key={`${copy}-${item.key}`} className={tileClass} aria-hidden={hidden || undefined}>
                      {inner}
                    </div>
                  );
                }
                return (
                  <button
                    key={`${copy}-${item.key}`}
                    type="button"
                    className={`${tileClass} cursor-pointer`}
                    aria-expanded={selected}
                    aria-controls={`case-${item.caseId}`}
                    aria-label={`${item.client}: ${selected ? "ukryj" : "pokaż"} wyniki`}
                    aria-hidden={hidden || undefined}
                    tabIndex={hidden ? -1 : 0}
                    onClick={() => setOpenId(selected ? null : item.caseId)}
                  >
                    {inner}
                  </button>
                );
              }),
            )}
          </div>
        </div>
        <p className="mt-4 text-center text-sm text-muted-foreground">
          Kliknij logo, żeby zobaczyć, co zrobiliśmy i z jakim wynikiem.
        </p>

        {/* Szczegóły przypadku */}
        <AnimatePresence initial={false} mode="wait">
          {openStudy && (
            <motion.div
              key={openStudy.id}
              id={`case-${openStudy.id}`}
              role="region"
              aria-label={`Wyniki: ${openStudy.client}`}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="overflow-hidden"
            >
              <div className="mt-8 rounded-2xl bg-card border border-primary/30 overflow-hidden">
                <div className="grid lg:grid-cols-12 gap-0">
                  {/* Left side - Problem & Strategy */}
                  <div className="lg:col-span-7 p-6 lg:p-8">
                    <div className="flex items-start justify-between gap-4 mb-6">
                      <div>
                        <p className="font-heading font-semibold text-foreground">{openStudy.client}</p>
                        <p className="text-sm text-mint-ink">{openStudy.industry}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setOpenId(null)}
                        className="rounded-lg border border-border p-2 text-muted-foreground hover:text-foreground hover:border-primary transition-colors"
                        aria-label="Zamknij"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="mb-6">
                      <h3 className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">
                        Wyzwanie
                      </h3>
                      <p className="text-foreground leading-relaxed">{openStudy.problem}</p>
                    </div>

                    <div>
                      <h3 className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">
                        Strategia BoostNow
                      </h3>
                      <p className="text-muted-foreground leading-relaxed">{openStudy.strategy}</p>
                    </div>
                  </div>

                  {/* Right side - Results */}
                  <div className="lg:col-span-5 bg-secondary/30 p-6 lg:p-8 flex flex-col justify-center">
                    <h3 className="text-xs font-medium text-mint-ink uppercase tracking-wider mb-6">
                      Wyniki
                    </h3>
                    <div className="space-y-4">
                      {openStudy.results.map((result, idx) => (
                        <div key={idx} className="flex items-center justify-between gap-4">
                          <span className="text-sm text-muted-foreground">{result.label}</span>
                          <span className="font-heading font-bold text-2xl text-mint-ink whitespace-nowrap shrink-0">
                            {result.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Built sites */}
        <div className="mt-10 text-center">
          <p className="text-sm text-muted-foreground mb-3">Strony, które zbudowaliśmy:</p>
          <div className="flex flex-wrap justify-center gap-3">
            {builtSites.map((site) => (
              <a
                key={site.url}
                href={site.url}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-border px-4 py-2 text-sm text-foreground hover:border-primary hover:text-mint-ink transition-colors"
              >
                {site.name}
              </a>
            ))}
          </div>
        </div>
        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-16"
        >
          <button
            onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
            className="group inline-flex items-center gap-2 px-8 py-4 bg-primary text-mint-ink-foreground font-heading font-semibold rounded-lg transition-all duration-300 hover:scale-105 glow-lime hover:glow-lime-strong"
          >
            <span>Chcę takie wyniki</span>
            <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
