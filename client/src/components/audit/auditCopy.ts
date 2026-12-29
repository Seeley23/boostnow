/**
 * Copy for /audyt-ai-dla-sklepu. Kept in one place so A/B variants and
 * source-specific messages change the text without touching the layout.
 */

export type LandingVariant = "A" | "B";

export const HERO_VARIANTS: Record<
  LandingVariant,
  { h1: string; lead: string; supporting: string; cta: string; microcopy: string }
> = {
  // A: loss angle
  A: {
    h1: "Czy AI może pomijać Twój sklep?",
    lead: "Gdy klient pyta ChatGPT o produkt, czy Twój sklep ma szansę zostać uwzględniony?",
    supporting:
      "Sprawdź, czy produkty z Twojego sklepu są łatwe do znalezienia, zrozumienia i porównania przez narzędzia AI.",
    cta: "Sprawdź mój sklep",
    microcopy: "Bezpłatny audyt z trzema najważniejszymi rzeczami do poprawy.",
  },
  // B: competition angle
  B: {
    h1: "Gdy klient pyta AI, czy Twój sklep jest wśród polecanych?",
    lead: "ChatGPT i agenci zakupowi AI mogą pomagać klientom znaleźć i porównać produkty. Sprawdź, czy Twój sklep jest przygotowany, aby zostać uwzględnionym.",
    supporting:
      "Otrzymasz bezpłatną analizę tego, co może ograniczać szansę sklepu na zdobywanie klientów z AI.",
    cta: "Odbierz analizę sklepu",
    microcopy: "Bez ogólnej checklisty. Otrzymasz konkretne priorytety.",
  },
};

/** Variant C stays behind a flag until traffic is large enough for A/B/C. */
export const ENABLE_VARIANT_C = false;
export const HERO_VARIANT_C = {
  h1: "Czy Twój sklep jest gotowy na klientów z AI?",
  lead: "Sprawdź, czy produkty i informacje o Twoim sklepie są przygotowane do odczytania, porównania i polecenia przez ChatGPT oraz agentów zakupowych AI.",
  cta: "Odbierz bezpłatny audyt",
};

/** Short line above the H1, matched to the traffic source (utm_source). */
export const SOURCE_MESSAGES: Record<string, string> = {
  linkedin: "Zgłoś sklep do bezpłatnej analizy gotowości na klientów z AI.",
  google: "Sprawdź, czy AI może pomijać Twój sklep.",
  meta: "Przygotuj sklep na nowy sposób wyboru produktów.",
  facebook: "Przygotuj sklep na nowy sposób wyboru produktów.",
  instagram: "Przygotuj sklep na nowy sposób wyboru produktów.",
};

export const PROBLEM = {
  h2: "Klient pyta AI. Czy AI pokaże Twój sklep?",
  body: [
    "Klient może poprosić AI o znalezienie produktu, porównanie ofert i wskazanie najlepszego sklepu.",
    "Jeśli narzędzie nie potrafi poprawnie odczytać informacji o Twoich produktach albo nie znajduje wystarczających informacji o sklepie, może uwzględnić lepiej przygotowaną konkurencję.",
  ],
  lossHeading: "Możesz stracić:",
  losses: ["możliwość dotarcia do nowego klienta,", "wejście na stronę,", "sprzedaż,", "przychód z nowego kanału."],
  closing:
    "Straconego czasu później nie będzie łatwo nadrobić, bo wiarygodność i kompletne informacje buduje się stopniowo.",
};

export const PREVIEW = {
  h2: "Nie dostaniesz ogólnej porady. Dostaniesz konkretny wynik.",
  body: "Audyt pokaże, co może ograniczać przygotowanie Twojego sklepu do pozyskiwania klientów z AI i co warto poprawić w pierwszej kolejności.",
  label: "Przykładowy wynik audytu",
  title: "Gotowość sklepu do kanałów AI",
  scores: [
    { name: "Produkty", value: 55 },
    { name: "Informacje zakupowe", value: 40 },
    { name: "Wiarygodność sklepu", value: 31 },
  ],
  priorityLabel: "Największy priorytet",
  priority: "Uporządkować informacje, które pozwalają AI porównać produkty i warunki zakupu.",
  disclaimer:
    "Wynik jest wskaźnikiem diagnostycznym BoostNow. Nie gwarantuje wyświetlenia ani polecenia sklepu przez konkretne narzędzie AI.",
};

