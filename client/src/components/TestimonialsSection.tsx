import { useState } from "react";
import { motion, useReducedMotion, type PanInfo } from "framer-motion";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";

/* TestimonialsSection
   Rekomendacje z LinkedIn o Mateuszu Nowotce (założyciel BoostNow).
   Karty w stosie ("shuffle cards"): przeciągnij wierzchnią kartę, żeby poszła na spód,
   albo użyj strzałek. Wszystkie cytaty są w HTML (SSR), widoczne są trzy górne karty.
   Cytaty to dosłowne fragmenty widoczne w rekomendacjach ("…" = skrót); wpisy po angielsku są przetłumaczone.
   Zdjęcia: /images/opinie/<slug>.webp (192x192, kadr twarzy). */

const LINKEDIN_URL = "https://www.linkedin.com/in/mateusz-nowotka-34aa1018a/";

interface Testimonial {
  name: string;
  slug: string; // nazwa pliku zdjęcia w /images/opinie/
  role: string;
  context: string;
  quote: string;
  translated?: boolean;
}

const testimonials: Testimonial[] = [
  {
    name: "Maciej Bułkowski",
    slug: "maciej-bulkowski",
    role: "Digital Transformation, Blockchain, DPP",
    context: "Bezpośredni przełożony, październik 2026",
    quote:
      "Mam przyjemność współpracować z Mateuszem i zdecydowanie polecam go jako profesjonalistę, który łączy samodzielność, inicjatywę i doskonałe zrozumienie marketingu cyfrowego.",
  },
  {
    name: "Izabela Zawistowska",
    slug: "izabela-zawistowska",
    role: "Kierownik Biura Projektów Inwestycyjnych, Uniwersytet Warmińsko-Mazurski w Olsztynie",
    context: "Przełożona w Caruma, marzec 2026",
    quote:
      "Miałam przyjemność być przełożoną Mateusza w firmie Caruma i mogę z pełnym przekonaniem powiedzieć, że to osoba, która wyróżnia się na tle innych.",
  },
  {
    name: "Kamila Gębik",
    slug: "kamila-gebik",
    role: "Commerce Solution Director, Salesforce CEE",
    context: "Współpraca, marzec 2026",
    quote:
      "Polecam bardzo mocno współpracę z Mateuszem. Zdyscyplinowany, pracowity, pełen zaangażowania na każdym etapie projektu. Wspaniale śledzi wszystkie nowinki technologiczne od AI agenta po Blockchain i NFT. …",
  },
  {
    name: "Adam Piotrowski",
    slug: "adam-piotrowski",
    role: "General Director, Caruma",
    context: "Wspólny zespół, luty 2026",
    quote:
      "Miałem przyjemność współpracować z Mateuszem w dwóch firmach. W obu przypadkach mogłem przekonać się, że jest to osoba wyjątkowa zarówno pod względem zawodowym, jak i ludzkim. …",
  },
  {
    name: "Aleksandra Włodarczyk",
    slug: "aleksandra-wlodarczyk",
    role: "European Climate Pact Ambassador, Sustainable Fashion",
    context: "Ambasadorka marki Caruma, luty 2026",
    quote:
      "Jako ambasador marki Caruma, miałam przyjemność współpracować z Mateuszem, który zarządzał kampaniami influencer marketingowymi. Od pierwszego spotkania było widać, że Mateusz doskonale rozumie, jak tworzyć spójną tożsamość marki i jak przełożyć ją na konkretne działania. …",
  },
  {
    name: "Jessica Nascimento",
    slug: "jessica-nascimento",
    role: "Business Development & Strategic Partnerships, Web3",
    context: "Bezpośrednia przełożona, luty 2026",
    quote:
      "Mateusz jest niezwykle oddanym, kreatywnym i pracowitym profesjonalistą. Konsekwentnie wnosi innowacyjne myślenie do swojego podejścia do marketingu i zawsze szuka nowych sposobów na podniesienie jakości kampanii, treści i pozyskiwania użytkowników. …",
    translated: true,
  },
  {
    name: "Catherine Lomonaco Membré",
    slug: "catherine-lomonaco-membre",
    role: "Founder, GO TRACE (Digital Product Passport)",
    context: "Klientka, luty 2026",
    quote:
      "Współpraca z Mateuszem to naprawdę pozytywne doświadczenie. … Konsekwentnie dostarcza dobre treści na czas i komunikuje się jasno. Prawdziwa przyjemność współpracy!",
    translated: true,
  },
  {
    name: "Aleksandra O.",
    slug: "aleksandra-o",
    role: "Communication & Content Specialist",
    context: "Wspólny zespół, luty 2026",
    quote:
      "Miałam przyjemność współpracować z Mateuszem w ramach różnorodnych inicjatyw związanych z rozwojem i marketingiem. Jest niezwykle kreatywny i skuteczny w realizacji nawet najbardziej złożonych strategii marketingowych. …",
  },
  {
    name: "Marcin Kowalski",
    slug: "marcin-kowalski",
    role: "Dyrektor ds. wdrożeń i produktów",
    context: "Wspólny zespół, październik 2024",
    quote:
      "Miałem przyjemność współpracować z Mateuszem przy realizacji kampanii marketingowej Web3, i z pełnym przekonaniem polecam go jako specjalistę w tej dziedzinie. …",
  },
  {
    name: "Bartosz Jankowski",
    slug: "bartosz-jankowski",
    role: "Twórca internetowy, Bitcoin i rynki finansowe",
    context: "Wspólny zespół, marzec 2026",
    quote:
      "Znam Mateusza od ponad 4 lat i z pełnym przekonaniem mogę powiedzieć, że jest jednym z najbardziej wszechstronnych ekspertów od kryptowalut i blockchaina, jakich spotkałem w tym czasie. …",
    translated: true,
  },
];

