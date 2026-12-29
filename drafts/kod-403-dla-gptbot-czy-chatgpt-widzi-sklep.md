W 222 parach sklep–robot plik robots.txt wpuszcza, a serwer i tak odrzuca.

**Spis treści**
- [Co znaczy kod 403 dla GPTBot?](#403)
- [Czy 403 dla GPTBot oznacza, że ChatGPT nie widzi sklepu?](#widzi)
- [Ile sklepów blokuje kodem, a nie wpisem?](#ile)
- [Jak sprawdzić, co robi Twój serwer?](#test)
- [Czego to badanie nie mówi?](#ograniczenia)
- [Najczęściej zadawane pytania](#faq)
- [Źródła](#zrodla)

---

> **Krótka odpowiedź**
> Kod 403 dla GPTBot nie znaczy sam z siebie, że ChatGPT nie widzi sklepu. Według OpenAI GPTBot zbiera treści pod trenowanie modeli, a wyszukiwanie ChatGPT obsługuje OAI-SearchBot. Sprawdź każdego robota osobno. W naszych danych w 222 z 2 718 par sklep–robot plik wpuszczał robota, a serwer go odrzucał (8,2%).
> *Autor: Mateusz Nowotka, 29 grudnia 2026*

---

Właściciel czyta robots.txt i widzi, że nic nie blokuje. Tymczasem serwer odrzuca roboty AI. Ta blokada jest niewidoczna w pliku.

Policzyliśmy takie przypadki w [badaniu 1000 polskich sklepów](/blog/czy-chatgpt-widzi-polskie-sklepy-badanie). Jedno zastrzeżenie: liczymy pary sklep–robot, nie sklepy.

---

## Co znaczy kod 403 dla GPTBot? {#403}

Kod 403 to odpowiedź serwera „wstęp zabroniony”. Robot dostaje ją zamiast strony. Ustawić ją może zapora, wtyczka bezpieczeństwa albo hosting.

Plik robots.txt działa inaczej. To prośba, którą robot czyta przed wejściem. Plik i serwer są dwoma osobnymi miejscami.

---

## Czy 403 dla GPTBot oznacza, że ChatGPT nie widzi sklepu? {#widzi}

Nie, jeśli blokada dotyczy tylko GPTBot. OpenAI opisuje trzy roboty, z których każdy ma osobne zadanie.

| Robot | Zadanie według OpenAI | Skutek blokady |
|---|---|---|
| GPTBot | zbiera treści pod trenowanie modeli | treści sklepu nie powinny służyć do trenowania |
| OAI-SearchBot | pokazuje strony w wyszukiwaniu ChatGPT | strona nie jest pokazywana w odpowiedziach wyszukiwania ChatGPT |
| ChatGPT-User | wchodzi na stronę na prośbę użytkownika | zasady robots.txt mogą go nie obowiązywać |

Źródło: dokumentacja OpenAI, otwarta 29 grudnia 2026. OpenAI opisuje skutek wyłączenia OAI-SearchBot w robots.txt. Naszym wnioskiem jest, że blokada kodem dla tego robota ma ten sam praktyczny skutek: nie pobierze strony.

Zapora może blokować kilka robotów naraz. Wtedy 403 dla GPTBot idzie w parze z 403 dla OAI-SearchBot. Z jednej liczby tego nie wywnioskujemy, więc sprawdź każdego robota.

---

## Ile sklepów blokuje kodem, a nie wpisem? {#ile}

Porównaliśmy plik i serwer w 2 718 parach sklep–robot.

| | Serwer wpuszcza | Serwer blokuje |
|---|---:|---:|
| **Plik wpuszcza** | 2 302 (84,7%) | **222 (8,2%)** |
| **Plik blokuje** | 144 (5,3%) | 50 (1,8%) |

W 222 parach blokuje wyłącznie serwer. W 144 parach plik prosi o brak wizyt, a serwer wpuszcza. Tylko w 50 parach plik i serwer są zgodne w blokadzie.

Procenty obliczyliśmy z liczb raportu. To 222 pary, a nie 222 sklepy. Jeden sklep tworzy sześć par.

Kodem serwera co najmniej jednego robota odrzuca 21,5% zmierzonych sklepów (122 z 568). OAI-SearchBot odrzuca kodem 5,5% (31 z 568), a GPTBot 14,4% (82 z 568).

---

## Jak sprawdzić, co robi Twój serwer? {#test}

Plik sprawdzisz sam. Serwer sprawdzi osoba od hostingu lub zapory.

1. Otwórz twojsklep.pl/robots.txt i poszukaj nazw robotów AI.
2. Poproś o sprawdzenie, czy zapora zwraca kod 403 dla GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot i PerplexityBot.
3. Zapytaj, czy blokada jest włączona celowo, czy to ustawienie domyślne.
4. Jeśli chcesz być w wyszukiwaniu ChatGPT, upewnij się, że OAI-SearchBot przechodzi.

OpenAI publikuje listy adresów swoich robotów. Dzięki nim zaporę można ustawić tak, by przepuszczała prawdziwe roboty. Adresy znajdziesz w dokumentacji OpenAI.

---

## Czego to badanie nie mówi? {#ograniczenia}

- **Co robi prawdziwy robot.** Wysłaliśmy żądanie z nazwą robota. Serwer mógł odpowiedzieć prawdziwemu robotowi inaczej (na przykład po adresie IP).
- **Który kod uznano za blokadę.** Szczegóły definicji są w raporcie autora badania.
- **Skutek dla sprzedaży.** Nie mierzyliśmy, czy blokada zmniejsza polecenia ChatGPT.
- **Próba i data.** 568 zmierzonych sklepów z losowania 1000 domen, pomiar z 29 grudnia 2026. 59 sklepów z blokadą antybotową wyłączyliśmy z mianownika.
- **Zgodność automatu z przeglądarką.** Raport podaje ją dla badania stron z Olsztyna, nie dla sklepów.
<!-- BRAK (autor): potwierdzić, które kody HTTP uznano za blokadę (403 i inne). -->

---

## Najczęściej zadawane pytania {#faq}

**Co oznacza kod 403 dla GPTBot?**
Serwer odpowiada „wstęp zabroniony” robotowi GPTBot. Według OpenAI GPTBot zbiera treści pod trenowanie modeli. Nie obsługuje wyszukiwania ChatGPT.

**Czy ChatGPT nie widzi mojego sklepu, jeśli GPTBot dostaje 403?**
Nie wynika to z samego faktu. Wyszukiwanie ChatGPT obsługuje OAI-SearchBot, którego trzeba sprawdzić osobno. Zapora może blokować oba roboty naraz.

**Ile sklepów blokuje roboty AI kodem, a nie wpisem?**
W 222 z 2 718 par sklep–robot (8,2%) plik wpuszcza, a serwer blokuje. Kodem co najmniej jednego robota odrzuca 21,5% sklepów (122 z 568).

**Czy robots.txt wystarczy, żeby sprawdzić blokadę?**
Nie. Plik pokazuje tylko prośbę. Serwer może odrzucać roboty niezależnie od niego.

**Czy mogę zmienić to sam?**
Plik robots.txt często tak. Zaporę i hosting zwykle ustawia osoba od sklepu lub dostawca hostingu.

---

## Źródła {#zrodla}

1. BoostNow, Mateusz Nowotka (29 grudnia 2026). *Badanie 1000 polskich sklepów: dostęp robotów AI i dane produktu.* Raport liczbowy autora badania, 2 718 par sklep–robot, pomiar z 29.12.2026.
2. OpenAI. *Overview of OpenAI Crawlers.* https://developers.openai.com/api/docs/bots (otwarte 29 grudnia 2026).

---

## Sprawdzimy, które roboty AI odrzuca serwer Twojego sklepu

Sprawdzimy odpowiedzi serwera dla każdego robota i pokażemy, co zmienić. Audyt jest bezpłatny, potem pracujemy od 800 zł netto miesięcznie.

**[Bezpłatny audyt sklepu pod ChatGPT i AI →](/audyt-ai-dla-sklepu)**

---

*Powiązane:*
*[Badanie 1000 polskich sklepów: czy ChatGPT je widzi? →](/blog/czy-chatgpt-widzi-polskie-sklepy-badanie)*
*[Roboty AI w sklepie: GPTBot i OAI-SearchBot →](/blog/roboty-ai-w-sklepie-gptbot-oai-searchbot)*
*[ChatGPT nie widzi mojego sklepu →](/blog/chatgpt-nie-widzi-sklepu)*