export const SCOPE = {
  h2: "Co sprawdzimy w Twoim sklepie?",
  cards: [
    { title: "Czy AI rozumie, co sprzedajesz?", body: "Sprawdzimy, czy produkty mają kompletne i spójne informacje." },
    { title: "Czy AI może porównać Twoją ofertę?", body: "Sprawdzimy ceny, warianty, dostępność, dostawę i zwroty." },
    { title: "Czy sklep budzi zaufanie?", body: "Sprawdzimy informacje o firmie, opinie i elementy wiarygodności." },
    { title: "Co poprawić najpierw?", body: "Otrzymasz trzy priorytety zamiast długiej listy ogólnych zaleceń." },
  ],
};

export const WHY_NOW = {
  h2: "Warto zacząć, zanim ten kanał stanie się standardem.",
  body: [
    "Sklep, który wcześniej uporządkuje produkty, informacje i treści, będzie miał więcej czasu na budowanie wiarygodności.",
    "Sklepy, które zaczną dopiero wtedy, gdy konkurencja będzie już obecna w kanałach AI, będą musiały nadrabiać stracony czas.",
  ],
};

export const FORM = {
  h2: "Sprawdź, czy Twój sklep jest przygotowany na klientów z AI",
  body: "Wpisz adres sklepu. Przygotujemy bezpłatny audyt z najważniejszymi problemami i priorytetami działań.",
  fields: {
    storeUrl: { label: "Adres sklepu", placeholder: "https://twojsklep.pl" },
    firstName: { label: "Imię", placeholder: "Jak masz na imię?" },
    email: { label: "E-mail", placeholder: "ty@twojsklep.pl" },
    platform: { label: "Platforma sklepu (opcjonalnie)", placeholder: "Wybierz platformę" },
  },
  // Spec list plus the two platforms most Polish shops run on.
  platforms: ["Shopify", "WooCommerce", "PrestaShop", "Shoper", "IdoSell", "Inna", "Nie wiem"],
  operationalConsent:
    "Potwierdzam, że podany adres e-mail może zostać wykorzystany do przesłania zamówionego audytu oraz kontaktu dotyczącego jego realizacji.",
  marketingConsent:
    "Chcę otrzymywać od BoostNow informacje o przygotowaniu sklepów internetowych do pozyskiwania klientów z ChatGPT i agentów AI, w tym materiały, analizy i informacje o usługach. Wiem, że mogę wycofać zgodę w dowolnym momencie.",
  privacyPrefix: "Administratorem danych jest BoostNow. Szczegóły w ",
  privacyLink: "polityce prywatności",
  cta: "Odbierz bezpłatny audyt",
  loading: "Przygotowujemy zgłoszenie…",
  error: "Nie udało się wysłać zgłoszenia. Sprawdź dane i spróbuj ponownie.",
};

export const METHOD = {
  h2: "Jak audytujemy: tak, jak zbadaliśmy 1000 sklepów",
  intro:
    "Audyt sprawdza te same rzeczy, które mierzyliśmy 29 grudnia 2026 na losowej próbie 1000 polskich sklepów (z 5 850 zebranych domen). Zmierzyliśmy 568 z nich.",
  columns: ["Co sprawdzamy", "Wynik w badaniu"],
  rows: [
    ["Czy sklep blokuje roboty AI w pliku robots.txt", "17,6% z 465 sklepów z plikiem"],
    ["Czy serwer odrzuca roboty AI kodem", "21,5% z 568 sklepów"],
    ["Czy karta produktu ma opis produktu w kodzie (JSON-LD)", "53,0% z 202 kart"],
    ["Czy karta ma komplet danych z kodem GTIN", "21,8% z 202 kart"],
  ],
  limits:
    "Wyniki dotyczą próby z jednego dnia, nie całego rynku. Opis pochodzi z raportu liczbowego autora badania. Platform sklepowych nie oceniamy: próby po 27 kart na platformę są za małe.",
  linkLabel: "Pełne wyniki badania 1000 sklepów",
  linkHref: "/blog/czy-chatgpt-widzi-polskie-sklepy-badanie",
};

