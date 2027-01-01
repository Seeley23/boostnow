/**
 * Menu „Usługi” (nawigacja). Jedno źródło prawdy dla desktopu i mobile.
 * `href` ustawiamy WYŁĄCZNIE dla stron, które istnieją (routing w App.tsx / sitemap.xml).
 * Usługa bez `href` jest ukryta w menu (decyzja GM 1.01.2027), więc nie daje 404 ani „pustej” oferty.
 * Gdy powstanie landing page: dodaj `href` i usuń wpis z „do zbudowania” w mapie usług
 * (boostnow/mapa-uslug-i-podstron-2027-01-01.md).
 */
export type ServiceLink = { label: string; href?: string };
export type ServiceGroup = { title: string; description: string; items: ServiceLink[] };

export const serviceGroups: ServiceGroup[] = [
  {
    title: "Pozycjonowanie w AI",
    description: "Żeby ChatGPT, Gemini i Perplexity polecały Twoją firmę",
    items: [
      { label: "Pozycjonowanie w AI (GEO)", href: "/pozycjonowanie-geo" },
      { label: "Zakupy w agentach AI", href: "/aio" },
      { label: "Pozycjonowanie w AI w Olsztynie", href: "/pozycjonowanie-w-ai-olsztyn" },
    ],
  },
  {
    title: "SEO i pozycjonowanie",
    description: "Widoczność w Google dla firm i sklepów",
    items: [
      { label: "Pozycjonowanie stron", href: "/pozycjonowanie-stron" },
      { label: "Pozycjonowanie lokalne w Olsztynie", href: "/olsztyn" },
      { label: "Pozycjonowanie w Dobrym Mieście", href: "/dobre-miasto" },
      { label: "Wizytówka Google", href: "/wizytowka-google" },
    ],
  },
  {
    title: "Sklepy i audyty",
    description: "Sprawdź, co widzi klient, Google i AI",
    items: [
      { label: "Audyt sklepu pod AI", href: "/audyt-ai-dla-sklepu" },
      { label: "Pozycjonowanie sklepów internetowych", href: "/pozycjonowanie-sklepow-internetowych" },
      { label: "Audyt SEO", href: "/audyt-seo" },
      { label: "Kalkulator strat", href: "/calculator" },
    ],
  },
  {
    title: "Strony internetowe",
    description: "Strony zbudowane pod Google i AI od pierwszego dnia",
    items: [
      { label: "Tworzenie stron internetowych", href: "/tworzenie-stron-internetowych" },
      { label: "Strony internetowe w Olsztynie", href: "/strony-internetowe-olsztyn" },
      { label: "Strony internetowe w Dobrym Mieście", href: "/strony-internetowe-dobre-miasto" },
    ],
  },
];

/** Grupy do wyświetlenia: tylko pozycje z istniejącą stroną, bez pustych grup. */
export const visibleServiceGroups: ServiceGroup[] = serviceGroups
  .map((g) => ({ ...g, items: g.items.filter((i) => i.href) }))
  .filter((g) => g.items.length > 0);
