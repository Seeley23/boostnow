Co piąty sklep z naszej próby odrzuca przynajmniej jednego robota AI.

**Spis treści**
- [Jak zbadaliśmy 1000 sklepów?](#metoda)
- [Ile sklepów blokuje roboty AI?](#blokady)
- [Czy plik robots.txt i serwer mówią to samo?](#krzyzowka)
- [Co robot AI widzi na karcie produktu?](#karta)
- [Czy platforma sklepu ma znaczenie?](#platformy)
- [Ile sklepów jest gotowych na agenta AI?](#lejek)
- [Czego to badanie nie mówi?](#ograniczenia)
- [Co zrobić w swoim sklepie?](#co-zrobic)
- [Najczęściej zadawane pytania](#faq)
- [Źródła](#zrodla)

---

> **Krótka odpowiedź**
> W badaniu 1000 losowych polskich sklepów (pomiar 29.12.2026) zmierzyliśmy 568. Z nich 21,5% odrzuca kodem serwera co najmniej jednego z sześciu robotów AI. Wśród 465 sklepów z plikiem robots.txt 17,6% blokuje któregoś. Z 202 kart produktu 53,0% ma opis w kodzie (JSON-LD), a 21,8% komplet z kodem GTIN.
> *Autor: Mateusz Nowotka, 29 grudnia 2026*

---

Roboty AI odwiedzają sklepy, żeby przeczytać ceny, opisy i dostępność. Sklep, który ich nie wpuści albo nie poda danych w kodzie strony, daje AI mniej do polecenia.

Sprawdziliśmy to sami, na losowej próbie. **Poniżej są wszystkie wyniki, ich mianowniki i ograniczenia.** Osobne wpisy rozwijają każdy wątek.

---

## Jak zbadaliśmy 1000 sklepów? {#metoda}

Zebraliśmy 5 850 unikalnych domen polskich sklepów internetowych. Z nich wylosowaliśmy 1000 (ziarno losowania 20261229). Pomiar wykonaliśmy 29 grudnia 2026.

Dla każdej domeny sprawdziliśmy dwie rzeczy. Co sklep zapisał w pliku robots.txt o sześciu robotach AI. I jak serwer odpowiada na żądanie podpisane nazwą każdego z nich.

Potem szukaliśmy jednej karty produktu i czytaliśmy z niej dane.
<!-- BRAK (autor): potwierdzić opis żądań (strona główna, nagłówek User-Agent, jakie kody uznano za blokadę) i źródło listy 5 850 domen. -->

Mianowniki różnią się między wynikami. To zamierzone, bo nie każdy sklep dał się zmierzyć w każdym kroku.

| Wielkość | Liczba |
|---|---:|
| Domen zebranych | 5 850 |
| Domen wylosowanych | 1 000 |
| Nie odpowiedziały | 373 |
| Blokada antybotowa przy pomiarze | 59 |
| **Sklepy zmierzone (mianownik dla blokad kodem)** | **568** |
| Udostępniły robots.txt (kod 200) | 465 |
| Karty produktu sprawdzone (mianownik dla danych produktu) | 202 |

Z 568 zmierzonych sklepów 465 oddało plik robots.txt. Pozostałe zwróciły inny kod. Najczęściej 404 (33 sklepy) i 403 (28), rzadziej 429 (13), 405 (9) oraz brak odpowiedzi (17).

---

## Ile sklepów blokuje roboty AI? {#blokady}

Co najmniej jednego robota blokuje **17,6% sklepów w pliku robots.txt** (82 z 465) i **21,5% kodem serwera** (122 z 568). Wszystkie sześć blokuje w pliku tylko 5 sklepów (1,1%).

| Robot | W robots.txt (z 465) | Kodem serwera (z 568) |
|---|---:|---:|
| GPTBot | 78 (16,8%) | 82 (14,4%) |
| ClaudeBot | 77 (16,6%) | 105 (18,5%) |
| Google-Extended | 30 (6,5%) | 23 (4,0%) |
| ChatGPT-User | 7 (1,5%) | 28 (4,9%) |
| PerplexityBot | 6 (1,3%) | 47 (8,3%) |
| OAI-SearchBot | 5 (1,1%) | 31 (5,5%) |
| **Co najmniej jeden** | **82 (17,6%)** | **122 (21,5%)** |

W pliku wyraźnie częściej blokowane są roboty zbierające treści do uczenia modeli (GPTBot, ClaudeBot) niż roboty wyszukiwania. Kodem serwera różnica jest mniejsza. Szczegóły: [Sklepy blokują roboty uczące AI, a wpuszczają polecające](/blog/sklepy-blokuja-roboty-uczace-ai-wpuszczaja-polecajace) i [Ile sklepów blokuje roboty AI?](/blog/ile-sklepow-blokuje-roboty-ai).

Różnice między robotami wyjaśnia wpis [Roboty AI w sklepie: czym różni się GPTBot od OAI-SearchBot](/blog/roboty-ai-w-sklepie-gptbot-oai-searchbot).

---

## Czy plik robots.txt i serwer mówią to samo? {#krzyzowka}

Nie zawsze. Porównaliśmy 2 718 par sklep–robot: co mówi plik i co robi serwer.

| | Serwer wpuszcza | Serwer blokuje |
|---|---:|---:|
| **Plik wpuszcza** | 2 302 (84,7%) | **222 (8,2%)** |
| **Plik blokuje** | 144 (5,3%) | 50 (1,8%) |

W 222 parach plik nic nie blokuje, a serwer odrzuca robota. Właściciel, który czyta tylko robots.txt, nie zobaczy takiej blokady. W 144 parach jest odwrotnie: plik prosi o brak wizyt, a serwer wpuszcza.

Procenty obliczyliśmy z liczb raportu. Są to pary, a nie sklepy: jeden sklep tworzy sześć par. Więcej: [Kod 403 dla GPTBot: czy ChatGPT przestaje widzieć sklep?](/blog/kod-403-dla-gptbot-czy-chatgpt-widzi-sklep).

---

## Co robot AI widzi na karcie produktu? {#karta}

Opis produktu w kodzie strony (JSON-LD, typ Product) ma **53,0% kart** (107 z 202). Komplet danych z kodem GTIN, czyli numerem kreskowym produktu, ma 21,8% kart (44 z 202).

| Pole w JSON-LD | Karty | Udział (z 202) |
|---|---:|---:|
| Produkt (Product) | 107 | 53,0% |
| Oferta (Offer) | 102 | 50,5% |
| Cena | 103 | 51,0% |
| Dostępność | 103 | 51,0% |
| Kod GTIN | 45 | 22,3% |
| Opinie (rating) | 21 | 10,4% |

Dane w jakimkolwiek formacie (JSON-LD albo starsze mikrodane) ma 79,2% kart. Ani jednego, ani drugiego nie ma 20,8%.

Starszy format opisuje wpis [Dane produktu w starszym formacie](/blog/dane-produktu-w-starszym-formacie-mikrodane-json-ld). Pola omawia wpis [Co robot AI widzi na karcie produktu](/blog/co-robot-ai-widzi-na-karcie-produktu).

---

## Czy platforma sklepu ma znaczenie? {#platformy}

Przy tej próbie nie da się tego rozstrzygnąć. Największe różnice dotyczą platform, które mają po 27 kart.

| Platforma | Karty (N) | Product | Cena | GTIN |
|---|---:|---:|---:|---:|
| IdoSell | 27 | 74,1% | 74,1% | 7,4% |
| Shoper | 27 | 18,5% | 18,5% | 3,7% |
| PrestaShop | 51 | 62,7% | 60,8% | 37,3% |
| WooCommerce | 32 | 68,8% | 65,6% | 18,8% |
| Platforma nieznana | 41 | 39,0% | 36,6% | 19,5% |

Jeden sklep to 3,7 punktu procentowego przy N = 27. Wynik zależy też od szablonu sklepu.

**Nie wolno z niego wyciągać wniosku o jakości platformy.** Pełne zestawienie: [Czy platforma sklepu podaje AI dane produktu?](/blog/platforma-sklepu-a-dane-produktu-dla-ai).

---

## Ile sklepów jest gotowych na agenta AI? {#lejek}

Agent AI musi wejść do sklepu, znaleźć dane oferty i najlepiej kod GTIN. Zrobiliśmy z tego trzy bramki na 185 sklepach z potwierdzoną kartą produktu.

| Bramka | Przechodzi | Udział (z 185) |
|---|---:|---:|
| Wpuszcza roboty odpowiadające użytkownikowi | 183 | 98,9% |
| ...i ma komplet danych oferty | 89 | 48,1% |
| ...i ma kod GTIN | 37 | 20,0% |

Dostęp nie jest więc największą przeszkodą w tej grupie. Większość sklepów odpada na braku danych oferty w kodzie.
<!-- BRAK (autor): potwierdzić definicję „komplet danych oferty” (domyślnie: Product, Offer, cena, dostępność) oraz które roboty to „odpowiadające użytkownikowi”. -->

---

## Czego to badanie nie mówi? {#ograniczenia}

To jest pomiar z jednego dnia, na próbie, która nie jest całym polskim e-commerce. Nie bierz go za dowód przyczyny.

- **Jedna data.** Pomiar z 29 grudnia 2026. Ustawienia sklepów się zmieniają.
- **Próba.** Losowanie z 5 850 zebranych domen, nie ze wszystkich polskich sklepów. Lista źródeł domen jest w raporcie autora.
- **Braki.** 373 sklepy nie odpowiedziały, a 59 z blokadą antybotową wyłączyliśmy z mianownika. Nie wiemy, jak te 59 traktuje roboty AI.
- **Żądanie pod nazwą robota.** Serwer mógł odpowiedzieć prawdziwemu robotowi inaczej niż naszemu żądaniu z jego nazwą (na przykład po adresie IP). Google-Extended nie ma osobnego identyfikatora w żądaniach HTTP. Wynik kodem w tym wierszu to odpowiedź na naszą nazwę, nie zachowanie robota.
- **Karty produktu.** 202 karty to sklepy, w których udało się znaleźć i potwierdzić kartę. W 751 przypadkach nie znaleziono kandydata, w 47 nie potwierdzono karty.
- **Platformy.** Po 27 kart na IdoSell i Shoper. Nie mówimy nic o jakości platform.
- **Zgodność automatu z przeglądarką.** Raport podaje ją (kappa Cohena) dla badania stron z Olsztyna, nie dla sklepów. Dla sklepów takiej miary w raporcie nie ma.
- **Surowe pliki.** Opis pochodzi z raportu liczbowego autora badania, wygenerowanego skryptem z plików wynikowych. Samych plików CSV nie publikujemy.
- **Przyczyny.** Badanie nie pyta właścicieli, dlaczego tak ustawili sklep. Korelacja nie jest przyczyną.

---

## Co zrobić w swoim sklepie? {#co-zrobic}

Zacznij od trzech sprawdzeń. Zajmą 20 minut z osobą od sklepu.

1. Otwórz adres twojsklep.pl/robots.txt i sprawdź, czy są w nim nazwy robotów AI.
2. Zapytaj hosting lub osobę od zapory, czy serwer odrzuca roboty AI kodem 403.
3. Otwórz kartę jednego produktu i sprawdź sześć pól z [checklisty karty produktu](/blog/checklista-karty-produktu-pod-ai).

Nie obiecujemy, że to da polecenie w ChatGPT. Dostęp i dane to warunki, od których zaczyna się każde polecenie. Pełny plan prac: [Przygotowanie sklepu na agentów AI](/blog/przygotowanie-sklepu-na-agentow-ai).

---

## Najczęściej zadawane pytania {#faq}

**Ilu polskich sklepów blokuje roboty AI?**
W naszej próbie 21,5% zmierzonych sklepów (122 z 568) odrzuca kodem serwera co najmniej jednego z sześciu robotów. W pliku robots.txt blokuje któregoś 17,6% sklepów (82 z 465). Pomiar z 29 grudnia 2026.

**Czy blokada GPTBot wyłącza sklep z ChatGPT?**
Nie sama z siebie. Według OpenAI GPTBot służy do zbierania treści pod trenowanie modeli, a OAI-SearchBot do wyszukiwania w ChatGPT. Każdy ustawia się osobno.

**Ile sklepów ma dane produktu w kodzie strony?**
W próbie 202 kart 53,0% ma opis produktu w JSON-LD, a 79,2% ma dane w jakimkolwiek formacie. Komplet z kodem GTIN ma 21,8% kart.

**Czy IdoSell jest lepszy od Shopera?**
Z tego badania nie wynika. W próbie jest po 27 kart na platformę, a wynik zależy od szablonu. Nie oceniamy platform.

**Czy wyniki dotyczą wszystkich sklepów w Polsce?**
Nie. To losowa próba 1000 domen z 5 850 zebranych, zmierzona jednego dnia. Pokazuje skalę zjawiska, a nie dokładny odsetek dla całego rynku.

**Czy mogę pobrać surowe dane?**
Nie publikujemy plików CSV. Wszystkie liczby z raportu autora podajemy w tabelach razem z mianownikami.

---

## Źródła {#zrodla}

1. BoostNow, Mateusz Nowotka (29 grudnia 2026). *Badanie 1000 polskich sklepów: dostęp robotów AI i dane produktu.* Raport liczbowy autora badania, próba losowa z 5 850 domen, pomiar z 29.12.2026.
2. OpenAI. *Overview of OpenAI Crawlers (OAI-SearchBot, GPTBot, ChatGPT-User).* https://developers.openai.com/api/docs/bots (otwarte 29 grudnia 2026).
3. Anthropic (4 listopada 2026). *Does Anthropic crawl data from the web, and how can site owners block the crawler?* https://support.claude.com/en/articles/8896518 (otwarte 29 grudnia 2026).
4. Perplexity. *Perplexity crawlers (PerplexityBot, Perplexity-User).* https://docs.perplexity.ai/guides/bots (otwarte 29 grudnia 2026).
5. Google for Developers. *Google's common crawlers (Google-Extended).* https://developers.google.com/crawling/docs/crawlers-fetchers/google-common-crawlers (otwarte 29 grudnia 2026).
6. Google for Developers. *Intro to how structured data markup works.* https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data (otwarte 29 grudnia 2026).

---

## Sprawdzimy, czy roboty AI wchodzą do Twojego sklepu

Sprawdzimy plik robots.txt, odpowiedzi serwera dla robotów AI i dane na karcie produktu. Pokażemy, co poprawić najpierw. Audyt jest bezpłatny, potem pracujemy od 800 zł netto miesięcznie.

**[Bezpłatny audyt sklepu pod ChatGPT i AI →](/audyt-ai-dla-sklepu)**

---

*Powiązane (wyniki tego badania):*
*[Ile sklepów blokuje roboty AI? →](/blog/ile-sklepow-blokuje-roboty-ai)*
*[Sklepy blokują roboty uczące AI, a wpuszczają polecające →](/blog/sklepy-blokuja-roboty-uczace-ai-wpuszczaja-polecajace)*
*[Roboty AI w sklepie: GPTBot i OAI-SearchBot →](/blog/roboty-ai-w-sklepie-gptbot-oai-searchbot)*
*[Co robot AI widzi na karcie produktu →](/blog/co-robot-ai-widzi-na-karcie-produktu)*
*[Czy platforma sklepu podaje AI dane produktu? →](/blog/platforma-sklepu-a-dane-produktu-dla-ai)*
*[Dane produktu w starszym formacie →](/blog/dane-produktu-w-starszym-formacie-mikrodane-json-ld)*
*[Kod 403 dla GPTBot →](/blog/kod-403-dla-gptbot-czy-chatgpt-widzi-sklep)*
*[Checklista karty produktu pod AI →](/blog/checklista-karty-produktu-pod-ai)*
