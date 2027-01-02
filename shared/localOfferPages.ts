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
  offer: { name: string; minPrice?: number; oneTime?: boolean; net?: boolean };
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
  /** Optional "how to choose a provider" block (used on the Barczewo page; text kept from the old article). */
  criteria?: { h2: string; intro: string; items: { title: string; body: string }[]; note?: string };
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
    price: "Strona firmowa od 1000 zł netto, gotowa od 5 dni roboczych. Start: bezpłatna rozmowa.",
    cta: "Umów bezpłatną rozmowę o stronie",
  },
  answer:
    "BoostNow tworzy strony internetowe dla firm z Olsztyna i okolic. Strona firmowa kosztuje od 1000 zł netto i jest gotowa od 5 dni roboczych. Strony od początku przygotowujemy pod Google, Mapy Google i odpowiedzi ChatGPT: z krótką odpowiedzią na pytania klientów, cennikiem, danymi firmy i opiniami. Najpierw bezpłatna rozmowa, potem wycena z ceną i terminem, a pracę zaczynamy dopiero po Twojej zgodzie. Cena od 1000 zł netto to sama praca nad stroną: domena, hosting, certyfikat SSL i kopie zapasowe nie są w cenie. Cena zależy od liczby podstron i funkcji. Mieścimy się w Dobrym Mieście, przy ul. Marii Konopnickiej 11, 20 km od Olsztyna. Nikt nie może zagwarantować miejsca w Google, dlatego sama strona to dobry start, a pozycjonowanie to osobna decyzja.",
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
      { title: "Jasna cena startowa", body: "Strona firmowa od 1000 zł netto. Dokładną cenę podajemy po bezpłatnej rozmowie, bo zależy od liczby podstron i funkcji." },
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
  portfolio: {
    h2: "Jakie strony zrobiliśmy dla firm z okolic Olsztyna?",
    intro: "Dwie strony lokalnych firm z Dobrego Miasta (20 km od Olsztyna), które zrobiliśmy. Możesz je otworzyć i sprawdzić sam.",
    items: [
      { name: "Biuro rachunkowe Anna Uszler", href: "https://www.annaubiuro.pl/", desc: "Księgowość dla przedsiębiorców z Dobrego Miasta, Olsztyna i okolic." },
      { name: "Kwiaciarnia Rose", href: "https://kwiaciarniarose.pl/", desc: "Rodzinna kwiaciarnia przy ul. Warszawskiej 11, od 1983 roku." },
    ],
  },
  criteria: {
    h2: "Jak wybrać wykonawcę strony w Olsztynie? 6 pytań przed podpisaniem umowy",
    intro: "Te pytania zadaj każdemu wykonawcy, także nam. Odpowiedzi na nie często kosztują później więcej niż sama strona.",
    items: [
      { title: "1. Na kogo będzie zarejestrowana domena?", body: "Domena to adres strony. Powinna być na Twoją firmę, żebyś mógł ją zabrać, gdy zmienisz wykonawcę." },
      { title: "2. Na czyje konto jest hosting?", body: "Hosting to serwer, na którym stoi strona. Poproś o dane dostępowe albo o konto założone na Twoją firmę." },
      { title: "3. Czy w cenie jest certyfikat SSL?", body: "SSL to kłódka przy adresie strony. Bez niej przeglądarka pisze, że strona jest niezabezpieczona, a klienci uciekają." },
      { title: "4. Kto robi kopie zapasowe i jak często?", body: "Kopia pozwala przywrócić stronę po awarii albo ataku. Zapytaj, gdzie ją trzymają i jak szybko ją odtworzą." },
      { title: "5. Ile kosztuje strona po starcie?", body: "Zapytaj o miesięczną opłatę za utrzymanie, aktualizacje i pomoc. Porównuj cenę za cały rok, nie tylko za wykonanie." },
      { title: "6. Ile trwa wykonanie i kiedy płacisz?", body: "Poproś o termin i cenę na piśmie, przed startem prac. Unikaj wykonawcy, który nie podaje żadnej kwoty do rozmowy." },
    ],
    note: "To lista pytań, nie opis cudzych ofert. W BoostNow cena od 1000 zł netto to sama praca nad stroną: domena, hosting, SSL i kopie zapasowe nie są w cenie. Pozostałe warunki ustalamy w wycenie, przed startem prac.",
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
    start: "Strona firmowa, gotowa od 5 dni roboczych",
    monthly: "od 1000 zł netto",
    body: "Cena od 1000 zł netto obejmuje samą pracę nad stroną (robociznę). Domena, hosting, certyfikat SSL i kopie zapasowe nie są w cenie. Ostateczna cena zależy od liczby podstron, sklepu lub rezerwacji online i od tego, czy potrzebujesz tekstów. Po bezpłatnej rozmowie dostajesz wycenę z zakresem prac. Dla porównania: w 8 publicznych cennikach z regionu (29.12.2026) strony wizytówkowe zaczynały się od około 900 do 1500 zł, a sklepy od około 4000 zł. To ceny ofertowe i różny zakres, więc tylko orientacja.",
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
    { q: "Ile kosztuje strona internetowa w Olsztynie?", a: "Strony firmowe w BoostNow kosztują od 1000 zł netto. To cena samej pracy nad stroną: domena, hosting, certyfikat SSL i kopie zapasowe nie są w cenie. Dokładną cenę ustalamy po bezpłatnej rozmowie, bo zależy od liczby podstron i funkcji. W 8 publicznych cennikach z regionu (29.12.2026) strony wizytówkowe zaczynały się od około 900 do 1500 zł, a sklepy od około 4000 zł. To ceny ofertowe i różny zakres." },
    { q: "Ile trwa zrobienie strony internetowej w Olsztynie?", a: "Strona firmowa w BoostNow jest gotowa od 5 dni roboczych. Dokładny termin podajemy w wycenie, przed startem prac. Zależy od liczby podstron i od tego, kiedy dostaniemy od Ciebie materiały, na przykład zdjęcia i teksty." },
    { q: "Czy w cenie 1000 zł netto jest domena, hosting, SSL i kopie zapasowe?", a: "Nie. Cena od 1000 zł netto to sama praca nad stroną. Domena, hosting, certyfikat SSL i kopie zapasowe nie są w cenie. Zasady ich zakupu i utrzymania ustalamy w wycenie, przed startem prac." },
    { q: "Na co uważać, wybierając wykonawcę strony w Olsztynie?", a: "Zapytaj, na kogo będą zarejestrowane domena i hosting, czy w cenie jest certyfikat SSL (kłódka przy adresie), kto robi kopie zapasowe i ile kosztuje utrzymanie po starcie. Poproś o cenę i termin na piśmie przed startem prac." },
    { q: "Czy strona od BoostNow będzie widoczna w Google?", a: "Przygotowujemy ją pod Google, Mapy i AI, ale nikt nie może zagwarantować miejsca w wynikach. Widoczność w czasie to osobna usługa, czyli pozycjonowanie." },
    { q: "Gdzie mieści się BoostNow i czy pracujecie z firmami spoza Olsztyna?", a: "Mieścimy się w Dobrym Mieście, przy ul. Marii Konopnickiej 11, 20 km od Olsztyna. Spotkasz się z nami na miejscu albo online. Firmy z innych miast obsługujemy zdalnie." },
    { q: "Czy dostanę wycenę, zanim zacznie się praca?", a: "Tak. Po bezpłatnej rozmowie dostajesz wycenę z zakresem prac. Projektujemy i uruchamiamy stronę dopiero po Twojej akceptacji." },
    { q: "Czy potrzebuję strony, skoro mam profil w mediach społecznościowych?", a: "Własną stronę ma 70,7% firm w Polsce, a z mediów społecznościowych korzysta 48,6% (GUS, 2026). Strona to jedyne miejsce, nad którym masz pełną kontrolę, i z niej korzystają Google oraz asystenci AI." },
  ],
  links: [
    { href: "/olsztyn", label: "Pozycjonowanie w Olsztynie" },
    { href: "/pozycjonowanie-w-ai-olsztyn", label: "Pozycjonowanie w AI w Olsztynie" },
    { href: "/dobre-miasto", label: "SEO w Dobrym Mieście" },
    { href: "/strony-internetowe-dobre-miasto", label: "Strony internetowe w Dobrym Mieście" },
  ],
  priceLead: "Strona firmowa od 1000 zł netto. To cena samej pracy nad stroną: domena, hosting, certyfikat SSL i kopie zapasowe nie są w cenie. Najpierw bezpłatna rozmowa, potem wycena.",
  offer: { name: "Strona internetowa dla firmy z Olsztyna", minPrice: 1000, oneTime: true, net: true },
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
    title: "Strony internetowe Dobre Miasto: od 1000 zł, cena z góry",
    description: "Strony internetowe w Dobrym Mieście od 1000 zł, od 5 dni roboczych. Umów bezpłatną rozmowę, cenę poznasz przed startem.",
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
    "Strona firmowa w BoostNow kosztuje od 1000 zł netto i jest gotowa od 5 dni roboczych. Najpierw rozmawiamy za darmo. Potem dostajesz wycenę z ceną i terminem. Stronę zaczynamy robić dopiero po Twojej zgodzie. Mieścimy się w Dobrym Mieście, przy ul. Marii Konopnickiej 11, 20 km od Olsztyna. Dane Twojej firmy zapisujemy na stronie tak, żeby mogły je odczytać Google, Mapy Google i ChatGPT. Miejsca w wynikach nikt nie może obiecać, dlatego pozycjonowanie to osobna decyzja na później.",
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
      { title: "Od 1000 zł netto, a cenę poznasz przed startem", body: "Po darmowej rozmowie dostajesz wycenę z ceną i terminem." },
      { title: "Strona gotowa od 5 dni roboczych", body: "Dokładny termin podamy w wycenie, bo zależy od tego, ile ma być na stronie." },
      { title: "Nie musisz znać się na stronach", body: "Wystarczy krótka rozmowa o Twoich usługach i klientach. Projekt strony i jej publikację bierzemy na siebie." },
      { title: "Zaczynamy dopiero po Twojej zgodzie na cenę", body: "Dopóki się nie zgodzisz, nic nie robimy. Zasady poprawek wpisujemy do wyceny." },
      { title: "Jesteśmy z Dobrego Miasta", body: "Mieścimy się przy ul. Marii Konopnickiej 11. Niżej zobaczysz strony dwóch lokalnych firm, które zrobiliśmy." },
    ],
  },
  cta: {
    h2: "Porozmawiajmy o Twojej stronie. Rozmowa jest za darmo",
    body: "Odpiszemy w ciągu 24 godzin. Strona kosztuje od 1000 zł netto, a wycenę poznasz przed startem.",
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
    monthly: "od 1000 zł netto",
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
    { q: "Ile kosztuje strona internetowa w Dobrym Mieście?", a: "Strony firmowe w BoostNow kosztują od 1000 zł netto. Dokładną cenę podajemy po bezpłatnej rozmowie, bo zależy od liczby osobnych stron i od tego, co strona ma umieć. W 8 publicznych cennikach z regionu (29.12.2026) strona-wizytówka kosztowała od około 900 do 1500 zł, a sklep od około 4000 zł. To ceny z ofert, w różnym zakresie." },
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
  offer: { name: "Strona internetowa dla firmy z Dobrego Miasta", minPrice: 1000, oneTime: true, net: true },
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

const STEPS_AUDIT = [
  "Wypełniasz formularz. Zajmie Ci to 2 minuty.",
  "Robimy bezpłatny audyt i wysyłamy Ci wynik mailem.",
  "Rozmawiamy o tym, co poprawić najpierw.",
  "Ty decydujesz, czy wdrażamy poprawki sami, czy z nami.",
];

/**
 * /audyt-seo: one page for the free SEO + AI visibility audit (decision GM 1.01.2027:
 * "audyt SEO połączony z GEO"). Facts: Google Search Central "AI features and your website"
 * and "Do you need an SEO expert?" (opened 1.01.2027), own 568-store study, own Caruma case.
 * Proof of title/meta: .seoagent/reviews/audyt-seo.md
 */
export const AUDYT_SEO: LocalOffer = {
  id: "audyt-seo",
  path: "/audyt-seo",
  seo: {
    title: "Audyt SEO za 0 zł: co blokuje klientów z Google i ChatGPT",
    description: "Bezpłatny audyt SEO: sprawdzimy, co blokuje Twoją stronę w Google i ChatGPT. Dostaniesz listę poprawek.",
    canonical: "https://boostnow.pl/audyt-seo",
  },
  schemaName: "Bezpłatny audyt SEO i widoczności w AI",
  breadcrumb: "Audyt SEO",
  nationwide: true,
  hero: {
    eyebrow: "Audyt SEO · Google i ChatGPT",
    h1: "Audyt SEO: sprawdzimy, co blokuje Twoją stronę w Google i ChatGPT",
    lead: "Klient szuka Twojej usługi w Google albo pyta o nią ChatGPT. Sprawdzimy, czy trafia do Ciebie, i dostaniesz krótką listę poprawek od najważniejszej.",
    price: "Audyt jest bezpłatny i nie zobowiązuje do niczego.",
    cta: "Zamów bezpłatny audyt SEO",
  },
  answer:
    "Audyt SEO to sprawdzenie strony pod kątem tego, co ogranicza jej widoczność w Google, z listą poprawek ułożoną według ważności. Bezpłatny audyt BoostNow obejmuje też widoczność w ChatGPT, Gemini i Perplexity: zadajemy te same pytania, które zadaje Twój klient. Dostajesz krótką listę tego, co poprawić najpierw, a nie setki błędów z narzędzia. Nikt nie może zagwarantować miejsca w Google, więc audyt pokazuje to, co jest w Twoich rękach.",
  pain: {
    h2: "Dlaczego zwykły audyt SEO niczego nie zmienia?",
    intro: "Audyt ma sens, gdy po jego przeczytaniu wiesz, co zrobić w poniedziałek. Najczęściej tego brakuje z czterech powodów.",
    items: [
      { title: "Raport z narzędzia to nie plan", body: "Lista setek błędów bez kolejności nie mówi, co naprawić najpierw. My wybieramy te problemy, które najbardziej ograniczają widoczność, i ustawiamy je od najważniejszego." },
      { title: "Strona musi być w Google i móc pokazać fragment", body: "Google pisze, że żeby strona pojawiła się w jego odpowiedziach z AI, musi być zaindeksowana i mieć prawo pokazać fragment w wynikach. Google dodaje, że spełnienie tych warunków niczego nie gwarantuje. Audyt sprawdza te podstawy." },
      { title: "Nie ma specjalnych plików dla AI", body: "Google pisze, że nie trzeba tworzyć specjalnych plików ani znaczników pod AI, w tym llms.txt. Dlatego w audycie nie sprzedajemy dodatków, tylko sprawdzamy to, co naprawdę działa: dostęp, treść i dane firmy." },
      { title: "Roboty AI nie mają wstępu na stronę", body: "W naszym badaniu 568 polskich sklepów (29.12.2026) 21,5% odrzucało kodem serwera co najmniej jednego z sześciu robotów AI. Taką blokadę łatwo przeoczyć, bo dla klientów strona działa normalnie." },
    ],
    note: "Źródła: Google Search Central, „AI features and your website” (otwarte 1.01.2027). Badanie 568 sklepów to nasze dane z jednego dnia; dotyczy sklepów, nie wszystkich firm.",
    more: { href: "/blog/audyt-seo", label: "Poradnik: co musi zawierać audyt SEO →" },
    bridge: "W audycie sprawdzamy to wszystko i mówimy, co zrobić najpierw.",
  },
  services: {
    h2: "Co sprawdzamy w audycie SEO i GEO?",
    items: [
      { title: "Czy Google widzi Twoją stronę", body: "Sprawdzamy, czy strona jest w Google i czy żadne ustawienie nie blokuje robotów, także robotów AI." },
      { title: "Tytuły, opisy i nagłówki", body: "To pierwsze, co klient widzi w wynikach. Sprawdzamy, czy mówią, co robisz, i czy nie powtarzają się na wielu stronach." },
      { title: "Treść i pytania klientów", body: "Sprawdzamy, czy strona odpowiada na to, o co pytają klienci: co robisz, dla kogo, gdzie i za ile." },
      { title: "Szybkość i telefon", body: "Większość klientów lokalnych sprawdza firmę na telefonie, więc sprawdzamy, jak strona ładuje się i wygląda na małym ekranie." },
      { title: "Linki i dane firmy", body: "Linki wewnętrzne, wzmianki o firmie i to, czy nazwa, adres i telefon są takie same na stronie i w sieci." },
      { title: "Widoczność w ChatGPT, Gemini i Perplexity", body: "Zadajemy asystentom pytania Twoich klientów i zapisujemy z datą, czy wymieniają Twoją firmę i kogo polecają zamiast niej." },
    ],
  },
  benefits: {
    h2: "Co dostajesz po audycie?",
    items: [
      { title: "Lista poprawek od najważniejszej", body: "Krótka lista z kolejnością, a nie raport na 150 stron." },
      { title: "Wynik prostym językiem", body: "Piszemy tak, żeby właściciel firmy zrozumiał go bez wiedzy o stronach i marketingu." },
      { title: "Bez zobowiązań", body: "Audyt jest bezpłatny. Poprawki możesz wdrożyć sam, ze swoim wykonawcą albo z nami." },
      { title: "Odpowiedź w 24 godziny", body: "Odzywamy się w ciągu doby od zgłoszenia, a wynik wysyłamy mailem." },
      { title: "Google i ChatGPT w jednym audycie", body: "Nie musisz zamawiać osobno audytu SEO i sprawdzenia widoczności w AI." },
      { title: "Uczciwie o efekcie", body: "Nie obiecujemy miejsca w Google ani w ChatGPT. Mówimy, co jest w Twoich rękach i co to może dać." },
    ],
  },
  proof: {
    h2: "Jakie wyniki dały poprawki z audytu firmie Caruma?",
    name: "Caruma (cyfrowe paszporty produktów, B2B)",
    period: "90 dni",
    points: [
      "cytowania w Przeglądzie od AI Google obok KPMG i Komisji Europejskiej",
      "41 sesji z Gemini i 9 z Perplexity (Google Analytics 4)",
      "151 795 wyświetleń w Google (wcześniej 1 209 w 90 dni)",
    ],
    link: { href: "/blog/case-study-caruma", label: "Pełne case study z danymi z Search Console →" },
  },
  cta: {
    h2: "Dowiedz się, co blokuje Twoją stronę",
    body: "Bezpłatny audyt SEO i widoczności w AI. Odpowiadamy w ciągu 24 godzin.",
    cta: "Zamów bezpłatny audyt SEO",
  },
  cta2: {
    h2: "Zacznij od listy poprawek",
    body: "Podaj adres strony. Wynik dostaniesz mailem.",
    cta: "Zamów bezpłatny audyt SEO",
  },
  price: {
    h2: "Ile kosztuje audyt SEO?",
    start: "Bezpłatny audyt SEO",
    monthly: "0 zł",
    body: "Audyt jest bezpłatny i do niczego nie zobowiązuje. Jeśli po audycie zechcesz, żebyśmy wdrożyli poprawki, pozycjonowanie w BoostNow kosztuje od 800 zł netto miesięcznie i obejmuje Google oraz ChatGPT. Dokładną cenę podajemy po audycie.",
    more: { href: "/pozycjonowanie-stron", label: "Pozycjonowanie stron: co obejmuje i ile kosztuje →" },
  },
  steps: { h2: "Jak zamówić audyt?", steps: STEPS_AUDIT },
  form: {
    h2: "Zamów bezpłatny audyt SEO",
    body: "Podaj adres strony. Odezwiemy się w ciągu 24 godzin.",
  },
  faq: [
    { q: "Ile kosztuje audyt SEO w BoostNow?", a: "Nic. Audyt na start jest bezpłatny i do niczego nie zobowiązuje. Wynik wysyłamy mailem, a o dalszych krokach rozmawiamy dopiero, jeśli Cię to interesuje." },
    { q: "Co dostanę po audycie SEO?", a: "Krótką listę poprawek ułożoną od najważniejszej, napisaną prostym językiem. Dostajesz też wynik testu, czy ChatGPT, Gemini i Perplexity wymieniają Twoją firmę." },
    { q: "Czy audyt obejmuje ChatGPT i Google AI?", a: "Tak. Poza klasycznym SEO sprawdzamy, czy asystenci AI znają Twoją firmę i czy roboty AI mają wstęp na stronę. Google pisze, że pod AI nie trzeba specjalnych plików ani znaczników, więc skupiamy się na dostępie, treści i danych firmy." },
    { q: "Czy muszę zamówić pozycjonowanie po audycie?", a: "Nie. Poprawki możesz wdrożyć sam albo z własnym wykonawcą. Pozycjonowanie to osobna decyzja, od 800 zł netto miesięcznie." },
    { q: "Czy po audycie możecie zagwarantować TOP 1?", a: "Nie. Google pisze wprost, że nikt nie może zagwarantować pierwszego miejsca, i radzi szukać kogoś innego, gdy ktoś to obiecuje. Mówimy, co jest w Twoich rękach i jak to zmierzyć." },
    { q: "Czym audyt SEO różni się od audytu sklepu pod AI?", a: "Audyt SEO jest dla każdej strony firmowej. Audyt sklepu pod AI jest przygotowany dla sklepów internetowych i sprawdza m.in. dane produktów." },
  ],
  links: [
    { href: "/blog/audyt-seo", label: "Poradnik: co musi zawierać audyt SEO" },
    { href: "/audyt-ai-dla-sklepu", label: "Bezpłatny audyt sklepu pod AI" },
    { href: "/pozycjonowanie-stron", label: "Pozycjonowanie stron" },
    { href: "/pozycjonowanie-geo", label: "Pozycjonowanie w AI (GEO)" },
  ],
  offer: { name: "Audyt SEO i widoczności w AI", minPrice: 0, oneTime: true },
};

/**
 * /tworzenie-stron-internetowych: national website-building offer (Olsztyn and Dobre Miasto have own pages).
 * Facts reused from the local pages: 464-site study (scope stated), GUS 2026, price from 1000 PLN, from 5 working days.
 * Proof of title/meta: .seoagent/reviews/tworzenie-stron-internetowych.md
 */
export const TWORZENIE_STRON: LocalOffer = {
  id: "tworzenie-stron",
  path: "/tworzenie-stron-internetowych",
  seo: {
    title: "Tworzenie stron internetowych od 1000 zł: cena przed startem",
    description: "Tworzenie stron internetowych: strona firmowa od 1000 zł, gotowa od 5 dni roboczych. Wycena z zakresem prac przed startem.",
    canonical: "https://boostnow.pl/tworzenie-stron-internetowych",
  },
  schemaName: "Tworzenie stron internetowych dla firm",
  breadcrumb: "Tworzenie stron internetowych",
  nationwide: true,
  hero: {
    eyebrow: "Tworzenie stron internetowych · dla firm z całej Polski",
    h1: "Tworzenie stron internetowych: strona, na której klient od razu znajdzie cenę i kontakt",
    lead: "Klient szuka usługi i otwiera kilka stron. Zostaje na tej, która mówi, co robisz, ile to kosztuje i jak się skontaktować. Zrobimy taką stronę dla Twojej firmy.",
    price: "Strona firmowa od 1000 zł netto, gotowa od 5 dni roboczych. Start: bezpłatna rozmowa.",
    cta: "Umów bezpłatną rozmowę o stronie",
  },
  answer:
    "BoostNow tworzy strony internetowe dla firm z całej Polski. Strona firmowa kosztuje od 1000 zł netto i jest gotowa od 5 dni roboczych. Najpierw rozmawiamy za darmo, potem dostajesz wycenę z zakresem prac i terminem, a pracę zaczynamy dopiero po Twojej zgodzie. Strona od początku jest przygotowana pod Google, Mapy Google i odpowiedzi ChatGPT: z krótką odpowiedzią na pytania klientów, cennikiem i danymi firmy. Nikt nie może zagwarantować miejsca w Google, więc sama strona to dobry start, a pozycjonowanie to osobna decyzja.",
  pain: {
    h2: "Co sprawia, że klient wychodzi ze strony firmy?",
    intro: "Sprawdziliśmy 464 strony firm z Olsztyna i powiatu (29.12.2026). Odpowiedziało 328 stron i tylko od nich liczymy odsetki. W tej próbie:",
    items: [
      { title: "60,7% stron nie pokazuje ceny", body: "Klient, który nie widzi ceny, musi zadzwonić albo napisać, żeby dowiedzieć się podstaw. Strona z ceną odpowiada na to pytanie od razu." },
      { title: "51,2% nie ma przycisku „zadzwoń”", body: "Na telefonie klient musi przepisywać numer. Przycisk dzwoni jednym dotknięciem." },
      { title: "92,4% nie ma zapisu online", body: "Klient, który szuka po godzinach, nie ma jak się umówić. Ten wynik jest mniej pewny niż pozostałe (opis w badaniu)." },
      { title: "57,3% nie ma danych firmy w kodzie strony", body: "Z tych danych korzystają Google i asystenci AI, kiedy mają powiedzieć, czym zajmuje się firma." },
    ],
    note: "To jedna próba z jednego dnia, firmy z regionu Olsztyna, adresy z OpenStreetMap, wynik robi automat. Brak ceny na stronie nie znaczy, że firma jej nie podaje: może robić to przez telefon.",
    more: { href: "/olsztyn", label: "Pełne badanie, metoda i ograniczenia →" },
    bridge: "Każdą z tych luk zamykamy w stronie od BoostNow.",
  },
  services: STRONY_OLSZTYN.services,
  benefits: {
    h2: "Co dostajesz, zamawiając stronę w BoostNow?",
    items: [
      { title: "Jasna cena startowa", body: "Strona firmowa od 1000 zł netto. Dokładną cenę podajemy po bezpłatnej rozmowie, bo zależy od liczby podstron i funkcji." },
      { title: "Wycena z zakresem prac przed startem", body: "Najpierw rozmowa, potem wycena z ceną i terminem. Projektujemy i uruchamiamy stronę dopiero po Twojej akceptacji." },
      { title: "Strona gotowa od 5 dni roboczych", body: "Dokładny termin podajemy w wycenie, bo zależy od tego, ile ma być na stronie i kiedy dostaniemy od Ciebie materiały." },
      { title: "Strona gotowa pod Google, Mapy i AI", body: "Nie musisz dopłacać za to, żeby wyszukiwarki i asystenci AI rozumieli, czym się zajmujesz." },
      { title: "Odpowiedź w 24 godziny", body: "Odzywamy się w ciągu doby od zgłoszenia, a pierwsza rozmowa jest bezpłatna." },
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
  portfolio: STRONY_DOBRE_MIASTO.portfolio && {
    h2: "Jakie strony zrobiliśmy dla firm?",
    intro: "Dwie strony firm, które zrobiliśmy.",
    items: STRONY_DOBRE_MIASTO.portfolio.items,
  },
  priceLead: "Strona firmowa od 1000 zł netto. Najpierw bezpłatna rozmowa, potem wycena.",
  price: {
    h2: "Ile kosztuje tworzenie strony internetowej?",
    start: "Strona firmowa",
    monthly: "od 1000 zł netto",
    body: "Ostateczna cena zależy od liczby podstron, sklepu lub rezerwacji online i od tego, czy potrzebujesz tekstów. Po bezpłatnej rozmowie dostajesz wycenę z zakresem prac i terminem.",
    more: { href: "/blog/ile-kosztuje-strona-internetowa", label: "Ile kosztuje strona internetowa: cennik i ukryte koszty →" },
  },
  steps: {
    h2: "Jak zacząć?",
    steps: [
      "Wypełniasz formularz. Zajmie Ci to 2 minuty.",
      "Rozmawiamy o firmie, klientach i tym, co strona ma robić.",
      "Dostajesz wycenę z zakresem prac i terminem.",
      "Po akceptacji projektujemy i uruchamiamy stronę.",
    ],
  },
  form: {
    h2: "Umów bezpłatną rozmowę o stronie dla firmy",
    body: "Podaj adres obecnej strony lub nazwę firmy. Odezwiemy się w ciągu 24 godzin.",
  },
  faq: [
    { q: "Ile kosztuje tworzenie stron internetowych w BoostNow?", a: "Strony firmowe kosztują od 1000 zł netto. Dokładną cenę ustalamy po bezpłatnej rozmowie, bo zależy od liczby podstron i funkcji. Wycenę z zakresem prac dostajesz przed startem." },
    { q: "Ile trwa zrobienie strony internetowej?", a: "Strona firmowa jest gotowa od 5 dni roboczych. Dokładny termin podajemy w wycenie. Zależy od liczby podstron i od tego, kiedy dostaniemy od Ciebie materiały, na przykład zdjęcia." },
    { q: "Czy strona od BoostNow będzie widoczna w Google?", a: "Przygotowujemy ją pod Google, Mapy i AI, ale nikt nie może zagwarantować miejsca w wynikach. Widoczność w czasie to osobna usługa, czyli pozycjonowanie." },
    { q: "Czy pracujecie z firmami spoza Olsztyna?", a: "Tak. Siedziba BoostNow jest w Dobrym Mieście, 20 km od Olsztyna, a firmy z całej Polski obsługujemy zdalnie." },
    { q: "Czy dostanę wycenę, zanim zacznie się praca?", a: "Tak. Po bezpłatnej rozmowie dostajesz wycenę z zakresem prac. Projektujemy i uruchamiamy stronę dopiero po Twojej akceptacji." },
    { q: "Czy potrzebuję strony, skoro mam profil w mediach społecznościowych?", a: "Własną stronę ma 70,7% firm w Polsce, a z mediów społecznościowych korzysta 48,6% (GUS, 2026). Strona to jedyne miejsce, nad którym masz pełną kontrolę, i z niej korzystają Google oraz asystenci AI." },
  ],
  links: [
    { href: "/strony-internetowe-olsztyn", label: "Strony internetowe w Olsztynie" },
    { href: "/strony-internetowe-dobre-miasto", label: "Strony internetowe w Dobrym Mieście" },
    { href: "/pozycjonowanie-stron", label: "Pozycjonowanie stron" },
    { href: "/blog/ile-kosztuje-strona-internetowa", label: "Ile kosztuje strona internetowa" },
  ],
  offer: { name: "Strona internetowa dla firmy", minPrice: 1000, oneTime: true, net: true },
};

/**
 * /pozycjonowanie-stron: national SEO + GEO service page (price from 800 PLN).
 * Facts: Google Search Central "Do you need an SEO expert?" (opened 1.01.2027), own Caruma case,
 * own 568-store study. Proof of title/meta: .seoagent/reviews/pozycjonowanie-stron.md
 */
export const POZYCJONOWANIE_STRON: LocalOffer = {
  id: "pozycjonowanie-stron",
  path: "/pozycjonowanie-stron",
  seo: {
    title: "Pozycjonowanie stron: klienci z Google, audyt 0 zł",
    description: "Pozycjonowanie stron od 800 zł netto miesięcznie: Google i ChatGPT w jednej cenie. Audyt 0 zł, bez długich umów.",
    canonical: "https://boostnow.pl/pozycjonowanie-stron",
  },
  schemaName: "Pozycjonowanie stron internetowych (Google i ChatGPT)",
  breadcrumb: "Pozycjonowanie stron",
  nationwide: true,
  hero: {
    eyebrow: "Pozycjonowanie stron · Google i ChatGPT",
    h1: "Pozycjonowanie stron: żeby klient z Google trafił do Twojej firmy",
    lead: "Klient wpisuje w Google to, czego szuka, i otwiera pierwsze strony. Coraz częściej pyta też ChatGPT. Poprawimy Twoją stronę tak, żeby mogła się tam pokazać.",
    price: "Start: bezpłatny audyt. Potem od 800 zł netto miesięcznie.",
    cta: "Zamów bezpłatny audyt",
  },
  answer:
    "Pozycjonowanie stron (SEO) to praca nad tym, żeby Twoja strona pojawiała się w Google, gdy klient szuka usługi lub produktu, a coraz częściej także w odpowiedziach ChatGPT. BoostNow zaczyna od bezpłatnego audytu. Potem poprawiamy stronę, treści i dane firmy w sieci. Pozycjonowanie kosztuje od 800 zł netto miesięcznie i obejmuje Google oraz ChatGPT. Google pisze wprost, że nikt nie może zagwarantować pierwszego miejsca, dlatego co miesiąc pokazujemy, co zmieniliśmy i co się stało.",
  pain: {
    h2: "Dlaczego dobra strona nie ma klientów z Google?",
    intro: "Strona może być ładna i mieć dobrą ofertę, a klient i tak do niej nie trafia. Najczęstsze powody są cztery.",
    items: [
      { title: "Google jej nie widzi albo nie rozumie", body: "Google pisze, że strona musi być zaindeksowana i móc pokazać fragment w wynikach. Jeśli ustawienia strony na to nie pozwalają, klient jej nie znajdzie, choć ona istnieje." },
      { title: "Treść nie odpowiada na pytania klientów", body: "Strona opisuje firmę, a klient pyta o usługę, cenę i miejsce. Gdy nie ma na nią odpowiedzi, Google i ChatGPT pokażą tę, która ją ma." },
      { title: "Obietnica pierwszego miejsca to sygnał ostrzegawczy", body: "Google pisze: nikt nie może zagwarantować pierwszego miejsca, a jeśli ktoś to obiecuje, szukaj kogoś innego. Google dodaje, że odpowiadasz za działania firm, które zatrudniasz." },
      { title: "Roboty AI nie mają wstępu na stronę", body: "W naszym badaniu 568 polskich sklepów (29.12.2026) 21,5% odrzucało kodem serwera co najmniej jednego z sześciu robotów AI. Taką blokadę łatwo przeoczyć, bo dla klientów strona działa normalnie." },
    ],
    note: "Źródło: Google Search Central, „Do you need an SEO expert?” (otwarte 1.01.2027). Badanie 568 sklepów to nasze dane z jednego dnia i dotyczy sklepów.",
    more: { href: "/blog/ile-kosztuje-pozycjonowanie", label: "Ile kosztuje pozycjonowanie: porównanie cenników →" },
    bridge: "Każdą z tych przyczyn sprawdzamy w bezpłatnym audycie.",
  },
  services: {
    h2: "Co robimy w ramach pozycjonowania strony?",
    items: [
      { title: "Bezpłatny audyt na start", body: "Sprawdzamy stronę, treści i dane firmy. Dostajesz listę poprawek od najważniejszej." },
      { title: "Poprawki na stronie", body: "Ustawienia, dzięki którym Google widzi stronę, tytuły i opisy, szybkość na telefonie, dostęp robotów, także AI." },
      { title: "Treści pod pytania klientów", body: "Piszemy lub poprawiamy strony usług tak, żeby odpowiadały na to, o co pytają klienci: co, dla kogo, gdzie i za ile." },
      { title: "Wizytówka Google i wzmianki o firmie", body: "Te same dane firmy w wizytówce, na stronie i w katalogach. Opinie i odpowiedzi na nie." },
      { title: "Google i ChatGPT", body: "Co miesiąc zadajemy ChatGPT, Gemini i Perplexity pytania Twoich klientów i zapisujemy z datą, czy wymieniają Twoją firmę." },
      { title: "Raport co miesiąc", body: "Co zmieniliśmy, wyświetlenia i kliknięcia z Google Search Console, ruch z Google Analytics i zapytania z formularza." },
    ],
  },
  benefits: {
    h2: "Co dostajesz, zamawiając pozycjonowanie w BoostNow?",
    items: [
      { title: "Bezpłatny audyt na start", body: "Wiesz, co blokuje stronę, zanim zapłacisz złotówkę." },
      { title: "Jasna cena", body: "Od 800 zł netto miesięcznie. Dokładną cenę podajemy po audycie, bo zależy od branży, liczby usług i konkurencji." },
      { title: "Google i ChatGPT w jednej cenie", body: "Ta sama praca poprawia wyniki w Google i w odpowiedziach asystentów AI." },
      { title: "Bez długich umów", body: "Nie wiążemy klientów na lata. Zostajesz, jeśli widzisz efekt." },
      { title: "Dostęp do danych", body: "Widzisz to samo, co my: Google Search Console i Google Analytics. Raport z datami co miesiąc." },
      { title: "Uczciwie o efekcie", body: "Nie obiecujemy miejsca w Google ani w ChatGPT. Pokazujemy, co zmieniliśmy i co się stało." },
    ],
  },
  proof: {
    h2: "Jakie wyniki dało pozycjonowanie firmie Caruma?",
    name: "Caruma (cyfrowe paszporty produktów, B2B)",
    period: "90 dni",
    points: [
      "cytowania w Przeglądzie od AI Google obok KPMG i Komisji Europejskiej",
      "41 sesji z Gemini i 9 z Perplexity (Google Analytics 4)",
      "151 795 wyświetleń w Google (wcześniej 1 209 w 90 dni)",
    ],
    link: { href: "/blog/case-study-caruma", label: "Pełne case study z danymi z Search Console →" },
  },
  cta: {
    h2: "Sprawdź, co blokuje Twoją stronę",
    body: "Bezpłatny audyt. Odpowiadamy w ciągu 24 godzin.",
    cta: "Zamów bezpłatny audyt",
  },
  cta2: {
    h2: "Niech klient z Google trafi do Ciebie",
    body: "Podaj adres strony. Powiemy, co poprawić najpierw.",
    cta: "Zamów bezpłatny audyt",
  },
  price: {
    h2: "Ile kosztuje pozycjonowanie stron?",
    start: "Bezpłatny audyt na start",
    monthly: "od 800 zł netto miesięcznie",
    body: "Pozycjonowanie w BoostNow kosztuje od 800 zł netto miesięcznie i obejmuje Google oraz ChatGPT. Dokładną cenę podajemy po audycie, bo zależy od branży, liczby usług i konkurencji. Nie wiążemy klientów długimi umowami. Przy ofertach za kilkaset złotych zapytaj, co dokładnie robią co miesiąc i czy dają wgląd w Google Search Console.",
    more: { href: "/blog/tanie-pozycjonowanie-stron", label: "Tanie pozycjonowanie: kiedy się opłaca, a kiedy szkodzi →" },
  },
  steps: {
    h2: "Jak zacząć?",
    steps: [
      "Wypełniasz formularz. Zajmie Ci to 2 minuty.",
      "Robimy bezpłatny audyt i wysyłamy Ci wynik.",
      "Rozmawiamy o planie i cenie.",
      "Startujemy. Co miesiąc dostajesz raport.",
    ],
  },
  form: {
    h2: "Zamów bezpłatny audyt przed pozycjonowaniem",
    body: "Podaj adres strony. Odezwiemy się w ciągu 24 godzin.",
  },
  faq: [
    { q: "Ile kosztuje pozycjonowanie stron?", a: "Audyt na start jest bezpłatny. Potem pozycjonowanie w BoostNow kosztuje od 800 zł netto miesięcznie i obejmuje Google oraz ChatGPT. Dokładną cenę podajemy po audycie." },
    { q: "Czy możecie zagwarantować TOP 1 w Google?", a: "Nie. Google pisze wprost, że nikt nie może zagwarantować pierwszego miejsca. Pokazujemy wyniki z Google Search Console i Google Analytics, z datami, oraz to, co zmieniliśmy." },
    { q: "Po jakim czasie zobaczę efekty pozycjonowania?", a: "To zależy od branży, konkurencji i stanu strony. Google nie podaje terminu i radzi zapytać agencji o spodziewane efekty i czas. My podajemy swoje oczekiwania po audycie i co miesiąc pokazujemy postęp." },
    { q: "Jak wybrać agencję pozycjonowania?", a: "Google radzi zapytać o przykłady poprzednich prac, o sposób mierzenia sukcesu i o to, czy agencja pokaże wszystkie zmiany na stronie. U nas każda zmiana jest w raporcie, a dostęp do Search Console masz Ty." },
    { q: "Czy pozycjonowanie obejmuje ChatGPT?", a: "Tak. Ta sama praca nad treścią i danymi firmy poprawia szansę, że asystenci AI znają Twoją firmę. Co miesiąc sprawdzamy, czy ją wymieniają." },
    { q: "Czy wiążecie klientów długą umową?", a: "Nie. Nie wiążemy klientów na lata." },
    { q: "Czy pracujecie z firmami spoza Olsztyna?", a: "Tak. Siedziba BoostNow jest w Dobrym Mieście, 20 km od Olsztyna, a firmy z całej Polski obsługujemy zdalnie." },
  ],
  links: [
    { href: "/blog/ile-kosztuje-pozycjonowanie", label: "Ile kosztuje pozycjonowanie" },
    { href: "/blog/tanie-pozycjonowanie-stron", label: "Tanie pozycjonowanie stron" },
    { href: "/audyt-seo", label: "Bezpłatny audyt SEO" },
    { href: "/pozycjonowanie-geo", label: "Pozycjonowanie w AI (GEO)" },
  ],
  offer: { name: "Pozycjonowanie stron internetowych", minPrice: 800 },
};

/**
 * /agencja-seo-barczewo: sales page that replaces the article
 * /blog/agencja-seo-barczewo-pozycjonowanie (301). The blocks on profile, region page,
 * NAP, AI visibility, cost and time, and the "5 kryteriów" keep the wording the article
 * was cited for in Google's AI Overview. Only numbers already used elsewhere on the site.
 */
export const SEO_BARCZEWO: LocalOffer = {
  id: "agencja-seo-barczewo",
  path: "/agencja-seo-barczewo",
  seo: {
    title: "Agencja SEO Barczewo: pozycjonowanie od 800 zł | BoostNow",
    description: "Szukasz agencji SEO w Barczewie? Bezpłatny audyt, potem od 800 zł netto/mies. Google, Mapy i ChatGPT, bez długich umów.",
    canonical: "https://boostnow.pl/agencja-seo-barczewo",
  },
  schemaName: "Agencja SEO Barczewo: pozycjonowanie w Google, Mapach i ChatGPT",
  breadcrumb: "Agencja SEO Barczewo",
  areaCity: "Barczewo",
  hero: {
    eyebrow: "Agencja SEO · Barczewo i okolice",
    h1: "Agencja SEO Barczewo: niech klient z okolicy znajdzie Twoją firmę",
    lead: "Ktoś z Barczewa wpisuje w Google „fryzjer Barczewo” albo pyta ChatGPT o dobrego fachowca. Widzi kilka firm i dzwoni do jednej z nich. Sprawimy, żeby to była Twoja.",
    price: "Start: bezpłatny audyt. Potem od 800 zł netto miesięcznie.",
    cta: "Zamów bezpłatny audyt",
  },
  answer:
    "Pozycjonowanie firmy z Barczewa opiera się na czterech rzeczach: kompletnej wizytówce w Google (Profilu Firmy), stronie z osobnymi podstronami usług dla Barczewa i okolic, takich samych danych firmy (nazwa, adres, telefon) w katalogach oraz odpowiedziach na pytania klientów, z których korzystają też ChatGPT i inne asystenty AI. BoostNow zaczyna od bezpłatnego audytu, potem pozycjonowanie kosztuje od 800 zł netto miesięcznie. Nikt nie może zagwarantować miejsca w Google, dlatego co miesiąc pokazujemy, co zmieniliśmy i co się stało.",
  pain: {
    h2: "Dlaczego klient z Barczewa nie trafia do Twojej firmy?",
    intro: "Nowi mieszkańcy nie znają lokalnych firm, a młodsi klienci rzadziej pytają znajomych. Szukają w Google, w Mapach i u asystenta AI. Najczęstsze powody, że Cię tam nie ma, są cztery.",
    items: [
      { title: "Wizytówka Google jest niepełna", body: "W Mapach klient widzi kategorię, godziny otwarcia, zdjęcia i opinie. Jeśli czegoś brakuje, wybierze firmę z pełną wizytówką." },
      { title: "Strona nie mówi nic o Barczewie", body: "Strona ma jedną ofertę dla wszystkich. Klient z Barczewa szuka firmy, która jasno pisze, co robi i gdzie działa." },
      { title: "Dane firmy różnią się w katalogach", body: "Inny numer telefonu albo adres w jednym katalogu osłabia zaufanie Google do danych firmy." },
      { title: "Strona nie odpowiada na pytania klientów", body: "W naszym badaniu 464 stron firm z Olsztyna i powiatu (29.12.2026) 60,7% z 328 stron, które odpowiedziały, nie pokazywało ceny. Klient i asystent AI dostają wtedy mniej odpowiedzi." },
    ],
    note: "Badanie to jedna próba z jednego dnia, adresy z OpenStreetMap, wynik robi automat. Próba obejmuje Olsztyn i powiat, nie samo Barczewo. Brak ceny na stronie nie znaczy, że firma jej nie podaje: może robić to przez telefon.",
    more: { href: "/olsztyn", label: "Pełne badanie, metoda i ograniczenia →" },
    bridge: "Każdą z tych przyczyn sprawdzamy w bezpłatnym audycie.",
  },
  services: {
    h2: "Co robimy dla firm z Barczewa?",
    items: [
      { title: "Profil Firmy w Google (wizytówka)", body: "W małych miejscowościach klienci szukają usług od razu w Mapach Google, na przykład „mechanik Barczewo”. Uzupełniamy kategorie, godziny otwarcia i zdjęcia oraz pomagamy zbierać opinie od lokalnych klientów." },
      { title: "Strona zoptymalizowana pod region", body: "Osobne podstrony usług z Barczewem w treści. Jeśli obsługujesz szerszy obszar, także z Olsztynem i sąsiednimi gminami." },
      { title: "Lokalne katalogi i spójne dane (NAP)", body: "Nazwa, adres i telefon takie same na stronie, w wizytówce i w katalogach firm z województwa warmińsko-mazurskiego. To wzmacnia wiarygodność Twojej strony." },
      { title: "Widoczność w odpowiedziach AI (GEO)", body: "Coraz więcej osób szuka wykonawcy przez asystentów AI. Treści na stronie odpowiadają wprost na pytania klientów o usługi, obszar działania i cennik." },
      { title: "Raport co miesiąc", body: "Co zmieniliśmy, wyświetlenia i kliknięcia z Google Search Console oraz to, czy ChatGPT wymienia Twoją firmę. Dostęp do danych masz Ty." },
    ],
  },
  benefits: {
    h2: "Co dostajesz, zamawiając pozycjonowanie w BoostNow?",
    items: [
      { title: "Bezpłatny audyt na start", body: "Wiesz, co blokuje Twoją firmę w Google i Mapach, zanim zapłacisz złotówkę." },
      { title: "Jasna cena", body: "Od 800 zł netto miesięcznie. Dokładną cenę podajemy po audycie, bo zależy od branży, liczby usług i obszaru, który ma obejmować pozycjonowanie." },
      { title: "Google, Mapy i ChatGPT w jednej usłudze", body: "Ta sama praca poprawia widoczność w Google i w odpowiedziach asystentów AI." },
      { title: "Bez długich umów", body: "Nie wiążemy klientów długimi umowami. Zostajesz, jeśli widzisz efekt." },
      { title: "Pełny dostęp do danych", body: "Google Search Console i Google Analytics widzisz Ty, nie tylko my." },
      { title: "Uczciwie o efektach", body: "Nie obiecujemy miejsca w Google ani polecenia w ChatGPT. Pokazujemy zmiany i wyniki z datami." },
    ],
  },
  criteria: {
    h2: "Jak wybrać agencję SEO w Barczewie? 5 kryteriów",
    intro: "Zanim podpiszesz umowę z jakąkolwiek agencją, także z nami, sprawdź pięć rzeczy.",
    items: [
      { title: "1. Zna lokalny rynek", body: "Strategia dla Barczewa to nie to samo co dla Olsztyna. Zapytaj, jak agencja potraktuje Twoje miasto, a nie tylko największe miasto obok." },
      { title: "2. Łączy SEO z widocznością w AI", body: "Zapytaj wprost, co robi, żeby ChatGPT i Gemini znały Twoją firmę, i jak to sprawdza." },
      { title: "3. Pokazuje sprawdzalne wyniki", body: "„Mamy doświadczenie” to nie wynik. Poproś o przykłady z datą i źródłem, najlepiej z Google Search Console." },
      { title: "4. Nie wiąże długą umową", body: "Umowa na lata z karą za wypowiedzenie to sygnał ostrzegawczy. Agencja, która widzi efekt, nie musi trzymać klienta umową." },
      { title: "5. Raportuje co miesiąc i daje dostęp", body: "Dostęp do Search Console i Google Analytics powinien mieć właściciel firmy. Raport ma pokazywać, co zrobiono i co się zmieniło." },
    ],
    note: "Te same pytania zadaj każdej agencji, z którą rozmawiasz.",
  },
  proof: {
    h2: "Jakie wyniki dało pozycjonowanie firmie Caruma?",
    name: "Caruma (cyfrowe paszporty produktów, B2B)",
    period: "90 dni",
    points: [
      "cytowania w Przeglądzie od AI Google obok KPMG i Komisji Europejskiej",
      "41 sesji z Gemini i 9 z Perplexity (Google Analytics 4)",
      "151 795 wyświetleń w Google (wcześniej 1 209 w 90 dni)",
    ],
    link: { href: "/blog/case-study-caruma", label: "Pełne case study z danymi z Search Console →" },
  },
  cta: {
    h2: "Sprawdź, czy klient z Barczewa Cię znajdzie",
    body: "Bezpłatny audyt wizytówki, strony i odpowiedzi ChatGPT. Odpowiadamy w ciągu 24 godzin.",
    cta: "Zamów bezpłatny audyt",
  },
  cta2: {
    h2: "Niech firma z Barczewa będzie tą, do której klient dzwoni",
    body: "Podaj adres strony albo nazwę firmy. Powiemy, co poprawić najpierw.",
    cta: "Zamów bezpłatny audyt",
  },
  price: {
    h2: "Ile kosztuje pozycjonowanie w Barczewie i kiedy będą efekty?",
    start: "Bezpłatny audyt na start",
    monthly: "od 800 zł netto miesięcznie",
    body: "Cena zależy od branży, liczby usług i obszaru, który ma obejmować pozycjonowanie (samo Barczewo albo także Olsztyn i sąsiednie gminy). Dokładną kwotę podajemy po audycie. Czas do pierwszych efektów zależy od frazy i konkurencji, realną prognozę dajemy po audycie. Z naszych wdrożeń: pierwsze cytowania w Perplexity pojawiają się po około 30 dniach, w Przeglądzie od AI Google zwykle po 60–90 dniach. To obserwacje z kilku wdrożeń, nie obietnica.",
    more: { href: "/blog/ile-kosztuje-pozycjonowanie", label: "Ile biorą agencje w Polsce: porównanie cenników →" },
  },
  steps: {
    h2: "Jak zacząć?",
    steps: [
      "Wypełniasz formularz. Zajmie Ci to 2 minuty.",
      "Robimy bezpłatny audyt: wizytówka, strona i ChatGPT.",
      "Rozmawiamy o planie i cenie.",
      "Startujemy. Co miesiąc dostajesz raport.",
    ],
  },
  form: {
    h2: "Zamów bezpłatny audyt dla firmy z Barczewa",
    body: "Podaj adres strony lub nazwę firmy. Odezwiemy się w ciągu 24 godzin.",
  },
  faq: [
    { q: "Jaka jest najlepsza agencja SEO w Barczewie?", a: "Najlepsza jest ta, która spełnia pięć kryteriów: zna lokalny rynek, łączy SEO z widocznością w AI, pokazuje sprawdzalne wyniki, nie wiąże długą umową i daje dostęp do Search Console i Analytics. BoostNow działa tak, a audyt na start jest bezpłatny." },
    { q: "Ile kosztuje pozycjonowanie firmy z Barczewa?", a: "Po bezpłatnym audycie pozycjonowanie w BoostNow kosztuje od 800 zł netto miesięcznie i obejmuje Google, Mapy oraz widoczność w ChatGPT. Dokładną cenę podajemy po audycie, bo zależy od branży, liczby usług i obszaru." },
    { q: "Jak długo trwa pozycjonowanie firmy z Barczewa?", a: "Zależy od frazy i konkurencji. Realną prognozę podajemy po bezpłatnym audycie. Z naszych wdrożeń: pierwsze cytowania w Perplexity po około 30 dniach, w Przeglądzie od AI Google zwykle po 60–90 dniach. Nikt nie może zagwarantować miejsca w Google." },
    { q: "Czy zamiast agencji mogę zatrudnić freelancera SEO?", a: "Tak, freelancer może zrobić część prac, na przykład poprawki na stronie i teksty. Zapytaj go o te same pięć rzeczy co agencję: lokalny rynek, widoczność w AI, wyniki z datą, umowę i dostęp do danych." },
    { q: "Czy obsługujecie też okolice Barczewa?", a: "Tak. Działamy w Barczewie, Olsztynie i gminach wokół, na przykład w Dywitach, Dobrym Mieście, Stawigudzie i Olsztynku. Firmy z innych miast obsługujemy zdalnie." },
    { q: "Czy wiążecie klientów długą umową?", a: "Nie. Nie wiążemy klientów długimi umowami." },
  ],
  links: [
    { href: "/blog/seo-dla-firm-barczewo-strategia-pozycjonowania-malych-firm-2026", label: "SEO dla firm z Barczewa: strategia krok po kroku" },
    { href: "/blog/tworzenie-stron-internetowych-barczewo-strony-dla-firm-lokalnych-2026", label: "Strony internetowe dla firm z Barczewa" },
    { href: "/blog/pozycjonowanie-lokalne", label: "Pozycjonowanie lokalne: jak działa" },
    { href: "/olsztyn", label: "Pozycjonowanie w Olsztynie" },
    { href: "/pozycjonowanie-stron", label: "Pozycjonowanie stron" },
  ],
  offer: { name: "Pozycjonowanie firm z Barczewa (Google, Mapy, ChatGPT)", minPrice: 800 },
};

export const LOCAL_OFFERS: LocalOffer[] = [STRONY_OLSZTYN, STRONY_DOBRE_MIASTO, AI_OLSZTYN];
