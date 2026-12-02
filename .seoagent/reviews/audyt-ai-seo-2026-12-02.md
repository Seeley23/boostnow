# Audyt AI SEO (skill ai-seo): wpisy z 2.12.2026

Dane z 2.12.2026:
- inspekcja URL w GSC;
- Google top 10 przez Serper (8 fraz);
- HTML stron na żywo;
- curl z User-Agentami robotów AI (po 2 próby);
- `articles.json` (linki wchodzące).

Czego nie sprawdzono:
- indeks Bing, czyli zaplecze ChatGPT (brak dostępu do Bing Webmaster Tools);
- odpowiedzi ChatGPT i Perplexity (brak klucza API, a test ręczny nie został zrobiony);
- raport AI w GSC (API go nie udostępnia).

## /blog/search-console-raport-ai: **3,9 / 10**

| Kategoria | Ocena | Dowód |
|---|---|---|
| Indeks i dostęp robotów | 3 | GSC: „Adres URL jest Google nieznany” (wpis z dziś). Zapora odrzuca PerplexityBot 403/403, ClaudeBot 403, GPTBot 403. OAI-SearchBot, ChatGPT-User, Claude-SearchBot i bingbot dostają 200. |
| Struktura do cytowania | 8 | krótka odpowiedź na początku, 11 nagłówków H2 w formie pytań, 2 tabele, 5 pytań FAQ, 1388 słów |
| Autorytet (dane, źródła, cytaty) | 6 | 5 źródeł zewnętrznych (4 sprawdzone u Google), własne dane GSC (323 i 63 zapytania); brak cytatu eksperta; przykład „agencja GEO 20–40%” jest wymyślony (oznaczony jako przykład) |
| Własne doświadczenie | 3 | autor nie pokazuje własnego raportu AI z GSC ani jego liczb; „Sprawdziliśmy to na sobie” dotyczy zwykłego raportu Skuteczność |
| Świeżość i tempo | 4 | w top 10 już przed nami: pozycjonusz (18 godzin temu), medianews (18 godzin), instytut.ai (12 godzin), grell (9 godzin), seotrade. Byliśmy ok. doby za nimi, a takie newsy szybko tracą ruch |
| Dane strukturalne | 8 | Article, FAQPage, BreadcrumbList, Person z certyfikatami; brak `image` w Article |
| Pozycja w Google dziś | 2 | brak w top 10 na 5 fraz |
| Obecność poza stroną | 1 | brak posta na LinkedIn, wzmianek i linków |
| Dopasowanie do klienta (właściciel sklepu) | 2 | słowo „sklep” pada 2 razy, „e-commerce” ani razu; CTA prowadzi do /pozycjonowanie-geo, a nie do /audyt-ai-dla-sklepu; czytelnik to specjalista SEO |
| Linki wewnętrzne | 2 | 1 link wchodzący (z wpisu o Trybie AI) |

## /blog/jak-pojawic-sie-w-google-ai-mode: **4,9 / 10**

| Kategoria | Ocena | Dowód |
|---|---|---|
| Indeks i dostęp robotów | 6 | zindeksowany (ostatni skan 1.12, czyli przed dzisiejszą poprawką); ta sama blokada 403 |
| Struktura do cytowania | 7 | krótka odpowiedź, 5 kroków, FAQ; 0 tabel (porównanie Tryb AI vs Przegląd od AI opisane tylko tekstem) |
| Autorytet | 5 | 4 źródła Google na końcu, mało przypisów w treści; zgadywanie: „To najpewniej takie zapytania pomocnicze albo zapytania narzędzi do śledzenia AI” |
| Własne doświadczenie | 4 | brak wyniku testu Trybu AI dla BoostNow ani dla klienta |
| Świeżość i tempo | 6 | aktualizacja 2.12; konkurencja: semcore (23.11), widoczni (28.10) |
| Dane strukturalne | 8 | jak wyżej |
| Pozycja w Google dziś | 2 | brak w top 10 na 3 frazy; TOP 1 to support.google.com |
| Obecność poza stroną | 1 | brak |
| Dopasowanie do klienta | 4 | CTA do audytu sklepu jest, ale przykłady dotyczą usług lokalnych („firma od [usługa] w [miasto]”), nie produktów |
| Linki wewnętrzne | 6 | 3 linki wchodzące |

## Wnioski (od najważniejszego)
1. **critical:** PerplexityBot dostaje 403, a w planie jest wpis o Perplexity Shopping (12.12). Odblokować w panelu Smarthost lub przez support. ClaudeBot i GPTBot to roboty do uczenia modeli: decyzja właściciela.
2. **critical:** Bing Webmaster Tools. ChatGPT korzysta z indeksu opartego na Bingu, a stanu nie znamy. Właściciel weryfikuje domenę i zgłasza sitemap.xml.
3. **high:** oba wpisy są napisane dla specjalistów SEO, nie dla właścicieli sklepów. Dopisać sekcję „Co to znaczy dla Twojego sklepu” i CTA /audyt-ai-dla-sklepu.
4. **high:** brak własnego doświadczenia. Potrzebny zrzut raportu AI z naszej GSC (tylko właściciel, w panelu) i jeden test Trybu AI dla sklepu klienta (SU-2).
5. **medium:** cytat eksperta (Mateusz Nowotka, z imieniem, nazwiskiem i rolą) w każdym wpisie.
6. **medium:** post na LinkedIn do każdego wpisu, z frazą na początku (szkic przygotowuje agent, publikuje właściciel).
7. **medium:** newsy publikować w ciągu godzin albo pisać od razu wersję „jak to czytać w sklepie”, która się nie starzeje.
8. **low:** tabela „Tryb AI vs Przegląd od AI”, `image` w Article, 2–3 linki wchodzące do wpisu o raporcie AI.
