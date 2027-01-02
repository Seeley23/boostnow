/**
 * Copy for the shared blocks of the service pages (/pozycjonowanie-geo,
 * /olsztyn, /dobre-miasto, /strony-internetowe-olsztyn,
 * /pozycjonowanie-w-ai-olsztyn): proof strip, data chart, sample audit,
 * package cards and guide cards.
 *
 * Rules: every number is either BoostNow's own offer (price, 24 h reply) or a
 * GUS figure opened on 29.12.2026 (see the local market report in the project
 * files). No third-party study is quoted here, no invented results, no
 * reviews. The sample audit shows the questions we ask, not made-up answers.
 */
export const CONTACT_EMAIL = "kontakt@boostnow.pl";

export interface ProofItem { value: string; label: string }

/** Sales blocks shared by the three local offer pages (pain, benefits, call to action). */
export interface PainBlock {
  h2: string;
  intro: string;
  items: { title: string; body: string }[];
  /** Plain-language limits of the figures quoted in the items. */
  note?: string;
  more?: { href: string; label: string };
  /** One sentence that turns the problem into the offer. */
  bridge: string;
}
export interface BenefitsBlock { h2: string; items: { title: string; body: string }[] }
export interface CtaBandCopy { h2: string; body: string; cta: string }

/** Under every hero CTA. Both facts come from FORM_ASIDE below. */
export const HERO_MICROCOPY = "Odpowiadamy w ciągu 24 godzin. Do niczego się nie zobowiązujesz.";

export const PROOF_AUDIT: ProofItem[] = [
  { value: "0 zł", label: "kosztuje audyt na start" },
  { value: "24 h", label: "odpowiadamy na zgłoszenie" },
  { value: "od 800 zł", label: "netto miesięcznie po audycie" },
  { value: "Bez długich umów", label: "i bez gwarancji miejsca w AI" },
];

export const PROOF_STRONY: ProofItem[] = [
  { value: "od 1000 zł netto", label: "strona firmowa" },
  { value: "0 zł", label: "bezpłatna rozmowa na start" },
  { value: "24 h", label: "odpowiadamy na zgłoszenie" },
  { value: "Telefon najpierw", label: "stronę projektujemy na telefon" },
];

export const PROOF_STRONY_OLSZTYN: ProofItem[] = [
  { value: "od 1000 zł netto", label: "strona firmowa" },
  { value: "od 5 dni roboczych", label: "tyle zajmuje zrobienie strony" },
  { value: "0 zł", label: "rozmowa i wycena przed startem" },
  { value: "24 h", label: "odpowiadamy na zgłoszenie" },
];

export const PROOF_STRONY_DM: ProofItem[] = [
  { value: "od 1000 zł netto", label: "strona firmowa" },
  { value: "od 5 dni roboczych", label: "tyle zajmuje zrobienie strony" },
  { value: "0 zł", label: "rozmowa i wycena przed startem" },
  { value: "24 h", label: "odpowiadamy na zgłoszenie" },
];

/** GUS, "Społeczeństwo informacyjne w Polsce w 2026 r." (29.10.2026), data for Poland. */
export interface ChartRow { label: string; before?: number; now: number; note?: string }
export interface ChartData {
  h2: string;
  intro: string;
  rows: ChartRow[];
  beforeLabel?: string;
  nowLabel: string;
  /** Unit shown after each value; default "%". The bar scale is max (default 100). */
  unit?: string;
  max?: number;
  source: string;
  caveat: string;
}

const GUS_SOURCE =
  "Źródło: GUS, Społeczeństwo informacyjne w Polsce w 2026 r. (29.10.2026), dane dla całego kraju, przedsiębiorstwa i osoby.";

export const CHART_AI: ChartData = {
  h2: "Ilu klientów i firm używa już AI? Dane GUS",
  intro: "Klienci przesiadają się na asystentów AI szybciej niż firmy się do tego przygotowują. Wykres pokazuje 2025 i 2026.",
  beforeLabel: "2025",
  nowLabel: "2026",
  rows: [
    { label: "Osoby korzystające z narzędzi AI", before: 22.7, now: 39.8 },
    { label: "Firmy używające AI", before: 8.7, now: 17.8 },
  ],
  source: GUS_SOURCE,
  caveat:
    "To dane dla całej Polski, nie dla Olsztyna. GUS nie mierzy, ile zapytań dotyczy usług lokalnych, a korzystanie z AI nie znaczy jeszcze, że klient wybiera firmę z jego odpowiedzi.",
};

