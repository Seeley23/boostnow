GPTBot jest w robots.txt blokowany ponad 15 razy częściej niż OAI-SearchBot.

**Spis treści**
- [Czy sklepy blokują roboty uczące, a wpuszczają wyszukujące?](#roznica)
- [Co pokazują liczby kodów serwera?](#kod)
- [Czy to świadomy wybór właścicieli?](#wybor)
- [Co to oznacza dla sprzedaży?](#sprzedaz)
- [Co zrobić w swoim sklepie?](#co-zrobic)
- [Najczęściej zadawane pytania](#faq)
- [Źródła](#zrodla)

---

> **Krótka odpowiedź**
> W pliku robots.txt 465 polskich sklepów GPTBot (zbierający treści pod trenowanie modeli) jest blokowany w 16,8% sklepów, a OAI-SearchBot (wyszukiwanie w ChatGPT) w 1,1%. ClaudeBot (trenowanie) blokuje 16,6%, a PerplexityBot (wyszukiwanie) 1,3%. Kodem serwera różnica jest mniejsza: 14,4% wobec 5,5%. Pomiar z 29 grudnia 2026.
> *Autor: Mateusz Nowotka, 29 grudnia 2026*

---

Właściciele sklepów zwykle nie wiedzą, że robots.txt rozróżnia roboty AI. W naszych danych widać, że rozróżnia je w praktyce. Roboty zbierające treści do uczenia są blokowane wielokrotnie częściej niż roboty wyszukiwania.

To jeden z wątków [badania 1000 polskich sklepów](/blog/czy-chatgpt-widzi-polskie-sklepy-badanie). Poniżej jest wzór, mianowniki i ograniczenia.

---

## Czy sklepy blokują roboty uczące, a wpuszczają wyszukujące? {#roznica}

W pliku robots.txt tak. Różnica jest duża i dotyczy dwóch firm.

| Robot | Do czego służy (wg dokumentacji firmy) | Blokuje w robots.txt (z 465) |
|---|---|---:|
| GPTBot (OpenAI) | zbiera treści, które mogą służyć do trenowania modeli | 78 (16,8%) |
| ClaudeBot (Anthropic) | zbiera treści, które mogą służyć do trenowania modeli | 77 (16,6%) |
| ChatGPT-User (OpenAI) | wchodzi na stronę na prośbę użytkownika ChatGPT | 7 (1,5%) |
| PerplexityBot (Perplexity) | pokazuje i linkuje strony w wynikach Perplexity | 6 (1,3%) |
| OAI-SearchBot (OpenAI) | pokazuje strony w wyszukiwaniu ChatGPT | 5 (1,1%) |

GPTBot jest blokowany 15,6 raza częściej niż OAI-SearchBot (78 wobec 5 sklepów). Wynik obliczyliśmy z liczb raportu.

Opisy robotów pochodzą ze stron OpenAI, Anthropic i Perplexity, które otworzyliśmy 29 grudnia 2026.

---

## Co pokazują liczby kodów serwera? {#kod}

Kodem serwera różnica jest mniejsza. Wciąż jednak GPTBot jest odrzucany częściej niż OAI-SearchBot.

| Robot | Odrzucany kodem serwera (z 568) |
|---|---:|
| ClaudeBot | 105 (18,5%) |
| GPTBot | 82 (14,4%) |
| PerplexityBot | 47 (8,3%) |
| OAI-SearchBot | 31 (5,5%) |
| ChatGPT-User | 28 (4,9%) |

Wniosek jest więc mocniejszy dla pliku niż dla serwera. Blokadę kodem często ustawia zapora lub hosting, a nie właściciel.

---

## Czy to świadomy wybór właścicieli? {#wybor}

Tego nie wiemy. Wzór wygląda jak decyzja „nie uczcie się na moich treściach, ale mnie pokazujcie”. Badanie nie pytało jednak właścicieli.

Ten sam wzór może wynikać z gotowych szablonów robots.txt, wtyczek albo ustawień hostingu. Dlatego piszemy o tym, co sklepy mają w ustawieniach, a nie o tym, co chcą.

---

## Co to oznacza dla sprzedaży? {#sprzedaz}

Według OpenAI sklep, który wyłączył OAI-SearchBot, nie jest pokazywany w odpowiedziach wyszukiwania ChatGPT, choć może pojawić się jako link nawigacyjny. OpenAI zaznacza też, że każde ustawienie jest niezależne. Blokada GPTBot nie jest więc blokadą wyszukiwania.

W naszej próbie OAI-SearchBot blokuje w pliku tylko 1,1% sklepów. To dobra wiadomość dla tych sklepów. Kodem serwera blokuje go 5,5%, a tej blokady właściciel w robots.txt nie zobaczy.

Nie mierzyliśmy, czy blokada zmniejsza sprzedaż. To następne pytanie.

---

## Co zrobić w swoim sklepie? {#co-zrobic}

Najpierw zdecyduj, czego chcesz. Są dwie osobne decyzje.

1. **Czy treści sklepu mogą uczyć modele?** Odpowiada na to GPTBot i ClaudeBot. To Twoja decyzja biznesowa.
2. **Czy sklep ma się pokazywać w wyszukiwaniu AI?** Odpowiada na to OAI-SearchBot i PerplexityBot. Jeśli tak, nie blokuj ich ani w pliku, ani kodem.

Potem poproś osobę od sklepu o sprawdzenie obu miejsc: pliku i zapory. Zmiana w pliku zaczyna działać u OpenAI po około 24 godzinach.

---

## Najczęściej zadawane pytania {#faq}

**Czy blokada GPTBot wyłącza sklep z ChatGPT?**
Nie sama z siebie. Według OpenAI GPTBot służy do trenowania modeli, a OAI-SearchBot do wyszukiwania w ChatGPT. Każdy ustawia się osobno.

**Ile sklepów blokuje GPTBot, a ile OAI-SearchBot?**
W pliku robots.txt 465 sklepów GPTBot blokuje 16,8% (78), a OAI-SearchBot 1,1% (5). Kodem serwera z 568 sklepów odpowiednio 14,4% (82) i 5,5% (31).

**Czy sklepy blokują roboty AI celowo?**
Nie wiemy. Badanie nie pytało właścicieli, a blokada może pochodzić z szablonu, wtyczki lub hostingu.

**Czy blokować ClaudeBot?**
To decyzja o trenowaniu modeli Anthropic. Według Anthropic blokada ClaudeBot oznacza, że przyszłe treści strony będą wyłączone ze zbiorów treningowych. Inne roboty Anthropic (Claude-User, Claude-SearchBot) ustawia się osobno i ich nie mierzyliśmy.

---

## Źródła {#zrodla}

1. BoostNow, Mateusz Nowotka (29 grudnia 2026). *Badanie 1000 polskich sklepów: dostęp robotów AI i dane produktu.* Raport liczbowy autora badania, próba losowa z 5 850 domen, pomiar z 29.12.2026.
2. OpenAI. *Overview of OpenAI Crawlers.* https://developers.openai.com/api/docs/bots (otwarte 29 grudnia 2026).
3. Anthropic (4 listopada 2026). *Does Anthropic crawl data from the web, and how can site owners block the crawler?* https://support.claude.com/en/articles/8896518 (otwarte 29 grudnia 2026).
4. Perplexity. *Perplexity crawlers.* https://docs.perplexity.ai/guides/bots (otwarte 29 grudnia 2026).

---

## Sprawdzimy, których robotów AI nie wpuszcza Twój sklep

Sprawdzimy plik robots.txt i odpowiedzi serwera dla każdego robota. Pokażemy, co poprawić najpierw. Audyt jest bezpłatny, potem pracujemy od 800 zł netto miesięcznie.

**[Bezpłatny audyt sklepu pod ChatGPT i AI →](/audyt-ai-dla-sklepu)**

---

*Powiązane:*
*[Badanie 1000 polskich sklepów: czy ChatGPT je widzi? →](/blog/czy-chatgpt-widzi-polskie-sklepy-badanie)*
*[Ile sklepów blokuje roboty AI? →](/blog/ile-sklepow-blokuje-roboty-ai)*
*[Roboty AI w sklepie: GPTBot i OAI-SearchBot →](/blog/roboty-ai-w-sklepie-gptbot-oai-searchbot)*
*[ChatGPT nie widzi mojego sklepu →](/blog/chatgpt-nie-widzi-sklepu)*