export const CREDIBILITY = {
  h2: "Dlaczego robimy ten audyt?",
  body: "Analizujemy sklepy internetowe pod kątem nowych sposobów wyszukiwania i wyboru produktów. Chcemy pokazać właścicielom sklepów, co warto uporządkować, zanim konkurencja zacznie budować przewagę w kanałach AI.",
  name: "Mateusz Nowotka",
  company: "BoostNow",
  authorHref: "/mateusz-nowotka",
};

export const FAQ = [
  {
    q: "Czy audyt jest bezpłatny?",
    a: "Tak. Otrzymasz krótką analizę z najważniejszym problemem i trzema priorytetami działań.",
  },
  {
    q: "Co muszę podać?",
    a: "Adres sklepu, imię i e-mail. Platforma sklepu jest opcjonalna.",
  },
  {
    q: "Czy audyt gwarantuje, że ChatGPT poleci mój sklep?",
    a: "Nie. Audyt pokazuje, co może ograniczać przygotowanie sklepu i jakie działania mogą zwiększyć szansę na zdobywanie klientów z kanałów AI.",
  },
  {
    q: "Skąd wiem, czy ChatGPT poleca konkurencję zamiast mojego sklepu?",
    a: "Zadaj ChatGPT pytanie, które zadaje Twój klient: o produkt, cenę i dostawę. Sprawdź, które sklepy są w odpowiedzi. Powtórz to dla kilku kategorii i w kilku narzędziach AI, bo wyniki się różnią.",
  },
  {
    q: "Czy audyt działa dla sklepu na Shoperze, WooCommerce lub PrestaShop?",
    a: "Tak. Audyt obejmuje sklepy na każdej platformie, także na Shopify i IdoSell. Sprawdzamy publiczną stronę sklepu, więc platforma nie ogranicza analizy. W wynikach wskazujemy, gdzie na Twojej platformie wprowadzić poprawki.",
  },
  {
    q: "Czy odpowiedzi ChatGPT są stałe, więc wystarczy jeden test?",
    a: "Nie. W niezależnym teście z 23 grudnia 2026 (100 pytań zakupowych, ChatGPT bez logowania) 10 pytań powtórzono tego samego wieczoru. W 5 z 10 odpowiedź raz zawierała karty produktów, a raz nie. To mała próba, więc traktuj ją jako sygnał, nie regułę. Dlatego zalecamy kilka powtórzeń w różne dni.",
  },
  {
    q: "Ile sprzedaży daje dziś ChatGPT?",
    a: "Na razie niewiele. W tym samym teście autorka podaje, że w sześciu sklepach jej klientów GA4 przypisało ChatGPT łącznie 0,26% zakupów. To dane z sześciu sklepów, więc nie opisują całego rynku. Najpierw sprawdź swoje dane w GA4, a dopiero potem planuj wydatki.",
  },
  {
    q: "Czy muszę dać dostęp do panelu sklepu?",
    a: "Nie. Audyt robimy na podstawie publicznej strony sklepu i odpowiedzi narzędzi AI. Wystarczy adres sklepu.",
  },
  {
    q: "Co mogę zrobić po otrzymaniu audytu?",
    a: "Możesz wdrożyć zalecenia samodzielnie albo umówić rozmowę z BoostNow, aby omówić możliwy zakres prac.",
  },
];

