/**
 * Copy for /dobre-miasto: local offer page for firms from Dobre Miasto.
 * BoostNow's registered office is in Dobre Miasto (see footer / NAP), so this
 * page owns "seo / pozycjonowanie Dobre Miasto". The article
 * /blog/strony-internetowe-dobre-miasto stays informational and links here.
 * Shared by the React page and its JSON-LD (server/page-meta.ts).
 * Title and meta come from the seo-powerful-title and meta-description skills
 * (see .seoagent/reviews/dobre-miasto.md).
 */
import type { BenefitsBlock, CtaBandCopy, PainBlock } from "./serviceBlocks";

export const DOBRE_MIASTO_PATH = "/dobre-miasto";

export const DOBRE_MIASTO_SEO = {
  title: "Pozycjonowanie Dobre Miasto: niech klient Cię znajdzie",
  description:
    "Agencja SEO z Dobrego Miasta. Sprawdź za 0 zł, czy klient znajdzie Twoją firmę w Google i ChatGPT. Potem od 800 zł netto/mies.",
  canonical: "https://boostnow.pl" + DOBRE_MIASTO_PATH,
};

export const DOBRE_MIASTO_HERO = {
  eyebrow: "Agencja SEO i GEO · Dobre Miasto",
  h1: "Pozycjonowanie firm z Dobrego Miasta: niech klient znajdzie Ciebie, nie konkurenta",
  lead: "Klient szuka fachowca z Dobrego Miasta w Google, w Mapach albo pyta ChatGPT. Dostaje kilka nazw i dzwoni pod jedną z nich. Czy Twoja firma jest wśród nich?",
  price: "Start: bezpłatny audyt. Potem od 800 zł netto miesięcznie.",
  cta: "Sprawdź, co widzi mój klient (0 zł)",
};

export const DOBRE_MIASTO_ANSWER =
  "BoostNow ma siedzibę w Dobrym Mieście, 20 km od Olsztyna. Pozycjonujemy firmy z Dobrego Miasta i okolic w Google, w Mapach Google oraz w odpowiedziach ChatGPT, Gemini i Perplexity. Zaczynamy od bezpłatnego audytu, potem pozycjonowanie kosztuje od 800 zł netto miesięcznie. Nikt nie może zagwarantować miejsca w Google, dlatego co miesiąc pokazujemy pozycje i polecenia w AI.";

export const DOBRE_MIASTO_PAIN: PainBlock = {
  h2: "Dlaczego klient z Dobrego Miasta dzwoni do kogoś innego?",
  intro: "Mała firma często traci zapytania nie dlatego, że robi złą robotę, ale dlatego, że klient jej nie widzi. Oto cztery powody.",
  items: [
    { title: "Nie ma Cię tam, gdzie klient patrzy", body: "Klient wpisuje w Google lub w Mapy usługę i „Dobre Miasto”. Jeśli wizytówka jest niekompletna, a strona nie mówi, co robisz i za ile, wybierze firmę, którą widzi." },
    { title: "Klient pyta AI, a Ty nie wiesz, co odpowiada", body: "Z narzędzi AI korzystało w 2026 roku 39,8% osób w Polsce, ale używało ich tylko 17,8% firm (GUS, dane dla kraju). Klienci są więc dalej niż większość firm, które chcą do nich dotrzeć." },
    { title: "Nie masz czasu na marketing", body: "W województwie 96,9% firm zatrudnia do 9 osób (GUS, 30.06.2026). Zwykle nie ma kto zajmować się wizytówką, opiniami i treścią strony." },
    { title: "Nie wiesz, co dziś widzi klient", body: "Łatwo nie zajrzeć, co Google, Mapy i ChatGPT pokazują o Twojej firmie. Bez tego nie wiadomo, co poprawić najpierw." },
  ],
  note: "Dane GUS dotyczą całego kraju lub województwa, nie samego Dobrego Miasta. Nie mówią, ile osób szuka dziś lokalnych usług w AI.",
  bridge: "Zaczynamy od tego ostatniego punktu: sprawdzamy, co widzi Twój klient. To bezpłatne.",
};

