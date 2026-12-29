/**
 * Two local offer pages for Olsztyn (copy shared with JSON-LD in server/page-meta.ts).
 * Every number comes from a source opened on 29.12.2026 (see
 * /mnt/project-files/boostnow/badanie-rynku-lokalnego-olsztyn-dobre-miasto-2026-12-29.md).
 * No competitor names, no own weak numbers.
 */
export interface LocalOffer {
  id: string;
  path: string;
  seo: { title: string; description: string; canonical: string };
  schemaName: string;
  breadcrumb: string;
  hero: { eyebrow: string; h1: string; lead: string; price: string; cta: string };
  answer: string;
  services: { h2: string; items: { title: string; body: string }[] };
  market: { h2: string; intro: string; table: { head: string[]; rows: string[][] }; body: string[]; note: string };
  price: { h2: string; start: string; monthly: string; body: string; more: { href: string; label: string } };
  steps: { h2: string; steps: string[] };
  form: { h2: string; body: string };
  faq: { q: string; a: string }[];
  links: { href: string; label: string }[];
  offer: { name: string; minPrice?: number; oneTime?: boolean };
}

const MARKET_TABLE = {
  head: ["Branża w Olsztynie", "Liczba firm"],
  rows: [
    ["Handel i naprawa pojazdów", "3 992"],
    ["Budownictwo", "2 717"],
    ["Opieka zdrowotna i pomoc społeczna", "2 440"],
    ["Obsługa nieruchomości", "2 263"],
    ["Wszystkie firmy w REGON", "26 367"],
  ],
};

const MARKET_NOTE =
  "Źródła: GUS, Urząd Statystyczny w Olsztynie, tablice REGON, stan na 31.12.2025 (publikacja z 31.03.2026); GUS, REGON II kwartał 2026 (30.09.2026), dane dla województwa; GUS, Społeczeństwo informacyjne w Polsce w 2026 r. (29.10.2026), dane dla kraju. REGON obejmuje też firmy z zawieszoną działalnością. Dane nie mówią, ile firm szuka dziś wykonawcy.";