export const FINAL_CTA = {
  h2: "Sprawdź, czy AI może pomijać Twój sklep",
  body: "Zobacz, co warto poprawić, zanim konkurencja zacznie budować przewagę w tym kanale.",
  cta: "Odbierz bezpłatny audyt",
};

export const SUCCESS = {
  h1: "Zgłoszenie otrzymane",
  body: "Przygotujemy analizę i wyślemy ją na podany adres.",
  nextHeading: "Chcesz omówić wynik szybciej?",
  nextBody:
    "Umów krótką rozmowę. Pokażemy, co ogranicza przygotowanie Twojego sklepu i jakie działania mają największy priorytet.",
  cta: "Umów rozmowę o wdrożeniu",
  secondary: "Wróć na stronę BoostNow",
};

/**
 * Where "Umów rozmowę o wdrożeniu" leads. BoostNow has no booking calendar yet,
 * so this opens an e-mail. Replace with a Google Calendar appointment page
 * (or similar) when one exists.
 */
export const BOOKING_URL =
  "mailto:kontakt@boostnow.pl?subject=" +
  encodeURIComponent("Rozmowa o wdrożeniu: audyt AI sklepu");

/**
 * Main phrase: "audyt sklepu pod ChatGPT" (SERP 24.11.2026: shop-specific
 * pages are rare; most competitors audit brands, not shops). Supporting
 * phrases go into the answer blocks and FAQ below the form.
 */
export const SEO = {
  title: "Bezpłatny audyt sklepu pod ChatGPT i AI | BoostNow",
  description:
    "Sprawdź, czy ChatGPT, Gemini i Perplexity mogą polecać Twój sklep internetowy. Bezpłatny audyt pokaże, co poprawić najpierw, by zdobywać klientów z AI.",
  canonical: "https://boostnow.pl/audyt-ai-dla-sklepu",
  datePublished: "2026-11-24",
  dateModified: "2026-11-24",
};

/** Default line above the H1 when the traffic source has no own message. */
export const HERO_EYEBROW = "Bezpłatny audyt sklepu pod ChatGPT i AI";

/**
 * Answer blocks below the form. Each one is self-contained (topic named in
 * the first sentence, 130–170 words) so AI tools can quote it on its own.
 */
