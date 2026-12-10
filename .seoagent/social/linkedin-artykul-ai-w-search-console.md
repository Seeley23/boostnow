# Artykuł LinkedIn (profil prywatny): pomiar AI w Search Console

Stan: szkic 10.12.2026. Później wersja na bloga (odświeżenie /blog/search-console-raport-ai, język właściciela sklepu).
Zasada: bez fraz i tematów wpisów (polecenie właściciela 10.12). Bez oferty i linku do audytu.

## Tytuł (skill seo-powerful-title, 10.12)
- A „Sprawdziłem, ile razy AI Google pokazuje moją stronę. 5 wniosków” (68)
- B „Moja najpopularniejsza strona w Google prawie nie istnieje w AI” (63) – WYBRANY: osobiste zaskoczenie, prawdziwe (0,8% wyświetleń w AI).
- C „Dane z AI Overviews w Search Console: co wyszło na mojej stronie” (65) – chłodny.

## Tytuł i opis (skille, 10.12, druga runda)
- Tytuł (seo-powerful-title): A „Moja najpopularniejsza strona w Google prawie nie istnieje w AI” (63) – WYBRANY; B „Sprawdziłem, ile razy AI Google pokazuje moją stronę. 5 wniosków” (68); C „Im dalej w Google, tym mniej AI: 14,6% kontra 0,5% na mojej stronie” (67) – użyty jako tytuł grafiki.
- Opis (meta-description): A „Sprawdziłem w Search Console, ile razy AI Google pokazuje moją stronę. Wnioski z danych i instrukcja krok po kroku, bez kodu.” (128); B „W top 10 Google 14,6% wyświetleń to AI, dalej tylko 0,5%. …” (127, odrzucony: brzmi jak ogólna reguła); C „Czy AI Google pokazuje Twoją stronę? Moje dane z Search Console, 5 wniosków i instrukcja, jak sprawdzić to u siebie w 15 minut.” (131) – WYBRANY.
- Grafika okładki: .seoagent/social/grafika/ai-wg-pozycji.png (1200x627 @2x), źródło HTML obok.

## Źródła liczb
- GSC API, sc-domain:boostnow.pl, type=web, 18.05–7.12/8.12.2026, pobrane 10.12.2026.
- AI (scope=generativeAi): 551 wyśw., 9 kliknięć (1,6%); całe Google: 11 738 wyśw., 71 kliknięć (0,6%), śr. poz. 30,3 → AI = 4,7% wyświetleń.
- Rozkład wg śr. pozycji strony: 1–10 14,6%, 10–20 10,2%, 20–40 2,4%, 40+ 0,5%.
- Strona 1: 2911 wyśw., 0,8% w AI, frazy krótkie poz. 28–40. Strona 2: 625 wyśw., 21,8% w AI, fraza główna poz. 19, długie pytania poz. 2–7.
- Listopad 176 wyśw. AI (≈6/dzień), 1–7.12 219 (≈31/dzień); strony z wyśw. w AI: listopad 24, 1–8.12 36 (z duplikatami www).
- API: developers.google.com/webmaster-tools/v1/searchanalytics/query (scope: overall domyślnie, generativeAi dla web/webMultimodal/discover, dane od 18.05.2026, bez position; siteUrl sc-domain:/prefiks URL; „Try it now” → APIs Explorer). Logowanie w Explorerze nie potwierdzone na stronie – standardowe logowanie kontem Google.
- Google: developers.google.com/search/blog/2026/12/search-console-api-ai-platforms; developers.google.com/search/docs/appearance/ai-features; support.google.com/webmasters/answer/7042828.

---

# Moja najpopularniejsza strona w Google prawie nie istnieje w AI

9 grudnia Google dodał do API Search Console dane z AI Overviews i trybu AI.

Po raz pierwszy można sprawdzić, strona po stronie, ile razy Google dał link do Twojej witryny w odpowiedzi AI. I ile osób w ten link kliknęło.

Następnego dnia sprawdziłem to na jednej ze swoich najmłodszych stron. Dane od 18 maja do początku grudnia.

Jeden wynik szczególnie warto pokazać.

## Najpierw liczby

W tym okresie cała witryna miała w Google 11 738 wyświetleń.
Z tego 551 to wyświetlenia w odpowiedziach AI. To 4,7%.

Brzmi skromnie. Ale to młoda strona, która dopiero buduje pozycje w Google. Ciekawsze jest to, które podstrony AI wybiera.

## 1. Najpopularniejsza strona prawie nie istnieje w AI

Moja najczęściej wyświetlana strona w Google: 2911 wyświetleń.
W odpowiedziach AI: 0,8% z tego.

Inna strona: 625 wyświetleń, z czego 21,8% w AI.

Ta pierwsza ma najwięcej wyświetleń ze wszystkich stron. A dla AI prawie nie istnieje.

Kiedy zajrzałem do zwykłego raportu, wszystko się wyjaśniło.

Pierwsza strona wyświetla się na krótkie, konkurencyjne frazy. Jest na nich daleko, na trzeciej, czwartej stronie wyników. Dużo wyświetleń bierze się stąd, że to popularne frazy, a nie z tego, że strona jest wysoko.

Druga strona łapie też długie pytania, takie, jakie ludzie zadają czatom. Na takie pytania jest w pierwszej dziesiątce.

Wniosek: liczba wyświetleń w Google nic nie mówi o obecności w AI. Liczy się fraza i to, jak daleko jest na niej strona.

## 2. Im dalej w wynikach, tym mniej AI

Sprawdziłem to na wszystkich stronach witryny. Podzieliłem je według średniej pozycji w Google:

