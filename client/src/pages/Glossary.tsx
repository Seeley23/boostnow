import { Helmet } from "react-helmet-async";
import { useState } from "react";
import websiteCms from '../data/blog/website-cms.json';
import { Search, ChevronDown, BookOpen } from "lucide-react";
import Footer from "@/components/Footer";

interface Article {
  id: string;
  title: string;
  description: string;
  url: string;
}

interface GlossaryItem {
  id: string;
  term: string;
  definition: string;
  category: "ai" | "seo" | "ecommerce";
  relatedTerms?: string[];
  relatedArticles?: Article[];
}

const glossaryItems: GlossaryItem[] = [
  {
    "id": "geo",
    "term": "Pozycjonowanie GEO",
    "definition": "Praca nad tym, żeby ChatGPT, Gemini, Perplexity i Google AI polecały Twoją firmę w swoich odpowiedziach. Skrót od Generative Engine Optimization. Obejmuje treści z bezpośrednimi odpowiedziami, dostęp robotów AI do strony i spójne dane firmy w internecie.",
    "category": "ai",
    "relatedTerms": [
      "seo",
      "aeo",
      "ai-overviews"
    ],
    "relatedArticles": [
      {
        "id": "geo-co-to-jest",
        "title": "GEO: co to jest",
        "description": "Pozycjonowanie w odpowiedziach AI",
        "url": "/blog/geo-co-to-jest"
      },
      {
        "id": "pozycjonowanie-geo",
        "title": "Pozycjonowanie GEO",
        "description": "Jak to działa w praktyce",
        "url": "/blog/pozycjonowanie-geo"
      }
    ]
  },
  {
    "id": "aeo",
    "term": "AEO (Answer Engine Optimization)",
    "definition": "Przygotowanie strony tak, żeby wyszukiwarki i asystenci AI mogli wziąć z niej gotową odpowiedź na pytanie klienta. W praktyce: krótka odpowiedź na początku, pytania jako nagłówki, sekcja FAQ.",
    "category": "ai",
    "relatedTerms": [
      "geo",
      "faq-schema"
    ],
    "relatedArticles": [
      {
        "id": "aeo-co-to-jest",
        "title": "AEO: co to jest",
        "description": "Optymalizacja pod odpowiedzi",
        "url": "/blog/aeo-co-to-jest"
      }
    ]
  },
  {
    "id": "ai-overviews",
    "term": "Google AI Overviews (podsumowanie AI)",
    "definition": "Krótka odpowiedź napisana przez AI nad zwykłymi wynikami Google, z linkami do kilku stron. Po polsku Google nazywa ją „Przegląd od AI”. Nie pojawia się przy każdym pytaniu.",
    "category": "ai",
    "relatedTerms": [
      "ai-mode",
      "seo"
    ],
    "relatedArticles": [
      {
        "id": "seo-pod-ai-overviews",
        "title": "Jak pojawić się w Google AI Overviews",
        "description": "6 kroków dla sklepu",
        "url": "/blog/seo-pod-ai-overviews"
      }
    ]
  },
  {
    "id": "ai-mode",
    "term": "Google AI Mode (czat AI w Google)",
    "definition": "Osobna karta w Google, w której klient rozmawia z AI zamiast przeglądać listę wyników. Liczy się tylko to, czy Twoja strona trafi do odpowiedzi.",
    "category": "ai",
    "relatedTerms": [
      "ai-overviews",
      "geo"
    ],
    "relatedArticles": [
      {
        "id": "jak-pojawic-sie-w-google-ai-mode",
        "title": "Jak pojawić się w Google AI Mode",
        "description": "5 kroków",
        "url": "/blog/jak-pojawic-sie-w-google-ai-mode"
      }
    ]
  },
  {
    "id": "chatgpt-search",
    "term": "Wyszukiwanie w ChatGPT",
    "definition": "ChatGPT szuka w internecie i podaje w odpowiedzi linki do stron. Żeby polecił Twój sklep, jego roboty muszą mieć dostęp do strony, a strona musi jasno odpowiadać na pytanie klienta.",
    "category": "ai",
    "relatedTerms": [
      "geo",
      "roboty-ai"
    ],
    "relatedArticles": [
      {
        "id": "jak-pojawic-sie-w-chatgpt",
        "title": "Jak pojawić się w ChatGPT",
        "description": "Poradnik dla firm",
        "url": "/blog/jak-pojawic-sie-w-chatgpt"
      },
      {
        "id": "chatgpt-nie-widzi-sklepu",
        "title": "ChatGPT nie widzi mojego sklepu?",
        "description": "Najczęstsze przyczyny",
        "url": "/blog/chatgpt-nie-widzi-sklepu"
      }
    ]
  },
  {
    "id": "agent-zakupowy",
    "term": "Agent zakupowy AI",
    "definition": "Asystent AI, który w imieniu klienta szuka produktu, porównuje oferty, a czasem sam składa zamówienie. Wybiera sklepy, których dane o produktach, cenach i dostępności są jasne i aktualne.",
    "category": "ai",
    "relatedTerms": [
      "chatgpt-search",
      "merchant-center"
    ],
    "relatedArticles": [
      {
        "id": "chatgpt-nie-widzi-sklepu",
        "title": "ChatGPT nie widzi mojego sklepu?",
        "description": "Co sprawdzić najpierw",
        "url": "/blog/chatgpt-nie-widzi-sklepu"
      }
    ]
  },
  {
    "id": "roboty-ai",
    "term": "Roboty AI (GPTBot, PerplexityBot, Google-Extended)",
    "definition": "Programy, które odwiedzają strony i zbierają treść dla asystentów AI. Jeśli plik robots.txt albo zapora hostingu je blokuje, AI nie przeczyta Twojej strony i jej nie poleci.",
    "category": "ai",
    "relatedTerms": [
      "llms-txt",
      "chatgpt-search"
    ],
    "relatedArticles": [
      {
        "id": "chatgpt-nie-widzi-mojej-strony",
        "title": "ChatGPT nie widzi mojej strony?",
        "description": "Jak to sprawdzić",
        "url": "/blog/chatgpt-nie-widzi-mojej-strony"
      }
    ]
  },
  {
    "id": "llms-txt",
    "term": "llms.txt",
    "definition": "Plik tekstowy w głównym katalogu strony, który w prostych słowach opisuje firmę i wskazuje najważniejsze podstrony dla modeli AI. Google pisze, że nie jest potrzebny do podsumowań AI w wyszukiwarce. Część innych narzędzi AI może z niego korzystać.",
    "category": "ai",
    "relatedTerms": [
      "roboty-ai"
    ],
    "relatedArticles": [
      {
        "id": "llms-txt",
        "title": "llms.txt: co to jest",
        "description": "Czy warto go dodać",
        "url": "/blog/llms-txt"
      }
    ]
  },
  {
    "id": "seo",
    "term": "SEO (pozycjonowanie w Google)",
    "definition": "Praca nad tym, żeby strona pojawiała się wysoko w zwykłych wynikach Google na pytania klientów. Podstawa także dla AI, bo odpowiedzi AI często korzystają ze stron, które są wysoko w Google.",
    "category": "seo",
    "relatedTerms": [
      "geo",
      "frazy"
    ],
    "relatedArticles": [
      {
        "id": "co-to-jest-seo",
        "title": "Co to jest SEO",
        "description": "Wyjaśnienie dla właścicieli firm",
        "url": "/blog/seo-co-to"
      },
      {
        "id": "seo-dla-sklepu-internetowego",
        "title": "SEO dla sklepu internetowego",
        "description": "Od czego zacząć",
        "url": "/blog/seo-dla-sklepu-internetowego"
      }
    ]
  },
  {
    "id": "frazy",
    "term": "Frazy (słowa kluczowe)",
    "definition": "Słowa i pytania, które klienci wpisują w Google albo zadają AI, np. „jaki rower dla dziecka do 1000 zł”. Frazy z zamiarem zakupu przynoszą klientów, nie tylko ruch.",
    "category": "seo",
    "relatedTerms": [
      "seo"
    ],
    "relatedArticles": [
      {
        "id": "pozycjonowanie-google",
        "title": "Pozycjonowanie w Google",
        "description": "Jak dobrać frazy",
        "url": "/blog/pozycjonowanie-google"
      }
    ]
  },
  {
    "id": "search-console",
    "term": "Google Search Console",
    "definition": "Darmowe narzędzie Google, w którym widzisz, na jakie pytania pokazuje się Twoja strona, ile ma kliknięć i czy Google zna wszystkie podstrony. Od grudnia 2026 pokazuje też wyniki z funkcji AI w Google.",
    "category": "seo",
    "relatedTerms": [
      "seo",
      "ai-overviews"
    ],
    "relatedArticles": [
      {
        "id": "search-console-raport-ai",
        "title": "Czy Google AI przysyła Ci klientów?",
        "description": "Nowy raport w Search Console",
        "url": "/blog/search-console-raport-ai"
      }
    ]
  },
  {
    "id": "opis-w-kodzie",
    "term": "Opis produktu w kodzie strony (dane strukturalne)",
    "definition": "Informacje o produkcie, cenie, dostępności i opiniach zapisane w kodzie strony w formacie, który czyta Google. Klient ich nie widzi. Muszą zgadzać się z tym, co jest na stronie.",
    "category": "seo",
    "relatedTerms": [
      "faq-schema",
      "merchant-center"
    ],
    "relatedArticles": [
      {
        "id": "seo-pod-ai-overviews",
        "title": "Jak pojawić się w Google AI Overviews",
        "description": "Krok 5: opis produktu w kodzie",
        "url": "/blog/seo-pod-ai-overviews"
      }
    ]
  },
  {
    "id": "faq-schema",
    "term": "Sekcja FAQ",
    "definition": "Pytania i krótkie odpowiedzi na stronie. Pomagają klientom, Google i AI szybko znaleźć odpowiedź, np. o dostawie, zwrotach albo rozmiarach.",
    "category": "seo",
    "relatedTerms": [
      "aeo",
      "opis-w-kodzie"
    ],
    "relatedArticles": []
  },
  {
    "id": "wizytowka",
    "term": "Wizytówka Google (profil firmy)",
    "definition": "Profil firmy w Mapach i wyszukiwarce Google z adresem, godzinami i opiniami. Google i AI korzystają z niej, gdy klient pyta o firmy w okolicy. Dane muszą być takie same jak na stronie.",
    "category": "seo",
    "relatedTerms": [
      "nap"
    ],
    "relatedArticles": [
      {
        "id": "pozycjonowanie-wizytowki-google",
        "title": "Pozycjonowanie wizytówki Google",
        "description": "Jak uzupełnić profil",
        "url": "/blog/pozycjonowanie-wizytowki-google"
      }
    ]
  },
  {
    "id": "nap",
    "term": "Spójne dane firmy (NAP)",
    "definition": "Nazwa, adres i dane kontaktowe firmy zapisane tak samo na stronie, w wizytówce Google i w katalogach firm. Różnice utrudniają Google i AI rozpoznanie, że chodzi o tę samą firmę.",
    "category": "seo",
    "relatedTerms": [
      "wizytowka"
    ],
    "relatedArticles": [
      {
        "id": "pozycjonowanie-lokalne",
        "title": "Pozycjonowanie lokalne",
        "description": "Dane firmy i opinie",
        "url": "/blog/pozycjonowanie-lokalne"
      }
    ]
  },
  {
    "id": "merchant-center",
    "term": "Google Merchant Center",
    "definition": "Darmowe konto, przez które Google dostaje listę produktów sklepu z cenami i dostępnością. Google zaleca aktualne dane w Merchant Center, żeby produkty mogły pojawiać się w wynikach i w odpowiedziach AI.",
    "category": "ecommerce",
    "relatedTerms": [
      "agent-zakupowy",
      "opis-w-kodzie"
    ],
    "relatedArticles": [
      {
        "id": "seo-dla-sklepu-internetowego",
        "title": "SEO dla sklepu internetowego",
        "description": "Produkty w Google",
        "url": "/blog/seo-dla-sklepu-internetowego"
      }
    ]
  },
  {
    "id": "strona-kategorii",
    "term": "Strona kategorii",
    "definition": "Podstrona sklepu z listą produktów jednego rodzaju, np. „buty do biegania”. Dobrze opisana kategoria często przyciąga z Google więcej klientów niż pojedyncze produkty.",
    "category": "ecommerce",
    "relatedTerms": [
      "seo",
      "frazy"
    ],
    "relatedArticles": [
      {
        "id": "seo-dla-sklepu-internetowego",
        "title": "SEO dla sklepu internetowego",
        "description": "Kategorie i produkty",
        "url": "/blog/seo-dla-sklepu-internetowego"
      }
    ]
  },
  {
    "id": "opinie",
    "term": "Opinie klientów",
    "definition": "Oceny i recenzje produktów oraz sklepu. AI bierze je pod uwagę, gdy porównuje sklepy, a klienci czytają je przed zakupem.",
    "category": "ecommerce",
    "relatedTerms": [
      "agent-zakupowy"
    ],
    "relatedArticles": []
  },
  {
    "id": "konwersja",
    "term": "Konwersja",
    "definition": "Moment, w którym odwiedzający robi to, czego chcesz: kupuje, zapisuje się albo wysyła zapytanie. Widać ją w Google Analytics.",
    "category": "ecommerce",
    "relatedTerms": [
      "search-console"
    ],
    "relatedArticles": []
  }
];

