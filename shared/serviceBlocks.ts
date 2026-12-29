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

export const PROOF_AUDIT: ProofItem[] = [
  { value: "0 zł", label: "kosztuje audyt na start" },
  { value: "24 h", label: "odpowiadamy na zgłoszenie" },
  { value: "od 800 zł", label: "netto miesięcznie po audycie" },
  { value: "Bez długich umów", label: "i bez gwarancji miejsca w AI" },
];

export const PROOF_STRONY: ProofItem[] = [
  { value: "od 1000 zł", label: "strona firmowa" },
  { value: "0 zł", label: "bezpłatna rozmowa na start" },
  { value: "24 h", label: "odpowiadamy na zgłoszenie" },
  { value: "Telefon najpierw", label: "stronę projektujemy na telefon" },
];

/** GUS, "Społeczeństwo informacyjne w Polsce w 2026 r." (29.10.2026), data for Poland. */
export interface ChartRow { label: string; before?: number; now: number; note?: string }
export interface ChartData {
  h2: string;
  intro: string;
  rows: ChartRow[];
  beforeLabel?: string;
  nowLabel: string;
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
    price: "od 1000 zł",
    priceNote: "wycena po bezpłatnej rozmowie",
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
