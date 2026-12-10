# Artykuł LinkedIn (profil prywatny): pomiar AI w Search Console

Stan: szkic 10.12.2026. Później wersja na bloga (odświeżenie /blog/search-console-raport-ai, język właściciela sklepu).
Zasada: bez fraz i tematów wpisów (polecenie właściciela 10.12). Bez oferty i linku do audytu.

## Tytuł (skill seo-powerful-title, 10.12)
- A „Sprawdziłem, ile razy AI Google pokazuje moją stronę. 5 wniosków” (68)
- B „Moja najpopularniejsza strona w Google prawie nie istnieje w AI” (63) – WYBRANY: osobiste zaskoczenie, prawdziwe (0,8% wyświetleń w AI).
- C „Dane z AI Overviews w Search Console: co wyszło na mojej stronie” (65) – chłodny.

## Źródła liczb
- GSC API, sc-domain:boostnow.pl, type=web, 18.05–7.12/8.12.2026, pobrane 10.12.2026.
- AI (scope=generativeAi): 551 wyśw., 9 kliknięć (1,6%); całe Google: 11 738 wyśw., 71 kliknięć (0,6%), śr. poz. 30,3 → AI = 4,7% wyświetleń.
- Rozkład wg śr. pozycji strony: 1–10 14,6%, 10–20 10,2%, 20–40 2,4%, 40+ 0,5%.
- Strona 1: 2911 wyśw., 0,8% w AI, frazy krótkie poz. 28–40. Strona 2: 625 wyśw., 21,8% w AI, fraza główna poz. 19, długie pytania poz. 2–7.
- Listopad 176 wyśw. AI (≈6/dzień), 1–7.12 219 (≈31/dzień); strony z wyśw. w AI: listopad 24, 1–8.12 36 (z duplikatami www).
- Google: developers.google.com/search/blog/2026/12/search-console-api-ai-platforms; developers.google.com/search/docs/appearance/ai-features; support.google.com/webmasters/answer/7042828.

---

# Moja najpopularniejsza strona w Google prawie nie istnieje w AI

9 grudnia Google dodał do API Search Console dane z AI Overviews i trybu AI.

Po raz pierwszy można sprawdzić, strona po stronie, ile razy Google dał link do Twojej witryny w odpowiedzi AI. I ile osób w ten link kliknęło.

Następnego dnia podpiąłem pod to swoją firmową stronę. Dane od 18 maja do początku grudnia.

Część wyników się spodziewałem. Jeden mnie zaskoczył.

## Najpierw liczby

W tym okresie strona miała w Google 11 738 wyświetleń.
Z tego 551 to wyświetlenia w odpowiedziach AI. To 4,7%.

Brzmi skromnie. Ale ciekawsze jest to, które strony AI wybiera.

## 1. Najpopularniejsza strona prawie nie istnieje w AI

Moja najczęściej wyświetlana strona w Google: 2911 wyświetleń.
W odpowiedziach AI: 0,8% z tego.

Inna strona: 625 wyświetleń, z czego 21,8% w AI.

Byłem pewien, że ta pierwsza będzie mocna także w AI. Ma najwięcej wyświetleń, „działa”. Dla AI prawie nie istnieje.

Kiedy zajrzałem do zwykłego raportu, wszystko się wyjaśniło.

Pierwsza strona wyświetla się na krótkie, konkurencyjne frazy. Jesteśmy tam daleko, na trzeciej, czwartej stronie wyników. Dużo wyświetleń bierze się stąd, że to popularne frazy, a nie z tego, że jesteśmy wysoko.

Druga strona łapie też długie pytania, takie, jakie ludzie zadają czatom. Na takie pytania jesteśmy w pierwszej dziesiątce.

Wniosek: liczba wyświetleń w Google nic nie mówi o obecności w AI. Liczy się fraza i to, jak daleko jesteś.

## 2. Im dalej w wynikach, tym mniej AI

Sprawdziłem to na wszystkich stronach witryny. Podzieliłem je według średniej pozycji w Google:

- pozycje 1–10: 14,6% wyświetleń to odpowiedzi AI,
- 10–20: 10,2%,
- 20–40: 2,4%,
- dalej: 0,5%.