export const DOBRE_MIASTO_SERVICES = {
  h2: "Jak to naprawiamy? Co robimy dla firm z Dobrego Miasta",
  items: [
    { title: "Jesteś w Google na frazy Twoich klientów", body: "Pozycjonujemy frazy, które klienci naprawdę wpisują: usługa plus Dobre Miasto, a gdy trzeba, także Olsztyn i okoliczne gminy." },
    { title: "Wizytówka w Mapach Google w komplecie", body: "Kompletna wizytówka, opinie i te same dane firmy (nazwa, adres, telefon) na stronie i w katalogach, żeby klient i Google widzieli to samo." },
    { title: "ChatGPT i Gemini mają z czego Cię polecić", body: "Treści i wzmianki, z których asystenci AI biorą odpowiedź na pytanie „kogo polecasz w Dobrym Mieście”." },
    { title: "Strona, która odpowiada, zanim klient zapyta", body: "Dla firm bez dobrej strony: usługi, ceny, dojazd i opinie w jednym miejscu. Wcześniej sprawdzisz sam, czego brakuje." },
  ],
};

export const DOBRE_MIASTO_BENEFITS: BenefitsBlock = {
  h2: "Co dostajesz, pracując z BoostNow?",
  items: [
    { title: "Wiesz, co widzi klient", body: "Bezpłatny audyt: sprawdzamy Google, Mapy i ChatGPT i dostajesz listę rzeczy do poprawy. Wdrożysz je sam albo z nami." },
    { title: "Znasz cenę, zanim zdecydujesz", body: "Od 800 zł netto miesięcznie. Dokładną kwotę podajemy po audycie, a nie po kilku spotkaniach." },
    { title: "Raport co miesiąc", body: "Pozycje w Google i w Mapach oraz to, czy ChatGPT, Gemini i Perplexity wymieniają Twoją firmę. Widzisz, za co płacisz." },
    { title: "Bez długich umów", body: "Nie wiążemy klientów długimi umowami. Zostajesz, jeśli raport Ci się podoba." },
    { title: "Agencja z Dobrego Miasta", body: "Siedziba BoostNow: ul. Marii Konopnickiej 11, 20 km od Olsztyna. Znamy lokalny rynek, bo tu pracujemy." },
    { title: "Uczciwie o wynikach", body: "Nikt nie może zagwarantować miejsca w Google ani w ChatGPT, więc tego nie obiecujemy. Pokazujemy za to pomiar." },
  ],
};

export const DOBRE_MIASTO_CTA: CtaBandCopy = {
  h2: "Zobacz, co klient znajduje o Twojej firmie",
  body: "Bezpłatny audyt: Google, Mapy i ChatGPT. Odpowiadamy w ciągu 24 godzin, a do niczego się nie zobowiązujesz.",
  cta: "Zamów bezpłatny audyt",
};

export const DOBRE_MIASTO_CTA2: CtaBandCopy = {
  h2: "Chcesz być wśród firm, które klient widzi?",
  body: "Zacznij od bezpłatnego audytu. Potem decydujesz, czy chcesz iść dalej.",
  cta: "Zamów bezpłatny audyt",
};

export const DOBRE_MIASTO_CHECK = {
  h2: "Jak sprawdzić w 10 minut, czy klient znajdzie Twoją firmę?",
  intro: "Zrób to w oknie prywatnym przeglądarki, na telefonie.",
  steps: [
    "Wpisz w Google usługę i „Dobre Miasto”, np. nazwę swojej branży. Zobacz, czy jesteś na pierwszym ekranie.",
    "Otwórz Mapy Google i szukaj tak samo. Sprawdź, czy wizytówka ma poprawny adres, godziny i opinie.",
    "Zapytaj ChatGPT lub Gemini, kogo polecają w Dobrym Mieście w Twojej branży. Zapisz, kto się pojawia.",
  ],
  more: { href: "/blog/strony-internetowe-dobre-miasto", label: "Pełny test i 5 pytań do wykonawcy strony →" },
};