- pozycje 1–10: 14,6% wyświetleń to odpowiedzi AI,
- 10–20: 10,2%,
- 20–40: 2,4%,
- dalej: 0,5%.

Wzór jest wyraźny. Strony z czołówki AI pokazuje prawie 30 razy częściej niż strony z końca (14,6% wobec 0,5%).

Zastrzeżenie: to średnia pozycja całej strony, ze wszystkich fraz naraz. Google pisze też, że AI zadaje dodatkowe, pokrewne pytania. Strona spoza czołówki dla głównej frazy może więc czasem trafić do odpowiedzi. U mnie zdarza się to jednak rzadko.

## 3. Z AI klikają chętniej, przynajmniej u mnie

CTR w odpowiedziach AI: 1,6%.
CTR całej witryny w zwykłym Google: 0,6%.

Mała próba, a witryna jest w Google średnio na dalekich pozycjach, co zaniża zwykły CTR. Nie robiłbym z tego reguły.

Ale to podważa popularną tezę, że z odpowiedzi AI nikt nie klika. U mnie klikają, i to częściej.

## 4. Po fali nowych wpisów AI pokazuje stronę częściej

Pod koniec listopada mocno ruszyłem z publikacją: nowe wpisy i odświeżenie starych.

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

Są dwa sposoby. Żaden nie wymaga pisania kodu.

### Sposób 1: w panelu Search Console (5 minut)

1. Wejdź na search.google.com/search-console i zaloguj się kontem, które ma dostęp do strony.
2. W menu otwórz raport o funkcjach generatywnej AI w wyszukiwarce.
3. Ustaw zakres dat, np. ostatnie 3 miesiące.
4. Zapisz trzy liczby: wyświetlenia, kliknięcia i CTR.
5. Przełącz widok na strony. Zobaczysz, które podstrony AI pokazuje najczęściej.

To wystarczy, żeby wiedzieć, czy Twoja strona w ogóle jest w AI.

### Sposób 2: porównanie stron przez API, bez kodu (ok. 15 minut)

Tak zrobiłem analizę z tego artykułu. Google ma na stronie dokumentacji okienko, w którym uruchomisz zapytanie w przeglądarce.

1. Otwórz stronę: developers.google.com/webmaster-tools/v1/searchanalytics/query
2. Kliknij „Try it now”. Po prawej otworzy się panel APIs Explorer.
3. W polu siteUrl wpisz swoją witrynę tak, jak jest w Search Console:
   - usługa domeny: sc-domain:twojadomena.pl
   - usługa z prefiksem URL: https://www.twojadomena.pl/
4. Pole Request body ma już puste nawiasy { }. Zaznacz wszystko w polu (Ctrl+A), usuń i wklej:

```
{
  "startDate": "2026-05-18",
  "endDate": "2026-12-08",
  "type": "web",
  "dimensions": ["page"],
  "rowLimit": 1000
}
```

5. Pod Credentials zaznacz Google OAuth 2.0 i odznacz API key. Sam klucz API nie da dostępu do danych Search Console.
6. Kliknij Execute. Wybierz konto Google, które ma dostęp do Search Console, i zezwól na odczyt. Dostaniesz listę stron z wyświetleniami, kliknięciami i średnią pozycją w całym Google.
7. Zapytaj drugi raz. W Request body pod linijką "type": "web", dopisz:

```
  "scope": "generativeAi",
```

Teraz dostaniesz krótszą listę: tylko strony, które pojawiły się w odpowiedziach AI. Bez pozycji, bo Google jej tu nie podaje.

8. Wynik dostaniesz w formacie JSON, nie jako tabelę. Najprościej zamienić go przez czat AI. Wklej obie odpowiedzi do ChatGPT albo Claude i napisz: „Zrób z tego jedną tabelę: adres strony, wszystkie wyświetlenia, średnia pozycja, wyświetlenia w AI, udział AI w procentach. Posortuj od największej liczby wszystkich wyświetleń.”
9. Sprawdź wynik w tabeli. Udział AI to: wyświetlenia w AI ÷ wszystkie wyświetlenia strony.

Strony na górze listy z prawie zerowym udziałem w AI to Twoja lista do poprawy. Średnia pozycja od razu podpowie, czy problemem jest sama pozycja w Google.

Na co uważać:
- CTR w wyniku to ułamek: 0.073 oznacza 7,3%.
- Ta sama strona może pojawić się kilka razy, np. z www na początku adresu i bez. Zsumuj takie wiersze.
- Google zwraca domyślnie do 1000 stron. Przy większej witrynie zmień "rowLimit" na wyższy, maksymalnie 25000.
- Dane z AI są dostępne od 18 maja 2026, więc wcześniejsza data początkowa nic nie da.
- Zamiast "page" możesz wpisać "date". Zobaczysz wtedy, jak udział AI zmieniał się dzień po dniu.

## Co robię dalej

Mam swoją listę. Na górze jest moja najpopularniejsza strona.

Nie będę jej przepisywał „pod AI”. Najpierw spróbuję podnieść ją w Google na frazach, na których jest daleko. Za miesiąc sprawdzę, czy jej udział w AI drgnął, i opiszę wynik.

A jak to wygląda u Ciebie? Która Twoja strona ma największą różnicę między Google a AI?

---

Źródła:
- Google Search Central Blog: Search Console API, dane z AI i profile platform (9.12.2026): https://developers.google.com/search/blog/2026/12/search-console-api-ai-platforms
- Google: AI features and your website: https://developers.google.com/search/docs/appearance/ai-features
- Dokumentacja API Search Analytics: https://developers.google.com/webmaster-tools/v1/searchanalytics/query
- Pomoc Search Console: jak liczone są wyświetlenia, pozycja i kliknięcia: https://support.google.com/webmasters/answer/7042828
