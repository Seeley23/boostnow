Tylko co druga karta produktu w polskich sklepach ma cenę w kodzie JSON-LD.

**Spis treści**
- [Jakie dane produktu ma karta w polskim sklepie?](#dane)
- [Czym są opis produktu w kodzie i kod GTIN?](#pojecia)
- [Czy starszy format też się liczy?](#format)
- [Czemu to ważne dla sprzedaży?](#sprzedaz)
- [Czego to badanie nie mówi?](#ograniczenia)
- [Co zrobić w swoim sklepie?](#co-zrobic)
- [Najczęściej zadawane pytania](#faq)
- [Źródła](#zrodla)

---

> **Krótka odpowiedź**
> Na 202 sprawdzonych kartach produktu polskich sklepów 53,0% ma opis produktu w kodzie (JSON-LD). Cenę i dostępność ma po 51,0%, kod GTIN 22,3%, a opinie 10,4%. Komplet z kodem GTIN ma 21,8%, a dane w jakimkolwiek formacie ma 79,2%.
> *Autor: Mateusz Nowotka, 29 grudnia 2026*

---

Karta produktu wygląda dla klienta dobrze: zdjęcie, cena, przycisk „do koszyka”. Robot AI nie patrzy na wygląd. Czyta zapis w kodzie strony, który mówi mu, czym jest produkt, ile kosztuje i czy jest na stanie.

Sprawdziliśmy ten zapis na 202 kartach z [badania 1000 polskich sklepów](/blog/czy-chatgpt-widzi-polskie-sklepy-badanie). Poniżej wynik, pole po polu.

---

## Jakie dane produktu ma karta w polskim sklepie? {#dane}

Co druga karta ma podstawowe dane w JSON-LD, a tylko co piąta ma kod GTIN.

| Pole w JSON-LD | Karty | Udział (z 202) |
|---|---:|---:|
| Produkt (typ Product) | 107 | 53,0% |
| Oferta (Offer) | 102 | 50,5% |
| Cena | 103 | 51,0% |
| Dostępność | 103 | 51,0% |
| Kod GTIN | 45 | 22,3% |
| Opinie (ocena) | 21 | 10,4% |

Kompletność liczona razem:

| Kompletność | Karty | Udział (z 202) |
|---|---:|---:|
| Komplet danych bez GTIN | 99 | 49,0% |
| Komplet danych z GTIN | 44 | 21,8% |
<!-- BRAK (autor): potwierdzić definicję „komplet” (domyślnie: Product, Offer, cena, dostępność) i czy liczy mikrodane. -->

Sprawdziliśmy jedną kartę na sklep, tam gdzie udało się ją znaleźć i potwierdzić.

---

## Czym są opis produktu w kodzie i kod GTIN? {#pojecia}

**Opis produktu w kodzie** (JSON-LD, typ Product) to ukryty dla klienta zapis nazwy, ceny i dostępności. Widzi go robot, klient nie.

**GTIN** to numer kreskowy produktu (na przykład EAN). Pozwala rozpoznać ten sam produkt w różnych sklepach. Dlaczego jego brak przeszkadza w Google, opisujemy we wpisie [Brak GTIN w Merchant Center](/blog/brak-gtin-w-merchant-center).

**Opinie (rating)** to ocena produktu zapisana w kodzie. Ma ją 10,4% kart, czyli najmniej z sześciu pól.

---

## Czy starszy format też się liczy? {#format}

Tak, przynajmniej dla Google. Google pisze, że JSON-LD, mikrodane i RDFa są dla niego równie dobre, jeśli zapis jest poprawny, a JSON-LD zaleca.

| Format | Karty | Udział (z 202) |
|---|---:|---:|
| Product w JSON-LD | 107 | 53,0% |
| Product w mikrodanych | 57 | 28,2% |
| Tylko mikrodane, bez JSON-LD | 53 | 26,2% |
| Ani JSON-LD, ani mikrodane | 42 | 20,8% |
| **Dane w dowolnym formacie** | 160 | 79,2% |

Co piąta karta (42, czyli 20,8%) nie ma żadnych danych. Więcej o formatach: [Dane produktu w starszym formacie](/blog/dane-produktu-w-starszym-formacie-mikrodane-json-ld).

---

## Czemu to ważne dla sprzedaży? {#sprzedaz}

Agent AI porównuje produkty po danych, które odczyta. Karta bez ceny i dostępności w kodzie daje mu mniej do porównania.

Nie mierzyliśmy, czy brak danych zmniejsza sprzedaż albo polecenia. Mierzymy tylko, jak często dane są w kodzie. To warunek wstępny, nie gwarancja polecenia.

---

## Czego to badanie nie mówi? {#ograniczenia}

- **Próba.** 202 karty z losowania 1000 domen (z 5 850 zebranych). W 751 przypadkach nie znaleziono kandydata na kartę, w 47 nie potwierdzono karty.
- **Jedna karta na sklep.** Inne produkty w tym samym sklepie mogą wyglądać inaczej.
- **Jedna data.** Pomiar z 29 grudnia 2026.
- **Zgodność automatu z przeglądarką.** Raport podaje ją dla badania stron z Olsztyna, nie dla sklepów.
- **Surowe pliki.** Opis pochodzi z raportu liczbowego autora badania. Plików CSV nie publikujemy.

---

## Co zrobić w swoim sklepie? {#co-zrobic}

Sprawdź jedną kartę. Zajmie to 10 minut z osobą od sklepu.

1. Wybierz jeden z najlepiej sprzedających się produktów.
2. Poproś o pokazanie opisu produktu w kodzie strony i sprawdź sześć pól z tabeli.
3. Zapisz, których brakuje, i zacznij od ceny i dostępności.

Gotowa lista: [Checklista karty produktu pod AI](/blog/checklista-karty-produktu-pod-ai). Zgodność ceny na stronie i w liście produktów opisuje wpis [Przygotowanie sklepu na agentów AI](/blog/przygotowanie-sklepu-na-agentow-ai).

---

## Najczęściej zadawane pytania {#faq}

**Ile sklepów ma dane produktu w kodzie strony?**
Na 202 kartach 53,0% ma opis produktu w JSON-LD, a 79,2% ma dane w jakimkolwiek formacie (JSON-LD lub mikrodane). Pomiar z 29 grudnia 2026.

**Ile kart produktu ma kod GTIN?**
W polu JSON-LD kod GTIN ma 22,3% kart (45 z 202). Komplet danych z kodem GTIN ma 21,8% (44 z 202).

**Ile kart ma cenę i dostępność w kodzie?**
Po 51,0% (po 103 z 202) w JSON-LD.

**Czy brak danych w kodzie oznacza, że AI nie poleci produktu?**
Nie wiemy. Mierzyliśmy, jak często dane są w kodzie, a nie ile razy AI poleciła produkt.

**Czy wszystkie sklepy mają tak samo?**
Nie. Wynik różni się między platformami, ale próby są małe. Zobacz [Czy platforma sklepu podaje AI dane produktu?](/blog/platforma-sklepu-a-dane-produktu-dla-ai).

---

## Źródła {#zrodla}

1. BoostNow, Mateusz Nowotka (29 grudnia 2026). *Badanie 1000 polskich sklepów: dostęp robotów AI i dane produktu.* Raport liczbowy autora badania, N = 202 karty, pomiar z 29.12.2026.
2. Google for Developers. *Intro to how structured data markup works.* https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data (otwarte 29 grudnia 2026).

---

## Sprawdzimy karty produktów w Twoim sklepie

Sprawdzimy, jakie dane produktu widzi robot AI na kilku kartach, i pokażemy braki. Audyt jest bezpłatny, potem pracujemy od 800 zł netto miesięcznie.

**[Bezpłatny audyt sklepu pod ChatGPT i AI →](/audyt-ai-dla-sklepu)**

---

*Powiązane:*
*[Badanie 1000 polskich sklepów: czy ChatGPT je widzi? →](/blog/czy-chatgpt-widzi-polskie-sklepy-badanie)*
*[Checklista karty produktu pod AI →](/blog/checklista-karty-produktu-pod-ai)*
*[Opisy produktów pod ChatGPT →](/blog/opisy-produktow-pod-chatgpt)*
*[Produkty w ChatGPT →](/blog/produkty-w-chatgpt)*