export const DOBRE_MIASTO_LOCAL_TEST = {
  h2: "Kto jest w Mapach Google w Dobrym Mieście?",
  body: [
    "29.12.2026 wpisaliśmy w Mapy Google frazę „agencja marketingowa Dobre Miasto”. W pierwszych 10 wynikach było 5 firm z Dobrego Miasta i okolic: my, agencja artystyczna, drukarnia, firma transportowa i producent słodyczy. Pozostałe 5 wyników to firmy z innych miejscowości.",
    "W tym teście żadna inna firma z Dobrego Miasta nie była agencją marketingową ani firmą SEO.",
  ],
  note: "Ograniczenia: jedno zapytanie, jeden dzień, pierwsza strona wyników, wyniki Map zmieniają się z miejsca, z którego pytasz. To obraz z dnia testu, nie stały ranking.",
};

export const DOBRE_MIASTO_MARKET = {
  h2: "Rynek lokalny w liczbach: ile firm działa w Dobrym Mieście i Olsztynie?",
  intro: "W gminie Dobre Miasto jest 1 535 firm zarejestrowanych w REGON, z czego 970 w samym mieście. W Olsztynie jest ich 26 367.",
  table: {
    head: ["Branża", "Gmina Dobre Miasto", "Olsztyn"],
    rows: [
      ["Budownictwo", "287", "2 717"],
      ["Handel i naprawa pojazdów", "230", "3 992"],
      ["Przemysł", "155", "1 663"],
      ["Obsługa nieruchomości", "144", "2 263"],
      ["Opieka zdrowotna i pomoc społeczna", "97", "2 440"],
      ["Wszystkie firmy", "1 535", "26 367"],
    ],
  },
  body: [
    "Większość to małe firmy. W całym województwie 96,9% podmiotów zatrudnia do 9 osób, więc zwykle nie mają własnego działu marketingu.",
    "Z GUS wiemy też, że w Polsce w 2026 roku własną stronę internetową miało 70,7% firm, a za reklamę w internecie płaciło 28,2%. AI wykorzystywało 17,8% firm, rok wcześniej 8,7%.",
  ],
  note: "Źródła: GUS, Urząd Statystyczny w Olsztynie, tablice REGON, stan na 31.12.2025 (publikacja z 31.03.2026); GUS, REGON II kwartał 2026 (30.09.2026), udział firm do 9 osób dla województwa; GUS, Społeczeństwo informacyjne w Polsce w 2026 r. (29.10.2026), dane dla kraju. REGON obejmuje też firmy z zawieszoną działalnością. Dane nie mówią, ile z tych firm szuka dziś wykonawcy usług SEO.",
};

export const DOBRE_MIASTO_MEASURE = {
  h2: "Jak sprawdzamy, czy AI poleca Twoją firmę?",
  body: [
    "Co miesiąc zadajemy ChatGPT, Gemini i Perplexity ten sam zestaw pytań Twoich klientów z Dobrego Miasta.",
    "Zapisujemy, czy AI poleca Twoją firmę i z jakich stron bierze konkurencję. Wynik dostajesz w raporcie razem z pozycjami w Google i w Mapach.",
  ],
};

export const DOBRE_MIASTO_CASE = {
  h2: "Czy pozycjonowanie dało wynik w regionie?",
  intro: "SU-2 Kiteboards to sklep ze sprzętem do kitesurfingu z Olsztyna. Konkuruje z markami, które mają dekady historii.",
  period: "W 120 dni z BoostNow sklep:",
  points: [
    "doszedł do TOP 1 i TOP 2 w Google na świecie na angielskie frazy zakupowe;",
    "pojawił się 4 razy w jednej odpowiedzi Przeglądu od AI Google;",
    "zaczął pojawiać się w odpowiedziach ChatGPT i Perplexity.",
  ],
  note: "To jeden sklep z innej branży niż większość firm lokalnych. Wynik zależy od konkurencji i nie jest obietnicą dla Twojej firmy.",
  more: { href: "/blog/case-study-caruma", label: "Case study B2B: Caruma, 151 795 wyświetleń w 90 dni →" },
};

