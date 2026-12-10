# LinkedIn (profil prywatny): pomiar widoczności w AI Google na własnych danych

Stan: wersja 4 (10.12.2026, wstęp i wnioski od razu, układ właściciela); poprzednio wersja 3: bez nazw wpisów, prosty wstęp, punkt 3 = efekt częstszego publikowania. Punkt 3: GSC scope=generativeAi, listopad 24 strony/176 wyśw. (suma dzienna), 1–8.12 36 stron/224 wyśw. (suma po stronach); ok. 103 z 224 z adresów bez wyświetleń w AI w listopadzie. Liczby: Search Console API dla boostnow.pl, zakres 18.05–8.12.2026 (scope=generativeAi), pobrane 10.12.2026.
Fakty o API: developers.google.com/search/blog/2026/12/search-console-api-ai-platforms (9.12.2026).

---

Wczoraj Google udostępnił w API Search Console dane z AI Overviews i trybu AI.

W skrócie: ile razy Google dał link do Twojej strony w odpowiedzi AI.

Sprawdziłem na swojej stronie. Wnioski:

1. To, czy jesteś w AI, zależy od frazy i od tego, jak daleko jesteś.

Jedna strona: 2911 wyświetleń w Google, z czego 0,8% w odpowiedziach AI.
Druga: 625 wyświetleń, z czego 21,8% w AI.

Ta pierwsza to nasza najczęściej wyświetlana strona w Google. Byłem pewien, że w AI też będzie mocna. Dla AI prawie nie istnieje.

Dlaczego? Pierwsza wyświetla się na krótkie, konkurencyjne frazy, na których jesteśmy daleko.
Druga łapie też długie pytania, takie, jakie ludzie zadają czatom. Tam jesteśmy w pierwszej dziesiątce.

Na całej stronie wygląda to tak:
→ pozycje 1–10: 14,6% wyświetleń to odpowiedzi AI,
→ 10–20: 10,2%,
→ 20–40: 2,4%,
→ dalej: 0,5%.

2. Z AI klikają chętniej, przynajmniej u nas.

Od 18 maja CTR w odpowiedziach AI: 1,6%.
W zwykłym Google cała witryna: 0,6%.

Próba jest mała, a w Google jesteśmy średnio na dalekich pozycjach. Ale kierunek jest ciekawy.

3. Po fali nowych i odświeżonych wpisów AI zaczęło nas pokazywać częściej.

Pod koniec listopada mocno ruszyliśmy z publikacją.
Listopad: średnio 6 wyświetleń w AI dziennie.
Pierwszy tydzień grudnia: średnio 31 dziennie.

Czy to tylko efekt nowych treści? Nie wiem na pewno. Wzrost zaczął się trochę wcześniej. Ale wpisy sprzed kilku dni już są w odpowiedziach AI.

4. Mierzysz stronę, nie frazę.

Nie zobaczysz, na jakie pytanie AI wybrało stronę, ani pozycji.

5. Najpierw popraw pozycję w Google, potem licz na AI.

Google pisze wprost: do AI nie potrzeba specjalnej optymalizacji ani plików. Strona ma być zaindeksowana i móc pojawić się w wynikach. Podstawy SEO nadal obowiązują.

Jak to sprawdzić:
→ Bez programisty: Search Console ma już raport AI.
→ Z API: parametr scope = generativeAi. Dane dla każdej strony, kraju, urządzenia i dnia, wstecz do 18 maja 2026.

Sprawdzałeś już, które Twoje strony AI Google pokazuje, a które pomija?

## Pierwszy komentarz (zaraz po publikacji)

Ogłoszenie Google: https://developers.google.com/search/blog/2026/12/search-console-api-ai-platforms
Wymagania Google dla AI: https://developers.google.com/search/docs/appearance/ai-features

## Uwagi
- NIE podawać w poście fraz ani tematów wpisów (polecenie właściciela 10.12). Pkt 1 „dlaczego”: GSC zwykły raport, strona 1 frazy krótkie poz. 28–40, strona 2 fraza główna poz. 19, długie pytania czatowe poz. 2–7. Że wyświetlenia AI pochodzą z tych pytań: dopasowanie, nie dowód (API bez fraz).
- Pkt 1 odsetki: 24/2911 = 0,8%, 136/625 = 21,8% (GSC 18.05–8.12).
- Wersja 8 (weryfikacja merytoryczna 10.12): API obejmuje AI Overviews i tryb AI (oba w danych type=web). Wyświetlenie = link na stronie wyników, niekoniecznie przewinięty (support.google.com/webmasters/answer/7042828: standard impression rules). Klik w link w AI = klik. Pkt 1 rozkład wg śr. pozycji strony (GSC 18.05–8.12, suma po stronach): 1–10 14,6%, 10–20 10,2%, 20–40 2,4%, 40+ 0,5%; korelacja, Google wspomina query fan-out. Pkt 5: developers.google.com/search/docs/appearance/ai-features („best practices for SEO continue to be relevant”, brak specjalnych plików/znaczników, strona zaindeksowana i z fragmentem).
- Wersja 7 (po weryfikacji 10.12): pkt 1 – śr. pozycja 31,4 vs 12,9 (GSC, 18.05–8.12), wniosek „wyświetlenia ≠ AI”, nie „pozycja ≠ AI”. Pkt 2 – CTR całej witryny, mała próba (9 kliknięć, 5 na stronę główną i /mateusz-nowotka). Pkt 3 – średnie dzienne: listopad 176/30 ≈ 6, 1–7.12 219/7 ≈ 31; publikacja: 3 wpisy 27.11, 19 aktualizacji 1.12 (articles.json); wzrost w AI zaczął się ok. 7.11, więc tylko korelacja. „Wczoraj” = publikacja 10.12.
- Punkt 2 (GSC API, 18.05–7.12.2026): AI 9 kliknięć / 551 wyśw. = 1,6%; całe Google 71 / 11 738 = 0,6%, śr. pozycja 30,3. Niski CTR w Google wynika częściowo z dalekich pozycji; mieć to gotowe na pytania w komentarzach. Właściciel podał 1,8%, dane API dają 1,6%.
- Bez linku do audytu i bez oferty w poście (prośba właściciela: wartość, nie marketing).
- Hashtagi: brak albo maks. 2: #SEO #SearchConsole
- (nieaktualne od wersji 5) „Kilkaset wyświetleń”: suma dzienna z API 18.05–8.12, bez podawania dokładnej liczby, żeby nie mylić się z sumą po stronach (różne agregacje: byProperty vs byPage).
- Nie pisać, że nowe wpisy podniosły stare strony (brak dowodu; tylko korelacja w czasie).
- Nie pisać, że AI „kradnie ruch”: mamy tylko 9 kliknięć i brak porównania z kliknięciami z AI sprzed maja.