export const CHART_WEBSITE: ChartData = {
  h2: "Ile firm ma własną stronę? Dane GUS",
  intro: "Własna strona to wciąż przewaga. Prawie 3 na 10 firm w Polsce nie ma żadnej.",
  nowLabel: "2026",
  rows: [
    { label: "Firmy z własną stroną internetową", now: 70.7 },
    { label: "Firmy w mediach społecznościowych", now: 48.6 },
    { label: "Firmy używające AI", now: 17.8 },
  ],
  source: GUS_SOURCE,
  caveat: "Dane dla całej Polski, nie dla Olsztyna. Strona nie gwarantuje klientów: to dopiero punkt wyjścia.",
};

export interface Sample { id: string; label: string; city: string; questions: string[] }

export const SAMPLE_INTRO = {
  h2: "Tak wygląda audyt: zadajemy pytania Twoich klientów",
  lead: "Wybierz branżę i zobacz, o co pytamy ChatGPT, Gemini i Perplexity. To przykładowe pytania, nie wynik żadnego klienta.",
  columns: ["Pytanie klienta", "Co sprawdzamy w odpowiedzi"],
  check: [
    "Czy pada nazwa Twojej firmy i w którym miejscu listy.",
    "Kogo asystent wymienia zamiast Ciebie.",
    "Z jakich stron bierze informacje (katalogi, Mapy, strona firmy).",
  ],
  outcome: "Dostajesz wynik audytu i listę rzeczy do poprawy. Możesz je wdrożyć sam albo z nami.",
  note: "Pytania zadajemy kilka razy, bo odpowiedzi asystentów się zmieniają.",
};

export const SAMPLES: Sample[] = [
  {
    id: "fizjo",
    label: "Fizjoterapeuta",
    city: "Olsztyn",
    questions: [
      "Dobry fizjoterapeuta w Olsztynie, kogo polecasz?",
      "Ile kosztuje wizyta u fizjoterapeuty w Olsztynie?",
      "Gdzie w Olsztynie wyleczę ból pleców?",
    ],
  },
  {
    id: "warsztat",
    label: "Warsztat samochodowy",
    city: "Olsztyn",
    questions: [
      "Sprawdzony warsztat samochodowy w Olsztynie?",
      "Ile kosztuje wymiana rozrządu w Olsztynie?",
      "Gdzie w Olsztynie zrobię diagnostykę przed zakupem auta?",
    ],
  },
  {
    id: "ksiegowa",
    label: "Biuro rachunkowe",
    city: "Olsztyn",
    questions: [
      "Biuro rachunkowe dla małej firmy w Olsztynie, kogo polecić?",
      "Ile kosztuje księgowość jednoosobowej działalności w Olsztynie?",
      "Kto w Olsztynie prowadzi księgowość online?",
    ],
  },
  {
    id: "sklep",
    label: "Sklep internetowy",
    city: "",
    questions: [
      "Gdzie kupić dobre buty trekkingowe w internecie?",
      "Który sklep polecasz do zakupu sprzętu kuchennego?",
      "Czy ten sklep jest wiarygodny i ma szybką wysyłkę?",
    ],
  },
];

export interface Pack {
  id: "audyt" | "geo" | "strona";
  name: string;
  price: string;
  priceNote: string;
  body: string;
  bullets: string[];
  cta: string;
}

export const PACKS_H2 = "Co wybierasz i ile to kosztuje?";
export const PACKS_LEAD = "Zaczynasz od bezpłatnego audytu. Dopiero po nim mówimy, czy warto płacić za resztę. Ceny są netto.";

