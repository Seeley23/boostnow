# Przegląd: agencja-seo-barczewo (2.01.2027; landing sprzedażowy zamiast wpisu)

## Decyzja o adresie
- Stary adres: /blog/agencja-seo-barczewo-pozycjonowanie (wpis, wysoko w Google, cytowany w Przeglądzie od AI). Nowy: /agencja-seo-barczewo, 301 ze starego (shared/blog-redirects.json + .htaccess), wpis usunięty z bloga i sitemap, canonical nowego adresu, schema Service + FAQPage + BreadcrumbList.
- Powód: ten sam wzorzec co /olsztyn (5 wpisów przekierowanych 301 na landing). Adres /blog/... na stronie sprzedażowej nie ma sensu, a osobny mechanizm „landing pod adresem wpisu” wymagałby zmian w routingu, prerenderze i synchronizacji z Airtable.
- Ryzyko: chwilowy spadek lub wahania pozycji po 301 (Google musi przeliczyć adres) i możliwa zmiana cytowanego adresu w Przeglądzie od AI. Ograniczenie: Przegląd od AI cytuje też wpis /blog/seo-dla-firm-barczewo-strategia-pozycjonowania-malych-firm-2026 (źródło boostnow.pl +1 na zrzutach z 2.01.2027). Ten wpis zostaje bez zmian treści, dostaje tylko ramkę linkującą do landingu.

## Tytuł (skille seo-powerful-title, meta-description; 2.01.2027)
Słowo kluczowe: „agencja SEO Barczewo”, intencja komercyjna/transakcyjna.
- Title A „Agencja SEO Barczewo: pozycjonowanie od 800 zł | BoostNow” (57) WYBRANY.
- Title B „Agencja SEO Barczewo: więcej klientów z Google, od 800 zł” (57).
- Title C „Agencja SEO Barczewo: 5 kryteriów wyboru i cena | BoostNow” (58). Zachowuje „5 kryteriów” ze starego tytułu, ale to intencja informacyjna, więc kryteria zostały jako sekcja H2, nie jako tytuł.
- Powód wyboru A: fraza na początku, cena filtruje zapytania, mówi wprost, co kupuje właściciel firmy. Test właściciela: zrozumiały, skutek (pozycjonowanie, cena), bez angielskich nazw.
- H1: „Agencja SEO Barczewo: niech klient z okolicy znajdzie Twoją firmę” (skutek dla klienta; fraza w H1).
- Meta: WYBRANA (119) „Szukasz agencji SEO w Barczewie? Bezpłatny audyt, potem od 800 zł netto/mies. Google, Mapy i ChatGPT, bez długich umów.” Inne: „Pozycjonowanie firm z Barczewa w Google, Mapach i ChatGPT. Bezpłatny audyt, potem od 800 zł netto/mies. Bez długich umów.” (121); „Sprawdź za 0 zł, czemu klienci z Barczewa nie znajdują Twojej firmy. Potem od 800 zł netto/mies., bez długich umów.” (115).

## Co zachowano ze starego wpisu (cytowane przez AI)
Profil Firmy w Google, strona pod region, NAP i katalogi, widoczność w AI, „orientacyjne koszty i czas” (sekcja cen), „5 kryteriów wyboru” (osobna sekcja), FAQ (agencja, koszt, czas, freelancer, okolice).

## Co usunięto (liczby bez źródła)
78% Polaków (Statista), 42% klientów AI, 60%/40% rynku zapytań, 50–70% ruchu, widełki 800–1 500 i 1 500–3 000 zł, 4–8 miesięcy, „monopol cytowań”, przypisanie pracy Princeton do „Kanu”, RUD Studio jako „fashion”. Cena: tylko „od 800 zł netto” (jak na reszcie strony). Czas: tylko 30 dni Perplexity i 60–90 dni Przegląd od AI Google z istniejących stron, jako obserwacje z wdrożeń.
Liczby na stronie: badanie 464 stron firm z Olsztyna i powiatu (29.12.2026, jak na /olsztyn, z zastrzeżeniem, że to nie samo Barczewo) i case Caruma (jak na /pozycjonowanie-stron).

## Do sprawdzenia po wdrożeniu
- Search Console: pozycje i kliknięcia dla „agencja seo barczewo”, „pozycjonowanie barczewo” przez 4–8 tygodni; czy Google zaindeksował nowy adres (Sprawdzenie adresu URL, zgłoszenie do indeksacji).
- Czy Przegląd od AI cytuje nowy adres lub wpis /blog/seo-dla-firm-barczewo....
- Airtable: rekord wpisu jest pomijany przez sync dzięki blog-redirects.json, można go zarchiwizować.
- 390 px: niesprawdzone w tej sesji.
