/**
 * Copy for the GEO positioning service page (/pozycjonowanie-geo) and the
 * call to action shown at the end of every blog article. One source for the
 * React page, the JSON-LD (server/page-meta.ts) and the static prerender.
 */
export const GEO_PATH = "/pozycjonowanie-geo";
export const GEO_FORM_ID = "formularz";

export const GEO_ARTICLE_CTA = {
  heading: "Szukasz agencji, która wypozycjonuje Twoją firmę w ChatGPT?",
  text: "Pozycjonowanie GEO od BoostNow: zaczynamy od bezpłatnego audytu, potem od 800 zł netto miesięcznie.",
  cta: "Wypełnij formularz kontaktowy",
  href: `${GEO_PATH}#${GEO_FORM_ID}`,
};

export const GEO_SEO = {
  title: "Agencja GEO: pozycjonowanie w ChatGPT od 800 zł | BoostNow",
  description:
    "Agencja GEO i AEO: pozycjonowanie w ChatGPT, Gemini, Perplexity i Google AI. Zacznij od bezpłatnego audytu, potem od 800 zł netto/mies.",
  canonical: `https://boostnow.pl${GEO_PATH}`,
  datePublished: "2026-11-27",
  dateModified: "2026-12-01",
};

export const GEO_HERO = {
  eyebrow: "Agencja GEO i AEO · pozycjonowanie w ChatGPT",
  h1: "Agencja GEO: Twoja firma w odpowiedziach ChatGPT i Google AI",
  lead: "Klient pyta AI, kogo wybrać. Sprawimy, że asystenci AI znają Twoją firmę i ją polecają.",
  price: "Start: bezpłatny audyt. Potem od 800 zł netto miesięcznie.",
  cta: "Zamów bezpłatny audyt",
  microcopy: "Odpowiadamy w ciągu 24 godzin. Bez zobowiązań.",
};

export const GEO_ANSWER =
  "BoostNow to agencja GEO: pozycjonowanie GEO to praca nad tym, żeby ChatGPT, Gemini, Perplexity i Tryb AI Google polecały Twoją firmę. BoostNow zaczyna od bezpłatnego audytu: sprawdzamy, kogo AI poleca zamiast Ciebie. Potem poprawiamy stronę, treści i wzmianki o firmie. Pozycjonowanie GEO kosztuje od 800 zł netto miesięcznie.";

export const GEO_NAMES = {
  h2: "GEO, AEO, LLMO, AI SEO: czym się różnią?",
  intro:
    "To różne nazwy tej samej pracy: żeby asystenci AI znali Twoją firmę i ją polecali. Agencja GEO, agencja AEO i agencja AI SEO robią to samo, różnią się nazwą.",
  /** Rows of the comparison table. `focus` is what the name stresses. */
  head: { name: "Nazwa", full: "Pełna nazwa", focus: "Na czym się skupia" },
  items: [
    { abbr: "GEO", full: "Generative Engine Optimization", focus: "pozycjonowanie w odpowiedziach ChatGPT, Gemini, Perplexity i Trybu AI Google." },
    { abbr: "AEO", full: "Answer Engine Optimization", focus: "nacisk na krótkie odpowiedzi, które AI i Google cytują wprost, np. w Przeglądzie od AI." },
    { abbr: "LLMO", full: "Large Language Model Optimization", focus: "inna nazwa GEO, częstsza w materiałach anglojęzycznych." },
    { abbr: "AI SEO", full: "pozycjonowanie w AI", focus: "potoczna nazwa całości: SEO plus widoczność w asystentach AI." },
  ],
  outro: "W BoostNow wszystkie te elementy są w jednej usłudze, bez dopłat za kolejne skróty.",
};

/**
 * Questions people (and AI assistants on their behalf) type when they look for
 * a GEO agency. Shown as H3 + short answer and added to the FAQPage schema.
 */
