# Changelog SEO / GEO

## 2026-12-29: kanibalizacja „SEO” (3 wpisy -> 1)
- /blog/seo i /blog/co-to-jest-seo połączone z /blog/seo-co-to (301 w .htaccess, shared/blog-redirects.json, usunięte z sitemap.xml i bulk-index-urls.mjs, Glossary i linki w treści przepięte).
- Powód: te same zapytania („seo”, „seo co to”, „co to jest seo”), te same sekcje i case Caruma; seo i seo-co-to miały po ok. 1750 słów. Danych GSC/Ahrefs do wyboru zwycięzcy nie było (Ahrefs: plan, Supermetrics: wygasły trial), więc wybór wg treści: seo-co-to jest już „stroną główną tematu” w seo-cluster/cluster-plan.md, w stopce i llms.txt.
- 29.12 (po scaleniu PR #245): rekord seo-co-to w Airtable zaktualizowany (Title/H1, SEO Title, Meta Description, Content, Schema JSON z 7 pytaniami FAQ, dateModified 29.12), liczby bez źródła usunięte, Caruma „z 1 209 do 151 795”. Rekordy seo i co-to-jest-seo: Status „Archived (301)”, bez usuwania. Dane strony odświeży sync z Airtable.
- (zrobione) Do zrobienia w Airtable (title/meta przez skille): dopisać do seo-co-to unikalne sekcje z połączonych wpisów (3 ery SEO, mapa klastrów, „ile klientów tracisz”, wybór agencji). Usunąć lub zarchiwizować oba rekordy, żeby sync ich nie przywracał (sync je pomija wg blog-redirects.json).

## 2026-12-16: wpis 1 (rano): UCP Google w Polsce
- Nowy wpis /blog/ucp-google-sklep-w-polsce (Airtable rec6VFD9NGHvXaqUD), fraza „ucp google”. Article + FAQPage (5). Title i meta ze skilli, test właściciela w reviews.
- Plan z 2.12 zakładał „brak polskiej strony”; SERP 16.12 pokazał 10 polskich wyników. Kąt zmieniony: według pomocy Google UCP dotyczy USA, Kanady, Australii, Polski brak. Fakty tylko z 4 stron Google otwartych 16.12.
- Linki do wpisu: /blog/sklep-w-gemini, /blog/agentic-commerce (airtable-replace), llms.txt.
- Do zgłoszenia w GSC: /blog/ucp-google-sklep-w-polsce.

## 2026-12-15: zaległy wpis z 12.12: sklep na IdoSell w ChatGPT
- Nowy wpis /blog/sklep-idosell-w-chatgpt (Airtable receUTKwdx5Z48lR6), fraza „sklep idosell w chatgpt”. Article + FAQPage (5). Title i meta ze skilli, test właściciela w reviews.
- Kąt: Agentic Checkout w IdoSell to czat w sklepie, nie zakupy w ChatGPT. Fakty IdoSell z idosell.com i pomoc.idosell.com (hosty dodane do środowiska 15.12). Twierdzenie prasowe o UCP pominięte.
- Linki do wpisu: /blog/sklep-woocommerce-w-chatgpt, /blog/sklep-shoper-w-chatgpt, /blog/sklep-prestashop-w-chatgpt (airtable-replace), llms.txt.
- Do zgłoszenia w GSC: /blog/sklep-idosell-w-chatgpt.

## 2026-12-11: wpis 2 (po południu): sklep na PrestaShop w ChatGPT
- Nowy wpis /blog/sklep-prestashop-w-chatgpt (Airtable recsVHteMjKSXL8rh), fraza „sklep prestashop w chatgpt”. Article + FAQPage (5). Title i meta ze skilli, test właściciela w reviews.
- SERP 11.12: top 10 to moduły (czat, opisy, tłumaczenia); kąt: moduł w sklepie ≠ polecenie w ChatGPT. Brak nazw modułów.
- prestashop.com poza listą sieci: żadnych twierdzeń o funkcjach PrestaShop; fakty z OpenAI/Google otwartych 11.12.
- Linki do wpisu: /blog/sklep-woocommerce-w-chatgpt, /blog/sklep-shoper-w-chatgpt (airtable-replace), llms.txt.
- Do zgłoszenia w GSC: /blog/sklep-prestashop-w-chatgpt.

## 2026-12-11: wpis 1 (rano): sklep na Shoperze w ChatGPT
- Nowy wpis /blog/sklep-shoper-w-chatgpt (Airtable rectHOkTtE9wkIF1a), fraza „sklep shoper w chatgpt”. Article + FAQPage (5). Title i meta ze skilli, test właściciela w reviews.
- shoper.pl zablokowany w sieci sesji: twierdzenia o funkcjach Shopera usunięte (notatka w reviews), fakty tylko z OpenAI/Google.
- Linki do wpisu: /blog/sklep-woocommerce-w-chatgpt, /blog/jak-dodac-sklep-do-chatgpt (airtable-replace), llms.txt.
- Do zgłoszenia w GSC: /blog/sklep-shoper-w-chatgpt.

## 2026-12-10: wpis 2 (po południu): jak dodać sklep do ChatGPT
- Nowy wpis /blog/jak-dodac-sklep-do-chatgpt (Airtable recNZHUj2dNhjLJ2H), frazy „jak dodać sklep do chatgpt”, „jak dodać produkty do chatgpt”. Article + FAQPage (5). Title i meta ze skilli, test właściciela w reviews.
- SERP 10.12: 5 polskich instrukcji „jak dodać firmę do ChatGPT” od połowy listopada – temat już nie błękitny; kąt sklepu (produkty, statystyki, czego profil nie da).
- Linki do wpisu: /blog/chatgpt-merchants, /blog/chatgpt-poleca-produkt-u-innego-sprzedawcy (airtable-replace), llms.txt.
- Do zgłoszenia w GSC: /blog/jak-dodac-sklep-do-chatgpt.

## 2026-12-10: wpis 1 (rano): produkty sklepu w Gemini
- Nowy wpis /blog/sklep-w-gemini (Airtable rec56YzGYB6sv42Ua), fraza „jak pojawić się z produktami sklepu w gemini”. Article + FAQPage (5). Title i meta ze skilli, test właściciela w reviews.
- Kąt: zakupy w Gemini nie działają w Polsce (pomoc Google 10.12), ale darmowe informacje o produktach z Merchant Center mogą być w Gemini; 4 kroki na dziś.
- Linki do wpisu: /blog/agentic-commerce, /blog/jak-pojawic-sie-w-google-ai-mode, /blog/seo-pod-ai-overviews (airtable-replace), llms.txt.
- Do zgłoszenia w GSC: /blog/sklep-w-gemini.

## 2026-12-09: wpis 2 (po południu): sklep na WooCommerce w ChatGPT
- Nowy wpis /blog/sklep-woocommerce-w-chatgpt (Airtable recEvsiFn9AaM3Ute), frazy „sklep woocommerce w chatgpt”, „woocommerce chatgpt”. Article + FAQPage (5). Title i meta ze skilli, test właściciela w reviews.
- Linki do wpisu: /blog/chatgpt-merchants, /blog/chatgpt-nie-widzi-sklepu (airtable-replace), llms.txt.
- Do zgłoszenia w GSC: /blog/sklep-woocommerce-w-chatgpt.

## 2026-12-09: poziome przewijanie wpisów na telefonie
- Kontrola na żywo nowego wpisu (390 px) wykazała szerokość 592 px: długie adresy w „Źródłach” nie łamały się. Dotyczyło wszystkich wpisów ze źródłami (np. opisy 509 px, zakupy 421 px).
- Poprawka: overflow-wrap:anywhere dla linków, akapitów i list w treści wpisu (i w wersji startowej .pr). Test lokalny: 390 px na 3 wpisach.

## 2026-12-09: wpis 1 (rano): ChatGPT pokazuje złą cenę produktu
- Nowy wpis /blog/chatgpt-zla-cena-produktu (Airtable recQRrYKMgW2nvMNE), fraza „chatgpt pokazuje złą cenę produktu”. Article + FAQPage (5). Title i meta ze skilli, test właściciela w reviews.
- Fakty: help.openai.com 11128490, chatgpt.com/pl-PL/merchants, Google Merchant Center 6098334, Google product-snippet.
- Linki do wpisu: /blog/zakupy-w-chatgpt, /blog/opisy-produktow-pod-chatgpt (airtable-replace), llms.txt.
- Do zgłoszenia w GSC: /blog/chatgpt-zla-cena-produktu.

## 2026-12-08: koniec „podwójnego ładowania” strony
- Problem (zgłosił właściciel): najpierw uproszczona wersja tekstowa (prerender z własnym nagłówkiem .pr), po 1–2 s podmieniana przez właściwą stronę React. Do tego <html> bez klasy „dark” do czasu startu Reacta.
- Poprawka: strona główna, /aio, /mateusz-nowotka, /calculator, /audyt-ai-dla-sklepu, /pozycjonowanie-geo, /olsztyn mają w HTML prawdziwy wygląd strony (render komponentu z Navigation/Footer, bez wrappera .pr); usunięte startowe przesunięcia animacji; <html class="dark"> w szablonie.
- Test (Playwright, wolne łącze, CPU x4): pierwszy widoczny kadr = docelowy wygląd; różnica przed/po starcie Reacta tylko baner cookies.
- Zostało: wpisy blogowe, /blog, /glossary, regulamin i polityki nadal mają wersję tekstową (.pr) dopasowaną wcześniej rozmiarami; do przeglądu osobno.

## 2026-12-08: korekta pomiaru „sklep w chatgpt”
- Błąd w raporcie z pomiaru: napisałem „1 → poza top 10”. Serper zwraca tylko 8 wyników organicznych (strona 2 i num=20 nie działają), więc prawda to „nie ma nas w top 8”.
- Search Console (30 dni): 0 wyświetleń na zapytania zawierające „sklep w chat” i 0 wyświetleń strony /blog/sklep-specjalistyczny-w-chatgpt. TOP 1 z 3.12 to jeden pomiar Serpera, niepotwierdzony w Google.
- Dziś top 3 na „sklep w chatgpt” to strony OpenAI (pomoc, merchants, chatgpt.com); intencja: oficjalne informacje. Nasz wpis o sklepie niszowym jest #1 na „sklep niszowy w chatgpt”.
- Zasada na przyszłość: spadek/wzrost raportujemy dopiero po potwierdzeniu w GSC albo w 2 kolejnych pomiarach; Serper opisujemy jako „top 8”.

## 2026-12-08: poprawka tytułu (uwaga właściciela)
- Przegląd 4 tytułów testem właściciela przez seo-powerful-title i meta-description: agentic-commerce, chatgpt-merchants, chatgpt-ads-czy-pozycjonowanie, jak-pojawic-sie-w-google-ai-mode (title, H1, meta, schema; warianty w reviews). Wiersz 21.12 („ai kupuje za klienta”) wstrzymany: kanibalizacja z /blog/agentic-commerce.
- /blog/chatgpt-instant-checkout, druga poprawka (właściciel nie zrozumiał „bez Twojego sklepu”): title „Płatność w ChatGPT: klient zapłaci w czacie czy w sklepie?”, nowe H1 i meta, przez seo-powerful-title i meta-description.
- /blog/opisy-produktow-pod-chatgpt: tytuł przepuszczony przez seo-powerful-title. Title „Opisy produktów pod ChatGPT: 7 zasad, by AI polecało sklep”, H1 „…jak pisać, żeby AI polecało Twój sklep”. Warianty w reviews.
- /blog/chatgpt-instant-checkout: title „Instant Checkout w ChatGPT: czy działa w Polsce?” był niezrozumiały dla właściciela sklepu i łamał zasadę „Język właściciela sklepu” z 2.12. Nowy: title „Czy klient kupi w ChatGPT bez Twojego sklepu? | BoostNow”, H1 „Czy klient kupi w ChatGPT bez Twojego sklepu? (Instant Checkout)”, nowa meta. Airtable + schema.
- Plan: dodany krok 3a „Test właściciela” (bloker) w procesie artykułu.
- Do przeglądu tym samym testem: agentic-commerce, chatgpt-merchants, chatgpt-ads-czy-pozycjonowanie, jak-pojawic-sie-w-google-ai-mode (ostrożnie: część ma wyświetlenia w GSC na angielską frazę).

## 2026-12-08: wpis 2 (po południu): ChatGPT Instant Checkout
- Nowy wpis /blog/chatgpt-instant-checkout (Airtable recpunJb4w66ZDofJ), frazy „chatgpt instant checkout”, „instant checkout chatgpt polska”, „agentic checkout chatgpt”. Article + FAQPage (5).
- Nowy kąt zamiast planowanego: OpenAI rezygnuje z własnej płatności w czacie (chatgpt.com/pl-PL/merchants, 8.12). Zestawienie 2025 (openai.com, 29.09.2025: prowizja, Etsy) z dziś (brak opłat, zakup u sprzedawcy, USA). Wallet (help.openai.com 20001654): część płatnych użytkowników w USA, agent kończy zakup, zamówienie obsługuje sklep.
- Uwaga: źródła OpenAI nie są w pełni spójne (strona sprzedawców vs pomoc o Wallet); we wpisie oba stany opisane osobno, bez dat, których OpenAI nie podaje.
- Linki do wpisu: /blog/zakupy-w-chatgpt, /blog/agentic-commerce (airtable-replace), llms.txt.
- Do zgłoszenia w GSC: /blog/chatgpt-instant-checkout.

## 2026-12-08: wpis 1 (rano): opisy produktów pod ChatGPT
- Nowy wpis /blog/opisy-produktow-pod-chatgpt (Airtable recKZ2433LmpX0Hfd), frazy „opisy produktów pod chatgpt”, „jak pisać opisy produktów pod ai”. Article + FAQPage (5).
- Fakty: help.openai.com 11128490 (ChatGPT może upraszczać nazwy i opisy; źródła danych), Google Merchant Center: opis (5000 zn., 160–500 zn.) i tytuł (150 zn., 70 widocznych). Przykład przed/po oznaczony jako wymyślony.
- Kąt: SERP TOP 1 to poradniki z poleceniami do ChatGPT; my piszemy, jak ChatGPT czyta opis.
- Linki do wpisu: /blog/chatgpt-poleca-konkurencje, /blog/zakupy-w-chatgpt (airtable-replace), llms.txt.
- Do zgłoszenia w GSC: /blog/opisy-produktow-pod-chatgpt.

## 2026-12-08: cotygodniowy pomiar 100 fraz (zaległy z 7.12)
- Serper (gl/hl=pl, 8.12, jeden pomiar, wyniki z jednej chwili) + GSC 8.11–6.12. Dane: .seoagent/measure/serp-2026-12-08.json, top1.json.
- TOP 1: 0 (tydzień temu 2). TOP 3: 2. TOP 10: 4.
  - „chatgpt nie widzi mojego sklepu”: 1 → 2; Google pokazuje teraz /blog/chatgpt-nie-widzi-mojej-strony zamiast /blog/chatgpt-nie-widzi-sklepu.
  - „sklep w chatgpt”: 1 → poza widocznymi wynikami (pierwsza jest pomoc OpenAI).
  - Nowe: „jak sprawdzić czy chatgpt poleca mój sklep” #3 (/blog/chatgpt-poleca-produkt-u-innego-sprzedawcy), „strony internetowe dywity” #6, „marketing dobre miasto” #6.
- GSC (28 dni): „agentic commerce” 11.8 (17 wyśw., 1 klik), „pozycjonowanie stron olsztyn” 15.9, „seo olsztyn” 16.4.
- Airtable Frazy: wszystkie 100 rekordów (status, pozycje, URL, wynik nr 1, data, historia).
- Plan: 3 frazy „Brak strony” dopisane na 20–22.12.
- Uwaga: pierwszy przebieg Serpera zwrócił 30 pustych wyników; powtórzone i wszystkie dały dane. Pustych wyników nie zapisujemy jako „poza top 10”.

## 2026-12-08 (wpis z 7.12 rano, opóźniony przez restarty)
- Nowy wpis /blog/chatgpt-ads-czy-pozycjonowanie (frazy „chatgpt ads czy pozycjonowanie”, „reklama w chatgpt dla sklepu”). Fakty z 7 stron help.openai.com; Polska w samoobsłudze reklam.
- Linki do wpisu: /blog/ile-kosztuje-pozycjonowanie-w-chatgpt (FAQ), /blog/chatgpt-poleca-konkurencje. llms.txt uzupełniony.
- Do zgłoszenia w GSC: /blog/chatgpt-ads-czy-pozycjonowanie.

## 2026-12-06 (wpis po południu)
- Nowy wpis /blog/chatgpt-merchants (frazy „chatgpt merchants”, „chatgpt merchants polska”): decyzja, czy zgłaszać sklep; formularz na końcu.
- Nowy fakt (chatgpt.com/pl-PL/merchants, 6.12): OpenAI rezygnuje z Natychmiastowej płatności w ChatGPT. Poprawiony akapit w /blog/zakupy-w-chatgpt.
- Linki do wpisu: /blog/zakupy-w-chatgpt, /blog/agenci-zakupowi-ai. llms.txt uzupełniony.
- Do zgłoszenia w GSC: /blog/chatgpt-merchants.

## 2026-12-06 (wpis rano)
- Zmiana tematu: case study SU-2 przeniesione (brak danych klienta). Nowy wpis /blog/ruch-z-chatgpt-w-google-analytics: kanał „Asystent AI” w GA4 wg pomocy Google.
- Linki do wpisu: /blog/search-console-raport-ai, /blog/chatgpt-poleca-konkurencje. llms.txt uzupełniony.
- Do zgłoszenia w GSC: /blog/ruch-z-chatgpt-w-google-analytics.

## 2026-12-05 (mapa strony)
- sitemap.xml: 78 adresów, wszystkie 200, 64/64 wpisy, brak zbędnych. Błąd: lastmod = dzień synchronizacji dla wszystkich wpisów (sync-airtable.cjs ustawiał date na „dziś”). Poprawka: data z Article.dateModified/datePublished, potem data utworzenia rekordu.

## 2026-12-05 (wpis po południu)
- Nowy wpis /blog/zakupy-w-chatgpt (fraza „zakupy w chatgpt”). Kąt: 6 elementów wyników zakupowych wg pomocy OpenAI i skutki dla sprzedaży.
- Linki do wpisu: /blog/agentic-commerce, /blog/agenci-zakupowi-ai. llms.txt uzupełniony.
- Do zgłoszenia w GSC: /blog/zakupy-w-chatgpt.

## 2026-12-05 (wpis rano)
- Zmiana tematu: „jak wybrać agencję…” (czerwony ocean: strony agencji i artykuły sponsorowane, fraza spoza tabeli Frazy) zamieniona na „chatgpt poleca mój produkt u innego sprzedawcy” (z 10.12). 10.12 po południu: „jak dodać sklep do chatgpt” (Business Hub).
- Nowy wpis /blog/chatgpt-poleca-produkt-u-innego-sprzedawcy. Nowy fakt: od 19.11.2026 sklepy spoza USA mogą przejąć firmę w ChatGPT (Business Hub, openai.com).
- Linki do wpisu: /blog/chatgpt-poleca-konkurencje, /blog/agenci-zakupowi-ai. llms.txt uzupełniony.
- Do zgłoszenia w GSC: /blog/chatgpt-poleca-produkt-u-innego-sprzedawcy.

## 2026-12-04 (wpis po południu)
- Nowy wpis /blog/chatgpt-poleca-konkurencje (frazy „chatgpt poleca konkurencję”, „jak sprawić żeby chatgpt polecał mój sklep”). Kąt: test porównawczy z konkretnym sklepem konkurencji (odróżnia od /blog/chatgpt-nie-widzi-sklepu). Źródła: help.openai.com (2 strony), chatgpt.com/merchants, support.google.com.
- Linki do wpisu: /blog/chatgpt-nie-widzi-sklepu, /blog/sklep-specjalistyczny-w-chatgpt, /blog/agenci-zakupowi-ai. llms.txt uzupełniony.
- Do zgłoszenia w GSC: /blog/chatgpt-poleca-konkurencje.

## 2026-12-04 (szybkość strony)
- Lighthouse (telefon, lokalnie): strona główna 67→96, /blog 77→97, /o-nas 73→94, wpis 79→96.
- JS: każda podstrona w osobnym pliku (React.lazy), baner cookies i powiadomienia ładowane osobno, jsxLocPlugin tylko w trybie dev. Główny plik 1,2 MB → ok. 400 KB.
- LCP: prerender ma te same rozmiary nagłówka i akapitów co React, więc podmiana nie przesuwa LCP.
- CLS na /blog 0,206→0: usunięte content-visibility z siatki wpisów i treści artykułu.
- .htaccess: Cache-Control (JS/CSS z hashem rok, fonty rok, obrazy 30 dni, HTML no-cache).

## 2026-12-04 (wpis rano)
- Nowy wpis /blog/agentic-commerce (fraza „agentic commerce” + „agentic commerce co to”, grupa Agenci zakupowi AI, wcześniej „Brak strony”). Źródła: blog.google, developers.google.com/merchant/ucp, openai.com (3 strony), chatgpt.com/merchants.
- Linki do wpisu: /blog/agenci-zakupowi-ai (sekcja Polska), /blog/jak-pojawic-sie-w-google-ai-mode (sekcja Czym jest). llms.txt uzupełniony.
- Do zgłoszenia w GSC: /blog/agentic-commerce.

## 2026-12-02 (cykl 1, audyt + plan)
- Audyt: `.seoagent/audit/latest.md`. Najważniejsze: 403 dla GPTBot/ClaudeBot/PerplexityBot/CCBot z zapory hostingu; 60/72 adresów z mapy w indeksie.
- Punkt startowy GSC (1.09–29.11): 323 zapytania, 15 na TOP 1, 49 z kanibalizacją, 63 długie (8+ słów).
- Nowy wpis /blog/search-console-raport-ai (nowe raporty AI w Search Console z 1.12.2026, źródła sprawdzone na developers.google.com).
- /blog/jak-pojawic-sie-w-google-ai-mode: usunięte nieaktualne zdanie, że GSC nie ma raportu AI; link do nowego wpisu.
- `.htaccess`: mail.boostnow.pl → 301 na boostnow.pl (host miał wyświetlenia w GSC).
- Różnica z poprzednim planem: Serply nie powtórzony (pomiar z 1.12). Search Analytics API (aktualizacja z 16.11.2026) nie udostępnia danych funkcji AI, więc raport AI czytamy w interfejsie GSC.
- /blog/search-console-raport-ai: nowy title „AI Overviews w Search Console: jak sprawdzić kliknięcia” i H1 „Jak sprawdzić ruch z AI Overviews w Search Console (grudzień 2026)” (stary był zbyt techniczny: „raport AI”, „grupy zapytań AI” to język panelu, nie wyszukiwań).
- /blog/search-console-raport-ai: nowy meta description (128 znaków) z pytaniem czytelnika. Zasada: title/meta/tagi zawsze przez 3 skille (context.md).
- Do zgłoszenia w GSC: /blog/search-console-raport-ai, /blog/jak-pojawic-sie-w-google-ai-mode.

## 2026-12-01 – 2026-12-02
- Przekierowania 301 dla 14 starych adresów bloga, www → boostnow.pl, 404 dla nieistniejących wpisów.
- Połączenia (301): tanie-pozycjonowanie → tanie-pozycjonowanie-stron; 3 wpisy o Olsztynie → /olsztyn; generative-engine-optimization → geo-co-to-jest.
- Synchronizacja przepina ~100 linków wewnętrznych ze skróconymi adresami (`scripts/blog-links.cjs`).
- Plan grup fraz (85 fraz, 13 grup) i pomiar Google na żywo przez Serply (BoostNow w top 10 na 1/85).
- /pozycjonowanie-geo: H1 „Agencja GEO”, 5 pytań o agencję jako H3, tabela „jak sprawdzić agencję”, 12 pytań w FAQPage.
- Przepisane: agencja-seo-ai, pozycjonowanie-stron-poznan, geo-co-to-jest, jak-pojawic-sie-w-chatgpt, pozycjonowanie-wizytowki-google (Local Pack), pozycjonowanie-lokalne, seo-dla-prawnika, Warszawa, Kraków, Wrocław, Katowice.
- Usunięte niesprawdzalne liczby (46% kliknięć, 76% Statista i podobne) i sprzeczne ceny.

## 2026-12-02 — NAP i treści bez zmyślonych liczb (PR #57, #58)
- Telefon usunięty ze schema i stopki; wszędzie adres + e-mail (prerender, Footer.tsx, /kontakt, /o-nas).
- Airtable Page_Sections: strona główna z potwierdzonymi dowodami (Caruma, SU-2, RudStudio), /kontakt i /o-nas z prawdziwą treścią zamiast szablonu.
- Usunięte: „+156% konwersji”, „30-150%”, „80% szybciej”, ROAS 150%, „klient X 300%”, „50% ruchu z AI”.
- 301: /aio-ecommerce → /audyt-ai-dla-sklepu, /oblicz-straty → /calculator, /slownik → /glossary; sitemap, stopka, llms.txt poprawione.
- Do decyzji właściciela: sekcje wideo i pozycjonowanie CRO/neuromarketing na stronie głównej.

## 2026-12-03 — Wpis 1: ile kosztuje pozycjonowanie w ChatGPT
- Nowy wpis /blog/ile-kosztuje-pozycjonowanie-w-chatgpt (Airtable recLh4sodddTcN5ab), Article + FAQPage (5 pytań), BreadcrumbList automatycznie.
- Linki do nowego wpisu: /blog/ile-kosztuje-pozycjonowanie (sekcja AI + Powiązane; „Tryb AI” → Google AI Mode), /blog/seo-pod-ai-overviews.
- llms.txt: wpis w sekcji „Sklepy w ChatGPT…”.
- Poprawka: industries.json Caruma „1 209 kliknięć” → „wcześniej 1 209” (to wyświetlenia z poprzednich 90 dni).

## 2026-12-03 — Caruma: 379 kliknięć (decyzja właściciela)
- Właściciel potwierdził 379 kliknięć (nie 376). Zamiana w 14 wpisach w Airtable przez `scripts/airtable-replace.cjs` (workflow „Airtable find and replace”, ręczne uruchomienie): „376 kliknięć (+974%)” → „379 kliknięć (+983%)” (35 → 379).
- Właściciel: wpis /blog/ile-kosztuje-pozycjonowanie zostaje z nazwami agencji w cennikach (świadomy wyjątek od zasady).
- Regulamin i polityka prywatności: nowa lista usług zatwierdzona i scalona (PR #62).

## 2026-12-03 — Tylko błękitny ocean, 100 fraz w Airtable
- Decyzja właściciela: piszemy wyłącznie pod frazy błękitnego oceanu. Tabela „Frazy” (100 fraz, 4 grupy) z punktem startowym: TOP 1 = 2, poza top 8/brak danych = reszta, 59 bez strony.
- Plan: 4.12 rano → agentic commerce; 16.12 → UCP Google; 17.12 → strony internetowe Dobre Miasto; 18.12 → Biskupiec i Lidzbark Warmiński (zamiast fraz z czerwonego oceanu).
- Nowe zadanie: co poniedziałek pomiar + poprawki fraz z pozycji 2–15 + odświeżenie 2 starych wpisów.

## 2026-12-03 — Krok „Pytania i nowy kąt” w procesie artykułu
- Właściciel: z `content-research-writer` bierzemy fazę 1. Przed pisaniem: 3–5 pytań czytelnika (PAA, długie pytania z GSC, fora) i luka w top 5. Pytania → H2 i FAQ, kąt → krótka odpowiedź na górze. Zapis w notatce przeglądu.

## 2026-12-03 — Wpis 2: agenci zakupowi AI
- Nowy wpis /blog/agenci-zakupowi-ai (Airtable recThvTTxgMgB4RWx), Article + FAQPage (5), BreadcrumbList automatycznie. Fakty: openai.com (asystent zakupowy), chatgpt.com/merchants (3.12.2026).
- Linki do wpisu: /blog/ile-kosztuje-pozycjonowanie-w-chatgpt, /blog/chatgpt-nie-widzi-sklepu (przez airtable-replace), llms.txt.
- Do zrobienia 4.12: wpis „agentic commerce” musi linkować do tego wpisu i odwrotnie.

## 17.12.2026 (wpis 1 rano): strony internetowe Dobre Miasto
- Nowy wpis /blog/strony-internetowe-dobre-miasto (Airtable recD9ZqjY5ZUpFgSS), Article + FAQPage (5), BreadcrumbList automatycznie. Temat z planu (wiersz 17.12, fraza „strony internetowe dobre miasto”, 3.12: brak strony). Dane: adres i e-mail z Footer/OrganizationSchema, dowód SU-2 z context.md; brak nowych liczb, brak ceny wykonania strony (oferta: audyt + od 800 zł netto).
- Linki do wpisu: z /blog/marketing-internetowy-dla-firm-w-dobrym-miescie-strategia-2026 i /blog/marketing-dla-malych-firm-olsztynek-... (airtable-replace), llms.txt.

## 23.12.2026 (nadrobienie wpisu 18.12): pozycjonowanie Biskupiec i Lidzbark Warmiński
- Nowy wpis /blog/pozycjonowanie-biskupiec-lidzbark-warminski (Airtable rec1x2By5oOAIcAf6), Article + FAQPage (5), BreadcrumbList automatycznie. Wiersz planu 18.12 (frazy „pozycjonowanie biskupiec”, „pozycjonowanie lidzbark warmiński”; SERP 18.12: strony agencji, brak poradnika „sprawdź sam”). Bez liczb poza ceną od 800 zł netto, bez odległości i liczby mieszkańców (brak źródła).
- Linki: z /blog/marketing-internetowy-dla-firm-w-dobrym-miescie-strategia-2026 i /blog/marketing-dla-malych-firm-olsztynek-... (airtable-replace), llms.txt.

## 23.12.2026 (wpis 1 rano): przygotowanie sklepu na agentów AI
- Nowy wpis /blog/przygotowanie-sklepu-na-agentow-ai (Airtable rec9b1Q8DP4WgJSx5), Article + FAQPage (5), BreadcrumbList automatycznie. Wiersz planu 20.12 nadrobiony (frazy „przygotowanie sklepu na agentów ai”, „sklep gotowy na agentów ai”). Lista 8 punktów TAK/NIE, bez faktów o platformach i bez liczb (SERP 23.12: wiele polskich poradników, kąt: do odhaczenia w 20 minut).
- Linki: z /blog/chatgpt-nie-widzi-sklepu i /blog/agentic-commerce (airtable-replace), llms.txt.
- Runda researchu nadrobiona: tematy 23–31.12 w .seoagent/content-plan-30.md (PR #157).
- 23.12: wdrożenie po resecie listy zamian (96c7660) padło na timeoucie FTP (Timeout control socket), nie na treści. Ponowione kolejnym commitem; uprawnienia tokenu nie pozwalają na rerun ani workflow_dispatch.

## 23.12.2026 – pomiar tygodniowy 100 fraz (nadrobiony 24.12)
- Serper (PL, ok. top 10 wyników) + GSC (sc-domain:boostnow.pl, 24.11–21.12, wymiar query); zapisane w Airtable „Frazy” (status, pozycje, wyświetlenia, wynik nr 1, historia).
- Statusy po pomiarze: TOP 1 – 2; TOP 4-10 – 5; Poza top 10 – 79; Brak strony – 14. Poprzednio (8.12): TOP 2-3 – 2; TOP 4-10 – 2; Poza top 10 – 81; Brak strony – 15.
- TOP 1 (Serper): „jak pojawić się z produktami w gemini” (/blog/sklep-w-gemini), „chatgpt poleca mój produkt u innego sprzedawcy”. Zmiany raportujemy jako trend dopiero po potwierdzeniu w GSC albo w 2 kolejnych pomiarach (reguła z 8.12).
- GSC ogółem (28 dni): 5 754 wyświetleń, 23 kliknięcia. Frazy z wyświetleniami z listy 100: 12 (m.in. „agentic commerce”: 51 wyśw., poz. 9,2).
- Nie wykonane w tym pomiarze: agent „prawie na szczycie” (poprawki do 3 wpisów), odświeżenie 2 starych wpisów. Do zrobienia osobno.

## 24.12.2026 – poprawki „prawie na szczycie” (spadki z pomiaru 23.12)
- Frazy „chatgpt nie widzi mojego sklepu”, „jak sprawdzić czy chatgpt poleca mój sklep”: /blog/chatgpt-nie-widzi-sklepu dostał rozdzielenie ról z /blog/chatgpt-nie-widzi-mojej-strony (link na górze), zdanie o samodzielnym teście w „Bezpośredniej odpowiedzi”, link z /blog/przygotowanie-sklepu-na-agentow-ai z anchorem na sekcję #test. Zamiany przez airtable-replace.
- Do zrobienia: przepisanie /blog/kto-robi-dobre-strony-internetowe-w-dywitach (stary format, tezy bez źródeł) w formacie z 17.12; krótka odpowiedź i link w starszym wpisie o marketingu w Dobrym Mieście.

## 24.12.2026 – poprawki po audycie (skill seo-geo-aeo-master)
- CTA w środku wpisów: strony-internetowe-dobre-miasto, pozycjonowanie-biskupiec-lidzbark-warminski, przygotowanie-sklepu-na-agentow-ai, ucp-google-sklep-w-polsce (airtable-replace).
- przygotowanie-sklepu-na-agentow-ai: dwa nagłówki H2 jako pytania („Czy Twój sklep jest gotowy? 8 punktów TAK/NIE”, „Jak sprawdzić w ChatGPT, czy poleca Twój sklep?”).
- Audyt: schemat autora na stronach ma już Person z sameAs (LinkedIn) i knowsAbout z shared/author.ts, więc brak sameAs w inline Article w Airtable nie jest problemem na żywo.
- Do zrobienia: przepisanie /blog/kto-robi-dobre-strony-internetowe-w-dywitach; krótka odpowiedź i link w starszym wpisie o marketingu w Dobrym Mieście.
- 24.12: przepisano /blog/kto-robi-dobre-strony-internetowe-w-dywitach (nowy title, H1, meta, treść, schema; szablon jak Dobre Miasto). Do zrobienia: krótka odpowiedź w starszym wpisie o marketingu w Dobrym Mieście.
- 24.12: marketing-internetowy-dla-firm-w-dobrym-miescie: ceny 900–2 200 PLN zastąpione ofertą od 800 zł po audycie, link do testu na 10 minut (airtable-replace).
- 24.12: lista zamian Airtable wyczyszczona po poprawce wpisu o marketingu w Dobrym Mieście (zmieniono 1 rekord).
- 24.12: wpis marketing Dobre Miasto: usunięto stare ceny z FAQ w schema (airtable-replace).
- 24.12: schema (Service i FAQ) wpisu marketing Dobre Miasto poprawiona bezpośrednio w Airtable (workflow zamian rusza tylko pole Content); lista zamian wyczyszczona.
- 24.12: meta description wpisu marketing Dobre Miasto zmieniona (usunięto 'od 900 PLN'); do sprawdzenia na żywo po deployu.
- 24.12: wzorzec hybrydowy (AI najpierw, potem czytelność) wdrożony w przygotowanie-sklepu-na-agentow-ai (Airtable + draft), zasada w CLAUDE.md. Kolejne do przeróbki: strony-internetowe-dobre-miasto, kto-robi-dobre-strony-internetowe-w-dywitach, pozycjonowanie-biskupiec-lidzbark-warminski, ucp-google-sklep-w-polsce.
- 24.12: lista zamian wyczyszczona (anchor #test w przygotowanie-sklepu).
- 24.12: strony-internetowe-dobre-miasto przerobiony na standard hybrydowy (nowy hak, scena, wynik testu; airtable-replace).
- 24.12: kto-robi-dobre-strony-internetowe-w-dywitach: standard hybrydowy (airtable-replace).
- 24.12: lista zamian wyczyszczona (hybryda DM i Dywity).
- 24.12: Biskupiec/Lidzbark i UCP: standard hybrydowy (airtable-replace).
- 24.12: lista zamian wyczyszczona (hybryda Biskupiec i UCP).
## 24.12.2026 – wpis perplexity-zakupy
- /blog/perplexity-zakupy (Airtable recPXRmvqPLYIewSa). Źródło: perplexity.ai/hub/blog/shop-like-a-pro z 18.11.2024. Host www.perplexity.ai dodany do środowiska. Stan dla Polski dziś: nie sprawdzono. Linki z przygotowanie-sklepu i agentic-commerce (airtable-replace). llms.txt zaktualizowany.
- 24.12: lista zamian wyczyszczona (linki do perplexity-zakupy).
- 24.12: /blog/chatgpt-poleca-falszywe-sklepy (Airtable recldiklffX0fYP3C), wiersz 25.12 zrobiony z wyprzedzeniem. Literówka „podóbki” poprawiona (replace + schema bezpośrednio).
- 24.12: lista zamian wyczyszczona (podróbki, linki do falszywe-sklepy).
- 24.12: /blog/opinie-klientow-a-polecenia-chatgpt (recA8lglhx0elLoD3) i /blog/agentic-checkout (recMUo1Hx5NTI9Fcm); źródła: OpenAI 24.03.2026, Google 11.01.2026. Linki z przygotowanie i agentic-commerce.
- 24.12: lista zamian wyczyszczona (opinie, agentic-checkout).
## 25.12.2026 – wpis 1 (rano)
- Wiersz 25.12 (fałszywe sklepy) był już zrobiony 24.12, więc napisano następny z planu: /blog/jak-google-ai-wybiera-produkty (Airtable recvFr67sYgU5ld5q), źródło Google 11.01.2026. Linki z przygotowanie i agentic-commerce (airtable-replace).
- 25.12: dodatkowy wpis o intencji komercyjnej /blog/audyt-sklepu-pod-ai (Airtable reczv0SK0HcyBxwj9) na podstawie SERP „audyt sklepu pod ai” i kopii /audyt-ai-dla-sklepu. Linki z przygotowanie i agentic-commerce.
- 25.12: lista zamian wyczyszczona (audyt-sklepu-pod-ai, Google).
- 25.12: /blog/produkty-w-chatgpt (Airtable recUwHMHtCgn6IH5F), źródła: chatgpt.com/merchants (25.12) i OpenAI 24.03.2026; test jednego produktu. Linki z przygotowanie i agentic-commerce.
- 25.12: lista zamian wyczyszczona (produkty-w-chatgpt).
- 25.12: /blog/pozycjonowanie-jonkowo (Airtable recqWrbmyRZKE20se), wzór Biskupiec/Lidzbark; SERP: agencje i serwisy gminne. Linki z Biskupiec i Dobre Miasto.
- 25.12: lista zamian wyczyszczona (pozycjonowanie-jonkowo).
- 25.12: llms.txt: dodano pozycjonowanie-jonkowo; Frazy 'pozycjonowanie jonkowo' zaktualizowane (Docelowy URL).
## 27.12.2026 – wpis 1 (rano)
- Wiersz 27.12 (agentic checkout) był zrobiony 24.12. Opublikowano ostatni temat z planu: /blog/zakupy-przez-ai-grudzien-2026 (Airtable recPk3NONNVzQXNNG), źródło Google 10.12.2026 (otwarte 26.12). Brak sprawdzonych źródeł OpenAI z grudnia (oznaczone w tekście). Linki z przygotowanie i agentic-commerce.
- 27.12: lista zamian wyczyszczona (zakupy-przez-ai-grudzien-2026).
- 27.12: ponowne wdrożenie po błędzie FTP w deployu po resecie listy zamian (treść już była na żywo).
## 28.12.2026
- Odświeżono /blog/jak-pojawic-sie-w-chatgpt (Airtable rec2WmSoutj6Fxm34) na zweryfikowanych badaniach; nowa zasada w CLAUDE.md „Dane z badań w każdym wpisie”. Hosty dodane do środowiska: ahrefs.com, seranking.com, gemius.com, bezlaga.pl (403 dla botów), arlek.pl, uokik.gov.pl, www.perplexity.ai.
- 28.12: chatgpt-nie-widzi-sklepu i agentic-commerce: dodane dane z badań (SE Ranking, Mediapanel) i aktualizacja o ogłoszenie Google z 10.12 (airtable-replace). Do dalszej przeróbki wg zasady „dane z badań”: agenci-zakupowi-ai, sklep-w-gemini, seo-pod-ai-overviews.
- 28.12: lista zamian wyczyszczona (dane z badań).

## 27.12.2026
- Nowy wpis /blog/agentic-commerce-czy-warto (rec recg9FmkmIIzn34eA): luka PL w SERP „agentic commerce czy warto”. Badanie: .seoagent/research/agentic-commerce-slowa-2712.md. Wpis GA4 już istniał (6.12), nie dublowany.
- Link przychodzący do /blog/agentic-commerce-czy-warto z /blog/agentic-commerce; dateModified GA4 w schema; fraza w Frazy (rec6KSybFPyYqTOUs).
- 28.12.2026: wpis /blog/agentic-commerce-woocommerce (rec rech8e2HcVheF3cRV); korekta w agentic-commerce-czy-warto (67,7% = dane I-IV 2025) i link; host woocommerce.com dodany (zgoda wlasciciela); literowka „placzacy” w rekordzie poprawiona zamiana.
- 28.12.2026: dane z badań dodane do wpisów seo-pod-ai-overviews (Ahrefs, Gemius), sklep-w-gemini i agenci-zakupowi-ai (SE Ranking, Gemius). Korekta nazwy: Gemini 0,04% = nasze wyliczenie, oznaczone w tekście.
- 28.12.2026: katalog źródeł agentic commerce (.seoagent/research/zrodla-agentic-commerce.md): 12 otwartych (SE Ranking, Gemius, Allegro/Minds&Roses, Similarweb, Salesforce, Ahrefs x2, Arlek, WooCommerce, Google, OpenAI, UOKiK); McKinsey i Adobe nie otwierają się, Visa i BCG 403. Dodane hosty: Adobe, Salesforce, McKinsey, Similarweb, Visa, BCG, Allegro media.
- 28.12.2026: wpis /blog/czy-polacy-kupuja-przez-ai (rec recxZ6i0CjOelmgYA), dane: Allegro/Minds&Roses, Similarweb, Gemius, SE Ranking; linki z agentic-commerce-czy-warto i agenci-zakupowi-ai.
- 28.12.2026: wpis /blog/google-merchant-center-konfiguracja (rec recUTJomuwS6lIo3k), źródła: pomoc Google Merchant Center (PL), WooCommerce; linki z sklep-w-gemini i jak-google-ai-wybiera-produkty.
- 28.12.2026: wpis /blog/idosell-google-merchant-center (rec recfyCVXZm0KU9bMb), źródła: pomoc IdoSell (2 strony) i pomoc Google; linki z google-merchant-center-konfiguracja i sklep-idosell-w-chatgpt.
- 28.12.2026 pomiar tygodniowy (106 fraz; Serper top 8 + GSC 28 dni): w SERP boostnow.pl w 6 frazach (jak google ai wybiera produkty #1, jak pojawić się z produktami w gemini #2, chatgpt merchants polska #3, opinie klientów a chatgpt #4, sklep w chatgpt #6, strony internetowe dobre miasto #9; wszystkie poza „chatgpt merchants” itp. niepotwierdzone w GSC, bo 0 wyświetleń); GSC: agentic commerce 9,2 (51 wyśw.), agentic commerce co to 7, chatgpt merchants 5, lidzbark 9. Statusy: TOP 1 → 2, TOP 2-3 → 2, TOP 4-10 → 14 (wiele niepotwierdzonych). Do Airtable: 18 rekordów z historią, 88 tylko data sprawdzenia. Krok 5 („prawie na szczycie”): pominięty, bo wszystkie kandydackie wpisy (agentic commerce, chatgpt merchants) odświeżone 28.12 danymi z badań; krok 6: odświeżone 28.12 (seo-pod-ai-overviews, sklep-w-gemini, agenci-zakupowi-ai, ruch-z-chatgpt-w-google-analytics, agentic-commerce, chatgpt-nie-widzi-sklepu). Krok 7: plan rozszerzony o 29–31.12.
- 28.12.2026: wpis /blog/odrzucone-produkty-merchant-center (rec recMeQH9iWSLlggbj). Shoper: www.shoper.pl zatwierdzony, ale 403 Cloudflare (blokada botów), wątek Shopera pominięty; wykonano wariant zapasowy z planu. Literówki w Airtable poprawione zamianą.
- 28.12.2026: wpis /blog/ile-sprzedazy-daje-chatgpt (rec recaQIjAu5rHWV0Af): Similarweb, SE Ranking, Salesforce, Allegro; linki z czy-polacy-kupuja-przez-ai i agentic-commerce-czy-warto; literówka w rekordzie poprawiona zamianą.

## 28.12.2026 (GM: scalic)
- /blog/przygotowanie-sklepu-na-agentow-ai (Airtable rec9b1Q8DP4WgJSx5): scalono szkic o agentach zakupowych AI (status Polski, lista produktow, roboty OpenAI, ACP/UCP/AP2, zrodla). Content i Schema (FAQPage 7, dateModified 28.12) zapisane w Airtable; komentarz BRAK (autor) pominiety w wersji w Airtable i zostaje w drafcie. Status rekordu bez zmian (Draft). PR #230.

## 29.12.2026 (GM: audyt meta)
- Audyt wszystkich 114 meta (raport: projekt, plik audyt-meta-2026-12-29.md). Podmieniono meta w 54 miejscach: strona główna, usługi (/aio, /audyt-ai-dla-sklepu, /pozycjonowanie-geo, /olsztyn, /mateusz-nowotka, /blog, /glossary, regulamin, cookies) i 44 wpisy blogowe (articles.json, articles-metadata.json). Usunięto obietnice „TOP 1 w 2-4 tygodnie”, ceny pakietów w PLN i zbędne „KPMG”; obowiązuje „od 800 zł netto/mies.”. Meta w Airtable (pole meta_description) nie zmieniono, trzeba zsynchronizować.

## 30.12.2026 – cykl 2 audytu SEO/GEO (audyt+plan)
- Pomiar: GSC (29.09–27.12): 822 zapytania, TOP 1: 74 (start 15, głównie długie pytania), pozycje 3–10: 332; 26 kliknięć / 8889 wyświetleń. Serply 30.12: BoostNow w top 10 dla 8/85 fraz (start 1/85): local pack 1, agencja geo 2, geo b2b 2, geo skrót 2, odpowiedzi AI 5, chatgpt 7, aeo 8, cytowanie przez modele 9.
- Crawl 116 adresów z mapy: 116×200, 1 h1, canonical, meta ≤135, JSON-LD i Twitter Card wszędzie; 12/12 przekierowań 301; www→https 301; 404 dla nieistniejących.
- Roboty AI: bez zmian, GPTBot/ClaudeBot/PerplexityBot/CCBot nadal 403 (wymaga właściciela).
- Nie sprawdzono: inspekcja indeksu GSC, wydajność, host mail.boostnow.pl. Zapisano: `.seoagent/audit/latest.md`, `.seoagent/roadmap.md`.


## 31.12.2026 (GM: loga i dane RUD)
- Sekcja „Rezultaty” (ResultsSection): loga Caruma, SU-2 Boards Factory i RUD Studio (/images/clients/) na białych kafelkach. RUD Studio: raport GSC „Funkcje oparte na generatywnej AI” (12 mies., zrzuty): 29 stron cytowanych w AI Overview i 67 kliknięć (suma z 3 stron raportu, trzecia strona 9 wierszy). Zastąpiło „3 frazy”. industries.json (proof) zaktualizowany.
- 31.12.2026: karta Caruma w „Rezultatach”: dane ze zrzutu GSC (12 mies.): 554 kliknięcia, 35,3 tys. wyświetleń, CTR 1,6% (zakres raportu nie widoczny na zrzucie, przyjęto raport funkcji AI Google). API GSC dla dpp.caruma.io: cały ruch 1215 kliknięć i 344 tys. wyświetleń (1.05–28.12), 90 dni: 74 kliknięcia i 23 tys. wyświetleń, czyli „151 tys. w 90 dni” NIE potwierdza się w tej usłudze GSC. „151 tys.” nadal w: HeroSection, FAQSection, server/page-meta.ts i ok. 12 wpisach.
- 31.12.2026: sekcja „Rezultaty”: karty zastąpione paskiem logo (przewija się w lewo, pauza po najechaniu lub przy otwartym przypadku, prefers-reduced-motion: przewijanie ręczne). Klik w logo Caruma, SU-2 lub RUD rozwija use case; GO2NFT, 321 job i Skey Network (na razie tylko tekst, brak pliku logo) bez opisu. Pliki: client/public/images/clients/.
- 31.12.2026: strona główna: nowa sekcja „Rekomendacje” (TestimonialsSection) między „Blog o SEO, GEO i pozycjonowaniu w AI” a „Odpowiedzi na Twoje pytania”: 10 rekomendacji z LinkedIn o Mateuszu Nowotce, karty w stosie (przeciąganie / strzałki). Cytaty to wierne fragmenty, 3 przetłumaczone z angielskiego (oznaczone). Logo Skey Network dodane do paska logo.
- 31.12.2026: nagłówek sekcji rekomendacji zmieniony na „Opinie o założycielu BoostNow”.
- 31.12.2026: logo 321 job na białym kafelku (jak pozostałe).
- 31.12.2026: pasek logo: dodane loga Kwiaciarnia Rose i Anna Uszler (zwektoryzowane ze zrzutów potrace, SVG; Anna Uszler w wersji ciemnej na biały kafelek, oryginał biały zapisany jako anna-uszler-white.svg).
