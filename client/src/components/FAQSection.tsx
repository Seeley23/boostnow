import { useState } from "react";
import { PulsatingButton } from "@/components/ui/pulsating-button";
import { ChevronDown } from "lucide-react";
import { motion } from "framer-motion";

interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: "services" | "process" | "general";
}

const faqItems: FAQItem[] = [
  {
    id: "services-1",
    category: "services",
    question: "Co to jest pozycjonowanie GEO?",
    answer: "Pozycjonowanie GEO to praca nad tym, żeby ChatGPT, Gemini, Perplexity i Google AI polecały Twój sklep lub firmę w swoich odpowiedziach. Sprawdzamy, czy AI ma dostęp do strony, piszemy treści, które od razu odpowiadają na pytania klientów, i dbamy o spójne dane firmy w internecie.",
  },
  {
    id: "services-2",
    category: "services",
    question: "Czym różni się GEO od SEO?",
    answer: "SEO walczy o pozycję strony w wynikach Google. GEO walczy o to, żeby AI wymieniło Twoją firmę w gotowej odpowiedzi. Jedno nie zastępuje drugiego: odpowiedzi AI często opierają się na stronach, które są wysoko w Google. Dlatego robimy oba naraz. Dla Caruma: 151 tys. wyświetleń w Google w 90 dni i 50 wizyt z Gemini i Perplexity.",
  },
  {
    id: "services-3",
    category: "services",
    question: "Jak sprawić, żeby ChatGPT polecał mój sklep?",
    answer: "Nikt nie może tego zagwarantować, ale można zwiększyć szansę. Potrzebne są: strona dostępna dla robotów AI, opisy produktów z odpowiedzią na pytanie klienta (co to jest, dla kogo, za ile), aktualne ceny w Google Merchant Center, opinie klientów i wzmianki o sklepie w innych serwisach. Od tego zaczyna się bezpłatny audyt.",
  },
  {
    id: "services-4",
    category: "services",
    question: "Jak pojawić się w Google AI Overviews?",
    answer: "Google AI Overviews to podsumowanie AI nad wynikami Google. Google musi znać Twoją stronę i móc pokazać jej opis w wynikach. Nie trzeba niczego zgłaszać ani płacić. Wygrywają strony, które jasno odpowiadają na pytanie klienta i mają aktualne dane w Google Merchant Center i wizytówce firmy.",
  },
  {
    id: "services-5",
    category: "services",
    question: "Czy pozycjonujecie też w zwykłym Google?",
    answer: "Tak. Pozycjonowanie w Google (SEO) to podstawa, bo AI często korzysta ze stron, które są wysoko w wynikach. Sklep SU-2 Kiteboards jest w TOP 1–2 w Google na frazy zakupowe i pojawił się 4 razy w jednej odpowiedzi AI Google.",
  },
  {
    id: "process-1",
    category: "process",
    question: "Jak wygląda pierwszy krok?",
    answer: "Bezpłatny audyt. Wpisujemy pytania Twoich klientów w Google, ChatGPT, Gemini i Perplexity. Sprawdzamy, czy odpowiedź poleca Twój sklep czy konkurencję. Dostajesz 3 najważniejsze poprawki do zrobienia najpierw.",
  },
  {
    id: "process-2",
    category: "process",
    question: "Ile trwa, zanim zobaczę efekty?",
    answer: "U naszych klientów pierwsze pojawienia w podsumowaniach AI Google zwykle przychodzą po 60–90 dniach od zmian na stronie. Sklep SU-2 Kiteboards doszedł do TOP 1–2 w Google w 120 dni.",
  },
  {
    id: "process-3",
    category: "process",
    question: "Czy gwarantujecie miejsce w Google albo polecenie w ChatGPT?",
    answer: "Nie. Google i ChatGPT same wybierają, co pokazać. Nikt nie może uczciwie tego zagwarantować. Gwarantujemy pracę i co miesiąc pokazujemy liczby z Google Search Console i Google Analytics.",
  },
  {
    id: "process-4",
    category: "process",
    question: "Co muszę przygotować?",
    answer: "Wystarczy adres strony na audyt. Do pracy potrzebujemy dostępu do Google Search Console, Google Analytics i panelu sklepu. Jeśli masz Google Merchant Center lub wizytówkę Google, też je sprawdzimy.",
  },
  {
    id: "general-1",
    category: "general",
    question: "Ile kosztuje pozycjonowanie w Google i w AI?",
    answer: "Audyt jest bezpłatny. Stała praca nad widocznością w Google i w AI kosztuje od 800 zł netto miesięcznie. Co miesiąc poprawiamy strony produktów, kategorii i oferty, sprawdzamy, czy ChatGPT, Gemini i Perplexity polecają Twój sklep, i mierzymy wyniki w Google Search Console i Google Analytics. Dokładną cenę ustalamy po audycie, zależnie od wielkości sklepu i konkurencji.",
  },
  {
    id: "general-2",
    category: "general",
    question: "Czy podpisuję długą umowę?",
    answer: "Nie. Pracujemy bez długich umów. Warunki współpracy ustalamy przed startem, po audycie.",
  },
  {
    id: "general-3",
    category: "general",
    question: "Jak mierzycie efekty?",
    answer: "Kliknięcia i wyświetlenia sprawdzamy w Google Search Console, także w nowym raporcie o wynikach z AI. Wizyty z ChatGPT, Gemini i Perplexity widać w Google Analytics. Dodatkowo co miesiąc ręcznie sprawdzamy pytania klientów w AI.",
  },
  {
    id: "general-4",
    category: "general",
    question: "Na jakiej platformie musi być sklep?",
    answer: "Na dowolnej: WooCommerce, Shopify, PrestaShop i inne. AI czyta stronę sklepu, a nie panel, więc platforma nie decyduje o widoczności.",
  },
  {
    id: "general-5",
    category: "general",
    question: "Czy pracujecie z firmami spoza Olsztyna?",
    answer: "Tak. Pracujemy zdalnie z firmami z całej Polski. Siedziba BoostNow jest w Dobrym Mieście pod Olsztynem.",
  },
];

