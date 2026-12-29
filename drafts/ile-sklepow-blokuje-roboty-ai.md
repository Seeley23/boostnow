Sprawdziliśmy 568 polskich sklepów. Co piąty odrzuca przynajmniej jednego robota AI.

**Spis treści**
- [Ile sklepów blokuje roboty AI?](#ile)
- [Który robot jest blokowany najczęściej?](#ktory)
- [Czym różni się blokada w pliku od blokady kodem?](#plik-kod)
- [Skąd te liczby i czego nie pokazują?](#metoda)
- [Jak sprawdzić, czy blokuje Twój sklep?](#test)
- [Najczęściej zadawane pytania](#faq)
- [Źródła](#zrodla)

---

> **Krótka odpowiedź**
> W próbie 568 zmierzonych polskich sklepów 21,5% (122) odrzuca kodem serwera co najmniej jednego z sześciu robotów AI. Wśród 465 sklepów z plikiem robots.txt 17,6% (82) blokuje któregoś w pliku. Wszystkie sześć blokuje w pliku tylko 5 sklepów. Pomiar wykonaliśmy 29 grudnia 2026.
> *Autor: Mateusz Nowotka, 29 grudnia 2026*

---

Wyobraź sobie, że klient pyta ChatGPT o produkt z Twojego sklepu. Robot AI musi najpierw wejść na stronę. Część sklepów nie wpuszcza go ani razu, często bez wiedzy właściciela.

Ilu jest takich sklepów? Policzyliśmy to na losowej próbie. To jeden z wątków [badania 1000 polskich sklepów](/blog/czy-chatgpt-widzi-polskie-sklepy-badanie).

---

## Ile sklepów blokuje roboty AI? {#ile}

Blokadę mierzyliśmy na dwa sposoby. Pierwszy to zapis w pliku robots.txt, czyli instrukcja dla robotów. Drugi to odpowiedź serwera na żądanie z nazwą robota.

| Sposób | Mianownik | Blokuje co najmniej jednego robota |
|---|---:|---:|
| Plik robots.txt | 465 sklepów | **82 (17,6%)** |
| Kod serwera | 568 sklepów | **122 (21,5%)** |

Mianowniki są różne. Plik oddało 465 z 568 zmierzonych sklepów, a kod sprawdziliśmy u wszystkich 568.

Sześć mierzonych robotów to GPTBot, OAI-SearchBot, ChatGPT-User, PerplexityBot, ClaudeBot i Google-Extended. Do czego służą, opisuje wpis [Roboty AI w sklepie](/blog/roboty-ai-w-sklepie-gptbot-oai-searchbot).

---

## Który robot jest blokowany najczęściej? {#ktory}

W pliku robots.txt najczęściej blokowane są GPTBot (16,8%) i ClaudeBot (16,6%). Kodem serwera najczęściej odrzucany jest ClaudeBot (18,5%).

| Robot | W robots.txt (z 465) | Kodem serwera (z 568) |
|---|---:|---:|
| ClaudeBot | 77 (16,6%) | 105 (18,5%) |
| GPTBot | 78 (16,8%) | 82 (14,4%) |
| PerplexityBot | 6 (1,3%) | 47 (8,3%) |
| OAI-SearchBot | 5 (1,1%) | 31 (5,5%) |
| ChatGPT-User | 7 (1,5%) | 28 (4,9%) |
| Google-Extended | 30 (6,5%) | 23 (4,0%) |
| **Co najmniej jeden** | **82 (17,6%)** | **122 (21,5%)** |

Wszystkie sześć robotów blokuje w pliku tylko 5 sklepów, czyli 1,1%. Zwykle sklep zamyka drzwi wybranym robotom, nie wszystkim. Wzór tego wyboru opisujemy we wpisie [Sklepy blokują roboty uczące AI, a wpuszczają polecające](/blog/sklepy-blokuja-roboty-uczace-ai-wpuszczaja-polecajace).

---

## Czym różni się blokada w pliku od blokady kodem? {#plik-kod}

Plik to prośba do robota. Kod odpowiedzi serwera odrzuca robota przy wejściu.

W 2 718 parach sklep–robot plik wpuszczał, a serwer blokował w 222 przypadkach (8,2%). Odwrotnie, plik blokował, a serwer wpuszczał w 144 (5,3%). Właściciel, który ogląda tylko robots.txt, nie widzi pierwszej grupy.

Szerzej: [Kod 403 dla GPTBot: czy ChatGPT przestaje widzieć sklep?](/blog/kod-403-dla-gptbot-czy-chatgpt-widzi-sklep).

---

## Skąd te liczby i czego nie pokazują? {#metoda}

Zebraliśmy 5 850 unikalnych domen polskich sklepów i wylosowaliśmy 1000 (ziarno 20261229). Pomiar wykonaliśmy 29 grudnia 2026.

Z 1000 domen 373 nie odpowiedziało, a 59 miało blokadę antybotową przy pomiarze. Zostało 568 sklepów.

Czego te liczby **nie** pokazują:

- **Przyczyny.** Nie pytaliśmy właścicieli, czemu tak ustawili sklep. Blokada może pochodzić z szablonu, wtyczki albo hostingu.
- **Skutku dla sprzedaży.** Nie mierzyliśmy, ile sklepów traci przez blokadę.
- **Całego rynku.** To próba z zebranych domen, jedna data pomiaru.
- **Zachowania prawdziwych robotów.** Serwer mógł odpowiedzieć naszemu żądaniu inaczej niż robotowi z jego adresu IP.
- **Zgodności automatu z przeglądarką.** Raport nie podaje jej dla badania sklepów.

Opis pochodzi z raportu liczbowego autora badania. Plików CSV nie publikujemy.

---

## Jak sprawdzić, czy blokuje Twój sklep? {#test}

Zacznij od pliku, potem sprawdź serwer. Zajmie to 15 minut.

1. Otwórz twojsklep.pl/robots.txt w przeglądarce.
2. Szukaj linii „User-agent:” z nazwą robota (GPTBot, ClaudeBot, OAI-SearchBot) i poniżej „Disallow: /”.
3. Poproś osobę od hostingu lub zapory o sprawdzenie, czy serwer odrzuca roboty AI kodem 403.

Blokada jednego robota to nie to samo co blokada wszystkich. Sprawdź każdego z sześciu osobno.

---

## Najczęściej zadawane pytania {#faq}

**Ile polskich sklepów blokuje roboty AI?**
W naszej próbie 21,5% zmierzonych sklepów (122 z 568) odrzuca kodem serwera co najmniej jednego z sześciu robotów. W pliku robots.txt blokuje któregoś 17,6% sklepów (82 z 465). Pomiar z 29 grudnia 2026.

**Czy blokada w robots.txt to to samo co blokada kodem?**
Nie. Plik to prośba do robota, a kod to odpowiedź serwera. W 222 z 2 718 par plik wpuszczał, a serwer blokował.

**Który robot AI blokuje najwięcej sklepów?**
W pliku GPTBot (16,8%) i ClaudeBot (16,6%). Kodem serwera najczęściej ClaudeBot (18,5% z 568).

**Czy sklepy świadomie blokują roboty AI?**
Tego nie wiemy. Badanie nie pytało właścicieli. Blokada może wynikać z ustawień szablonu, wtyczki lub hostingu.

**Czy blokada oznacza, że sklepu nie ma w ChatGPT?**
Nie zawsze. Zależy, który robot jest blokowany. Roboty uczące i roboty wyszukiwania ustawia się osobno.

---

## Źródła {#zrodla}

1. BoostNow, Mateusz Nowotka (29 grudnia 2026). *Badanie 1000 polskich sklepów: dostęp robotów AI i dane produktu.* Raport liczbowy autora badania, próba losowa z 5 850 domen, pomiar z 29.12.2026.
2. OpenAI. *Overview of OpenAI Crawlers.* https://developers.openai.com/api/docs/bots (otwarte 29 grudnia 2026).

---

## Sprawdzimy, czy roboty AI wchodzą do Twojego sklepu

Sprawdzimy plik robots.txt i odpowiedzi serwera dla robotów AI. Pokażemy, co poprawić najpierw. Audyt jest bezpłatny, potem pracujemy od 800 zł netto miesięcznie.

**[Bezpłatny audyt sklepu pod ChatGPT i AI →](/audyt-ai-dla-sklepu)**

---

*Powiązane:*
*[Badanie 1000 polskich sklepów: czy ChatGPT je widzi? →](/blog/czy-chatgpt-widzi-polskie-sklepy-badanie)*
*[Roboty AI w sklepie: GPTBot i OAI-SearchBot →](/blog/roboty-ai-w-sklepie-gptbot-oai-searchbot)*
*[ChatGPT nie widzi mojego sklepu →](/blog/chatgpt-nie-widzi-sklepu)*
