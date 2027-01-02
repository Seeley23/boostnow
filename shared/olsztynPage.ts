/**
 * Copy for /olsztyn: the one page that owns "pozycjonowanie / agencja SEO
 * Olsztyn". Shared by the React page, its JSON-LD (server/page-meta.ts) and
 * the link box shown under local articles. Price matches shared/geoService.ts.
 */
export const OLSZTYN_PATH = "/olsztyn";

export const OLSZTYN_SEO = {
  title: "Pozycjonowanie i agencja SEO Olsztyn: od 800 zł | BoostNow",
  description:
    "Pozycjonowanie firm z Olsztyna w Google, Mapach i ChatGPT. Bezpłatny audyt, potem od 800 zł netto/mies. Case: SU-2 Kiteboards.",
  canonical: "https://boostnow.pl" + OLSZTYN_PATH,
};

export const OLSZTYN_HERO = {
  eyebrow: "Agencja SEO i GEO · Olsztyn i okolice",
  h1: "Pozycjonowanie w Olsztynie: Google, Mapy i ChatGPT",
  lead: "Klienci z Olsztyna szukają firm w Google i w Mapach, a coraz częściej pytają ChatGPT. Sprawiamy, że w każdym z tych miejsc trafiają na Ciebie.",
  price: "Start: bezpłatny audyt. Potem od 800 zł netto miesięcznie.",
  cta: "Zamów bezpłatny audyt",
};

export const OLSZTYN_ANSWER =
  "BoostNow to agencja SEO i GEO spod Olsztyna. Pozycjonujemy firmy z Olsztyna i okolic w Google, w Mapach Google oraz w odpowiedziach ChatGPT, Gemini i Perplexity. Zaczynamy od bezpłatnego audytu, potem pozycjonowanie kosztuje od 800 zł netto miesięcznie. Sklep SU-2 Kiteboards z Olsztyna doszedł z nami do TOP 1 w Google w 120 dni.";

export const OLSZTYN_SERVICES = {
  h2: "Co robimy dla firm z Olsztyna?",
  items: [
    { title: "Pozycjonowanie w Google", body: "Frazy, które wpisują Twoi klienci: usługa plus Olsztyn albo nazwa gminy." },
    { title: "Wizytówka Google i Mapy", body: "Kompletna wizytówka, opinie i te same dane firmy na stronie i w katalogach." },
    { title: "Polecenia w ChatGPT i Gemini", body: "Treści i wzmianki, z których asystenci AI biorą odpowiedź na pytanie „kogo polecasz w Olsztynie”." },
    { title: "Strona, która odpowiada klientom", body: "Dla firm bez dobrej strony: usługi, ceny, dojazd i opinie w jednym miejscu." },
  ],
};

export const OLSZTYN_MEASURE = {
  h2: "Jak sprawdzamy, czy ChatGPT poleca Twoją firmę?",
  body: [
    "Co miesiąc zadajemy ChatGPT, Gemini i Perplexity ten sam zestaw pytań Twoich klientów, np. „dobry fizjoterapeuta Olsztyn”.",
    "Zapisujemy, czy AI poleca Twoją firmę i z jakich stron bierze konkurencję. Wynik dostajesz w raporcie razem z pozycjami w Google i w Mapach.",
  ],
};

