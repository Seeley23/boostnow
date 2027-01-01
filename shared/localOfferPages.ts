/**
 * Two local offer pages for Olsztyn (copy shared with JSON-LD in server/page-meta.ts).
 * Every number comes from a source opened on 29.12.2026 (see
 * /mnt/project-files/boostnow/badanie-rynku-lokalnego-olsztyn-dobre-miasto-2026-12-29.md).
 * No competitor names, no own weak numbers.
 */
import type { BenefitsBlock, CtaBandCopy, PainBlock } from "./serviceBlocks";

export interface LocalOffer {
  id: string;
  path: string;
  seo: { title: string; description: string; canonical: string };
  schemaName: string;
  breadcrumb: string;
  hero: { eyebrow: string; h1: string; lead: string; price: string; cta: string };
  answer: string;
  pain: PainBlock;
  benefits: BenefitsBlock;
  cta: CtaBandCopy;
  cta2: CtaBandCopy;
  services: { h2: string; items: { title: string; body: string }[] };
  /** Optional: the regional research table (only the Olsztyn pages have it). */
  market?: { h2: string; intro: string; table: { head: string[]; rows: string[][] }; body: string[]; note: string };
  price: { h2: string; start: string; monthly: string; body: string; more: { href: string; label: string } };
  steps: { h2: string; steps: string[] };
  form: { h2: string; body: string };
  faq: { q: string; a: string }[];
  links: { href: string; label: string }[];
  offer: { name: string; minPrice?: number; oneTime?: boolean };
  /** Optional portfolio block: external links to client sites (shown with consent). */
  portfolio?: { h2: string; intro: string; items: { name: string; href: string; desc: string }[] };
  /** Overrides for the form block (default: the audit form texts). */
  formAside?: { heading: string; points: string[] };
  /** Lead line above the price card(s); when set, only the website pack is shown. */
  priceLead?: string;
  /** Real example shown in the hero mock (a local client site); data taken from the portfolio entry. */
  example?: { url: string; name: string; line: string; caption: string };
  /** City used in schema areaServed (default Olsztyn). */
  areaCity?: string;
  /** Service sold to firms all over Poland (schema areaServed = Poland). */
  nationwide?: boolean;
  /** Optional case block (numbers from our own client data, already published on /pozycjonowanie-geo). */
  proof?: { h2: string; name: string; period: string; points: string[]; link: { href: string; label: string } };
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
    title: "Strony internetowe Olsztyn od 1000 zł z ceną i kontaktem",
    description: "Strona firmowa w Olsztynie od 1000 zł: cena, kontakt i opinie na wierzchu, gotowa pod Google i ChatGPT. Umów bezpłatną rozmowę.",
    canonical: "https://boostnow.pl/strony-internetowe-olsztyn",
  },
  schemaName: "Strony internetowe dla firm z Olsztyna",
  breadcrumb: "Strony internetowe Olsztyn",
  hero: {
    eyebrow: "Strony internetowe · Olsztyn",
    h1: "Strona firmowa w Olsztynie, na której klient od razu znajdzie cenę i kontakt",
    lead: "Klient szuka usługi w Olsztynie i otwiera kilka stron. Zostaje na tej, która mówi, co robisz, ile to kosztuje i jak się skontaktować. Czy to jest Twoja?",
    price: "Strona firmowa od 1000 zł. Start: bezpłatna rozmowa.",
    cta: "Umów bezpłatną rozmowę o stronie",
  },
  answer:
    "BoostNow tworzy strony internetowe dla firm z Olsztyna i okolic od początku przygotowane pod Google, Mapy Google i odpowiedzi ChatGPT: z krótką odpowiedzią na pytania klientów, cennikiem, danymi firmy i opiniami. Strona kosztuje od 1000 zł, a dokładną cenę podajemy po bezpłatnej rozmowie, bo zależy od liczby podstron i funkcji. Nikt nie może zagwarantować miejsca w Google, dlatego sama strona to dobry start, a pozycjonowanie to osobna decyzja.",
  pain: {
    h2: "Co sprawia, że klient wychodzi ze strony firmy z Olsztyna?",
    intro: "Sprawdziliśmy 464 strony firm z Olsztyna i powiatu (29.12.2026). Odpowiedziało 328 stron i tylko od nich liczymy odsetki. W tej próbie:",
    items: [
      { title: "60,7% stron nie pokazuje ceny", body: "Klient, który nie widzi ceny, musi zadzwonić albo napisać, żeby dowiedzieć się podstaw. Strona z ceną odpowiada na to pytanie od razu." },
      { title: "51,2% nie ma przycisku „zadzwoń”", body: "Na telefonie klient musi przepisywać numer. Przycisk dzwoni jednym dotknięciem." },
      { title: "92,4% nie ma zapisu online", body: "Klient, który szuka po godzinach, nie ma jak się umówić. Ten wynik jest mniej pewny niż pozostałe (opis w badaniu)." },
      { title: "57,3% nie ma danych firmy w kodzie strony", body: "Z tych danych korzystają Google i asystenci AI, kiedy mają powiedzieć, czym zajmuje się firma." },
    ],
    note: "To jedna próba z jednego dnia, adresy z OpenStreetMap, wynik robi automat. Brak ceny na stronie nie znaczy, że firma jej nie podaje: może robić to przez telefon.",
    more: { href: "/olsztyn", label: "Pełne badanie, metoda i ograniczenia →" },
    bridge: "Każdą z tych luk zamykamy w stronie od BoostNow.",
  },
  services: {
    h2: "Jak wygląda strona, która nie traci klientów?",
    items: [
      { title: "Cena, usługi i opinie w jednym miejscu", body: "Usługi, ceny lub widełki, dojazd, godziny i opinie, tak żeby klient nie musiał dzwonić po podstawowe informacje." },
      { title: "Google i Mapy widzą to samo co klient", body: "Tytuły, opisy i dane firmy (nazwa, adres, telefon) takie same na stronie i w wizytówce Google." },
      { title: "ChatGPT i Gemini mają z czego Cię opisać", body: "Krótkie odpowiedzi na pytania klientów i dane strukturalne, z których asystenci AI mogą wziąć informację o Twojej firmie." },
      { title: "Wygodna na telefonie", body: "Większość klientów lokalnych sprawdza firmę na telefonie, więc stronę projektujemy najpierw na telefon." },
    ],
  },
  benefits: {
    h2: "Co dostajesz, zamawiając stronę w BoostNow?",
    items: [
      { title: "Jasna cena startowa", body: "Strona firmowa od 1000 zł. Dokładną cenę podajemy po bezpłatnej rozmowie, bo zależy od liczby podstron i funkcji." },
      { title: "Wycena z zakresem prac przed startem", body: "Najpierw rozmowa, potem wycena. Projektujemy i uruchamiamy stronę dopiero po Twojej akceptacji." },
      { title: "Strona gotowa pod Google, Mapy i AI", body: "Nie musisz dopłacać za to, żeby wyszukiwarki i asystenci AI rozumieli, czym się zajmujesz." },
      { title: "Odpowiedź w 24 godziny", body: "Odzywamy się w ciągu doby od zgłoszenia, a pierwsza rozmowa jest bezpłatna." },
      { title: "Firma spod Olsztyna", body: "Siedziba w Dobrym Mieście, 20 km od Olsztyna. Firmy z innych miast obsługujemy zdalnie." },
      { title: "Uczciwie o widoczności", body: "Sama strona to dobry start, ale nikt nie może zagwarantować miejsca w Google. Pozycjonowanie to osobna decyzja, gdy będziesz jej potrzebować." },
    ],
  },
  cta: {
    h2: "Pokaż klientom cenę, kontakt i opinie",
    body: "Umów bezpłatną rozmowę. Odpowiadamy w ciągu 24 godzin, a wycenę dostajesz przed startem prac.",
    cta: "Umów bezpłatną rozmowę",
  },
  cta2: {
    h2: "Zamień odwiedzających w zapytania",
    body: "Podaj adres obecnej strony albo nazwę firmy. Powiemy, co zmienić.",
    cta: "Umów bezpłatną rozmowę",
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
    { q: "Czy dostanę wycenę, zanim zacznie się praca?", a: "Tak. Po bezpłatnej rozmowie dostajesz wycenę z zakresem prac. Projektujemy i uruchamiamy stronę dopiero po Twojej akceptacji." },
    { q: "Czy potrzebuję strony, skoro mam profil w mediach społecznościowych?", a: "Własną stronę ma 70,7% firm w Polsce, a z mediów społecznościowych korzysta 48,6% (GUS, 2026). Strona to jedyne miejsce, nad którym masz pełną kontrolę, i z niej korzystają Google oraz asystenci AI." },
  ],
  links: [
    { href: "/olsztyn", label: "Pozycjonowanie w Olsztynie" },
    { href: "/pozycjonowanie-w-ai-olsztyn", label: "Pozycjonowanie w AI w Olsztynie" },
    { href: "/dobre-miasto", label: "SEO w Dobrym Mieście" },
    { href: "/strony-internetowe-dobre-miasto", label: "Strony internetowe w Dobrym Mieście" },
  ],
  offer: { name: "Strona internetowa dla firmy z Olsztyna", minPrice: 1000, oneTime: true },
};