export const PACKS: Pack[] = [
  {
    id: "audyt",
    name: "Bezpłatny audyt",
    price: "0 zł",
    priceNote: "na start, bez zobowiązań",
    body: "Sprawdzamy, czy Google, Mapy i ChatGPT polecają Twoją firmę, i kogo polecają zamiast Ciebie.",
    bullets: ["Wynik audytu wysyłamy mailem", "Odpowiadamy w ciągu 24 godzin"],
    cta: "Zamów bezpłatny audyt",
  },
  {
    id: "geo",
    name: "Pozycjonowanie GEO",
    price: "od 800 zł",
    priceNote: "netto miesięcznie, po audycie",
    body: "Praca nad Google, Mapami i odpowiedziami AI. Dokładną cenę podajemy po audycie.",
    bullets: ["Treści i wzmianki o firmie", "Dostęp robotów AI do strony", "Raport co miesiąc", "Bez długich umów"],
    cta: "Zacznij od audytu",
  },
  {
    id: "strona",
    name: "Strona firmowa",
    price: "od 1000 zł netto",
    priceNote: "sama praca nad stroną, wycena po bezpłatnej rozmowie",
    body: "Strona, która odpowiada klientom i jest gotowa pod Google, Mapy i ChatGPT.",
    bullets: ["Projekt najpierw na telefon", "Usługi, ceny i opinie w jednym miejscu", "Dane firmy takie same jak w wizytówce Google"],
    cta: "Umów bezpłatną rozmowę",
  },
];

export interface Guide { href: string; title: string; date: string }

export const GUIDES_H2 = "Przeczytaj przed decyzją";

export const GUIDES: Guide[] = [
  { href: "/blog/jak-pojawic-sie-w-chatgpt", title: "Jak pojawić się w ChatGPT? Test w 10 minut i 6 kroków dla firmy", date: "2026-12-28" },
  { href: "/blog/ile-kosztuje-pozycjonowanie", title: "Ile kosztuje pozycjonowanie w 2026? Cennik i ceny agencji", date: "2026-11-27" },
  { href: "/blog/case-study-caruma", title: "Case study Caruma: 151 795 wyświetleń w Google i cytowania w AI w 90 dni", date: "2026-12-01" },
];

export const FORM_ASIDE = {
  heading: "Co się stanie po wysłaniu?",
  points: [
    "Odpowiadamy w ciągu 24 godzin.",
    "Dostajesz wynik audytu albo pytanie o szczegóły.",
    "Decydujesz, czy chcesz iść dalej. Do niczego nie zobowiązujesz się z góry.",
  ],
  contactLabel: "Wolisz napisać sam?",
};

/** Arlek.pl, "Kogo polecają asystenci AI" (pytania 16.11.2026, Mapy 17.11.2026), opened 29.12.2026. */
export const CHART_REVIEWS: ChartData = {
  h2: "Czy firmy polecane przez ChatGPT mają więcej opinii? Dane z listopada 2026",
  intro: "Polska agencja sprawdziła 54 pytania o lokalne firmy z 9 branż w 6 miastach. Typowa firma polecona przez ChatGPT miała ponad dwa razy więcej opinii w Google niż pozostałe z czołówki Map.",
  nowLabel: "mediana",
  unit: " opinii",
  max: 250,
  rows: [
    { label: "Firmy polecone przez ChatGPT", now: 232 },
    { label: "Pozostałe firmy z pierwszej dwudziestki Map Google", now: 102 },
  ],
  source:
    "Źródło: Arlek.pl, raport „Kogo polecają asystenci AI”, pytania zadane 16.11.2026 (Warszawa, Kraków, Wrocław, Poznań, Gdańsk, Katowice), dane z Map 17.11.2026. Iloraz 2,3 (przedział 95%: 2,0–2,7).",
  caveat:
    "To związek, a nie dowód przyczyny: autor zaznacza, że nie wiadomo, czy ChatGPT patrzy na opinie, czy na kolejność w Mapach. Próba z jednego dnia i 6 miast, bez Olsztyna. Przy innym sposobie liczenia wynik wyszedł nawet 5,4 razy. Te same pytania zadane drugi raz dały tylko 53% tych samych firm.",
};