/** Badanie 5 (29.12.2026): strony firm z Olsztyna i powiatu. Liczby z raportu liczbowego autora badania. */
export const OLSZTYN_RESEARCH = {
  h2: "Co mają strony firm z Olsztyna i okolic? Badanie z 29 grudnia 2026",
  intro:
    "Sprawdziliśmy 464 strony firm z Olsztyna i powiatu (adresy z OpenStreetMap, stan z 29.12.2026). Odpowiedziało 328 stron (70,7%) i tylko od nich liczymy poniższe odsetki. Nie podajemy nazw firm.",
  columns: ["Cecha strony", "Ma", "Nie ma"],
  rows: [
    ["Cena na stronie", "129 (39,3%)", "199 (60,7%)"],
    ["Przycisk „zadzwoń” (tel:)", "160 (48,8%)", "168 (51,2%)"],
    ["Zapis online", "25 (7,6%)", "303 (92,4%)"],
    ["Dane firmy w kodzie strony (JSON-LD)", "140 (42,7%)", "188 (57,3%)"],
    ["Wersja mobilna", "311 (94,8%)", "17 (5,2%)"],
  ],
  note: "Mianownik każdego wiersza to 328 stron.",
  answer:
    "W tej próbie 60,7% stron firm z Olsztyna i powiatu nie pokazuje ceny, a 92,4% nie ma zapisu online. Dla klienta (i dla AI) strona bez ceny odpowiada na mniej pytań.",
  limitsH3: "Czego to badanie nie mówi",
  limits: [
    "Próba to 464 adresy z OpenStreetMap, nie wszystkie firmy regionu. 94 strony nie odpowiedziały, a 42 zwróciły inny kod (m.in. 403 i 405).",
    "Wynik robi automat. Zgodność z ręcznym sprawdzeniem w przeglądarce mierzyliśmy kappą Cohena. Dla ceny wyszła 0,70–0,82, dla przycisku „zadzwoń” 0,81–0,96, dla zapisu online 0,48–1,00 (najniżej 0,48 i 0,54 w dwóch próbach kontrolnych). Odsetek „bez zapisu online” jest więc mniej pewny niż pozostałe.",
    "Trzy pierwsze próby kontrolne służyły też do poprawiania reguł, więc ich zgodność jest zawyżona. Czysta próba (34 strony) jest za mała na stabilną kappę.",
    "W dwóch próbach kontrolnych weryfikator otwierał tylko stronę główną, a automat także podstronę z cennikiem. Dla ceny w pełni porównywalna jest próba „kontrolna 3” (kappa 0,82).",
    "Brak ceny na stronie nie znaczy, że firma nie podaje cen. Może podawać je telefonicznie albo w innym kanale.",
    "Jedna data pomiaru. Surowych plików nie publikujemy, a opis pochodzi z raportu liczbowego autora badania.",
  ],
};

export const OLSZTYN_CASE = {
  h2: "Sklep z Olsztyna na TOP 1 w Google: SU-2 Kiteboards",
  intro: "SU-2 Kiteboards to sklep ze sprzętem do kitesurfingu z Olsztyna. Konkuruje z markami, które mają dekady historii.",
  period: "W 120 dni z BoostNow sklep:",
  points: [
    "doszedł do TOP 1 i TOP 2 w Google na świecie na angielskie frazy zakupowe;",
    "pojawił się 4 razy w jednej odpowiedzi Przeglądu od AI Google;",
    "zajął TOP 1 w panelu bocznym Przeglądu od AI z obrazkiem na 4 frazach zakupowych;",
    "zaczął pojawiać się w odpowiedziach ChatGPT i Perplexity.",
  ],
  more: { href: "/blog/case-study-caruma", label: "Case study B2B: Caruma, 151 795 wyświetleń w 90 dni →" },
};

export const OLSZTYN_PRICE = {
  h2: "Ile kosztuje pozycjonowanie w Olsztynie?",
  start: "Bezpłatny audyt na start",
  monthly: "od 800 zł netto miesięcznie",
  body: "Cena zależy od branży, liczby usług i konkurencji w Google i w AI. Dokładną kwotę podajemy po audycie. Nie wiążemy klientów długimi umowami.",
  more: { href: "/blog/ile-kosztuje-pozycjonowanie", label: "Ile biorą agencje w Polsce: porównanie cenników →" },
};

export const OLSZTYN_AREA = {
  h2: "Gdzie działamy?",
  body: "Olsztyn i gminy wokół: Barczewo, Dywity, Stawiguda, Olsztynek i Dobre Miasto. Firmy z innych miast obsługujemy zdalnie.",
  links: [
    { href: "/dobre-miasto", label: "Pozycjonowanie w Dobrym Mieście" },
    { href: "/strony-internetowe-olsztyn", label: "Strony internetowe w Olsztynie" },
    { href: "/pozycjonowanie-w-ai-olsztyn", label: "Pozycjonowanie w AI w Olsztynie" },
    { href: "/blog/seo-dla-firm-barczewo-strategia-pozycjonowania-malych-firm-2026", label: "SEO dla firm z Barczewa" },
    { href: "/blog/pozycjonowanie-stron-stawiguda-strategia-seo-dla-firm-z-gminy-2026", label: "Pozycjonowanie w Stawigudzie" },
    { href: "/blog/marketing-internetowy-dywity-strategia-dla-firm-satelitarnych-olsztyna-2026", label: "Marketing w Dywitach" },
    { href: "/blog/marketing-dla-malych-firm-olsztynek-strategia-2026-dla-historycznej-gminy", label: "Marketing w Olsztynku" },
  ],
};