export const AI_OLSZTYN: LocalOffer = {
  id: "ai-olsztyn",
  path: "/pozycjonowanie-w-ai-olsztyn",
  seo: {
    title: "Pozycjonowanie w AI Olsztyn: czy ChatGPT poleca Ciebie?",
    description: "Sprawdź za 0 zł, kogo ChatGPT poleca w Olsztynie zamiast Ciebie. Potem od 800 zł netto/mies., bez długich umów.",
    canonical: "https://boostnow.pl/pozycjonowanie-w-ai-olsztyn",
  },
  schemaName: "Pozycjonowanie w AI i ChatGPT dla firm z Olsztyna",
  breadcrumb: "Pozycjonowanie w AI Olsztyn",
  hero: {
    eyebrow: "Pozycjonowanie w AI · Olsztyn",
    h1: "Klient pyta ChatGPT o firmę z Olsztyna. Wymieni Ciebie czy konkurenta?",
    lead: "Klient pyta ChatGPT o dobrego fachowca w Olsztynie i dostaje kilka nazw. Jeśli Twojej nie ma wśród nich, nie zadzwoni, bo nie wie, że istniejesz. Sprawdzimy to za darmo.",
    price: "Start: bezpłatny audyt. Potem od 800 zł netto miesięcznie.",
    cta: "Sprawdź, kogo ChatGPT poleca (0 zł)",
  },
  answer:
    "Pozycjonowanie w AI (GEO) to praca nad tym, żeby ChatGPT, Gemini i Perplexity wymieniały Twoją firmę, gdy klient z Olsztyna pyta o usługę. BoostNow zaczyna od bezpłatnego audytu, potem pozycjonowanie w Google, Mapach i AI kosztuje od 800 zł netto miesięcznie. Nikt nie może zagwarantować polecenia w ChatGPT, dlatego co miesiąc pokazujemy, czy i gdzie AI wymienia Twoją firmę.",
  pain: {
    h2: "Dlaczego ChatGPT może nie znać Twojej firmy?",
    intro: "Nie dlatego, że robisz coś źle. Zwykle z czterech powodów, które da się sprawdzić i poprawić.",
    items: [
      { title: "Klienci są w AI szybciej niż firmy", body: "W 2026 roku z narzędzi AI korzystało 39,8% osób w Polsce, a używało ich 17,8% firm (GUS, dane dla kraju). Zapytanie o fachowca coraz częściej trafia do asystenta, a nie do Google." },
      { title: "Polecane firmy mają więcej opinii", body: "Polska agencja sprawdziła 54 pytania o lokalne firmy z 9 branż w 6 miastach (listopad 2026). Firmy polecone przez ChatGPT miały medianę 232 opinii w Google, a pozostałe z czołówki Map 102. To związek, nie dowód przyczyny." },
      { title: "Roboty AI mogą nie mieć wstępu na Twoją stronę", body: "W naszym badaniu 568 polskich sklepów (29.12.2026) 21,5% odrzucało kodem serwera co najmniej jednego z sześciu robotów AI. To sklepy, nie firmy z Olsztyna, ale taką blokadę łatwo przeoczyć: na naszej własnej stronie hosting blokował roboty AI bez naszej wiedzy." },
      { title: "Odpowiedzi AI się zmieniają", body: "W naszym teście 3 serii po 20 pytań o zakup produktów ta sama trójka sklepów we wszystkich seriach pojawiła się tylko przy 1 z 20 pytań. Jedno sprawdzenie niczego nie przesądza, dlatego mierzymy co miesiąc." },
    ],
    note: "Dane GUS są dla całego kraju. Badanie opinii dotyczy 6 większych miast, bez Olsztyna. Nasze testy dotyczą sklepów, jedno konto, krótki odstęp między seriami, więc to ilustracja, nie wyrok dla firm lokalnych.",
    bridge: "Zaczynamy od sprawdzenia, kogo ChatGPT poleca w Twojej branży w Olsztynie. To bezpłatne.",
  },
  services: {
    h2: "Co robimy, żeby AI znało Twoją firmę?",
    items: [
      { title: "Test: kogo AI poleca w Twojej branży", body: "Zadajemy ChatGPT, Gemini i Perplexity pytania Twoich klientów z Olsztyna i zapisujemy, kto się pojawia i skąd AI bierze informacje." },
      { title: "Strona czytelna dla AI", body: "Krótkie odpowiedzi na pytania klientów, dane firmy i oznaczenia techniczne, z których asystenci mogą wziąć fakty." },
      { title: "Wzmianki w miejscach, z których czyta AI", body: "Wizytówka Google, katalogi i strony z opiniami. Te same dane firmy wszędzie." },
      { title: "Raport co miesiąc", body: "Pozycje w Google i Mapach oraz to, czy i jak AI wymienia Twoją firmę." },
    ],
  },
  benefits: {
    h2: "Co dostajesz od BoostNow?",
    items: [
      { title: "Wiesz, kogo ChatGPT poleca zamiast Ciebie", body: "Bezpłatny audyt: zadajemy ChatGPT, Gemini i Perplexity pytania Twoich klientów i pokazujemy, kogo wymieniają i skąd to biorą." },
      { title: "Lista rzeczy do poprawy", body: "Po audycie dostajesz wynik i listę zmian. Możesz je wdrożyć sam albo z nami." },
      { title: "Google, Mapy i AI w jednej usłudze", body: "Od 800 zł netto miesięcznie. Dokładną cenę podajemy po audycie." },
      { title: "Raport, który pokazuje zmiany", body: "Powtarzamy te same pytania co miesiąc, więc widzisz, czy AI zaczyna Cię wymieniać." },
      { title: "Bez długich umów", body: "Nie wiążemy klientów długimi umowami." },
      { title: "Uczciwie o efektach", body: "Nikt nie może zagwarantować polecenia w ChatGPT, więc tego nie obiecujemy. Mierzymy i pokazujemy wynik." },
    ],
  },
  cta: {
    h2: "Dowiedz się, czy ChatGPT zna Twoją firmę",
    body: "Bezpłatny audyt. Odpowiadamy w ciągu 24 godzin, a do niczego się nie zobowiązujesz.",
    cta: "Zamów bezpłatny audyt",
  },
  cta2: {
    h2: "Niech klient, który pyta AI, trafi na Ciebie",
    body: "Zacznij od bezpłatnego audytu. Potem decydujesz, czy chcesz iść dalej.",
    cta: "Zamów bezpłatny audyt",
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
    { q: "Co dostanę po bezpłatnym audycie?", a: "Wynik audytu: kogo ChatGPT, Gemini i Perplexity polecają w Twojej branży w Olsztynie i z jakich stron to biorą, oraz listę rzeczy do poprawy. Możesz je wdrożyć sam albo z nami, a audyt do niczego Cię nie zobowiązuje." },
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

export const STRONY_DOBRE_MIASTO: LocalOffer = {
  id: "strony-dobre-miasto",
  path: "/strony-internetowe-dobre-miasto",
  seo: {
    title: "Strony internetowe Dobre Miasto: od 1000 zł, od 5 dni",
    description: "Szukasz wykonawcy strony internetowej w Dobrym Mieście? Od 1000 zł, od 5 dni roboczych. Wycenę dostaniesz przed startem.",
    canonical: "https://boostnow.pl/strony-internetowe-dobre-miasto",
  },
  schemaName: "Strony internetowe dla firm z Dobrego Miasta",
  breadcrumb: "Strony internetowe Dobre Miasto",
  areaCity: "Dobre Miasto",
  portfolio: {
    h2: "Jakie strony zrobiliśmy dla firm z Dobrego Miasta?",
    intro: "Dwie strony lokalnych firm, które zrobiliśmy.",
    items: [
      { name: "Biuro rachunkowe Anna Uszler", href: "https://www.annaubiuro.pl/", desc: "Księgowość dla przedsiębiorców z Dobrego Miasta, Olsztyna i okolic." },
      { name: "Kwiaciarnia Rose", href: "https://kwiaciarniarose.pl/", desc: "Rodzinna kwiaciarnia przy ul. Warszawskiej 11, od 1983 roku." },
    ],
  },
  example: {
    url: "kwiaciarniarose.pl",
    name: "Kwiaciarnia Rose",
    line: "Rodzinna kwiaciarnia, ul. Warszawska 11, od 1983 roku.",
    caption: "Tak zaczyna się strona firmy: widać, kto to jest, gdzie jest i jaki ma telefon. Przykład: Kwiaciarnia Rose z Dobrego Miasta (uproszczony widok).",
  },
  hero: {
    eyebrow: "Strony internetowe · Dobre Miasto",
    h1: "Strony internetowe w Dobrym Mieście od 1000 zł, gotowe od 5 dni roboczych",
    lead: "Nie masz strony internetowej? Zrobimy ją dla Twojej firmy. Klient wejdzie i od razu zobaczy, czym się zajmujesz, ile to kosztuje i pod jaki numer zadzwonić.",
    price: "Rozmowa i wycena nic nie kosztują. Strony nie zaczynamy, dopóki nie zgodzisz się na cenę.",
    cta: "Umów darmową rozmowę o stronie",
  },
  answer:
    "Strona firmowa w BoostNow kosztuje od 1000 zł i jest gotowa od 5 dni roboczych. Najpierw rozmawiamy za darmo. Potem dostajesz wycenę z ceną i terminem. Stronę zaczynamy robić dopiero po Twojej zgodzie. Mieścimy się w Dobrym Mieście, przy ul. Marii Konopnickiej 11, 20 km od Olsztyna. Dane Twojej firmy zapisujemy na stronie tak, żeby mogły je odczytać Google, Mapy Google i ChatGPT. Miejsca w wynikach nikt nie może obiecać, dlatego pozycjonowanie to osobna decyzja na później.",
  pain: {
    h2: "Co sprawia, że klient wychodzi ze strony małej firmy?",
    intro: "Sprawdziliśmy 464 strony firm z Olsztyna i powiatu olsztyńskiego (29.12.2026). Odpowiedziało 328 stron i tylko od nich liczymy odsetki. W tej próbie:",
    items: [
      { title: "60,7% stron nie pokazuje ceny", body: "Klient, który nie widzi ceny, musi zadzwonić albo napisać, żeby dowiedzieć się podstaw. Strona z ceną odpowiada na to pytanie od razu." },
      { title: "51,2% nie ma przycisku „zadzwoń”", body: "Na telefonie klient musi przepisywać numer. Przycisk dzwoni jednym dotknięciem." },
      { title: "92,4% nie ma zapisu online", body: "Klient, który szuka po godzinach, nie ma jak się umówić. Ten wynik jest mniej pewny niż pozostałe (opis w badaniu)." },
      { title: "57,3% nie ma danych firmy w kodzie strony", body: "Z tych danych korzystają Google i asystenci AI, kiedy mają powiedzieć, czym zajmuje się firma." },
    ],
    note: "To jedna próba z jednego dnia, adresy z OpenStreetMap, wynik robi automat. Próba obejmuje Olsztyn i powiat, nie samo Dobre Miasto. Brak ceny na stronie nie znaczy, że firma jej nie podaje: może robić to przez telefon.",
    more: { href: "/olsztyn", label: "Pełne badanie, metoda i ograniczenia →" },
    bridge: "Każdą z tych luk zamykamy w stronie od BoostNow.",
  },
  services: {
    h2: "Co klient zobaczy na Twojej stronie?",
    items: [
      { title: "Od razu widać, czym się zajmujesz", body: "Usługi, ceny, godziny otwarcia i dojazd są na jednej stronie. Nikt nie musi dzwonić, żeby zapytać o podstawy." },
      { title: "Zadzwoni jednym kliknięciem", body: "W telefonie jest przycisk „Zadzwoń”. Stronę robimy przede wszystkim pod telefon, bo tam klienci szukają firm w okolicy." },
      { title: "Znajdzie Cię w Google i na Mapach", body: "Nazwa, adres i telefon na stronie są takie same jak w wizytówce Twojej firmy w Google. Miejsca w wynikach Google nikt nie może obiecać." },
      { title: "Dane firmy czyta też ChatGPT", body: "Na stronie są krótkie odpowiedzi na pytania klientów i dane firmy zapisane tak, żeby ChatGPT mógł je przeczytać. Gdy ktoś zapyta go o firmę taką jak Twoja, będzie miał z czego odpowiedzieć." },
    ],
  },
  benefits: {
    h2: "Co dostajesz, zamawiając stronę w BoostNow?",
    items: [
      { title: "Od 1000 zł, a cenę poznasz przed startem", body: "Po darmowej rozmowie dostajesz wycenę z ceną i terminem." },
      { title: "Strona gotowa od 5 dni roboczych", body: "Dokładny termin podamy w wycenie, bo zależy od tego, ile ma być na stronie." },
      { title: "Nie musisz znać się na stronach", body: "Wystarczy krótka rozmowa o Twoich usługach i klientach. Projekt strony i jej publikację bierzemy na siebie." },
      { title: "Zaczynamy dopiero po Twojej zgodzie na cenę", body: "Dopóki się nie zgodzisz, nic nie robimy. Zasady poprawek wpisujemy do wyceny." },
      { title: "Jesteśmy z Dobrego Miasta", body: "Mieścimy się przy ul. Marii Konopnickiej 11. Niżej zobaczysz strony dwóch lokalnych firm, które zrobiliśmy." },
    ],
  },
  cta: {
    h2: "Porozmawiajmy o Twojej stronie. Rozmowa jest za darmo",
    body: "Odpiszemy w ciągu 24 godzin. Strona kosztuje od 1000 zł, a wycenę poznasz przed startem.",
    cta: "Umów bezpłatną rozmowę",
  },
  cta2: {
    h2: "Chcesz mieć stronę, która przyciąga klientów?",
    body: "Napisz, czym zajmuje się firma. Wycenę dostaniesz przed startem prac.",
    cta: "Umów bezpłatną rozmowę",
  },
  market: {
    h2: "Rynek lokalny w liczbach: ilu masz konkurentów w Dobrym Mieście?",
    intro: "W gminie Dobre Miasto jest 1 535 firm zarejestrowanych w REGON, z czego 970 w samym mieście. Dla porównania w Olsztynie jest ich 26 367. W całym kraju własną stronę internetową ma 70,7% firm, czyli prawie 3 na 10 nie ma żadnej.",
    table: {
      head: ["Branża", "Gmina Dobre Miasto", "Olsztyn"],
      rows: [
        ["Budownictwo", "287", "2 717"],
        ["Handel i naprawa pojazdów", "230", "3 992"],
        ["Przemysł", "155", "1 663"],
        ["Obsługa nieruchomości", "144", "2 263"],
        ["Wszystkie firmy w REGON", "1 535", "26 367"],
      ],
    },
    body: [
      "W województwie 96,9% firm zatrudnia do 9 osób. To małe firmy, które zwykle nie mają własnego działu marketingu, więc dobra strona szybko odróżnia Cię od reszty.",
      "Z narzędzi AI w 2026 roku korzystało 39,8% osób w Polsce, rok wcześniej 22,7%. Coraz częściej zapytanie o lokalną usługę trafia więc do asystenta AI, nie tylko do Google.",
    ],
    note: MARKET_NOTE + " Liczby dla gminy Dobre Miasto: te same tablice REGON, stan na 31.12.2025.",
  },
  price: {
    h2: "Ile kosztuje strona internetowa w Dobrym Mieście?",
    start: "Strona firmowa, gotowa od 5 dni roboczych",
    monthly: "od 1000 zł",
    body: "Cenę zmieniają: liczba osobnych stron (na przykład Oferta, Cennik, Kontakt), sklep lub rezerwacja online i to, czy napiszemy dla Ciebie teksty. Dla porównania: w 8 publicznych cennikach z regionu (29.12.2026) strona-wizytówka kosztowała od około 900 do 1500 zł, a sklep od około 4000 zł. To ceny z ofert, w różnym zakresie. Służą tylko jako orientacja.",
    more: { href: "/blog/strony-internetowe-dobre-miasto", label: "5 pytań do wykonawcy strony i test na 10 minut →" },
  },
  steps: {
    h2: "Jak wygląda zamówienie strony?",
    steps: [
      "Piszesz do nas. Formularz zajmuje 2 minuty.",
      "Rozmawiamy o tym, czym się zajmujesz i kto jest Twoim klientem.",
      "Dostajesz wycenę: co zrobimy, ile to kosztuje i do kiedy.",
      "Zgadzasz się na wycenę, a my robimy i publikujemy stronę.",
    ],
  },
  form: {
    h2: "Umów bezpłatną rozmowę o stronie dla firmy z Dobrego Miasta",
    body: "Napisz, czym zajmuje się firma. Odezwiemy się w ciągu 24 godzin.",
  },
  formAside: {
    heading: "Co dzieje się dalej?",
    points: [
      "Odpiszemy w ciągu 24 godzin.",
      "Pogadamy o Twojej firmie i o tym, co ma dawać strona.",
      "Dostaniesz wycenę z ceną i terminem. Decyzja należy do Ciebie.",
    ],
  },
  priceLead: "Cena zależy od liczby osobnych stron (na przykład Oferta, Cennik, Kontakt) i od tego, co strona ma umieć, na przykład sklep albo rezerwację online. Dokładną kwotę poznasz po rozmowie, która nic nie kosztuje.",
  faq: [
    { q: "Ile kosztuje strona internetowa w Dobrym Mieście?", a: "Strony firmowe w BoostNow kosztują od 1000 zł. Dokładną cenę podajemy po bezpłatnej rozmowie, bo zależy od liczby osobnych stron i od tego, co strona ma umieć. W 8 publicznych cennikach z regionu (29.12.2026) strona-wizytówka kosztowała od około 900 do 1500 zł, a sklep od około 4000 zł. To ceny z ofert, w różnym zakresie." },
    { q: "Co muszę przygotować, żeby zamówić stronę?", a: "Na start wystarczy rozmowa. Jeśli potrzeba zdjęć albo tekstów, powiemy o tym w wycenie, zanim cokolwiek zaczniemy." },
    { q: "Czy muszę znać się na stronach internetowych?", a: "Nie. Rozmawiamy zwykłym językiem, a wycena ma cenę i termin. Decyzja należy do Ciebie." },
    { q: "Co się dzieje, zanim zaczniecie robić stronę?", a: "Dostajesz wycenę: co zrobimy, ile to kosztuje i do kiedy. Stronę zaczynamy robić dopiero po Twojej zgodzie. Zasady poprawek są w tej samej wycenie." },
    { q: "Ile trwa zrobienie strony internetowej?", a: "Strona firmowa jest gotowa od 5 dni roboczych. Dokładny termin podajemy w wycenie. Zależy od liczby osobnych stron i od tego, kiedy dostaniemy od Ciebie materiały, na przykład zdjęcia." },
    { q: "Czy strona od BoostNow będzie widoczna w Google?", a: "Zapisujemy na stronie dane Twojej firmy tak, że Google, Mapy i ChatGPT mogą je odczytać. Miejsca w wynikach nikt nie może zagwarantować. Stała praca nad wyższym miejscem w Google to osobna usługa, pozycjonowanie, od 800 zł netto miesięcznie." },
    { q: "Czy jesteście firmą z Dobrego Miasta?", a: "Tak. Mieścimy się przy ul. Marii Konopnickiej 11 w Dobrym Mieście, 20 km od Olsztyna. Pracujemy też dla firm z Olsztyna, z okolicznych gmin i z całej Polski, zdalnie." },
    { q: "Czy wystarczy mi profil w mediach społecznościowych?", a: "Własną stronę ma 70,7% firm w Polsce, a z mediów społecznościowych korzysta 48,6% (GUS, 2026). Strona jest jedynym miejscem, które w całości należy do Ciebie. Google i ChatGPT czytają z niej dane o Twojej firmie." },
  ],
  links: [
    { href: "/dobre-miasto", label: "Pozycjonowanie w Dobrym Mieście" },
    { href: "/strony-internetowe-olsztyn", label: "Strony internetowe w Olsztynie" },
    { href: "/olsztyn", label: "Pozycjonowanie w Olsztynie" },
    { href: "/blog/strony-internetowe-dobre-miasto", label: "Strony internetowe w Dobrym Mieście: test na 10 minut" },
  ],
  offer: { name: "Strona internetowa dla firmy z Dobrego Miasta", minPrice: 1000, oneTime: true },
};

/**
 * /wizytowka-google: sales landing page for Google Business Profile positioning.
 * Facts come from two Google help pages opened on 1.01.2027 (ranking tips and
 * business-name guidelines) and from the published review study (CHART_REVIEWS).
 * Kept out of LOCAL_OFFERS: that list is the Olsztyn set with the GUS market block.
 * Title, H1 and meta: .seoagent/reviews/wizytowka-google.md
 */
export const WIZYTOWKA_GOOGLE: LocalOffer = {
  id: "wizytowka-google",
  path: "/wizytowka-google",
  seo: {
    title: "Pozycjonowanie wizytówki Google: telefony z mapy, audyt 0 zł",
    description: "Sprawdź za 0 zł, dlaczego Twojej wizytówki Google nie ma w mapie z 3 firmami. Potem od 800 zł netto miesięcznie.",
    canonical: "https://boostnow.pl/wizytowka-google",
  },
  schemaName: "Pozycjonowanie wizytówki Google (Profilu Firmy w Google)",
  breadcrumb: "Wizytówka Google",
  nationwide: true,
  hero: {
    eyebrow: "Wizytówka Google · Mapy Google",
    h1: "Pozycjonowanie wizytówki Google: żeby klient z mapy zadzwonił do Ciebie",
    lead: "Klient wpisuje „hydraulik Olsztyn” i widzi mapę z trzema firmami. Dzwoni do jednej z nich. Poprawimy Twoją wizytówkę tak, żeby Google mógł ją tam pokazać.",
    price: "Start: bezpłatny audyt. Potem od 800 zł netto miesięcznie.",
    cta: "Sprawdź moją wizytówkę (0 zł)",
  },
  answer:
    "Pozycjonowanie wizytówki Google to praca nad tym, żeby Twoja firma pojawiała się w mapie z trzema firmami i w Mapach Google, gdy klient szuka usługi w okolicy. BoostNow zaczyna od bezpłatnego audytu wizytówki. Potem poprawiamy kategorię, opis, usługi, opinie i dane firmy w sieci. Usługa kosztuje od 800 zł netto miesięcznie i obejmuje też widoczność w Google i ChatGPT. Nikt nie może kupić miejsca w mapie ani go zagwarantować: Google pisze, że firma nie może zapłacić za lepszą pozycję.",
  pain: {
    h2: "Dlaczego klient z mapy dzwoni do kogoś innego?",
    intro: "Google wybiera firmy do mapy według trzech rzeczy: trafności, odległości i rozpoznawalności. Dwie z nich możesz poprawić.",
    items: [
      { title: "Trafność: czy wizytówka pasuje do szukania", body: "Google sprawdza, czy wizytówka odpowiada temu, czego szuka klient. Zbyt ogólna kategoria albo pusty opis utrudniają dopasowanie." },
      { title: "Odległość: tego nie zmienisz", body: "Google liczy, jak daleko od szukającego jest Twój adres. Możesz tylko dokładnie opisać miejsce i obszar, na którym działasz." },
      { title: "Rozpoznawalność: opinie, wzmianki, linki", body: "Liczy się, jak znana jest firma w sieci. Google pisze, że więcej opinii i dobre oceny mogą poprawić pozycję, a do rozpoznawalności wlicza też linki do strony." },
      { title: "Błąd w nazwie firmy", body: "Dopisanie do nazwy usługi, miasta albo telefonu łamie wytyczne Google. Wizytówkę można za to zawiesić." },
    ],
    note: "Źródło: Google, pomoc Profilu Firmy: „Tips to improve your local ranking on Google” i „Guidelines for representing your business on Google” (otwarte 1.01.2027). Google zaznacza, że nie można zapłacić za lepszą pozycję.",
    more: { href: "/blog/pozycjonowanie-wizytowki-google", label: "Pełny poradnik: mapa 3 firm i wizytówka Google →" },
    bridge: "Trafność i rozpoznawalność poprawiamy za Ciebie.",
  },
  services: {
    h2: "Co robimy z Twoją wizytówką Google?",
    items: [
      { title: "Audyt na start", body: "Sprawdzamy kategorię, opis, usługi, zdjęcia, opinie i dane firmy. Dostajesz listę tego, co blokuje wizytówkę, od najważniejszego." },
      { title: "Kategoria, opis i usługi", body: "Wybieramy dokładną kategorię główną i wpisujemy usługi tak, jak szukają ich klienci, a nie tak, jak nazywacie je w firmie." },
      { title: "Opinie", body: "Ustalamy, jak prosić klienta o opinię zaraz po usłudze. Piszemy odpowiedzi na opinie, także na złe." },
      { title: "Te same dane wszędzie", body: "Nazwa, adres i telefon są takie same w wizytówce, na stronie i w katalogach. Różnice osłabiają zaufanie do firmy." },
      { title: "Strona, do której prowadzi wizytówka", body: "Wizytówka ma prowadzić na stronę usługi w Twoim mieście, a nie na stronę główną. Jeśli takiej strony brakuje, przygotujemy ją." },
      { title: "Raport co miesiąc", body: "Pokazujemy zmiany w wizytówce, pozycje w Mapach i to, czy ChatGPT wymienia Twoją firmę." },
    ],
  },
  benefits: {
    h2: "Co dostajesz, zamawiając wizytówkę w BoostNow?",
    items: [
      { title: "Bezpłatny audyt na start", body: "Wiesz, co jest nie tak z wizytówką, zanim zapłacisz złotówkę." },
      { title: "Jasna cena", body: "Od 800 zł netto miesięcznie. Dokładną cenę podajemy po audycie, bo zależy od branży i liczby firm w Twoim mieście." },
      { title: "Bez długich umów", body: "Nie wiążemy klientów na lata. Zostajesz, jeśli widzisz efekt." },
      { title: "Odpowiedź w 24 godziny", body: "Odzywamy się w ciągu doby od zgłoszenia." },
      { title: "Wizytówka, Google i ChatGPT w jednej cenie", body: "Ta sama praca poprawia wyniki w mapie, w Google i w odpowiedziach asystentów AI." },
      { title: "Uczciwie o efekcie", body: "Nie obiecujemy miejsca w mapie, bo nikt nie może go kupić. Pokazujemy, co zmieniliśmy i co się stało." },
    ],
  },
  cta: {
    h2: "Sprawdź, czego brakuje Twojej wizytówce",
    body: "Bezpłatny audyt wizytówki. Odpowiadamy w ciągu 24 godzin.",
    cta: "Zamów bezpłatny audyt",
  },
  cta2: {
    h2: "Niech klient z mapy znajdzie Ciebie",
    body: "Podaj adres strony albo nazwę firmy z wizytówki. Powiemy, co poprawić najpierw.",
    cta: "Zamów bezpłatny audyt",
  },
  price: {
    h2: "Ile kosztuje pozycjonowanie wizytówki Google?",
    start: "Bezpłatny audyt wizytówki",
    monthly: "od 800 zł netto miesięcznie",
    body: "Założenie wizytówki w Google nic nie kosztuje. Płacisz za naszą pracę: audyt, poprawki, opinie i raport. Pozycjonowanie wizytówki wchodzi w skład usługi GEO od 800 zł netto miesięcznie i obejmuje też widoczność w Google i ChatGPT. Dokładną cenę podajemy po audycie. Pierwsze zmiany w wynikach lokalnych zwykle widać po kilku tygodniach, zależnie od branży i konkurencji w mieście.",
    more: { href: "/blog/ile-kosztuje-pozycjonowanie", label: "Ile kosztuje pozycjonowanie: porównanie cenników →" },
  },
  steps: {
    h2: "Jak zacząć?",
    steps: [
      "Wypełniasz formularz. Zajmie Ci to 2 minuty.",
      "Robimy bezpłatny audyt wizytówki i wysyłamy Ci wynik.",
      "Rozmawiamy o planie i cenie.",
      "Startujemy. Co miesiąc dostajesz raport.",
    ],
  },
  form: {
    h2: "Zamów bezpłatny audyt wizytówki Google",
    body: "Podaj adres strony albo nazwę firmy z wizytówki. Odezwiemy się w ciągu 24 godzin.",
  },
  faq: [
    { q: "Ile kosztuje pozycjonowanie wizytówki Google?", a: "Założenie wizytówki jest bezpłatne. W BoostNow pozycjonowanie wizytówki jest częścią usługi od 800 zł netto miesięcznie, po bezpłatnym audycie. Dokładną cenę podajemy po audycie." },
    { q: "Jak trafić do mapy z trzema firmami w Google?", a: "Zweryfikuj wizytówkę, wybierz dokładną kategorię, uzupełnij wszystkie pola i zbieraj opinie. Dbaj o te same dane firmy na stronie i w katalogach. Google wybiera firmy według trafności, odległości i rozpoznawalności." },
    { q: "Czy można kupić lepsze miejsce w Mapach Google?", a: "Nie. Google podaje, że firma nie może zapłacić za lepszą pozycję w wynikach lokalnych. Płacisz nam za poprawę wizytówki i raport, a nie za miejsce w mapie." },
    { q: "Czy mogę dopisać usługę albo miasto do nazwy firmy w wizytówce?", a: "Nie. Wytyczne Google nie pozwalają dopisywać do nazwy niczego, co nie jest częścią prawdziwej nazwy firmy. Wizytówka może zostać zawieszona." },
    { q: "Czy wizytówka Google to to samo co Google Moja Firma?", a: "Tak. Google Moja Firma to dawna nazwa, dziś używa się nazwy Profil Firmy w Google. W tym tekście piszemy o tej samej wizytówce." },
    { q: "Po jakim czasie zobaczę efekty?", a: "Pierwsze zmiany w wynikach lokalnych zwykle widać po kilku tygodniach od uzupełnienia wizytówki. Czas zależy od branży i od tego, ilu konkurentów masz w mieście." },
    { q: "Czy pracujecie z firmami spoza Olsztyna?", a: "Tak. Siedziba BoostNow jest w Dobrym Mieście, 20 km od Olsztyna, a firmy z innych miast obsługujemy zdalnie." },
  ],
  links: [
    { href: "/blog/pozycjonowanie-wizytowki-google", label: "Poradnik: mapa 3 firm i wizytówka Google" },
    { href: "/olsztyn", label: "Pozycjonowanie w Olsztynie" },
    { href: "/pozycjonowanie-geo", label: "Pozycjonowanie w AI (GEO)" },
    { href: "/blog/jak-pojawic-sie-w-chatgpt", label: "Jak pojawić się w ChatGPT" },
  ],
  offer: { name: "Pozycjonowanie wizytówki Google", minPrice: 800 },
};

/**
 * /pozycjonowanie-sklepow-internetowych: sales landing page for store SEO + GEO.
 * Facts: two Google Search Central pages opened on 1.01.2027 (duplicate URLs / canonical,
 * Product structured data), our own SU-2 Kiteboards case and the 568-store robots study,
 * both already published on /pozycjonowanie-geo and /pozycjonowanie-w-ai-olsztyn.
 * Numbers from the blog post (prices, months) are NOT used: no primary source opened.
 * Title, H1, meta: .seoagent/reviews/pozycjonowanie-sklepow-internetowych.md
 */
export const SKLEPY_INTERNETOWE: LocalOffer = {
  id: "sklepy-internetowe",
  path: "/pozycjonowanie-sklepow-internetowych",
  seo: {
    title: "Pozycjonowanie sklepu internetowego: zamówienia z Google",
    description: "Sprawdź za 0 zł, co blokuje Twój sklep w Google i ChatGPT. Potem pozycjonowanie od 800 zł netto miesięcznie.",
    canonical: "https://boostnow.pl/pozycjonowanie-sklepow-internetowych",
  },
  schemaName: "Pozycjonowanie sklepów internetowych (Google i ChatGPT)",
  breadcrumb: "Pozycjonowanie sklepów internetowych",
  nationwide: true,
  hero: {
    eyebrow: "Sklepy internetowe · Google i ChatGPT",
    h1: "Pozycjonowanie sklepu internetowego: żeby klient z Google kupił u Ciebie",
    lead: "Klient wpisuje nazwę produktu i otwiera kilka sklepów. Kupuje w tym, który widzi na górze. Sprawimy, że Google i ChatGPT chętniej pokazują Twoje kategorie i produkty.",
    price: "Start: bezpłatny audyt. Potem od 800 zł netto miesięcznie.",
    cta: "Sprawdź mój sklep (0 zł)",
  },
  answer:
    "Pozycjonowanie sklepu internetowego to praca nad tym, żeby Google i ChatGPT pokazywały kategorie i produkty Twojego sklepu, gdy klient szuka czegoś do kupienia. BoostNow zaczyna od bezpłatnego audytu sklepu. Potem poprawiamy opisy kategorii i produktów, dane produktu w kodzie strony, powielone adresy z filtrów i dostęp robotów do sklepu. Usługa kosztuje od 800 zł netto miesięcznie. Nikt nie może zagwarantować miejsca w Google, dlatego co miesiąc pokazujemy, co zmieniliśmy i co się stało.",
  pain: {
    h2: "Dlaczego klient kupuje w innym sklepie?",
    intro: "Sklep ma setki albo tysiące adresów, więc drobny błąd powtarza się na każdym z nich. Najczęściej widzimy cztery rzeczy.",
    items: [
      { title: "Filtry robią kopie tej samej kategorii", body: "Każde kliknięcie w filtr lub sortowanie może tworzyć nowy adres z tymi samymi produktami. Google musi wtedy zgadywać, którą wersję pokazać. Sami wskazujemy główną wersję znacznikiem canonical. Google nazywa go silnym sygnałem i pisze, że bez wskazówki wybierze wersję sam." },
      { title: "Opisy skopiowane od producenta", body: "Ten sam tekst ma wtedy wiele sklepów i Google nie ma powodu, żeby pokazać akurat Twój. Własny opis kategorii i produktu odpowiada na pytania klienta: do czego to jest, dla kogo, ile kosztuje." },
      { title: "Brak danych produktu w kodzie strony", body: "Google pisze, że dane produktu (cena, dostępność, oceny, wysyłka) mogą pojawić się w wynikach wyszukiwania. Nie obiecuje, że się pojawią, ale bez tych danych nie ma takiej szansy." },
      { title: "Roboty AI nie mają wstępu do sklepu", body: "W naszym badaniu 568 polskich sklepów (29.12.2026) 21,5% odrzucało kodem serwera co najmniej jednego z sześciu robotów AI. Taką blokadę łatwo przeoczyć, bo sklep działa normalnie dla klientów." },
    ],
    note: "Źródła: Google Search Central, „Consolidate duplicate URLs” i „Product structured data” (otwarte 1.01.2027). Badanie 568 sklepów to nasze dane z jednego dnia, bez testu, czy ChatGPT poleca te sklepy.",
    more: { href: "/blog/seo-dla-sklepu-internetowego", label: "Poradnik: SEO dla sklepu internetowego i case SU-2 →" },
    bridge: "Każdą z tych luk zamykamy w sklepie za Ciebie.",
  },
  services: {
    h2: "Co robimy w Twoim sklepie?",
    items: [
      { title: "Audyt na start", body: "Sprawdzamy kategorie, karty produktów, filtry, dane w kodzie i dostęp robotów. Dostajesz listę, co poprawić najpierw." },
      { title: "Kategorie", body: "Każda kategoria dostaje własny tytuł, opis i odpowiedzi na pytania klientów. To kategorie zwykle zbierają najwięcej wyszukiwań, np. „buty sportowe męskie”." },
      { title: "Karty produktów", body: "Piszemy własne opisy zamiast tekstów producenta. Dodajemy dane produktu w kodzie: cenę, dostępność i oceny." },
      { title: "Filtry i powielone adresy", body: "Wskazujemy główną wersję każdej kategorii i zamykamy adresy, których Google nie potrzebuje." },
      { title: "Google i ChatGPT", body: "Zadajemy ChatGPT, Gemini i Perplexity pytania Twoich klientów i sprawdzamy, czy wymieniają Twój sklep. Poprawiamy treści tak, żeby miały z czego Cię opisać." },
      { title: "Raport co miesiąc", body: "Pokazujemy, co zmieniliśmy, ruch z Google i z narzędzi AI oraz zapytania i zamówienia, które da się przypisać." },
    ],
  },
  benefits: {
    h2: "Co dostajesz, zamawiając pozycjonowanie sklepu w BoostNow?",
    items: [
      { title: "Bezpłatny audyt na start", body: "Wiesz, co blokuje sklep, zanim zapłacisz złotówkę." },
      { title: "Jasna cena", body: "Od 800 zł netto miesięcznie. Dokładną cenę podajemy po audycie, bo zależy od liczby produktów i konkurencji w Twojej branży." },
      { title: "Google i ChatGPT w jednej usłudze", body: "Ta sama praca nad treścią i danymi poprawia wyniki w Google i w odpowiedziach asystentów AI." },
      { title: "Bez długich umów", body: "Nie wiążemy klientów na lata. Zostajesz, jeśli widzisz efekt." },
      { title: "Odpowiedź w 24 godziny", body: "Odzywamy się w ciągu doby od zgłoszenia." },
      { title: "Uczciwie o efekcie", body: "Nie obiecujemy miejsca w Google ani w ChatGPT. Pokazujemy wyniki z Google Search Console i Google Analytics, z datami." },
    ],
  },
  proof: {
    h2: "Jakie wyniki dało to sklepowi SU-2 Kiteboards?",
    name: "SU-2 Kiteboards (sklep ze sprzętem do kitesurfingu)",
    period: "120 dni",
    points: [
      "TOP 1 i TOP 2 w Google na świecie na frazy zakupowe",
      "4 razy w jednej odpowiedzi Przeglądu od AI Google",
      "widoczność w ChatGPT i Perplexity",
    ],
    link: { href: "/blog/seo-dla-sklepu-internetowego", label: "Co dokładnie zrobiliśmy w tym sklepie →" },
  },
  cta: {
    h2: "Sprawdź, co blokuje Twój sklep",
    body: "Bezpłatny audyt sklepu. Odpowiadamy w ciągu 24 godzin.",
    cta: "Zamów bezpłatny audyt",
  },
  cta2: {
    h2: "Niech klient z Google trafi do Twojego sklepu",
    body: "Podaj adres sklepu. Powiemy, co poprawić najpierw.",
    cta: "Zamów bezpłatny audyt",
  },
  price: {
    h2: "Ile kosztuje pozycjonowanie sklepu internetowego?",
    start: "Bezpłatny audyt sklepu",
    monthly: "od 800 zł netto miesięcznie",
    body: "Pozycjonowanie sklepu wchodzi w skład usługi GEO od 800 zł netto miesięcznie i obejmuje Google oraz ChatGPT. Dokładną cenę podajemy po audycie, bo zależy od liczby produktów, platformy sklepu i konkurencji w branży. Nie wiążemy klientów długimi umowami.",
    more: { href: "/blog/ile-kosztuje-pozycjonowanie", label: "Ile kosztuje pozycjonowanie: porównanie cenników →" },
  },
  steps: {
    h2: "Jak zacząć?",
    steps: [
      "Wypełniasz formularz. Zajmie Ci to 2 minuty.",
      "Robimy bezpłatny audyt sklepu i wysyłamy Ci wynik.",
      "Rozmawiamy o planie i cenie.",
      "Startujemy. Co miesiąc dostajesz raport.",
    ],
  },
  form: {
    h2: "Zamów bezpłatny audyt sklepu internetowego",
    body: "Podaj adres sklepu. Odezwiemy się w ciągu 24 godzin.",
  },
  faq: [
    { q: "Ile kosztuje pozycjonowanie sklepu internetowego?", a: "Audyt na start jest bezpłatny. Potem pozycjonowanie sklepu w BoostNow kosztuje od 800 zł netto miesięcznie i obejmuje Google oraz ChatGPT. Dokładną cenę podajemy po audycie, bo zależy od liczby produktów i konkurencji." },
    { q: "Od czego zacząć pozycjonowanie sklepu internetowego?", a: "Od kategorii: własny tytuł, opis i odpowiedzi na pytania klientów. Potem własne opisy produktów i dane produktu w kodzie. Na końcu filtry i szybkość sklepu na telefonie." },
    { q: "Czy możecie zagwarantować TOP 1 w Google?", a: "Nie. Nikt nie może zagwarantować miejsca w Google ani w ChatGPT. Pokazujemy wyniki z Google Search Console i Google Analytics, z datami, oraz to, co zmieniliśmy." },
    { q: "Czy pracujecie ze sklepami na WooCommerce, Shoper, PrestaShop i IdoSell?", a: "Tak. Pozycjonowanie opiera się na treści, danych produktu i ustawieniach adresów, które da się poprawić na każdej z tych platform. Szczegóły sprawdzamy w audycie." },
    { q: "Czy SEO zastąpi reklamy Google Ads w sklepie?", a: "Zwykle nie od razu. Wyniki z pozycjonowania rosną wolniej niż z reklam, więc przez pewien czas warto prowadzić oba kanały. Decyzję podejmujemy razem po audycie." },
    { q: "Czy pozycjonowanie obejmuje też ChatGPT?", a: "Tak. Ta sama praca nad treścią i danymi sklepu poprawia szansę, że asystenci AI znają sklep i mogą go polecić. Co miesiąc sprawdzamy, czy wymieniają Twój sklep." },
    { q: "Czy pracujecie ze sklepami spoza Olsztyna?", a: "Tak. Siedziba BoostNow jest w Dobrym Mieście, 20 km od Olsztyna, a sklepy z całej Polski obsługujemy zdalnie." },
  ],
  links: [
    { href: "/blog/seo-dla-sklepu-internetowego", label: "Poradnik: SEO dla sklepu internetowego" },
    { href: "/audyt-ai-dla-sklepu", label: "Bezpłatny audyt sklepu pod AI" },
    { href: "/pozycjonowanie-geo", label: "Pozycjonowanie w AI (GEO)" },
    { href: "/blog/chatgpt-nie-widzi-sklepu", label: "ChatGPT nie widzi mojego sklepu?" },
  ],
  offer: { name: "Pozycjonowanie sklepu internetowego", minPrice: 800 },
};

export const LOCAL_OFFERS: LocalOffer[] = [STRONY_OLSZTYN, STRONY_DOBRE_MIASTO, AI_OLSZTYN];
