Sześć pól na karcie produktu decyduje, co robot AI przeczyta o Twoim towarze.

**Spis treści**
- [Jakie 6 pól sprawdzić na karcie produktu?](#lista)
- [Jak to sprawdzić w 10 minut?](#test)
- [Ile sklepów ma te pola?](#dane)
- [Od czego zacząć poprawki?](#kolejnosc)
- [Co zrobisz sam, a co zlecisz?](#kto)
- [Najczęściej zadawane pytania](#faq)
- [Źródła](#zrodla)

---

> **Krótka odpowiedź**
> Na karcie produktu sprawdź sześć pól w kodzie strony: produkt, ofertę, cenę, dostępność, kod GTIN i opinie. W badaniu 202 kart polskich sklepów miało je odpowiednio 53,0%, 50,5%, 51,0%, 51,0%, 22,3% i 10,4%. Zacznij od ceny i dostępności. Sprawdzenie jednej karty zajmuje 10 minut.
> *Autor: Mateusz Nowotka, 29 grudnia 2026*

---

Karta produktu ma dwóch odbiorców: klienta i robota. Klient widzi zdjęcie i cenę. Robot czyta zapis w kodzie strony.

Ta lista pochodzi z pól, które mierzyliśmy w [badaniu 1000 polskich sklepów](/blog/czy-chatgpt-widzi-polskie-sklepy-badanie). Weź jeden bestseller i przejdź ją punkt po punkcie.

---

## Jakie 6 pól sprawdzić na karcie produktu? {#lista}

Zaznacz każde pole, którego brakuje. Każde „brak” to zadanie.

| # | Pole | Po co | Ile kart ma je w próbie (z 202) |
|---|---|---|---:|
| 1 | **Produkt** (Product): nazwa produktu w kodzie | Robot wie, czym jest ta strona | 53,0% |
| 2 | **Oferta** (Offer): sprzedaż produktu | Robot wie, że można go kupić | 50,5% |
| 3 | **Cena** | Robot porównuje ceny | 51,0% |
| 4 | **Dostępność** | Robot wie, czy produkt jest na stanie | 51,0% |
| 5 | **Kod GTIN** (numer kreskowy, np. EAN) | Robot rozpoznaje ten sam produkt w różnych sklepach | 22,3% |
| 6 | **Opinie** (ocena) | Robot widzi, jak klienci oceniają produkt | 10,4% |

Wartości to udział kart z danym polem w JSON-LD. Pomiar z 29 grudnia 2026, 202 karty z losowania 1000 domen.

Komplet pól z kodem GTIN miało 21,8% kart (44 z 202).
<!-- BRAK (autor): potwierdzić definicję „komplet” (Product, Offer, cena, dostępność). -->

---

## Jak to sprawdzić w 10 minut? {#test}

Nie musisz znać kodu. Wystarczy przeglądarka i osoba od sklepu na telefon.

1. Otwórz kartę jednego produktu w przeglądarce komputerowej.
2. Naciśnij prawy przycisk myszy i wybierz „Wyświetl źródło strony”.
3. Wyszukaj tekst „ld+json”. Jeśli go nie ma, dane mogą być w starszym formacie (mikrodane) albo ich nie ma.
4. Znajdź w tym bloku sześć pól z tabeli: „Product”, „Offer”, „price”, „availability”, „gtin” i „ratingValue”.
5. Porównaj cenę z kodu z ceną na stronie. Muszą być takie same.

Jeśli to dla Ciebie za dużo, wyślij osobie od sklepu tę stronę i poproś o wypełnienie tabeli.

---

## Ile sklepów ma te pola? {#dane}

Najrzadziej na kartach są opinie i kod GTIN. Najczęściej produkt, oferta, cena i dostępność, ale i to tylko na około połowie kart.

Dane w jakimkolwiek formacie (JSON-LD lub mikrodane) ma 79,2% kart. Starszy format opisuje wpis [Dane produktu w starszym formacie](/blog/dane-produktu-w-starszym-formacie-mikrodane-json-ld). Pełne wyniki: [Co robot AI widzi na karcie produktu](/blog/co-robot-ai-widzi-na-karcie-produktu).

---

## Od czego zacząć poprawki? {#kolejnosc}

Zacznij od pól, które łatwo poprawić i które liczą się najbardziej.

1. **Cena i dostępność.** Muszą zgadzać się ze stroną i z koszykiem.
2. **Produkt i oferta.** Zapytaj osobę od sklepu, czy da się je włączyć w ustawieniach.
3. **Kod GTIN.** Podawaj go tylko wtedy, gdy go masz. Nie wymyślaj numerów. Szczegóły: [Brak GTIN w Merchant Center](/blog/brak-gtin-w-merchant-center).
4. **Opinie.** Wymagają, żeby klienci je wystawiali. To praca na tygodnie.

Nie obiecujemy, że komplet pól da polecenie w ChatGPT. To warunek, od którego zaczyna się każde polecenie.

---

## Co zrobisz sam, a co zlecisz? {#kto}

| Punkt | Zrobisz sam | Lepiej zlecić |
|---|---|---|
| Sprawdzenie sześciu pól na jednej karcie | tak | – |
| Porównanie ceny w kodzie i na stronie | tak | – |
| Włączenie zapisu danych w sklepie | czasem | zmiany w szablonie lub kodzie |
| Uzupełnienie kodów GTIN w całym katalogu | kilka produktów | cały katalog |
| Zbieranie opinii | tak | – |

---

## Najczęściej zadawane pytania {#faq}

**Jakie pola danych powinna mieć karta produktu?**
Sześć pól w kodzie strony: produkt, ofertę, cenę, dostępność, kod GTIN i opinie. W naszej próbie miało je odpowiednio 53,0%, 50,5%, 51,0%, 51,0%, 22,3% i 10,4% kart.

**Jak sprawdzić, czy karta ma opis produktu w kodzie?**
Wyświetl źródło strony i wyszukaj „ld+json”. Jeśli nic nie ma, zapytaj osobę od sklepu, czy dane są w starszym formacie.

**Czy komplet pól gwarantuje polecenie w ChatGPT?**
Nie. To warunek, nie gwarancja. Nikt nie może zagwarantować polecenia.

**Czy muszę mieć kod GTIN?**
Podaj go, jeśli produkt go ma. Nie zgaduj ani nie wymyślaj numerów. Tylko 22,3% kart w naszej próbie miało to pole.

**Czy mogę wydrukować tę listę?**
Tak. Wydrukuj tabelę z sześcioma polami i zaznaczaj braki długopisem przy każdym produkcie.

---

## Źródła {#zrodla}

1. BoostNow, Mateusz Nowotka (29 grudnia 2026). *Badanie 1000 polskich sklepów: dostęp robotów AI i dane produktu.* Raport liczbowy autora badania, N = 202 karty, pomiar z 29.12.2026.
2. Google for Developers. *Intro to how structured data markup works.* https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data (otwarte 29 grudnia 2026).

---

## Sprawdzimy karty produktów w Twoim sklepie

Sprawdzimy kilka kart pod kątem sześciu pól i pokażemy, co poprawić najpierw. Audyt jest bezpłatny, potem pracujemy od 800 zł netto miesięcznie.

**[Bezpłatny audyt sklepu pod ChatGPT i AI →](/audyt-ai-dla-sklepu)**

---

*Powiązane:*
*[Badanie 1000 polskich sklepów: czy ChatGPT je widzi? →](/blog/czy-chatgpt-widzi-polskie-sklepy-badanie)*
*[Co robot AI widzi na karcie produktu →](/blog/co-robot-ai-widzi-na-karcie-produktu)*
*[Przygotowanie sklepu na agentów AI →](/blog/przygotowanie-sklepu-na-agentow-ai)*