export const STRONY_OLSZTYN: LocalOffer = {
  id: "strony-olsztyn",
  path: "/strony-internetowe-olsztyn",
  seo: {
    title: "Strony internetowe Olsztyn widoczne w Google i ChatGPT",
    description: "Strony internetowe w Olsztynie od 1000 zł: gotowe pod Google, Mapy i ChatGPT. Umów bezpłatną rozmowę.",
    canonical: "https://boostnow.pl/strony-internetowe-olsztyn",
  },
  schemaName: "Strony internetowe dla firm z Olsztyna",
  breadcrumb: "Strony internetowe Olsztyn",
  hero: {
    eyebrow: "Strony internetowe · Olsztyn",
    h1: "Strona firmowa w Olsztynie, którą klienci znajdą w Google i ChatGPT",
    lead: "Klient szuka Twojej usługi w Olsztynie. Trafia na stronę, która mówi, co robisz, ile to kosztuje i jak się z Tobą skontaktować, albo na stronę konkurenta.",
    price: "Strona firmowa od 1000 zł. Start: bezpłatna rozmowa.",
    cta: "Umów bezpłatną rozmowę",
  },
  answer:
    "BoostNow tworzy strony internetowe dla firm z Olsztyna i okolic od początku przygotowane pod Google, Mapy Google i odpowiedzi ChatGPT: z krótką odpowiedzią na pytania klientów, cennikiem, danymi firmy i opiniami. Strona kosztuje od 1000 zł, a dokładną cenę podajemy po bezpłatnej rozmowie, bo zależy od liczby podstron i funkcji. Nikt nie może zagwarantować miejsca w Google, dlatego sama strona to dobry start, a pozycjonowanie to osobna decyzja.",
  services: {
    h2: "Co dostajesz w stronie firmowej z Olsztyna?",
    items: [
      { title: "Strona, która odpowiada klientom", body: "Usługi, ceny lub widełki, dojazd, godziny i opinie w jednym miejscu, tak żeby klient nie musiał dzwonić po podstawowe informacje." },
      { title: "Przygotowanie pod Google i Mapy", body: "Tytuły, opisy i dane firmy (nazwa, adres, telefon) takie same na stronie i w wizytówce Google." },
      { title: "Przygotowanie pod ChatGPT i Gemini", body: "Krótkie odpowiedzi na pytania klientów i dane strukturalne, z których asystenci AI mogą wziąć informację o Twojej firmie." },
      { title: "Wygodna na telefonie", body: "Większość klientów lokalnych sprawdza firmę na telefonie, więc stronę projektujemy najpierw na telefon." },
    ],
  },
  market: {
    h2: "Rynek lokalny w liczbach: ilu masz konkurentów w Olsztynie i czy mają stronę?",
    intro: "W Olsztynie jest 26 367 podmiotów zarejestrowanych w REGON. W całym kraju własną stronę internetową ma 70,7% firm, czyli prawie 3 na 10 nie ma żadnej.",
    table: MARKET_TABLE,
    body: [
      "W województwie 96,9% firm zatrudnia do 9 osób. To małe firmy, które zwykle nie mają własnego działu marketingu, więc dobra strona szybko odróżnia Cię od reszty.",
      "Z narzędzi AI w 2026 roku korzystało 39,8% osób w Polsce, rok wcześniej 22,7%. Coraz częściej zapytanie o lokalną usługę trafia więc do asystenta AI, nie tylko do Google.",
    ],
    note: MARKET_NOTE,
  },
  price: {
    h2: "Ile kosztuje strona internetowa w Olsztynie?",
    start: "Strona firmowa",
    monthly: "od 1000 zł",
    body: "Ostateczna cena zależy od liczby podstron, sklepu lub rezerwacji online i od tego, czy potrzebujesz tekstów. Po bezpłatnej rozmowie dostajesz wycenę z zakresem prac. Dla porównania: w 8 publicznych cennikach z regionu (29.12.2026) strony wizytówkowe zaczynały się od około 900 do 1500 zł, a sklepy od około 4000 zł. To ceny ofertowe i różny zakres, więc tylko orientacja.",
    more: { href: "/blog/ile-kosztuje-pozycjonowanie", label: "Ile kosztuje pozycjonowanie: porównanie cenników →" },
  },
  steps: {
    h2: "Jak zacząć?",
    steps: [
      "Wypełniasz formularz. Zajmie Ci to 2 minuty.",
      "Rozmawiamy o firmie, klientach i tym, co strona ma robić.",
      "Dostajesz wycenę z zakresem prac.",
      "Po akceptacji projektujemy i uruchamiamy stronę.",
    ],
  },
  form: {
    h2: "Umów bezpłatną rozmowę o stronie dla firmy z Olsztyna",
    body: "Podaj adres obecnej strony lub nazwę firmy. Odezwiemy się w ciągu 24 godzin.",
  },
  faq: [
    { q: "Ile kosztuje strona internetowa w Olsztynie?", a: "Strony firmowe w BoostNow kosztują od 1000 zł. Dokładną cenę ustalamy po bezpłatnej rozmowie, bo zależy od liczby podstron i funkcji. W 8 publicznych cennikach z regionu (29.12.2026) strony wizytówkowe zaczynały się od około 900 do 1500 zł, a sklepy od około 4000 zł. To ceny ofertowe i różny zakres." },
    { q: "Czy strona od BoostNow będzie widoczna w Google?", a: "Przygotowujemy ją pod Google, Mapy i AI, ale nikt nie może zagwarantować miejsca w wynikach. Widoczność w czasie to osobna usługa, czyli pozycjonowanie." },
    { q: "Czy pracujecie z firmami spoza Olsztyna?", a: "Tak. Siedziba BoostNow jest w Dobrym Mieście, 20 km od Olsztyna, a firmy z innych miast obsługujemy zdalnie." },
    { q: "Czy potrzebuję strony, skoro mam profil w mediach społecznościowych?", a: "Własną stronę ma 70,7% firm w Polsce, a z mediów społecznościowych korzysta 48,6% (GUS, 2026). Strona to jedyne miejsce, nad którym masz pełną kontrolę, i z niej korzystają Google oraz asystenci AI." },
  ],
  links: [
    { href: "/olsztyn", label: "Pozycjonowanie w Olsztynie" },
    { href: "/pozycjonowanie-w-ai-olsztyn", label: "Pozycjonowanie w AI w Olsztynie" },
    { href: "/dobre-miasto", label: "SEO w Dobrym Mieście" },
  ],
  offer: { name: "Strona internetowa dla firmy z Olsztyna", minPrice: 1000, oneTime: true },
};

