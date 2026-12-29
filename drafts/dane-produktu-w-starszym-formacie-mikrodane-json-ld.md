Co czwarta karta produktu trzyma dane tylko w starszym formacie kodu.

**Spis treści**
- [Ile kart ma dane tylko w starszym formacie?](#ile)
- [Czym różnią się mikrodane i JSON-LD?](#roznica)
- [Czy starszy format wystarczy AI?](#wystarczy)
- [Co zrobić w swoim sklepie?](#co-zrobic)
- [Czego to badanie nie mówi?](#ograniczenia)
- [Najczęściej zadawane pytania](#faq)
- [Źródła](#zrodla)

---

> **Krótka odpowiedź**
> Na 202 kartach produktu polskich sklepów 26,2% (53) ma dane tylko w starszym formacie, czyli w mikrodanych, bez JSON-LD. 53,0% ma JSON-LD, a 20,8% nie ma żadnego z dwóch. Google pisze, że oba formaty są dla niego równie dobre i zaleca JSON-LD. Nie wiemy, jak czytają je roboty AI.
> *Autor: Mateusz Nowotka, 29 grudnia 2026*

---

Sklep może zapisać dane produktu w kodzie na dwa sposoby. Nowszy to JSON-LD, starszy to mikrodane. Klient nie widzi różnicy.

Sprawdziliśmy, ile sklepów używa którego. To wątek [badania 1000 polskich sklepów](/blog/czy-chatgpt-widzi-polskie-sklepy-badanie).

---

## Ile kart ma dane tylko w starszym formacie? {#ile}

Dane tylko w mikrodanych ma 26,2% kart. Co piąta karta nie ma ich w żadnym formacie.

| Wynik | Karty | Udział (z 202) |
|---|---:|---:|
| Product w JSON-LD | 107 | 53,0% |
| Product w mikrodanych | 57 | 28,2% |
| Oferta (Offer) w mikrodanych | 53 | 26,2% |
| **Tylko mikrodane, bez JSON-LD** | **53** | **26,2%** |
| **Ani JSON-LD, ani mikrodane** | **42** | **20,8%** |
| Dane w dowolnym formacie | 160 | 79,2% |

---

## Czym różnią się mikrodane i JSON-LD? {#roznica}

JSON-LD to osobny blok z danymi w kodzie strony. Mikrodane to te same dane wplecione w kod widoczny na stronie, przy cenie i nazwie.

Google opisuje trzy formaty: JSON-LD, mikrodane i RDFa. Według Google wszystkie są równie dobre, jeśli zapis jest poprawny i zgodny z dokumentacją. Google zaleca jednak JSON-LD, bo najłatwiej go wdrożyć i utrzymać.

Google pisze też, że czyta JSON-LD dodany do strony przez JavaScript.

---

## Czy starszy format wystarczy AI? {#wystarczy}

Dla Google tak, jeśli zapis jest poprawny. Dla robotów AI nie wiemy.

Dokumentacje OpenAI, Anthropic i Perplexity, które otworzyliśmy, nie opisują, który format danych produktu czytają ich roboty. Nie napiszemy więc, że mikrodane „nie działają”. Nie mamy też dowodu, że działają.

Rozsądny wybór przy zmianach w sklepie: JSON-LD, bo zaleca go Google. Istniejących mikrodanych nie usuwaj bez powodu, a sprawdź, czy są poprawne.

---

## Co zrobić w swoim sklepie? {#co-zrobic}

Zapytaj osobę od sklepu o trzy rzeczy.

1. Czy na karcie produktu są dane w JSON-LD, w mikrodanych, czy w obu?
2. Czy cena i dostępność w zapisie zgadzają się z tym, co widzi klient?
3. Czy dane nie zdublowały się: ten sam produkt opisany dwa razy z różnymi cenami?

Pola do sprawdzenia opisuje [checklista karty produktu](/blog/checklista-karty-produktu-pod-ai).

---

## Czego to badanie nie mówi? {#ograniczenia}

- **Format a polecenia.** Nie mierzyliśmy, czy format wpływa na polecenia AI.
- **Poprawność zapisu.** Liczyliśmy obecność danych. Nie sprawdzaliśmy, czy każdy zapis jest bez błędów.
- **Próba.** 202 karty z losowania 1000 domen. Jedna karta na sklep, jedna data (29 grudnia 2026).
- **Zgodność automatu z przeglądarką.** Raport podaje ją dla badania stron z Olsztyna, nie dla sklepów.

---

## Najczęściej zadawane pytania {#faq}

**Czym są mikrodane w sklepie?**
To dane produktu (nazwa, cena, dostępność) wplecione w kod widoczny na stronie. To starszy sposób zapisu niż JSON-LD.

**Ile kart produktu ma dane tylko w mikrodanych?**
W naszej próbie 26,2% (53 z 202 kart). JSON-LD ma 53,0%, a żadnego z dwóch 20,8%.

**Czy Google czyta mikrodane?**
Tak. Według Google JSON-LD, mikrodane i RDFa są równie dobre, jeśli zapis jest poprawny. Google zaleca JSON-LD.

**Czy roboty AI czytają mikrodane?**
Nie wiemy. Dokumentacje producentów, które otworzyliśmy, tego nie opisują.

**Czy mam zamienić mikrodane na JSON-LD?**
Nie musisz się spieszyć. Najpierw sprawdź, czy zapis jest poprawny i zgodny ze stroną. Zmiany planuj razem z osobą od sklepu.

---

## Źródła {#zrodla}

1. BoostNow, Mateusz Nowotka (29 grudnia 2026). *Badanie 1000 polskich sklepów: dostęp robotów AI i dane produktu.* Raport liczbowy autora badania, N = 202 karty, pomiar z 29.12.2026.
2. Google for Developers. *Intro to how structured data markup works.* https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data (otwarte 29 grudnia 2026).

---

## Sprawdzimy, jak zapisane są dane w Twoim sklepie

Sprawdzimy format i poprawność danych produktu na kilku kartach. Audyt jest bezpłatny, potem pracujemy od 800 zł netto miesięcznie.

**[Bezpłatny audyt sklepu pod ChatGPT i AI →](/audyt-ai-dla-sklepu)**

---

*Powiązane:*
*[Badanie 1000 polskich sklepów: czy ChatGPT je widzi? →](/blog/czy-chatgpt-widzi-polskie-sklepy-badanie)*
*[Co robot AI widzi na karcie produktu →](/blog/co-robot-ai-widzi-na-karcie-produktu)*
*[Checklista karty produktu pod AI →](/blog/checklista-karty-produktu-pod-ai)*