const categories = [
  { id: "all", label: "Wszystkie" },
  { id: "ai", label: "AI w wyszukiwaniu" },
  { id: "seo", label: "SEO i Google" },
  { id: "ecommerce", label: "Sklep internetowy" }
];

export default function Glossary() {
  const cmsPage = (websiteCms as any).pages?.find((p: any) => p.slug === 'slownik');
  const seo = cmsPage?.seo || {};

  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filteredItems = glossaryItems.filter(item => {
    const matchesSearch = item.term.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.definition.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory === "all" || item.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  // JSON-LD Schema for Glossary
  const glossarySchema = {
    "@context": "https://schema.org",
    "@type": "DefinedTermSet",
    "name": "BoostNow Słownik Pojęć",
    "description": "Słownik pojęć: pozycjonowanie w Google, ChatGPT, Google AI Overviews i GEO",
    "hasDefinedTerm": glossaryItems.map(item => ({
      "@type": "DefinedTerm",
      "name": item.term,
      "description": item.definition,
      "inDefinedTermSet": "https://boostnow.pl/glossary"
    }))
  };

  return (
    <>
      {/* JSON-LD Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(glossarySchema) }}
      />

      <div className="min-h-screen bg-background pt-20 lg:pt-24">
        <Helmet>
          <title>{seo.title || 'Słownik | BoostNow'}</title>
          <meta name="robots" content="index, follow" />
          {seo.description && <meta name="description" content={seo.description} />}
          {seo.primaryKeyword && <meta name="keywords" content={seo.primaryKeyword} />}
          <link rel="canonical" href={seo.canonicalUrl || "https://boostnow.pl/glossary"} />
          {cmsPage?.jsonLd && (
            <script type="application/ld+json">{JSON.stringify(cmsPage.jsonLd)}</script>
          )}
        </Helmet>

        <main>
          <section className="py-20 bg-background">
            <div className="container max-w-4xl">
              {/* Header */}
              <div className="text-center mb-12">
                <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
                  Słownik: SEO, GEO i AI w wyszukiwaniu
                </h1>
                <p className="text-muted-foreground text-lg">
                  Pojęcia z pozycjonowania w Google, ChatGPT i Google AI, wyjaśnione prosto dla właścicieli sklepów i firm
                </p>
              </div>

              {/* Search Bar */}
              <div className="relative mb-12">
                <Search className="absolute left-4 top-3 text-muted-foreground" size={20} />
                <input
                  type="text"
                  placeholder="Szukaj pojęcia..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-card text-foreground rounded-lg border border-gray-800 focus:border-lime-400 focus:outline-none"
                />
              </div>

              {/* Category Filter */}
              <div className="flex gap-2 mb-12 flex-wrap">
                {categories.map(cat => (
                  <button
                    key={cat.id}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                      activeCategory === cat.id
                        ? "bg-lime-400 text-black"
                        : "bg-card text-muted-foreground hover:bg-card"
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>

              {/* Glossary Items */}
              <div className="space-y-4">
                {filteredItems.map(item => (
                  <div
                    key={item.id}
                    className="bg-card rounded-lg border border-gray-800 overflow-hidden"
                  >
                    <button
                      onClick={() => setExpandedId(expandedId === item.id ? null : item.id)}
                      className="w-full px-6 py-4 flex items-center justify-between hover:bg-card transition-colors"
                    >
                      <div className="text-left">
                        <h3 className="text-lg font-semibold text-foreground">{item.term}</h3>
                        <span className="text-sm text-mint-ink">
                          {categories.find(c => c.id === item.category)?.label}
                        </span>
                      </div>
                      <ChevronDown
                        size={20}
                        className={`text-muted-foreground transition-transform ${
                          expandedId === item.id ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {expandedId === item.id && (
                      <div className="px-6 py-4 bg-gray-950 border-t border-gray-800">
                        <p className="text-muted-foreground mb-4">{item.definition}</p>
                        
                        {/* Related Articles Section */}
                        {item.relatedArticles && item.relatedArticles.length > 0 && (
                          <div className="mb-6 pb-6 border-b border-gray-800">
                            <p className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
                              <BookOpen className="h-4 w-4 text-[#00c88a]" strokeWidth={1.75} aria-hidden="true" /> Powiązane Artykuły
                            </p>
                            <div className="grid md:grid-cols-2 gap-3">
                              {item.relatedArticles.map(article => (
                                <a
                                  key={article.id}
                                  href={article.url}
                                  className="group block"
                                >
                                  <div className="bg-card rounded p-3 hover:bg-gray-700 transition-colors border border-border hover:border-lime-400">
                                    <h4 className="text-sm font-semibold text-mint-ink group-hover:text-mint-ink mb-1 line-clamp-2">
                                      {article.title}
                                    </h4>
                                    <p className="text-xs text-muted-foreground line-clamp-2">{article.description}</p>
                                  </div>
                                </a>
                              ))}
                            </div>
                          </div>
                        )}
                        
                        {item.relatedTerms && item.relatedTerms.length > 0 && (
                          <div>
                            <p className="text-sm text-muted-foreground mb-2">Powiązane terminy:</p>
                            <div className="flex flex-wrap gap-2">
                              {item.relatedTerms.map(term => (
                                <button
                                  key={term}
                                  onClick={() => {
                                    const relatedItem = glossaryItems.find(i => i.id === term);
                                    if (relatedItem) {
                                      setSearchTerm(relatedItem.term);
                                      setExpandedId(term);
                                    }
                                  }}
                                  className="text-sm px-3 py-1 bg-card text-mint-ink rounded hover:bg-gray-700 transition-colors"
                                >
                                  {glossaryItems.find(i => i.id === term)?.term}
                                </button>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {filteredItems.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-muted-foreground">Brak wyników dla '{searchTerm}'</p>
                </div>
              )}
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </>
  );
}
