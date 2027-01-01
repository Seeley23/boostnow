# Przegląd: poprawa tytułów 5 landingów (1.01.2027)

Powód: audyt zgodności z CLAUDE.md. Tytuły i meta przez skille `seo-powerful-title` i `meta-description`. Limity: title do 60, meta do 135 znaków.

## /pozycjonowanie-geo
## Tytuł (skill seo-powerful-title)
- A „Pozycjonowanie w ChatGPT: klienci z czatu, audyt 0 zł” (53): „czat” mniej konkretny.
- B „Pozycjonowanie w ChatGPT od 800 zł: audyt 0 zł na start” (55): WYBRANY.
- C „Pozycjonowanie w ChatGPT: niech AI poleca Twoją firmę” (53): skrót „AI”.
- Powód: usunięto „Agencja GEO” (angielska nazwa na początku, właściciel jej nie zna). Fraza, cena, darmowy start, bez obietnicy miejsca.
- H1: „Pozycjonowanie w ChatGPT: żeby klient usłyszał o Twojej firmie”. Test właściciela: 1 tak, 2 tak, 3 tak.
## Meta (skill meta-description)
- WYBRANA (124): „Sprawdź za 0 zł, czy ChatGPT, Gemini i Perplexity polecają Twoją firmę. Potem od 800 zł netto miesięcznie, bez długich umów.”

## /olsztyn
## Tytuł
- A „Pozycjonowanie Olsztyn: klienci z Google i Map, audyt 0 zł” (58): WYBRANY.
- B „Pozycjonowanie w Olsztynie: klienci z Google, Map i ChatGPT” (59).
- C „Pozycjonowanie Olsztyn od 800 zł: audyt 0 zł, bez umów” (54).
- Powód: jedna fraza zamiast dwóch, bez „| BoostNow”, skutek (klienci). H1 bez zmian. Test właściciela: 1 tak, 2 tak, 3 tak.
## Meta
- WYBRANA (121): „Sprawdź za 0 zł, dlaczego klienci z Olsztyna nie widzą Twojej firmy w Google i Mapach. Potem od 800 zł netto miesięcznie.”

## /audyt-ai-dla-sklepu
## Tytuł
- A „Bezpłatny audyt sklepu pod ChatGPT: czy klient Cię znajdzie” (59): WYBRANY.
- B „…: co poprawić najpierw” (56). C „…: 3 rzeczy do poprawy” (55).
- Powód: bez skrótu „AI” i bez „| BoostNow”, początek zgodny z testem w repo, skutek (klient). Inny niż /audyt-seo.
## Meta
- WYBRANA (111): „Sprawdź za 0 zł, czy ChatGPT, Gemini i Perplexity polecają Twój sklep. Dostaniesz 3 rzeczy do poprawy na start.”
- Test w repo: dawniej 140–155 znaków, teraz do 135 (limit skilla).

## /pozycjonowanie-w-ai-olsztyn
## Tytuł
- A „Pozycjonowanie w ChatGPT Olsztyn: czy klient znajdzie Cię?” (58): WYBRANY.
- B „…: kogo polecą klientom?” (55). C „…: audyt 0 zł, od 800 zł” (55).
- Powód: „AI” zamienione na ChatGPT (skrót uznany za niezrozumiały). Ryzyko: adres zostaje z „ai”, fraza „pozycjonowanie w AI Olsztyn” jest w tytule słabsza. Sprawdzić w GSC po 4 tygodniach.
## Meta
- Bez zmian (111): „Sprawdź za 0 zł, kogo ChatGPT poleca w Olsztynie zamiast Ciebie. Potem od 800 zł netto/mies., bez długich umów.”

## /aio
## Tytuł
- A „Sklep w ChatGPT i Gemini: dane produktów, audyt 0 zł” (52): WYBRANY.
- B „Sklep w ChatGPT i Gemini: czy AI poleca Twoje produkty?” (55). C „Pozycjonowanie sklepu w ChatGPT: dane produktów, audyt 0 zł” (59): kanibalizacja z /pozycjonowanie-sklepow-internetowych.
- Powód: „AIO” to żargon. Zmieniono tytuł awaryjny w kodzie. Tytuł z CMS ma pierwszeństwo, więc sprawdzić i poprawić go w CMS.
## Meta
- WYBRANA (112): „Popraw ceny, opisy i dostępność produktów, żeby ChatGPT i Gemini polecały Twój sklep. Zacznij od audytu za 0 zł.”

