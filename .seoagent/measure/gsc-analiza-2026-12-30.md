# Analiza Search Console: boostnow.pl (30.12.2026)

Źródło: Google Search Console, właściwość sc-domain:boostnow.pl (przez Composio), dane do 28.12.2026. Okno szczegółowe: 30.09–28.12.2026 (90 dni). Ograniczenie: tabela zapytań zawiera 26 z 60 kliknięć, resztę Google ukrywa jako zapytania anonimowe.

## 1. Liczby
| Okres | Kliknięcia | Wyświetlenia | CTR |
|---|---|---|---|
| 90 dni (30.09–28.12) | 60 | 11 532 | 0,52% |
| Średnia pozycja (ważona wyświetleniami) | ok. 14,6 | | |

Miesiące 2026 (kliknięcia / wyświetlenia): maj 3/132, cze 15/3392, lip 2/1767, sie 2/1286, wrz 10/1227, paź 7/338, lis 15/1754, **gru 38/9321**. Grudzień to 5× więcej wyświetleń niż listopad, ale CTR spadł do 0,41%.

Urządzenia (90 dni): desktop 40 klik. / 9262 wyśw. (CTR 0,43%, poz. 14,9); mobile 20 / 2243 (CTR 0,89%, poz. 13,5); tablet 0 / 27.

Fraz w tabeli: 834. Rozkład pozycji (tabela zapytań, wyświetlenia): poz. 1–3: 334; 4–10: 3252 (20 klik.); 11–20: 2451 (2 klik.); 21–50: 2707 (3 klik.); 50+: 155.
Frazy z nazwą marki: tylko 90 wyświetleń (7 fraz). Marka jest prawie nieznana.

## 2. Wnioski
1. **Problem to nie tytuły, tylko pozycja i typ zapytań.** 3252 wyświetleń jest na pozycjach 4–10, a daje 20 kliknięć. Na pozycjach 11–50 (5158 wyśw.) są 5 kliknięcia.
2. **Jedyne frazy z sensownym CTR:** „jak pojawić się w chatgpt” (poz. 3,4; 193 wyśw.; 8 klik.; CTR 4,1%), „geo skrót” (poz. 6,1; CTR 8,8%), „pozycjonowanie aio” (poz. 26,8; 3 klik.; 7,1%, mała próba). Strona /mateusz-nowotka: CTR 7,8% (poz. 4,7, 129 wyśw.).
3. **Najwięcej wyświetleń, prawie zero kliknięć:** „geo” (1031 wyśw., poz. 6,9, CTR 0,6%), „agencja geo” (607, poz. 11,3), „agencja seo ai” (373, poz. 14,9), „ai mode” (285, poz. 10), „seo” (636, poz. 25). Strona /blog/agencja-seo-ai ma 2496 wyśw. i CTR 0,2%; /blog/seo-co-to 908 wyśw. na poz. 24 i 0 klik.; /blog/jak-pojawic-sie-w-google-ai-mode 814 wyśw., poz. 9,5, 0 klik.
4. **Długie zapytania w stylu rozmowy z AI** („która agencja zajmie się jednocześnie seo i widocznością w ai?”, poz. 1–4) dają wyświetlenia bez kliknięć. To zapytania z AI/Przeglądu, część prawdopodobnie bez kliknięcia z natury (zero-click). Obniżają CTR całej witryny i nie powinny być miarą sukcesu.
5. **Host www:** www.boostnow.pl/blog/jak-pojawic-sie-w-google-ai-mode ma 124 wyśw. osobno. Reguła 301 www → bez www jest już w client/public/.htaccess (sprawdzone 30.12), więc to ślad sprzed jej wdrożenia lub cache Google. Do zrobienia tylko: sprawdzić w inspekcji URL, że wersja www zwraca 301 i canonical wskazuje wersję bez www.
6. **Lokalne frazy** („pozycjonowanie kraków” 185 wyśw. poz. 32; „pozycjonowanie olsztyn” 133 wyśw. poz. 34,7; „agencja seo olsztyn” poz. 28,6): daleko poza top 10, bez kliknięć.
7. **Fraza „co to jest seo 2026j”** (poz. 8,6): w repozytorium nie ma takiego ciągu, to literówka w zapytaniu użytkownika. Brak działania.

