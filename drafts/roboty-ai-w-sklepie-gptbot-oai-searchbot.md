Jedna nazwa „GPTBot” w robots.txt nie wyłącza sklepu z wyszukiwania ChatGPT.

**Spis treści**
- [Jakie roboty AI odwiedzają sklep?](#lista)
- [Czym różni się GPTBot od OAI-SearchBot?](#openai)
- [Czym są ClaudeBot i PerplexityBot?](#inne)
- [Co z Google-Extended?](#google)
- [Którego robota zablokować, a którego wpuścić?](#decyzja)
- [Najczęściej zadawane pytania](#faq)
- [Źródła](#zrodla)

---

> **Krótka odpowiedź**
> GPTBot (OpenAI) i ClaudeBot (Anthropic) zbierają treści, które mogą służyć do trenowania modeli. OAI-SearchBot i PerplexityBot służą do wyszukiwania. ChatGPT-User wchodzi na stronę na prośbę użytkownika, a każdego ustawia się osobno. W 465 sklepach GPTBot blokowało 16,8%, a OAI-SearchBot 1,1%.
> *Autor: Mateusz Nowotka, 29 grudnia 2026*

---

Sklep widzi w logach nazwy typu GPTBot i nie wie, co z nimi zrobić. Każda nazwa to osobny robot z osobnym zadaniem. Zablokowanie jednego nie blokuje pozostałych.

Opisy poniżej pochodzą ze stron producentów, które otworzyliśmy 29 grudnia 2026. Dane o blokadach pochodzą z [badania 1000 polskich sklepów](/blog/czy-chatgpt-widzi-polskie-sklepy-badanie).

---

## Jakie roboty AI odwiedzają sklep? {#lista}

Sześć robotów mierzyliśmy w badaniu. Dla każdego podajemy zadanie według producenta i odsetek sklepów, które go blokują.

| Robot | Firma | Zadanie według producenta | W robots.txt (z 465) | Kodem (z 568) |
|---|---|---|---:|---:|
| GPTBot | OpenAI | zbiera treści, które mogą służyć do trenowania modeli | 16,8% | 14,4% |
| OAI-SearchBot | OpenAI | pokazuje strony w wyszukiwaniu ChatGPT | 1,1% | 5,5% |
| ChatGPT-User | OpenAI | wchodzi na stronę na prośbę użytkownika | 1,5% | 4,9% |
| ClaudeBot | Anthropic | zbiera treści, które mogą służyć do trenowania modeli | 16,6% | 18,5% |
| PerplexityBot | Perplexity | pokazuje i linkuje strony w wynikach Perplexity | 1,3% | 8,3% |
| Google-Extended | Google | znacznik w robots.txt (skutek opisuje Google) | 6,5% | 4,0% |

Uwaga do ostatniego wiersza. Google pisze, że Google-Extended nie ma osobnego identyfikatora w żądaniach HTTP. Wynik „kodem” to odpowiedź na naszą nazwę, nie zachowanie robota.

---

## Czym różni się GPTBot od OAI-SearchBot? {#openai}

GPTBot zbiera treści pod trenowanie modeli, a OAI-SearchBot pokazuje strony w wyszukiwaniu ChatGPT. OpenAI pisze, że każde ustawienie jest niezależne.

Przykład z dokumentacji: można wpuścić OAI-SearchBot, żeby sklep pojawiał się w wynikach, i zablokować GPTBot. Wtedy treści sklepu nie służą do trenowania modeli OpenAI.

Dwie informacje ważne dla sklepu:

- Strona wyłączona dla OAI-SearchBot nie jest pokazywana w odpowiedziach wyszukiwania ChatGPT. Może się jednak pojawić jako link nawigacyjny.
- Zmiana w robots.txt działa po około 24 godzinach.

ChatGPT-User działa inaczej. Wchodzi na stronę, gdy użytkownik o to poprosi, więc zasady robots.txt mogą go nie obowiązywać. OpenAI nie używa go do ustalania, czy treść trafi do wyszukiwania.

---

## Czym są ClaudeBot i PerplexityBot? {#inne}

ClaudeBot zbiera treści, które mogą trafić do trenowania modeli Anthropic. Blokada oznacza, że przyszłe treści strony zostaną wyłączone z tych zbiorów.

Anthropic opisuje też dwa inne roboty: Claude-User (wchodzi na strony na prośbę użytkownika) i Claude-SearchBot (poprawia jakość wyników wyszukiwania). Ich w badaniu nie mierzyliśmy.

PerplexityBot służy do pokazywania i linkowania stron w wynikach Perplexity. Według Perplexity nie służy do zbierania treści pod modele podstawowe. Osobny robot Perplexity-User działa na prośbę użytkownika i też nie wszedł do naszego pomiaru.

---

## Co z Google-Extended? {#google}

Google-Extended to znacznik, który wpisuje się w robots.txt. Google opisuje go w dokumentacji robotów, ale nie ma on osobnego identyfikatora w żądaniach HTTP.

Dlatego tego znacznika nie da się zablokować na serwerze po nazwie robota. Ustawia się go tylko w pliku. Szczegółowy skutek dla poszczególnych usług AI Google opisuje dokumentacja Google.

---

## Którego robota zablokować, a którego wpuścić? {#decyzja}

To zależy od dwóch decyzji, które są Twoje. Nie ma jednej dobrej odpowiedzi.

| Chcę... | Ustaw |
|---|---|
| pokazywać sklep w wyszukiwaniu ChatGPT | wpuść OAI-SearchBot (ani w pliku, ani kodem) |
| pokazywać sklep w wynikach Perplexity | wpuść PerplexityBot |
| nie oddawać treści do trenowania | zablokuj GPTBot i ClaudeBot w robots.txt |

Pamiętaj, że zapora lub hosting mogą blokować roboty niezależnie od pliku. Sprawdź oba miejsca.

---

## Najczęściej zadawane pytania {#faq}

**Czym różni się GPTBot od OAI-SearchBot?**
GPTBot zbiera treści pod trenowanie modeli OpenAI. OAI-SearchBot pokazuje strony w wyszukiwaniu ChatGPT. Według OpenAI każde ustawienie jest niezależne.

**Czy blokada GPTBot wyrzuci sklep z ChatGPT?**
Nie sama z siebie. Blokada GPTBot oznacza „nie trenujcie na mojej stronie”. Wyszukiwanie ChatGPT obsługuje OAI-SearchBot.

**Do czego służy ChatGPT-User?**
Do wejścia na stronę na prośbę użytkownika ChatGPT. Według OpenAI zasady robots.txt mogą go nie obowiązywać.

**Czy PerplexityBot trenuje modele?**
Według Perplexity nie. Służy do pokazywania i linkowania stron w wynikach Perplexity.

**Ile sklepów blokuje te roboty?**
W 465 sklepach z plikiem robots.txt: GPTBot 16,8%, ClaudeBot 16,6%, OAI-SearchBot 1,1%, PerplexityBot 1,3%. Pomiar z 29 grudnia 2026.

---

## Źródła {#zrodla}

1. OpenAI. *Overview of OpenAI Crawlers.* https://developers.openai.com/api/docs/bots (otwarte 29 grudnia 2026).
2. Anthropic (4 listopada 2026). *Does Anthropic crawl data from the web, and how can site owners block the crawler?* https://support.claude.com/en/articles/8896518 (otwarte 29 grudnia 2026).
3. Perplexity. *Perplexity crawlers.* https://docs.perplexity.ai/guides/bots (otwarte 29 grudnia 2026).
4. Google for Developers. *Google's common crawlers.* https://developers.google.com/crawling/docs/crawlers-fetchers/google-common-crawlers (otwarte 29 grudnia 2026).
5. BoostNow, Mateusz Nowotka (29 grudnia 2026). *Badanie 1000 polskich sklepów.* Raport liczbowy autora badania, próba losowa z 5 850 domen.

---

## Sprawdzimy, których robotów AI nie wpuszcza Twój sklep

Sprawdzimy plik robots.txt i odpowiedzi serwera dla każdego robota. Audyt jest bezpłatny, potem pracujemy od 800 zł netto miesięcznie.

**[Bezpłatny audyt sklepu pod ChatGPT i AI →](/audyt-ai-dla-sklepu)**

---

*Powiązane:*
*[Badanie 1000 polskich sklepów: czy ChatGPT je widzi? →](/blog/czy-chatgpt-widzi-polskie-sklepy-badanie)*
*[Sklepy blokują roboty uczące AI, a wpuszczają polecające →](/blog/sklepy-blokuja-roboty-uczace-ai-wpuszczaja-polecajace)*
*[Kod 403 dla GPTBot →](/blog/kod-403-dla-gptbot-czy-chatgpt-widzi-sklep)*
*[ChatGPT nie widzi mojego sklepu →](/blog/chatgpt-nie-widzi-sklepu)*