## Poprawka meta pod odbiorcę (1.01.2027, skill meta-description)
Odbiorca: właściciel sklepu lub firmy, nie specjalista SEO (context.md). Usunięto nazwy Gemini i Perplexity (mało znane właścicielowi), dodano skutek: klient szuka usługi lub produktu i nie trafia do właściciela.
- /pozycjonowanie-geo (122): „Sprawdź za 0 zł, czy ChatGPT poleca Twoją firmę klientom, którzy szukają Twojej usługi. Potem od 800 zł netto miesięcznie.”
- /olsztyn (130): „Klient z Olsztyna szuka Twojej usługi w Google i na Mapach. Sprawdź za 0 zł, dlaczego nie trafia do Ciebie. Potem od 800 zł netto.”
- /audyt-ai-dla-sklepu (123): „Sprawdź za 0 zł, czy ChatGPT pokazuje Twój sklep klientom, którzy szukają Twoich produktów. Dostaniesz 3 rzeczy do poprawy.”
- /pozycjonowanie-w-ai-olsztyn (117): tylko „mies.” zamienione na „miesięcznie”.
- /aio (116): „Klient pyta ChatGPT o produkt, a Twojego sklepu nie ma w odpowiedzi? Popraw ceny i opisy. Zacznij od audytu za 0 zł.”

## Poprawka 46 meta po weryfikacji ICP (1.01.2027, skill meta-description)
Raport: `/mnt/project-files/boostnow/meta/weryfikacja-meta-icp-2027-01-01.md`. Przepisano 45 opisów (wpisy i strony: /, /calculator, /mateusz-nowotka, /glossary, jedna strona blogowa w page-meta), wszystkie do 135 znaków, bez żargonu bez objaśnienia, bez liczb bez źródła, bez dowodu z Caruma w meta. Zmiana także w schema (description) w articles.json i w client/index.html.
Nie ruszono: wpis angielski `seo-agency-for-international-markets…` (decyzja: wyłączyć z indeksu albo przepisać po angielsku), 5 szablonów miejskich (opis poprawiony, ale decyzja o indeksie otwarta), tematy tylko dla SEO-wca (llms.txt, GEO, AEO, UCP, agentic checkout). Airtable i CMS nie sprawdzano.

## Poprawa 63 title po weryfikacji CTR i ICP (1.01.2027, skill seo-powerful-title)
Raport: `/mnt/project-files/boostnow/meta/weryfikacja-title-icp-ctr-2027-01-01.md`. Przepisano 58 title wpisów oraz /, /calculator, /mateusz-nowotka, /glossary i jeden wpis w page-meta. Zasady: fraza na początku, 49–60 znaków, bez „| BoostNow” (poza stroną główną), bez pauzy i Wielkich Liter, bez „2026” na końcu bez korzyści, bez liczb bez źródła (usunięto „42%”, „TOP 1 w 120 dni”, „151 795”), bez żargonu w tytule tam, gdzie klient go nie wpisuje.
Nie ruszono: wpis angielski `seo-agency-for-international-markets…` (decyzja otwarta). H1 wpisów nie zmieniano (dalej Title Case w części starszych wpisów). Title i H1 różnią się bardziej niż wcześniej, więc warto w kolejnym kroku ujednolicić H1.
Schemat `headline` w JSON-LD (częściowo = H1) bez zmian.

## Decyzje właściciela (1.01.2027)
- Wpis angielski `seo-agency-for-international-markets…`: zarchiwizowany z 301 na /blog/pozycjonowanie-geo (shared/blog-redirects.json, .htaccess, sitemap, article-files; linki w treści przepięte). Powód: język i adresat poza ICP, brak kanibalizacji z polskimi stronami.
- H1 37 starszych wpisów ujednolicone z nowymi title (zdania zamiast Wielkich Liter i pauz, bez „[2026]”, bez „42%”); `headline` w JSON-LD zmieniony tak samo w plikach w repo.
- Airtable (baza BoostNow CMS, tabela Articles 2) nadal ma STARE SEO Title, Meta Description i Title. Workflow `sync-cms.yml` po każdym pushu na main nadpisuje articles.json, articles-metadata.json i website-cms.json danymi z Airtable, więc zmiany z PR zostaną cofnięte, dopóki Airtable nie zostanie zaktualizowany. Pole Schema JSON w Airtable też ma stary `headline`.