export const OLSZTYN_STEPS = {
  h2: "Jak zacząć?",
  steps: [
    "Wypełniasz formularz. Zajmie Ci to 2 minuty.",
    "Robimy bezpłatny audyt: Google, Mapy i ChatGPT.",
    "Rozmawiamy o planie i cenie.",
    "Startujemy. Co miesiąc dostajesz raport.",
  ],
};

export const OLSZTYN_FORM = {
  h2: "Zamów bezpłatny audyt dla firmy z Olsztyna",
  body: "Podaj adres strony. Sprawdzimy, czy Google, Mapy i ChatGPT polecają Twoją firmę, i odezwiemy się w ciągu 24 godzin.",
};

export const OLSZTYN_FAQ = [
  {
    q: "Ile kosztuje pozycjonowanie w Olsztynie?",
    a: "W BoostNow zaczynasz od bezpłatnego audytu. Pozycjonowanie kosztuje od 800 zł netto miesięcznie i obejmuje Google, Mapy oraz widoczność w ChatGPT. Dokładną cenę podajemy po audycie.",
  },
  {
    q: "Czy obsługujecie Barczewo, Dywity i Stawigudę?",
    a: "Tak. Działamy w Olsztynie i w gminach wokół: Barczewo, Dywity, Stawiguda, Olsztynek i Dobre Miasto. Firmy z innych miast obsługujemy zdalnie.",
  },
  {
    q: "Kiedy zobaczę efekty?",
    a: "Z naszych wdrożeń: pierwsze cytowania w Perplexity pojawiają się po około 30 dniach, w Przeglądzie od AI Google zwykle po 60–90 dniach. Sklep SU-2 Kiteboards z Olsztyna doszedł do TOP 1 w Google w 120 dni.",
  },
  {
    q: "Czy gwarantujecie pierwsze miejsce w Google?",
    a: "Nie. Nikt nie może zagwarantować miejsca w Google ani polecenia w ChatGPT. Pokazujemy za to co miesiąc pozycje, polecenia w AI i ruch na stronie.",
  },
  {
    q: "Czy jesteście firmą z Olsztyna?",
    a: "Tak, BoostNow ma siedzibę pod Olsztynem, w Dobrym Mieście. Znamy lokalny rynek, a naszym klientem jest m.in. olsztyński sklep SU-2 Kiteboards.",
  },
];

/** Link box under the Dobre Miasto articles: they point to the local offer page. */
export const DOBRE_MIASTO_ARTICLE_LINK = {
  match: /dobre-miasto|dobrym-miescie/,
  text: "Szukasz agencji SEO w Dobrym Mieście?",
  cta: "Pozycjonowanie w Dobrym Mieście: Google, Mapy i ChatGPT →",
  href: "/dobre-miasto",
};

/** Link box shown under local articles, so /olsztyn collects their authority. */
export const OLSZTYN_ARTICLE_LINK = {
  match: /olsztyn|barczewo|dywit|stawigud|jaroty|dobrym-miescie|dobre-miasto/,
  text: "Szukasz agencji SEO w Olsztynie?",
  cta: "Pozycjonowanie w Olsztynie: Google, Mapy i ChatGPT →",
  href: OLSZTYN_PATH,
};

/** Link box under the Barczewo articles: they point to the Barczewo sales page. */
export const BARCZEWO_ARTICLE_LINK = {
  match: /barczewo/,
  text: "Szukasz agencji SEO w Barczewie?",
  cta: "Agencja SEO Barczewo: pozycjonowanie od 800 zł, audyt za 0 zł →",
  href: "/agencja-seo-barczewo",
};

/** Which local link box an article gets: Dobre Miasto articles go to /dobre-miasto, Barczewo ones to /agencja-seo-barczewo. */
export function localArticleLink(slug: string) {
  if (DOBRE_MIASTO_ARTICLE_LINK.match.test(slug)) return DOBRE_MIASTO_ARTICLE_LINK;
  if (BARCZEWO_ARTICLE_LINK.match.test(slug)) return BARCZEWO_ARTICLE_LINK;
  if (OLSZTYN_ARTICLE_LINK.match.test(slug)) return OLSZTYN_ARTICLE_LINK;
  return null;
}
