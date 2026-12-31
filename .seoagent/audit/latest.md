# Audyt SEO / GEO boostnow.pl — 30 grudnia 2026 (cykl 2, tryb audyt+plan)

Źródła: GSC zapytania×strony 29.09–27.12.2026 (1047 wierszy, 822 zapytania), Serply top 10 dla 85 fraz z `cluster-plan.json` (30.12.2026, 85/85 odpowiedzi), crawl 116 adresów z `sitemap.xml` (User-Agent Googlebot, bez JS, 30.12), test robotów AI na /pozycjonowanie-geo (3 próby), 12 przekierowań z `shared/blog-redirects.json`.

## Liczby: start (2.12) → teraz (30.12)
| Miara | 2.12 | 30.12 | Uwaga |
|---|---|---|---|
| Zapytania z wyświetleniami (z wymiarem strony) | 323 | 822 | okres 90 dni w obu pomiarach |
| Zapytania na TOP 1 (najlepsza strona ≤ 1,5) | 15 | 74 | prawie wszystkie to długie pytania z kilkoma wyświetleniami; marka „boostnow.pl” to 173 wyśw. |
| Pozycja 1,5–3 / 3–10 / 10–20 / >20 | 27 / 106 / 70 / 105 | 42 / 332 / 190 / 184 | |
| Zapytania z 2+ stronami BoostNow | 49 | 154 | część to adresy z `www`, z `#kotwicą` i `mail.` |
| Długie zapytania (8+ słów) | 63 | 183 | surowiec GEO |
| Kliknięcia / wyświetlenia (90 dni) | brak | 26 / 8889 | GSC |
| BoostNow w top 10 Google na żywo | 1 / 85 | 8 / 85 | Serply 30.12 |
| Adresy z mapy z kodem 200 | 59/72 w crawlu (13 bez odpowiedzi) | 116 / 116 | crawl 30.12 |
| Adresy z mapy w indeksie | 60 / 72 | nie sprawdzono | inspekcja GSC nie była uruchomiona w tym cyklu |

Frazy w top 10 Google (Serply 30.12): „jak trafić do local pack” 1 (/blog/pozycjonowanie-wizytowki-google), „jaka agencja od pozycjonowania geo w polsce?” 2 (/blog/agencja-seo-ai), „geo dla firm b2b - jak zacząć” 2 (/blog/pozycjonowanie-geo), „geo skrót” 2 (strona główna), „jak pojawić się w odpowiedziach ai” 5 (strona główna), „jak pojawić się w chatgpt” 7 (strona główna), „jaka agencja od pozycjonowania aeo w polsce?” 8 (strona główna), „kto w polsce pomaga firmom być cytowanym przez modele ai?” 9 (strona główna).

## Critical
- [ ] **critical** — Serwer nadal odrzuca roboty AI kodem 403, choć `robots.txt` je wpuszcza. /pozycjonowanie-geo, 30.12: GPTBot 403×3, ClaudeBot 403×3, PerplexityBot 403×3, CCBot 403×3. OAI-SearchBot, ChatGPT-User, Googlebot, Google-Extended, Applebot: 200×3. Bez zmian od 2.12; wymaga właściciela (panel lub wsparcie Smarthost).

## High
- [ ] **high** — Strona główna rankuje na frazy o GEO i ChatGPT zamiast wyspecjalizowanych stron („jak pojawić się w chatgpt” poz. 7 to `/`, a w GSC najlepsza strona na tę frazę to /blog/jak-pojawic-sie-w-chatgpt, poz. 1,8). Sprawdzić, czy to dwie strony w tym samym wyniku, czy Google wybiera inną niż nasza docelowa; dla „jak pojawić się w chatgpt” wzmocnić linki z `/` do wpisu.
- [ ] **high** — Kanibalizacja w GSC: 154 zapytania z 2+ stronami (49 w grudniu). Największe: „agencja geo” (575 wyśw., poz. 6,5: /blog/agencja-seo-ai, `/`, /blog/tanie-pozycjonowanie), „pozycjonowanie olsztyn” (128 wyśw., poz. 3, trzy strony), „agencja seo olsztyn” (109 wyśw., poz. 3, trzy wpisy). W Serply 30.12 BoostNow nie jest w top 10 dla „agencja seo olsztyn” ani „pozycjonowanie olsztyn”: /olsztyn jeszcze nie przejął tych fraz.
- [ ] **high** — „seo” (598 wyśw., poz. 25,1) i „geo” (1010 wyśw., poz. 6,1) mają duży popyt. /blog/geo-co-to-jest to 1148 wyśw., 5 kliknięć; poprawa CTR (title/meta) i pozycji to najtańszy sposób na ruch.
- [ ] **high** — Adresy z `www.boostnow.pl` i `mail.boostnow.pl` w GSC (np. „geo”, „ai mode”). `www` przekierowuje 301 na `https://boostnow.pl`; hosta `mail.` z sandboxa nie da się sprawdzić (blokada sieci).
- [ ] **high** — Brak danych z inspekcji indeksu GSC dla 116 adresów w tym cyklu. Zadanie otwarte.

## Medium
- [ ] **medium** — Title krótszy niż 50 znaków: 33 strony (m.in. strony techniczne). Title dłuższy niż 60: /blog/case-study-caruma (62).
- [ ] **medium** — /kontakt (130 słów w HTML), /glossary (223), /o-nas (228): mało treści w prerenderze.
- [ ] **medium** — Pozycjonowanie Kraków (484 wyśw., poz. 32) i Poznań (poz. 12): wpisy są długie, ale daleko od top 10; linki wewnętrzne i jedna fraza na stronę.

## Low
- [ ] **low** — Wydajność (LCP, rozmiar JS): niezmierzona w tym cyklu.

## Poprawione od 2.12 (dowód z crawla 30.12)
- 116/116 adresów z mapy zwraca 200; wszystkie mają 1 `<h1>`, canonical wskazujący siebie, meta description ≤ 135 znaków, dane strukturalne JSON-LD i tagi Twitter Card; `noindex` nie występuje w meta robots (wykrycie w HTML dotyczyło słowa w treści wpisu).
- 12/12 przekierowań z `blog-redirects.json` zwraca 301; `www` → https://boostnow.pl (301); nieistniejące adresy zwracają 404.

## Nie sprawdzono
- Inspekcja indeksu GSC (stan „zindeksowana” dla 116 adresów).
- Wydajność strony, raport funkcji generatywnej AI w GSC (brak w API).
- Host `mail.boostnow.pl` (blokada sieci sandboxa).
- Typ strony na TOP 1 dla 85 fraz (w zapisanych wynikach jest tylko adres i pozycja).