## 3. SWOT
**Mocne strony:** szybki wzrost widoczności (gru: 9321 wyśw. vs lis: 1754); wpisy o AI/GEO już w top 10 na frazy tematyczne („geo”, „ai mode”, „jak pojawić się w chatgpt”); wyróżniona osoba/autor (/mateusz-nowotka CTR 7,8%); wysoka pozycja dla zapytań rozmownych (AI).
**Słabe strony:** CTR 0,52%; marka prawie niewidoczna (90 wyśw. na frazy z nazwą); strony na pozycjach 10–35 bez kliknięć; duplikat www; lokalne SEO daleko od top 10; 834 frazy na 60 kliknięć (rozproszenie); DR 21 (wg .seoagent/context.md).
**Szanse:** wejście z pozycji 4–10 do top 3 na „geo”, „agencja geo”, „agencja seo ai”, „ai mode”; rosnący temat AI Mode/ChatGPT; frazy pytające, na które nikt nie ma jednoznacznej odpowiedzi z danymi; ochrona marki (strona „o nas”, profile, wzmianki); materiały z własnych badań (katalog `boostnow/` w projekcie) jako źródło cytowań.
**Zagrożenia:** Przegląd AI i AI Mode zabierają kliknięcia (CTR na poz. 1 ok. 19% z AI Overviews wg benchmarku w skillu, ok. 25–35% bez); konkurencja agencji na „agencja seo ai/geo”; hasła ogólne („seo”) dominowane przez duże serwisy; zmiany algorytmu; mała próba danych (60 kliknięć, wnioski ostrożne).

## 4. Co pisać, żeby wejść na TOP 1 (hipotezy, nie gwarancje)
Zasada: najpierw wzmacniaj to, co jest już na pozycjach 4–15, zamiast pisać nowe wpisy na frazy bez wyświetleń.

| Priorytet | Fraza / strona | Teraz | Działanie |
|---|---|---|---|
| 1 | „geo”, „geo co to”, „geo skrót” → /blog/geo-co-to-jest | poz. 6,1–9,7; 1381 wyśw.; CTR 0,7% | Ramka „Krótka odpowiedź” w pierwszych 2 zdaniach (definicja + skrót rozwinięty), tabela GEO vs SEO vs AEO, FAQ + schema, dane z badań z otwartych źródeł. Nowy title/meta przez skille. |
| 2 | „agencja seo ai”, „agencja geo”, „jaka agencja…” → /blog/agencja-seo-ai i /pozycjonowanie-geo | 2496 + 229 wyśw.; poz. 9,9 / 9,4 | Jedna strona na intencję: wpis = jak wybrać (kryteria, pytania do agencji, cennik widełkami), oferta = /pozycjonowanie-geo. Link z wpisu na pierwszym ekranie. Rozdzielić kanibalizację. |
| 3 | „ai mode”, „google ai mode”, „tryb ai/aio” → /blog/jak-pojawic-sie-w-google-ai-mode | 814 wyśw.; poz. 9,5; 0 klik. | Jednoznaczna definicja w pierwszych zdaniach, kroki dla właściciela firmy, aktualne dane (sprawdzić liczby w źródle pierwotnym). Zmienić title pod zapytanie „ai mode” (skille). |
| 4 | „jak pojawić się w chatgpt” → /blog/jak-pojawic-sie-w-chatgpt | poz. 3,4; CTR 4,1% | Cel: poz. 1–2. Dodać sekcje pod pokrewne pytania („jak być widocznym w chatgpt” poz. 21), podlinkować z innych wpisów. |
| 5 | „seo co to” → /blog/seo-co-to | poz. 24; 908 wyśw. | Naprawić literówkę „2026j”, odświeżyć, skrócić do definicji + tabela. Realny cel: top 10. |
| 6 | Strona o marce | 90 wyśw. na markę | Strona „o nas”/„kim jesteśmy”, Organization schema, spójne nazwy w profilach, wzmianki zewnętrzne (np. serwisy branżowe). Daje frazy brandowe z CTR 30%+. |
| 7 | Lokalne (Olsztyn, Kraków) | poz. 28–38 | Nie rozbudowywać. Skupić się na /olsztyn i wizytówce Google; wpisy miejskie łączyć (zgodnie z roadmap.md). |