Wzór jest wyraźny. Strony z czołówki AI pokazuje prawie 30 razy częściej niż strony z końca (14,6% wobec 0,5%).

Zastrzeżenie: to średnia pozycja całej strony, ze wszystkich fraz naraz. Google pisze też, że AI zadaje dodatkowe, pokrewne pytania. Strona spoza czołówki dla głównej frazy może więc czasem trafić do odpowiedzi. U nas zdarza się to jednak rzadko.

## 3. Z AI klikają chętniej, przynajmniej u nas

CTR w odpowiedziach AI: 1,6%.
CTR całej witryny w zwykłym Google: 0,6%.

Mała próba, a w Google jesteśmy średnio na dalekich pozycjach, co zaniża zwykły CTR. Nie robiłbym z tego reguły.

Ale to podważa popularną tezę, że z odpowiedzi AI nikt nie klika. U nas klikają, i to częściej.

## 4. Po fali nowych wpisów AI pokazuje nas częściej

Pod koniec listopada mocno ruszyliśmy z publikacją: nowe wpisy i odświeżenie starych.

- listopad: średnio 6 wyświetleń w AI dziennie, 24 strony w odpowiedziach AI,
- pierwszy tydzień grudnia: średnio 31 dziennie, 36 stron.

Czy to tylko efekt nowych treści? Nie wiem na pewno. Wzrost zaczął się trochę wcześniej, więc to zbieżność w czasie, nie dowód.

Jedno widać jednak wprost: wpisy sprzed kilku dni już mają pierwsze wyświetlenia w AI.

## 5. Najpierw pozycja w Google, potem AI

Google pisze wprost: do AI Overviews i trybu AI nie potrzeba specjalnej optymalizacji, plików ani znaczników. Strona ma być zaindeksowana i móc pokazać się w wynikach z opisem. Podstawy SEO nadal obowiązują.

Moje dane to potwierdzają. Strona na czwartej stronie wyników nie zyska w AI tylko dlatego, że ktoś dopisze do niej „pod AI”. Najpierw musi awansować w Google.

## Czego te dane nie pokażą

- **Fraz.** Nie zobaczysz, na jakie pytanie AI wybrało Twoją stronę. Mierzysz stronę, nie frazę.
- **Pozycji.** W AI Overviews wszystkie linki w jednej odpowiedzi i tak dostają tę samą pozycję.
- **Czy ktoś faktycznie zobaczył link.** Wyświetlenie liczy się, gdy link jest na stronie wyników, nawet jeśli nikt do niego nie przewinął.
- **Danych sprzed 18 maja 2026.**

## Jak to sprawdzić u siebie

**Bez programisty:** Search Console ma już raport AI. Zobaczysz w nim wyświetlenia, kliknięcia i CTR z odpowiedzi AI.

**Z API:** w zapytaniu do Search Analytics dodajesz parametr `scope` z wartością `generativeAi`. Dostajesz dane dla każdej strony, kraju, urządzenia i dnia.

**Najciekawsza analiza zajmuje 15 minut:**

1. Pobierz listę stron z wyświetleniami w Google.
2. Pobierz tę samą listę z wyświetleniami w AI.
3. Dla każdej strony policz, jaka część wyświetleń to AI.
4. Dopisz średnią pozycję strony.
5. Posortuj. Strony z dużą liczbą wyświetleń i prawie zerem w AI to Twoja lista do poprawy.

## Co robię dalej

Mam swoją listę. Na górze jest moja najpopularniejsza strona.

Nie będę jej przepisywał „pod AI”. Najpierw spróbuję podnieść ją w Google na frazach, na których jest daleko. Za miesiąc sprawdzę, czy jej udział w AI drgnął, i opiszę wynik.

A jak to wygląda u Ciebie? Która Twoja strona ma największą różnicę między Google a AI?

---

Źródła:
- Google Search Central Blog: Search Console API, dane z AI i profile platform (9.12.2026): https://developers.google.com/search/blog/2026/12/search-console-api-ai-platforms
- Google: AI features and your website: https://developers.google.com/search/docs/appearance/ai-features
- Pomoc Search Console: jak liczone są wyświetlenia, pozycja i kliknięcia: https://support.google.com/webmasters/answer/7042828