interface FAQSectionProps {
  title?: string;
  description?: string;
}

export default function FAQSection({ title, description }: FAQSectionProps = {}) {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<"services" | "process" | "general">("services");

  const filteredFAQs = faqItems.filter((item) => item.category === activeCategory);

  // JSON-LD Schema for FAQ (all items for Google Rich Results)
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqItems.map((item) => ({
      "@type": "Question",
      "name": item.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": item.answer
      }
    }))
  };

  return (
    <>
      {/* JSON-LD Schema for FAQ - Google Rich Results */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      
      <section className="py-20 bg-background">
        <div className="container max-w-4xl">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <p className="text-mint-ink text-sm font-semibold mb-2">NAJCZĘSTSZE PYTANIA</p>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-center">
              Odpowiedzi na Twoje <span className="text-mint-ink">pytania</span>
            </h2>
            <p className="text-muted-foreground text-lg">
              Pozycjonowanie w Google, ChatGPT i Google AI Overviews: co robimy, ile to trwa i ile kosztuje.
            </p>
          </motion.div>

          {/* Category Tabs */}
          <div className="flex gap-4 mb-12 justify-center flex-wrap">
            {["services", "process", "general"].map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setActiveCategory(cat as "services" | "process" | "general");
                  setExpandedId(null);
                }}
                className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                  activeCategory === cat
                    ? "bg-lime-400 text-black"
                    : "bg-card text-muted-foreground hover:bg-card"
                }`}
              >
                {cat === "services" && "Usługi"}
                {cat === "process" && "Proces"}
                {cat === "general" && "Ogólne"}
              </button>
            ))}
          </div>

          {/* FAQ Accordion */}
          <div className="space-y-4">
            {filteredFAQs.map((item) => (
              <div
                key={item.id}
                className="border border-gray-800 rounded-lg overflow-hidden hover:border-lime-400/50 transition-colors"
              >
                <button
                  onClick={() => setExpandedId(expandedId === item.id ? null : item.id)}
                  className="w-full px-6 py-4 flex items-center justify-between bg-card hover:bg-card transition-colors"
                >
                  <h3 className="text-left text-foreground font-semibold text-lg">{item.question}</h3>
                  <ChevronDown
                    className={`w-6 h-6 text-mint-ink flex-shrink-0 transition-transform ${
                      expandedId === item.id ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {expandedId === item.id && (
                  <div className="px-6 py-4 bg-background border-t border-gray-800">
                    <p className="text-muted-foreground leading-relaxed">{item.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-16 text-center">
            <p className="text-muted-foreground mb-6">Nie ma tu Twojego pytania? Napisz: kontakt@boostnow.pl</p>
            <PulsatingButton asChild className="px-8 py-4 font-bold rounded-lg">
              <a href="/audyt-ai-dla-sklepu">Zamów bezpłatny audyt</a>
            </PulsatingButton>
          </div>
        </div>
      </section>
    </>
  );
}