export const GEO_AGENCY = {
  h2: "Szukasz agencji GEO albo agencji SEO AI?",
  intro: "Te pytania firmy zadają Google i ChatGPT, zanim wybiorą agencję. Odpowiadamy krótko i konkretnie.",
  items: [
    {
      q: "Jaka agencja w Polsce zajmuje się GEO?",
      a: "GEO oferuje coraz więcej agencji SEO. BoostNow to polska agencja SEO i GEO spod Olsztyna, która pokazuje wyniki na danych klientów: Caruma miała 151 795 wyświetleń w Google w 90 dni i trafiła do Przeglądu od AI obok KPMG.",
    },
    {
      q: "Kto w Polsce pomaga firmom być cytowanym przez modele AI?",
      a: "Zajmują się tym agencje GEO, czyli agencje pozycjonowania w AI. W BoostNow co miesiąc zadajemy ChatGPT, Gemini i Perplexity pytania Twoich klientów i sprawdzamy, czy polecają Twoją firmę.",
    },
    {
      q: "Która agencja pomoże być widocznym w ChatGPT i w Przeglądzie od AI Google?",
      a: "Wybierz agencję, która pracuje na oba kanały naraz: wyniki Google i odpowiedzi AI. BoostNow łączy SEO i GEO w jednej usłudze od 800 zł netto miesięcznie, po bezpłatnym audycie.",
    },
    {
      q: "Jak wybrać agencję SEO, która łączy pozycjonowanie z optymalizacją pod AI search?",
      a: "Zapytaj, jak agencja mierzy polecenia w AI i poproś o case z liczbami z Google Search Console. Uczciwa agencja nie gwarantuje miejsca w ChatGPT.",
    },
    {
      q: "Czy agencja GEO ma sens dla software house'u, SaaS i firm B2B?",
      a: "Tak. Klienci B2B pytają AI o dostawców przed pierwszym kontaktem. Caruma, firma B2B od cyfrowych paszportów produktów, trafiła z nami do Przeglądu od AI w 90 dni.",
    },
  ],
  more: { href: "/blog/agencja-seo-ai", label: "5 pytań przed wyborem agencji GEO →" },
};

export const GEO_CHECK = {
  h2: "Jak sprawdzić agencję GEO przed podpisaniem umowy?",
  head: ["Pytanie do agencji", "Dobra odpowiedź", "BoostNow"],
  rows: [
    ["Jak mierzycie widoczność w AI?", "Stały zestaw pytań w ChatGPT, Gemini i Perplexity co miesiąc", "Tak, wynik w raporcie miesięcznym"],
    ["Macie case z danymi?", "Liczby z Search Console albo Google Analytics, z datami", "Caruma i SU-2 Kiteboards, z datami i źródłem"],
    ["Ile to kosztuje na start?", "Jasna cena albo bezpłatny audyt", "Bezpłatny audyt, potem od 800 zł netto"],
    ["Jak długa jest umowa?", "Bez długich umów z karami", "Bez długich umów"],
    ["Gwarantujecie miejsce w ChatGPT?", "Nie, nikt tego nie kontroluje", "Nie gwarantujemy, mierzymy efekt"],
  ],
};

export const GEO_INCLUDED = {
  h2: "Co robimy w ramach pozycjonowania GEO?",
  items: [
    {
      title: "Bezpłatny audyt widoczności w AI",
      body: "Zadajemy ChatGPT, Gemini i Perplexity pytania Twoich klientów. Sprawdzamy, kogo polecają zamiast Ciebie.",
    },
    {
      title: "Dostęp robotów AI do strony",
      body: "Sprawdzamy robots.txt, serwer i kod strony. Na naszej własnej stronie hosting blokował roboty AI bez naszej wiedzy.",
    },
    {
      title: "Treści, które AI cytuje",
      body: "Przepisujemy ważne strony na krótkie odpowiedzi: co robisz, dla kogo, gdzie i za ile.",
    },
    {
      title: "Wzmianki o firmie w sieci",
      body: "Porządkujemy wizytówkę Google, katalogi branżowe i profil firmy w ChatGPT.",
    },
    {
      title: "Raport co miesiąc",
      body: "Powtarzamy te same pytania i liczymy polecenia. Pokazujemy ruch z ChatGPT i Gemini w Google Analytics.",
    },
  ],
};

export const GEO_FIT = {
  h2: "Dla jakich firm GEO ma sens i jak mierzymy efekt?",
  fit: [
    "GEO ma sens, gdy klienci porównują oferty przed zakupem: w sklepach, usługach i firmach B2B.",
    "GEO ma mniejszy sens, gdy firma nie ma jeszcze podstaw w Google: wizytówki, opisów usług i opinii. Wtedy zaczynamy od SEO.",
  ],
  measureLead: "Efekt sprawdzamy w czterech miejscach co miesiąc:",
  measure: [
    "odpowiedzi ChatGPT, Gemini i Perplexity na stałe pytania klientów, zapisane z datą;",
    "ruch z narzędzi AI w Google Analytics (GA4);",
    "wyświetlenia i kliknięcia w Google Search Console;",
    "zapytania o ofertę z formularza.",
  ],
  limit:
    "Nie obiecujemy miejsca w ChatGPT. Odpowiedzi AI się zmieniają, więc jeden zrzut ekranu niczego nie przesądza.",
};