/* Pozycje kart w stosie: 0 = wierzch. Dalsze karty są przesunięte, obrócone i rozmyte. */
const slots = [
  { x: 0, y: 0, rotate: -3, scale: 1, opacity: 1, blur: 0 },
  { x: 18, y: 10, rotate: 3, scale: 0.96, opacity: 0.95, blur: 1 },
  { x: 34, y: 20, rotate: 7, scale: 0.92, opacity: 0.75, blur: 2 },
];
const hiddenSlot = { x: 34, y: 20, rotate: 7, scale: 0.9, opacity: 0, blur: 6 };

export default function TestimonialsSection() {
  const reduceMotion = useReducedMotion();
  const [order, setOrder] = useState<number[]>(() => testimonials.map((_, i) => i));
  const top = order[0];

  const sendTopToBack = () => setOrder((o) => [...o.slice(1), o[0]]);
  const bringLastToFront = () => setOrder((o) => [o[o.length - 1], ...o.slice(0, -1)]);

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (Math.abs(info.offset.x) > 90 || Math.abs(info.velocity.x) > 600) sendTopToBack();
  };

  return (
    <section id="rekomendacje" className="py-24 lg:py-28 relative overflow-hidden" aria-labelledby="rekomendacje-title">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-card/20 to-background" />
      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-14"
        >
          <p className="text-mint-ink text-sm font-semibold mb-2">REKOMENDACJE</p>
          <h2 id="rekomendacje-title" className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Opinie o założycielu{" "}
            <span className="bg-gradient-to-r from-lime-400 to-lime-300 bg-clip-text text-transparent">
              BoostNow
            </span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Rekomendacje z LinkedIn od przełożonych, współpracowników i partnerów.
          </p>
        </motion.div>

        {/* Stos kart */}
        <div className="relative mx-auto h-[460px] sm:h-[390px] w-full max-w-[420px]" aria-roledescription="karuzela" aria-label="Rekomendacje">
          {testimonials.map((t, i) => {
            const depth = order.indexOf(i);
            const slot = depth < slots.length ? slots[depth] : hiddenSlot;
            const isTop = depth === 0;
            return (
              <motion.figure
                key={t.name}
                drag={isTop ? "x" : false}
                dragSnapToOrigin
                dragElastic={0.6}
                onDragEnd={isTop ? onDragEnd : undefined}
                animate={{
                  x: slot.x,
                  y: slot.y,
                  rotate: reduceMotion ? 0 : slot.rotate,
                  scale: slot.scale,
                  opacity: slot.opacity,
                  filter: `blur(${slot.blur}px)`,
                }}
                whileDrag={{ scale: 1.03, cursor: "grabbing" }}
                transition={{ type: "spring", stiffness: 260, damping: 26 }}
                style={{ zIndex: testimonials.length - depth, touchAction: "pan-y" }}
                aria-hidden={isTop ? undefined : true}
                className={`absolute inset-0 m-0 flex flex-col rounded-2xl border border-border bg-gradient-to-br from-[#161d30] to-[#0b0f1a] p-6 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.8)] ${
                  isTop ? "cursor-grab" : "pointer-events-none"
                }`}
              >
                <div className="flex items-center gap-3 mb-5">
                  <img
                    src={`/images/opinie/${t.slug}.webp`}
                    alt={t.name}
                    width={192}
                    height={192}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                    className="h-14 w-14 shrink-0 rounded-full border-2 border-lime-400/50 object-cover"
                  />
                  <div className="min-w-0">
                    <figcaption className="font-heading font-semibold text-foreground truncate">{t.name}</figcaption>
                    <p className="text-xs text-mint-ink line-clamp-2">{t.role}</p>
                  </div>
                </div>
                <blockquote className="flex-1 text-[15px] leading-relaxed text-gray-200 italic overflow-hidden">
                  „{t.quote}”
                </blockquote>
                <p className="mt-4 text-xs text-gray-500">
                  {t.context}
                  {t.translated ? " · tłum. z angielskiego" : ""}
                </p>
              </motion.figure>
            );
          })}
        </div>

        {/* Sterowanie */}
        <div className="mt-10 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={bringLastToFront}
            className="rounded-lg border border-border p-2.5 text-muted-foreground hover:text-foreground hover:border-lime-400 transition-colors"
            aria-label="Poprzednia rekomendacja"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <p className="text-sm text-muted-foreground tabular-nums" aria-live="polite">
            {top + 1} / {testimonials.length}
          </p>
          <button
            type="button"
            onClick={sendTopToBack}
            className="rounded-lg border border-border p-2.5 text-muted-foreground hover:text-foreground hover:border-lime-400 transition-colors"
            aria-label="Następna rekomendacja"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
        <p className="mt-3 text-center text-xs text-gray-500">Przeciągnij kartę albo użyj strzałek.</p>

        <div className="mt-8 text-center">
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-mint-ink hover:text-mint-ink transition-colors"
          >
            Zobacz wszystkie rekomendacje na LinkedIn
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