export const DOBRE_MIASTO_PRICE = {
  h2: "Ile kosztuje pozycjonowanie w Dobrym Mieście?",
  start: "Bezpłatny audyt na start",
  monthly: "od 800 zł netto miesięcznie",
  body: "Cena zależy od branży, liczby usług i konkurencji w Google i w AI. Dokładną kwotę podajemy po audycie. Nie wiążemy klientów długimi umowami.",
  more: { href: "/blog/ile-kosztuje-pozycjonowanie", label: "Ile biorą agencje w Polsce: porównanie cenników →" },
};

export const DOBRE_MIASTO_AREA = {
  h2: "Gdzie jeszcze działamy?",
  body: "Dobre Miasto, Olsztyn i gminy wokół. Firmy z innych miast obsługujemy zdalnie.",
  links: [
    { href: "/strony-internetowe-dobre-miasto", label: "Strony internetowe w Dobrym Mieście od 1000 zł netto" },
    { href: "/olsztyn", label: "Pozycjonowanie w Olsztynie" },
    { href: "/blog/pozycjonowanie-jonkowo", label: "Pozycjonowanie w Jonkowie" },
    { href: "/blog/pozycjonowanie-biskupiec-lidzbark-warminski", label: "Pozycjonowanie w Biskupcu i Lidzbarku Warmińskim" },
    { href: "/blog/strony-internetowe-dobre-miasto", label: "Strony internetowe w Dobrym Mieście: test na 10 minut" },
  ],
};

export const DOBRE_MIASTO_STEPS = {
  h2: "Jak zacząć?",
  steps: [
    "Wypełniasz formularz. Zajmie Ci to 2 minuty.",
    "Robimy bezpłatny audyt: Google, Mapy i ChatGPT.",
    "Rozmawiamy o planie i cenie.",
    "Startujemy. Co miesiąc dostajesz raport.",
  ],
};

export const DOBRE_MIASTO_FORM = {
  h2: "Zamów bezpłatny audyt dla firmy z Dobrego Miasta",
  body: "Podaj adres strony. Sprawdzimy, czy Google, Mapy i ChatGPT polecają Twoją firmę, i odezwiemy się w ciągu 24 godzin.",
};

export const DOBRE_MIASTO_FAQ = [
  {
    q: "Ile kosztuje pozycjonowanie w Dobrym Mieście?",
    a: "W BoostNow zaczynasz od bezpłatnego audytu. Pozycjonowanie kosztuje od 800 zł netto miesięcznie i obejmuje Google, Mapy oraz widoczność w ChatGPT. Dokładną cenę podajemy po audycie.",
  },
  {
    q: "Czy jesteście firmą z Dobrego Miasta?",
    a: "Tak. Siedziba BoostNow mieści się przy ul. Marii Konopnickiej 11 w Dobrym Mieście, 20 km od Olsztyna. Obsługujemy też Olsztyn i gminy wokół oraz firmy z całej Polski zdalnie.",
  },
  {
    q: "Czy w małym mieście pozycjonowanie ma sens?",
    a: "Często tak, bo klient wpisuje usługę i nazwę miejscowości, a lokalnych firm w wynikach jest mniej niż w dużym mieście. Przed startem sprawdzamy w audycie, ile osób szuka Twojej usługi i kto już jest w wynikach, i mówimy wprost, gdy popyt jest za mały.",
  },
  {
    q: "Kiedy zobaczę efekty?",
    a: "Z naszych wdrożeń: pierwsze cytowania w Perplexity pojawiają się po około 30 dniach, w Przeglądzie od AI Google zwykle po 60–90 dniach. Sklep SU-2 Kiteboards z Olsztyna doszedł do TOP 1 w Google w 120 dni.",
  },
  {
    q: "Co jeśli po audycie nie będę chciał kontynuować?",
    a: "Audyt jest bezpłatny i do niczego nie zobowiązuje. Dostajesz wynik i listę rzeczy do poprawy, które możesz wdrożyć sam albo z nami. Długich umów nie ma.",
  },
  {
    q: "Czy gwarantujecie pierwsze miejsce w Google?",
    a: "Nie. Nikt nie może zagwarantować miejsca w Google ani polecenia w ChatGPT. Pokazujemy za to co miesiąc pozycje, polecenia w AI i ruch na stronie.",
  },
];