export const AI_OLSZTYN: LocalOffer = {
  id: "ai-olsztyn",
  path: "/pozycjonowanie-w-ai-olsztyn",
  seo: {
    title: "Pozycjonowanie w AI Olsztyn: czy ChatGPT zna Twoją firmę?",
    description: "Sprawdź, czy ChatGPT poleca Twoją firmę z Olsztyna. Bezpłatny audyt, potem od 800 zł netto/mies. Bez obietnic miejsca w AI.",
    canonical: "https://boostnow.pl/pozycjonowanie-w-ai-olsztyn",
  },
  schemaName: "Pozycjonowanie w AI i ChatGPT dla firm z Olsztyna",
  breadcrumb: "Pozycjonowanie w AI Olsztyn",
  hero: {
    eyebrow: "Pozycjonowanie w AI · Olsztyn",
    h1: "Czy ChatGPT poleca Twoją firmę z Olsztyna? Sprawdzimy i poprawimy",
    lead: "Klient pyta ChatGPT o dobrego fachowca w Olsztynie. W odpowiedzi pada kilka firm. Czy Twoja jest wśród nich?",
    price: "Start: bezpłatny audyt. Potem od 800 zł netto miesięcznie.",
    cta: "Zamów bezpłatny audyt",
  },
  answer:
    "Pozycjonowanie w AI (GEO) to praca nad tym, żeby ChatGPT, Gemini i Perplexity wymieniały Twoją firmę, gdy klient z Olsztyna pyta o usługę. BoostNow zaczyna od bezpłatnego audytu, potem pozycjonowanie w Google, Mapach i AI kosztuje od 800 zł netto miesięcznie. Nikt nie może zagwarantować polecenia w ChatGPT, dlatego co miesiąc pokazujemy, czy i gdzie AI wymienia Twoją firmę.",
  services: {
    h2: "Co robimy, żeby AI znało Twoją firmę?",
    items: [
      { title: "Test: kogo AI poleca w Twojej branży", body: "Zadajemy ChatGPT, Gemini i Perplexity pytania Twoich klientów z Olsztyna i zapisujemy, kto się pojawia i skąd AI bierze informacje." },
      { title: "Strona czytelna dla AI", body: "Krótkie odpowiedzi na pytania klientów, dane firmy i oznaczenia techniczne, z których asystenci mogą wziąć fakty." },
      { title: "Wzmianki w miejscach, z których czyta AI", body: "Wizytówka Google, katalogi i strony z opiniami. Te same dane firmy wszędzie." },
      { title: "Raport co miesiąc", body: "Pozycje w Google i Mapach oraz to, czy i jak AI wymienia Twoją firmę." },
    ],
  },
  market: {
    h2: "Rynek lokalny w liczbach: jak firmy i klienci używają AI?",
    intro: "W 2026 roku z AI korzystało 17,8% firm w Polsce, rok wcześniej 8,7%. Narzędzi AI używało 39,8% osób, rok wcześniej 22,7%.",
    table: MARKET_TABLE,
    body: [
      "Najczęściej firmy używają AI do marketingu i sprzedaży (11,1% firm). Klientów, którzy pytają AI o usługi, jest więc więcej niż firm, które się do tego przygotowały.",
      "W Olsztynie działa 26 367 firm z REGON, a w województwie 96,9% firm zatrudnia do 9 osób. Dla małej firmy to szansa: pytania do AI o lokalne usługi mają mniej konkurentów niż reklamy w Google.",
    ],
    note: MARKET_NOTE + " Nie wiemy, ile z tych zapytań dotyczy usług lokalnych w Olsztynie: tego GUS nie mierzy.",
  },
  price: {
    h2: "Ile kosztuje pozycjonowanie w AI w Olsztynie?",
    start: "Bezpłatny audyt na start",
    monthly: "od 800 zł netto miesięcznie",
    body: "Cena zależy od branży, liczby usług i konkurencji w Google i w AI. Dokładną kwotę podajemy po audycie. Nie wiążemy klientów długimi umowami.",
    more: { href: "/blog/ile-kosztuje-pozycjonowanie", label: "Ile biorą agencje w Polsce: porównanie cenników →" },
  },
  steps: {
    h2: "Jak zacząć?",
    steps: [
      "Wypełniasz formularz. Zajmie Ci to 2 minuty.",
      "Robimy bezpłatny audyt: Google, Mapy i ChatGPT.",
      "Rozmawiamy o planie i cenie.",
      "Startujemy. Co miesiąc dostajesz raport.",
    ],
  },
  form: {
    h2: "Zamów bezpłatny audyt dla firmy z Olsztyna",
    body: "Podaj adres strony. Sprawdzimy, czy Google, Mapy i ChatGPT polecają Twoją firmę, i odezwiemy się w ciągu 24 godzin.",
  },
  faq: [
    { q: "Czym jest pozycjonowanie w AI?", a: "To działania, dzięki którym asystenci AI (ChatGPT, Gemini, Perplexity) częściej wymieniają Twoją firmę w odpowiedziach: porządne dane firmy, strona z krótkimi odpowiedziami i wzmianki w źródłach, z których AI czerpie wiedzę." },
    { q: "Ile kosztuje pozycjonowanie w AI w Olsztynie?", a: "W BoostNow zaczynasz od bezpłatnego audytu. Pozycjonowanie kosztuje od 800 zł netto miesięcznie i obejmuje Google, Mapy oraz widoczność w ChatGPT. Dokładną cenę podajemy po audycie." },
    { q: "Czy gwarantujecie, że ChatGPT poleci moją firmę?", a: "Nie. Nikt nie może tego zagwarantować. Pokazujemy za to co miesiąc, czy i jak AI wymienia Twoją firmę, i co zmieniamy." },
    { q: "Kiedy zobaczę efekty?", a: "Z naszych wdrożeń: pierwsze cytowania w Perplexity pojawiają się po około 30 dniach, w Przeglądzie od AI Google zwykle po 60–90 dniach. To obserwacje z kilku wdrożeń, nie obietnica." },
  ],
  links: [
    { href: "/olsztyn", label: "Pozycjonowanie w Olsztynie" },
    { href: "/strony-internetowe-olsztyn", label: "Strony internetowe w Olsztynie" },
    { href: "/pozycjonowanie-geo", label: "Pozycjonowanie GEO" },
    { href: "/dobre-miasto", label: "SEO w Dobrym Mieście" },
  ],
  offer: { name: "Pozycjonowanie w AI i ChatGPT (GEO)", minPrice: 800 },
};

export const LOCAL_OFFERS: LocalOffer[] = [STRONY_OLSZTYN, AI_OLSZTYN];