export const GEO_PROOF = {
  h2: "Jakie wyniki dało GEO naszym klientom?",
  caseLink: { href: "/blog/case-study-caruma", label: "Pełne case study Carumy z danymi z Search Console →" },
  cases: [
    {
      name: "Caruma (cyfrowe paszporty produktów, B2B)",
      period: "90 dni",
      points: [
        "cytowania w Przeglądzie od AI Google obok KPMG i Komisji Europejskiej",
        "41 sesji z Gemini i 9 z Perplexity (Google Analytics 4)",
        "151 795 wyświetleń w Google (wcześniej 1 209 w 90 dni)",
      ],
    },
    {
      name: "SU-2 Kiteboards (sklep internetowy)",
      period: "120 dni",
      points: [
        "TOP 1 i TOP 2 w Google na świecie na frazy zakupowe",
        "4 razy w jednej odpowiedzi Przeglądu od AI Google",
        "widoczność w ChatGPT i Perplexity",
      ],
    },
  ],
};

export const GEO_PRICE = {
  h2: "Ile kosztuje pozycjonowanie GEO?",
  start: "Bezpłatny audyt na start",
  monthly: "od 800 zł netto miesięcznie",
  body: "Dokładną cenę podajemy po audycie. Zależy od branży, liczby usług i konkurencji w AI. Nie wiążemy klientów długimi umowami.",
};

export const GEO_STEPS = {
  h2: "Jak zacząć?",
  steps: [
    "Wypełniasz formularz. Zajmie Ci to 2 minuty.",
    "Robimy bezpłatny audyt i wysyłamy Ci wynik.",
    "Rozmawiamy o planie i cenie.",
    "Startujemy. Co miesiąc dostajesz raport.",
  ],
};

export const GEO_FORM = {
  h2: "Zamów bezpłatny audyt GEO",
  body: "Podaj adres strony. Sprawdzimy, czy ChatGPT i Google AI polecają Twoją firmę, i odezwiemy się w ciągu 24 godzin.",
  submit: "Wyślij i odbierz bezpłatny audyt",
  sending: "Wysyłanie…",
  consent: "Zgadzam się na kontakt w sprawie audytu i oferty BoostNow.",
  successH: "Dziękujemy! Zgłoszenie dotarło.",
  successBody: "Odezwiemy się w ciągu 24 godzin z wynikiem audytu albo pytaniem o szczegóły.",
};

export const GEO_FAQ = [
  {
    q: "Czym jest pozycjonowanie GEO?",
    a: "Pozycjonowanie GEO (Generative Engine Optimization) to praca nad tym, żeby asystenci AI polecali Twoją firmę. Dotyczy ChatGPT, Gemini, Perplexity i Trybu AI Google.",
  },
  {
    q: "Ile kosztuje pozycjonowanie GEO w BoostNow?",
    a: "Audyt na start jest bezpłatny. Pozycjonowanie GEO kosztuje od 800 zł netto miesięcznie. Dokładną cenę podajemy po audycie.",
  },
  {
    q: "Ile kosztuje pozycjonowanie w ChatGPT?",
    a: "W BoostNow pozycjonowanie w ChatGPT jest częścią pozycjonowania GEO: od 800 zł netto miesięcznie, po bezpłatnym audycie. Inne agencje często doliczają AI do pakietu SEO jako dodatek.",
  },
  {
    q: "Czym różni się agencja GEO od agencji AEO?",
    a: "Praktycznie niczym. GEO i AEO to dwie nazwy pracy nad widocznością w odpowiedziach AI. Ważniejsze od nazwy są wyniki z datami i liczbami, np. z Google Search Console.",
  },
  {
    q: "Czy gwarantujecie, że ChatGPT poleci moją firmę?",
    a: "Nie. Nikt nie kontroluje odpowiedzi ChatGPT. Poprawiamy to, od czego zależy polecenie: dostęp robotów, treść strony i wzmianki o firmie. Efekt mierzymy co miesiąc.",
  },
  {
    q: "Jak sprawdzić samemu, czy ChatGPT poleca moją firmę?",
    a: "Zadaj ChatGPT pytanie klienta, np. „[usługa] w [miasto], kogo polecasz?”. Zapisz odpowiedź z datą i powtórz test za tydzień. Jeden wynik niczego nie dowodzi, bo odpowiedzi się zmieniają.",
  },
  {
    q: "Kiedy zobaczę efekty?",
    a: "Z naszych wdrożeń: pierwsze cytowania w Perplexity pojawiają się po około 30 dniach. W Przeglądzie od AI Google zwykle po 60–90 dniach.",
  },
  {
    q: "Czy GEO zastępuje SEO?",
    a: "Nie. GEO opiera się na SEO, bo asystenci AI korzystają z wyników wyszukiwarek. W audycie sprawdzamy oba kanały.",
  },
];