Format każdego wpisu (z CLAUDE.md): ramka „Krótka odpowiedź”, nagłówki jako pytania, tabela, FAQ + schema, liczby tylko ze źródła pierwotnego otwartego w sesji, hak do 15 słów, akapity 1–3 zdań.

## 5. Jak dojść do CTR min. 5%
Uczciwie: **5% dla całej witryny w obecnej strukturze nie jest realne w krótkim terminie.** Dziś jest 0,52%, a 9 na 10 wyświetleń jest na pozycjach 4+. Benchmark ze skilla: poz. 1 ≈ 25–35% (z AI Overviews ok. 19%), poz. 2 ≈ 12–18%, poz. 3 ≈ 8–12%, poz. 4–5 ≈ 5–7%, poz. 6–10 ≈ 2–5%. Żeby średnia witryny wyniosła 5%, większość wyświetleń musiałaby przypadać na pozycje 1–5.

Realny plan:
1. **Zdefiniuj cel na wybranych frazach, nie na całej witrynie:** np. 10 fraz „geo/ai/chatgpt” z CTR ≥ 5% do końca marca 2027. Mierz: CTR dla zapytań niebrandowych z pozycją ≤ 5 i ≥ 50 wyświetleń.
2. **Wyłącz z miary zapytania rozmowne** (długie, pytające, poz. 1–4, 0 klik.). Filtr regex w GSC: zapytania z ≥ 8 słowami.
3. **Title i meta (skille, testowane na jednej stronie naraz):** najpierw strony z największą luką: /blog/agencja-seo-ai (2496 wyśw.), /blog/geo-co-to-jest, /blog/jak-pojawic-sie-w-google-ai-mode, /blog/seo-co-to. Zmieniaj jedną rzecz, czekaj 2–4 tygodnie.
4. **Rich results:** FAQ/HowTo schema nie dają dziś gwiazdek, ale poprawiają cytowalność; dodaj Organization/Person/Article z autorem (Mateusz Nowotka ma CTR 7,8%, wykorzystaj jako element zaufania w snippetach).
5. **Pozycja ważniejsza niż CTR:** wzrost z poz. 7 do 3 daje więcej niż sam nowy tytuł. Linki wewnętrzne z mocnych wpisów (geo-co-to-jest) do stron kandydatów, klastry tematyczne, linki zewnętrzne.
6. Porządki techniczne: sprawdzić 301 i canonical dla wersji www (reguła jest w .htaccess); zbadać /blog/1 (104 wyśw.), czy to niepotrzebna strona.
7. Pomiar co tydzień: eksport zapytań i stron (16 mies.), arkusz miesięczny, zrzuty wykresów.

## 6. Następne kroki (propozycja)
- 30.12: nowe title/meta dla /blog/agencja-seo-ai (wdrożone w Airtable). Pozostałe 3 strony zostają: title/meta /blog/jak-pojawic-sie-w-google-ai-mode i /blog/seo-co-to były już wybrane testem właściciela 8.12 i 29.12, a „GEO — co to jest? Skrót…” trzyma frazę „geo skrót” (CTR 8,8%).
- 30.12–5.01: sprawdzić 301/canonical dla www w inspekcji URL.
- Styczeń: przebudowa /blog/geo-co-to-jest i /blog/agencja-seo-ai wg formatu hybrydowego.
- Co poniedziałek: pomiar fraz (istniejące zadanie), porównanie CTR dla zapytań niebrandowych poz. ≤ 5.
