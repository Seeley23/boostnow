# Audyt SEO / GEO boostnow.pl — 2 grudnia 2026

Źródła: crawl 72 adresów z `sitemap.xml` (User-Agent Googlebot, bez JS, 2.12.2026), GSC zapytania×strony 1.09–29.11.2026 (404 wiersze), inspekcja GSC 72 adresów (2.12.2026), test robotów AI na /pozycjonowanie-geo (po 3 próby).

## Liczby startowe
| Miara | Wartość | Źródło |
|---|---|---|
| Zapytania z wyświetleniami (z wymiarem strony) | 323 | GSC 1.09–29.11 |
| Zapytania na TOP 1 (najlepsza strona ≤ 1,5) | 15 (w tym 1 marka; reszta to długie pytania z 1–6 wyświetleniami) | GSC |
| Pozycja 1,5–3 / 3–10 / 10–20 / >20 | 27 / 106 / 70 / 105 | GSC |
| Zapytania z 2+ stronami BoostNow | 49 | GSC |
| Długie zapytania (8+ słów) | 63 | GSC |
| Adresy z mapy w indeksie | 60 / 72 | inspekcja GSC 2.12 |
| BoostNow w top 10 Google na żywo | 1 / 85 fraz | Serply 1.12 (bez powtórki, dane z wczoraj) |

## Critical
- [ ] **critical** — Serwer odrzuca roboty AI kodem 403, choć `robots.txt` je wpuszcza. /pozycjonowanie-geo: GPTBot 403×3, ClaudeBot 403×3, PerplexityBot 000/403/000, CCBot 403/000/000. Dla porównania OAI-SearchBot 200×3, ChatGPT-User 200×3, Bingbot 200×3. W `.htaccess` nie ma takiej reguły, więc blokuje zapora hostingu (Imunify360 / ModSecurity / „bot protection”). **Naprawa:** panel Smarthost → wyłączyć blokadę botów AI albo zgłoszenie do supportu z listą User-Agentów: GPTBot, ClaudeBot, PerplexityBot, CCBot, Google-Extended, Applebot-Extended. Miara: 200 dla każdego robota w 3 próbach.

## High
- [ ] **high** — 8 adresów „zeskanowana, ale jeszcze nie zindeksowana”: /blog/ile-kosztuje-strona-internetowa (skan 12.10), /blog/pozycjonowanie-geo (6.11, dubluje /pozycjonowanie-geo), /blog/seo-dla-hoteli-… (20.08), /blog/prowadzenie-social-media-olsztyn-… (23.11), /blog/pozycjonowanie-warszawa-… (12.11, przed przepisaniem), /blog/tworzenie-stron-internetowych-barczewo-… (6.11), /blog/audyt-seo (22.07), /blog/pozycjonowanie-krakow-… (7.11, przed przepisaniem). Decyzja: Warszawa i Kraków → „Poproś o zindeksowanie” (nowa treść 1.12); /blog/pozycjonowanie-geo → rozważyć 301 na /pozycjonowanie-geo (kanibalizacja oferty); reszta czeka do 15.01.
- [ ] **high** — 2 adresy „nieznane Google”: /o-nas, /blog/kto-robi-dobre-strony-internetowe-w-dywitach. Obie zwracają 200. → „Poproś o zindeksowanie”, dodać link do /o-nas w stopce/nawigacji bloga, jeśli go brak.
- [ ] **high** — Kanibalizacja „agencja seo olsztyn” (180 wyśw., 5 stron BoostNow, najlepsza poz. 3 na /blog/marketing-internetowy-firm-dobre-miasto) i „pozycjonowanie olsztyn” (82 wyśw., 3 strony). Przekierowania 301 na /olsztyn wdrożone 1.12 — sprawdzić 30.12, czy GSC pokazuje już /olsztyn.

## Medium
- [ ] **medium** — Host `mail.boostnow.pl` ma wyświetlenia w GSC (zapytanie „seo dla prawników”, URL mail.boostnow.pl/blog/seo-dla-prawnika-…). Z sandboxa host nie odpowiada (000), więc nie da się potwierdzić, co serwuje. Dodano 301 mail → boostnow.pl w `.htaccess`; sprawdzić w przeglądarce, że webmail nie jest pod tym hostem.
- [ ] **medium** — Artykuł /blog/jak-pojawic-sie-w-google-ai-mode pisze, że Search Console nie ma osobnego raportu AI. Od czerwca 2026 jest raport funkcji generatywnej AI, od 1.12 z kliknięciami i CTR. → poprawione w tym cyklu razem z nowym wpisem.
- [ ] **medium** — /calculator i /blog/pozycjonowanie-katowice-… mają w GSC stan „403” z sierpnia 2026 (ostatni skan 11.08 / 1.08). Dziś zwracają 200 dla Googlebota → „Poproś o zindeksowanie”.
- [ ] **medium** — Opisy meta: nowy próg to maks. 135 znaków (skill meta-description). Do przeglądu: opisy dłuższe niż 135 i te, które są językiem narzędzi zamiast pytania czytelnika. Długości z crawla 2.12 są w `pages.json` (scratchpad); powtórzyć pomiar 30.12.

## Low
- [ ] **low** — Brak tagów Twitter Card na 59/59 stronach (OG jest wszędzie).
- [ ] **low** — Title krótszy niż 50 znaków na 30 stronach (wpisy bloga 42–49 znaków, to nie szkodzi; strony techniczne /blog 15, /kontakt 18).
- [ ] **low** — /aio-ecommerce: 91 słów w HTML z prerendera, opis 38 znaków.

## Nie sprawdzono
- 13 stron nie odpowiedziało w crawlu (000 przez proxy sandboxa, przy powtórce 200). Ich h1/schema nie są w tej liczbie.
- Wydajność (LCP, rozmiar JS) — brak pomiaru w tym cyklu.
- Google-Extended, Applebot: wyniki 000 (zerwane połączenia), bez wniosku.