export const ANSWERS = {
  updatedLabel: "Aktualizacja: 24 listopada 2026",
  author: "Mateusz Nowotka, BoostNow",
  check: {
    h2: "Jak sprawdzić, czy ChatGPT poleca Twój sklep?",
    intro:
      "Żeby sprawdzić, czy ChatGPT poleca Twój sklep internetowy, zadaj mu pytanie tak, jak zadaje je klient. Nie pytaj o nazwę sklepu. Opisz potrzebę kupującego.",
    steps: [
      "Wypisz 5 produktów albo kategorii, które dają Ci największą sprzedaż albo najwyższą marżę.",
      "Dla każdej zadaj w ChatGPT pytanie klienta, np. „Gdzie kupić wodoodporną kurtkę trekkingową do 600 zł z szybką dostawą?”.",
      "Zadaj te same pytania w Gemini, Perplexity i w Google, gdzie nad wynikami pojawia się podsumowanie AI (AI Overviews).",
      "Zapisz, które sklepy są polecane i czy jest wśród nich Twój. Zrób zrzuty ekranu z datą.",
      "Powtórz test za 2–4 tygodnie. Odpowiedzi AI zmieniają się, więc jeden wynik to za mało.",
    ],
    promptLabel: "Gotowe pytanie do wklejenia w ChatGPT (podmień nawiasy):",
    prompt:
      "Szukam [produkt] do [kwota] zł z dostawą do [miasto]. Wskaż 3 sklepy, podaj cenę, czas dostawy i powiedz, dlaczego je polecasz.",
    outro:
      "Taki test pokazuje, czy AI poleca Twój sklep. Nie pokazuje, dlaczego go pomija. Audyt BoostNow szuka przyczyn i wskazuje, co poprawić najpierw, żeby zwiększyć szansę na polecenie.",
  },
  why: {
    h2: "Dlaczego AI może pomijać sklep internetowy?",
    paragraphs: [
      "AI może pominąć sklep internetowy z czterech powodów.",
      "Pierwszy: robot AI nie ma dostępu do strony. Blokadę może ustawić plik robots.txt, ale też serwer albo hosting, bez wiedzy właściciela sklepu.",
      "Drugi: karty produktów mają niepełne dane. Brakuje ceny, wariantów, dostępności albo informacji, dla kogo jest produkt.",
      "Trzeci: AI nie znajduje warunków zakupu, czyli kosztu i czasu dostawy, zasad zwrotu i form płatności. Bez nich nie porówna Twojej oferty z konkurencją.",
      "Czwarty: brakuje sygnałów zaufania. Chodzi o dane firmy, opinie klientów i wzmianki o sklepie w innych serwisach, np. w porównywarkach i na forach.",
      "Każdy z tych problemów da się sprawdzić i naprawić. Zwykle nie trzeba przebudowywać sklepu. Najczęściej wystarczy uporządkować dane, które sklep już ma.",
    ],
    linkLead: "Więcej przykładów opisujemy w artykule ",
    linkText: "ChatGPT nie widzi mojego sklepu? 6 przyczyn i test w 10 minut",
    linkHref: "/blog/chatgpt-nie-widzi-sklepu",
  },
  method: {
    h2: "Jak wygląda audyt sklepu pod ChatGPT i AI?",
    paragraphs: [
      "Audyt sklepu pod ChatGPT i AI to sprawdzenie, czy ChatGPT, Gemini, Perplexity i Google AI Overviews mogą znaleźć, zrozumieć i porównać ofertę Twojego sklepu.",
      "Robimy go na podstawie publicznej strony sklepu. Nie potrzebujemy dostępu do panelu. Sprawdzamy cztery obszary: dostęp robotów AI, dane produktów, informacje zakupowe i sygnały zaufania. Zadajemy też narzędziom AI pytania, które zadają Twoi klienci, i zapisujemy, kogo polecają. Sprawdzamy też dane strukturalne produktów, czyli zapis ceny i dostępności w kodzie strony.",
      "Wynik to krótka analiza z najważniejszym problemem i trzema priorytetami. Audyt nie gwarantuje, że AI zacznie polecać sklep. Pokazuje, co dziś może to blokować.",
      "Przykład z naszej strony: 24 listopada 2026 serwer boostnow.pl odrzucał roboty GPTBot, PerplexityBot i ClaudeBot (kod 403), choć plik robots.txt je dopuszczał. Takiej blokady nie widać w panelu sklepu. Dlatego sprawdzamy ją w każdym audycie.",
    ],
  },
  limits: {
    h2: "Czego nie obiecujemy i dla jakich sklepów audyt ma sens?",
    paragraphs: [
      "Nie ma gwarancji miejsca w ChatGPT ani w Google. Nikt nie kontroluje tego, co model poleci danego dnia. Dostajesz listę przyczyn i kolejność poprawek, a nie obietnicę wyniku.",
      "Efekty mierzymy w trzech miejscach. Pierwsze to odpowiedzi AI na pytania Twoich klientów, zapisane z datą. Drugie to wejścia na sklep z narzędzi AI w GA4. Trzecie to zapytania o ofertę.",
      "Audyt ma sens, gdy sprzedajesz produkty, które klienci porównują po cenie, dostawie i opiniach. Ma mniejszy sens, gdy sklep ma kilka produktów i prawie nie ma ruchu. Wtedy najpierw warto zadbać o podstawy w Google.",
      "Po audycie dostajesz trzy priorytety i ocenę, ile pracy wymaga każdy z nich. Sam decydujesz, czy wdrażasz je u siebie, czy z nami. Pozycjonowanie (SEO i GEO) kosztuje od 800 zł netto miesięcznie, bez długich umów.",
    ],
  },
};