/** Ahrefs, "AI Overviews reduce clicks" update (December 2023 vs December 2025, 300 000 keywords), opened 29.12.2026. */
export const CHART_AIO_CTR: ChartData = {
  h2: "Ile kliknięć zabiera Przegląd od AI w Google? Dane Ahrefs",
  intro: "Narzędzie Ahrefs porównało 300 000 haseł. Na hasłach z Przeglądem od AI pierwszy wynik zbiera dziś ułamek dawnych kliknięć.",
  beforeLabel: "grudzień 2023",
  nowLabel: "grudzień 2025",
  max: 10,
  rows: [
    { label: "Wynik nr 1 na hasłach z Przeglądem od AI", before: 7.3, now: 1.6 },
    { label: "Wynik nr 1 na hasłach informacyjnych bez Przeglądu od AI", before: 7.6, now: 3.9 },
  ],
  source:
    "Źródło: Ahrefs, „AI Overviews Reduce Clicks” (aktualizacja), dane z Google Search Console: średni CTR na desktopie, 150 000 haseł z Przeglądem od AI i 150 000 bez.",
  caveat:
    "Hasła bez Przeglądu od AI też straciły kliknięcia, więc nie cały spadek wynika z AI. Ahrefs podaje „o 58% mniej” jako szacunek modelowy, a nie pomiar bezpośredni, i pisze, że to korelacja. Dane Ahrefs, firmy sprzedającej narzędzia SEO.",
};

/** Ahrefs, analysis of 75 000 brands (26.05.2025), opened 29.12.2026. Spearman correlations with brand mentions in AI Overviews. */
export const CHART_MENTIONS: ChartData = {
  h2: "Co idzie w parze z cytowaniem marki w Przeglądzie od AI? Dane Ahrefs",
  intro: "Narzędzie Ahrefs zbadało 75 000 marek. Najmocniej z wzmiankami w Przeglądzie od AI szły wzmianki o marce w całej sieci, a nie liczba linków. Im dłuższy słupek, tym silniejszy związek (skala 0–1).",
  nowLabel: "współczynnik korelacji",
  unit: "",
  max: 1,
  rows: [
    { label: "Wzmianki o marce w sieci (z linkiem i bez)", now: 0.664 },
    { label: "Kotwice linków z nazwą marki", now: 0.527 },
    { label: "Wyszukiwania nazwy marki", now: 0.392 },
    { label: "Domain Rating (siła domeny)", now: 0.326 },
    { label: "Liczba linków do strony (backlinki)", now: 0.218 },
  ],
  source:
    "Źródło: Ahrefs, „An Analysis of AI Overview Brand Visibility Factors (75K Brands Studied)”, 26.05.2025; korelacja Spearmana, marki z DR powyżej 40 i hasłem głównym o co najmniej 800 wyszukaniach miesięcznie.",
  caveat:
    "To korelacja, nie przyczyna: autorzy zaznaczają, że wszystkie związki są od umiarkowanych do słabych i że na widoczność w AI składa się wiele sygnałów. Dane dotyczą Przeglądu od AI w Google i marek globalnych, nie polskich firm lokalnych. Ahrefs sprzedaje narzędzia SEO.",
};

/** Ahrefs, "How to rank in AI Overviews" (20.01.2026): 76% of 1.9 M citations also rank in the top 10. */
export const CHART_TOP10: ChartData = {
  h2: "Czy Przegląd od AI cytuje strony z pierwszej dziesiątki Google?",
  intro: "Zwykle tak. Dlatego pozycjonowanie w AI opiera się na zwykłym SEO, a nie je zastępuje.",
  nowLabel: "udział cytowań",
  rows: [{ label: "Cytowania w Przeglądzie od AI, które są też w top 10 wyników Google", now: 76 }],
  source:
    "Źródło: Ahrefs, „How to Rank in AI Overviews” (20.01.2026), analiza 1,9 mln cytowań; mediana pozycji w wynikach organicznych: 2.",
  caveat:
    "Strona Ahrefs nie opisuje szczegółowo metody tej analizy i zaznacza, że Przeglądy od AI są niedeterministyczne, a cytowane adresy zmieniają się przy odświeżeniu. Dane globalne, nie polskie.",
};
