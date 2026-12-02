Search Console pokazuje już kliknięcia z odpowiedzi AI Google.

**Spis treści:**
- [Co się zmieniło w Search Console?](#zmiany)
- [Czym są grupy zapytań AI i udział w wyświetleniach?](#grupy)
- [Jak czytać kliknięcia i CTR z funkcji AI?](#klikniecia)
- [Czym są grupy właściwości?](#grupy-wlasciwosci)
- [Jak wykorzystać nowe raporty w 4 krokach?](#kroki)
- [Czego te raporty nie pokażą?](#ograniczenia)
- [Najczęściej zadawane pytania](#faq)
- [Źródła](#zrodla)

---

> **Krótka odpowiedź**
> 1 grudnia 2026 Google dodało do Search Console cztery nowości dla AI. Raport funkcji generatywnej AI pokazuje teraz kliknięcia i CTR, nie tylko wyświetlenia. Raport Statystyki dostał grupy zapytań AI z udziałem w wyświetleniach. Raporty AI objęły też YouTube, Instagram, TikTok i X. Nowe grupy właściwości łączą stronę i kanały społecznościowe w jednym widoku.
> *Aktualizacja: grudzień 2026*

---

Do tej pory wiedziałeś, że Twoja strona pojawia się w Przeglądzie od AI. Nie wiedziałeś, czy ktoś w nią klika.

To utrudniało decyzje. Bez kliknięć trudno ocenić, czy treść pod AI zarabia, czy tylko zbiera wyświetlenia.

Teraz Search Console pokazuje kliknięcia, CTR i tematy pytań, przy których Google AI linkuje do Twojej strony.

---

## Co się zmieniło w Search Console? {#zmiany}

Google ogłosiło cztery zmiany na blogu Google Search Central 1 grudnia 2026:

| Nowość | Co pokazuje | Dla kogo |
|---|---|---|
| Grupy zapytań AI i udział w wyświetleniach | Tematy pytań, przy których Google AI linkuje do Twojej strony | Na start część właściwości, potem wszyscy |
| Kliknięcia i CTR w raportach AI | Ile osób kliknęło link z odpowiedzi AI w wyszukiwarce i Discover | Właściwości, które pojawiają się w funkcjach AI |
| Raporty AI dla platform | Wyniki filmów i postów z YouTube, Instagrama, TikToka i X w odpowiedziach AI | Zweryfikowane właściwości platform |
| Grupy właściwości | Wspólny widok ruchu ze strony i kanałów społecznościowych | Konta z co najmniej 2 powiązanymi właściwościami |

Raport funkcji generatywnej AI istnieje od czerwca 2026. Do tej pory pokazywał tylko wyświetlenia.

---

## Czym są grupy zapytań AI i udział w wyświetleniach? {#grupy}

**Grupa zapytań AI** to kilka podobnych pytań połączonych w jeden temat. Google nie pokazuje pojedynczych pytań z AI, bo prawie każde jest unikalne. Ochrona prywatności nie pozwala ich ujawnić.

Grupy znajdziesz w raporcie Statystyki (Search Console Insights), w sekcji zapytań prowadzących do strony. Sekcja ma teraz dwie karty: wszystkie wyniki i funkcje generatywnej AI.

Karta AI dzieli grupy na trzy listy:
- najczęstsze;
- rosnące;
- spadające.

Dla każdej grupy widzisz dwie liczby:
- **Wyświetlenia** – ile razy Twoja strona pojawiła się w odpowiedziach AI dla pytań z tej grupy.
- **Udział w wyświetleniach** – w ilu odpowiedziach AI na te pytania był link do Twojej strony.

Udział jest podany w przedziałach: 0–20%, 20–40%, 40–60%, 60–80% i 80–100%. Zobaczysz go tylko dla grup z ponad 100 wyświetleniami.

**Przykład:** grupa „agencja GEO w Polsce” ma udział 20–40%. Znaczy to, że do 40% odpowiedzi AI na te pytania linkuje do Ciebie. Reszta linkuje do innych stron.

---

## Jak czytać kliknięcia i CTR z funkcji AI? {#klikniecia}

Raport funkcji generatywnej AI ma teraz te same przełączniki co raport Skuteczność:
- łączna liczba kliknięć;
- łączna liczba wyświetleń;
- średni CTR, czyli odsetek wyświetleń zakończonych kliknięciem.

Raport działa dla Przeglądu od AI i Trybu AI w wyszukiwarce oraz dla Discover. Dane dzielisz według tych samych wymiarów co w raporcie Skuteczność.

**Na co patrzeć w pierwszym tygodniu?**

| Sytuacja w raporcie | Co to znaczy | Co zrobić |
|---|---|---|
| Dużo wyświetleń, niski CTR | AI cytuje stronę, ale odpowiedź wystarcza klientowi | Dodaj na stronie coś, czego AI nie streści: kalkulator, cennik, przykład |
| Mało wyświetleń, wysoki CTR | Temat działa, ale AI rzadko wybiera stronę | Rozbuduj odpowiedź na początku strony i dodaj FAQ |
| Strona stale w raporcie | Google traktuje ją jako pewne źródło | Linkuj z niej do strony oferty |

---

## Czym są grupy właściwości? {#grupy-wlasciwosci}

**Grupa właściwości** to strona i kanały jednej marki w jednym widoku. Search Console tworzy ją sama, gdy masz co najmniej 2 powiązane, zweryfikowane właściwości. Jedna z nich musi być właściwością platformy, np. kanałem YouTube.

Widok ma dwie sekcje:
- **Łączny ruch z Google** – kliknięcia i wyświetlenia ze wszystkich właściwości: z wyszukiwarki, Discover i Google News.
- **Funkcje generatywnej AI** – łączne kliknięcia i wyświetlenia marki w odpowiedziach AI, z podziałem na kanały.

Google udostępnia grupy stopniowo. Jeśli ich nie widzisz, Twoje konto może jeszcze nie mieć dostępu.

---

## Jak wykorzystać nowe raporty w 4 krokach? {#kroki}

### 1. Zapisz punkt startowy

Otwórz raport funkcji generatywnej AI i ustaw ostatnie 3 miesiące. Zapisz kliknięcia, wyświetlenia i CTR. Za miesiąc porównasz je z nowymi danymi.

### 2. Znajdź strony, które AI cytuje najczęściej

Przełącz raport na widok stron. Strony z największą liczbą wyświetleń w AI to Twoje najmocniejsze źródła. Dodaj w nich link do oferty w pierwszym ekranie.

### 3. Porównaj grupy zapytań z ofertą

Sprawdź w Statystykach, przy jakich tematach AI linkuje do Twojej strony. Jeśli tematy nie pasują do oferty, AI widzi Cię jako bloga, a nie firmę. Dopisz na stronach usług odpowiedzi na pytania zakupowe: cena, czas, obszar działania.

### 4. Pilnuj grup z niskim udziałem

Grupa z udziałem 0–20% to temat, w którym AI zwykle wybiera innych. Przeczytaj odpowiedź AI na takie pytanie i sprawdź, które strony cytuje. Dopisz u siebie to, czego brakuje: liczbę, przykład albo prostą definicję.

---

## Czego te raporty nie pokażą? {#ograniczenia}

Nowe raporty mierzą tylko Google. Nie pokażą ruchu z ChatGPT, Perplexity ani Claude.

Ruch z tych asystentów sprawdzisz w Google Analytics 4. Szukaj wejść ze stron chatgpt.com i perplexity.ai.

Nie zobaczysz też pojedynczych pytań z AI. Długie pytania widać tylko częściowo w zwykłym raporcie Skuteczność.

**Sprawdziliśmy to na sobie.** W Search Console boostnow.pl od 1 września do 29 listopada 2026 było 323 zapytań.

63 z nich miały 8 lub więcej słów, np. „kto w Polsce zajmuje się SEO, GEO i widocznością marek w odpowiedziach AI?”. Takie pytania nowe grupy zapytań AI połączą w tematy.

---

## Najczęściej zadawane pytania {#faq}

**Gdzie w Search Console są dane z AI Overviews?**
W raporcie funkcji generatywnej AI. Od 1 grudnia 2026 raport pokazuje kliknięcia, wyświetlenia i CTR z Przeglądu od AI, Trybu AI i Discover. Grupy zapytań AI są w raporcie Statystyki.

**Co to jest udział w wyświetleniach w Search Console?**
To odsetek odpowiedzi AI dla danej grupy pytań, w których był link do Twojej strony. Google podaje go w pięciu przedziałach, od 0–20% do 80–100%. Widać go dla grup z ponad 100 wyświetleniami.

**Dlaczego nie widzę grup zapytań AI?**
Google udostępnia je stopniowo, najpierw części właściwości na świecie. Karta pojawia się też tylko wtedy, gdy strona występuje w funkcjach generatywnej AI.

**Czy Search Console pokaże pojedyncze pytania z AI?**
Nie. Pytania do AI są długie i prawie zawsze unikalne, więc Google łączy je w grupy. To zasada ochrony prywatności.

**Czy Search Console mierzy ruch z ChatGPT?**
Nie. Search Console mierzy tylko wyszukiwarkę Google i Discover. Ruch z ChatGPT i Perplexity sprawdzisz w Google Analytics 4 w źródłach wejść.

---

## Źródła {#zrodla}

1. Google Search Central Blog. *Deeper insights into your Search generative AI and property group performance in Search Console*, 1 grudnia 2026. https://developers.google.com/search/blog/2026/12/search-generative-ai-insights
2. Google Search Central Blog. *Introducing Search Generative AI performance reports in Search Console*, 3 czerwca 2026. https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports
3. Google Search Central Blog. *See how content from social and video platforms performs on Google Search*, 7 lipca 2026. https://developers.google.com/search/blog/2026/07/search-console-social-video-platforms
4. Google Search Central. *Optimizing your website for generative AI features on Google Search.* https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
5. Google Search Console Help. *Property groups.* https://support.google.com/webmasters/answer/18965102

---

## Nie wiesz, co zrobić z danymi z AI?

Przejrzymy Twoją Search Console i raport AI. Pokażemy, które strony AI cytuje i co poprawić, żeby kierowały do oferty. Audyt jest bezpłatny, potem pozycjonowanie od 800 zł netto miesięcznie.

**[Zamów bezpłatny audyt →](/pozycjonowanie-geo#formularz)**

---

*Powiązane:*
*[Jak pojawić się w Google AI Mode →](/blog/jak-pojawic-sie-w-google-ai-mode)*
*[SEO pod AI Overviews →](/blog/seo-pod-ai-overviews)*
*[GEO – co to jest →](/blog/geo-co-to-jest)*
