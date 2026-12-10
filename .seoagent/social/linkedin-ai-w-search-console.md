# LinkedIn (profil prywatny): pomiar widoczności w AI Google na własnych danych

Stan: wersja 3 (10.12.2026): bez nazw wpisów, prosty wstęp, punkt 3 = efekt częstszego publikowania. Punkt 3: GSC scope=generativeAi, listopad 24 strony/176 wyśw. (suma dzienna), 1–8.12 36 stron/224 wyśw. (suma po stronach); ok. 103 z 224 z adresów bez wyświetleń w AI w listopadzie. Liczby: Search Console API dla boostnow.pl, zakres 18.05–8.12.2026 (scope=generativeAi), pobrane 10.12.2026.
Fakty o API: developers.google.com/search/blog/2026/12/search-console-api-ai-platforms (9.12.2026).

---

Ile razy AI Google pokazało Twoją stronę klientom?

Od wczoraj da się to sprawdzić automatycznie, dla każdej podstrony osobno. Chodzi o podsumowania AI nad wynikami wyszukiwania i czat AI w Google. Google dodał te dane do API Search Console.

Sprawdziłem na swojej stronie. Wyszły trzy rzeczy, których się nie spodziewałem.

1. Ranking w Google ≠ obecność w AI.

Jedna strona: 2911 wyświetleń w Google, 24 w odpowiedziach AI.
Druga: 625 wyświetleń w Google, 136 w AI.

Ta sama domena, zupełnie inny wynik.
Strona, która dobrze radzi sobie w Google, wcale nie musi być w AI.

2. AI pokazuje, ale rzadko odsyła.

Od 18 maja: kilkaset wyświetleń w odpowiedziach AI.
Kliknięcia: 9.

Kliknięcia z AI to słaba miara.
Liczy się, ile razy AI pokazuje stronę. I którą.

3. Więcej treści = więcej miejsc w odpowiedziach AI.

Pod koniec listopada zaczęliśmy publikować dużo częściej.

Listopad: AI pokazało 24 nasze strony, 176 razy.
Pierwsze 8 dni grudnia: 36 stron, 224 razy.

Około połowy tego wzrostu dały strony, których w listopadzie w AI w ogóle nie było.
Reszta to starsze strony, które AI zaczęło pokazywać częściej.

Wnioski:

→ Pozycja w Google nie mówi, czy jesteś w AI. Trzeba to mierzyć osobno.
→ Mierzysz stronę, nie frazę. Nie zobaczysz, na jakie pytanie AI wybrało stronę, ani średniej pozycji.
→ Porównaj dwie listy: wszystkie wyświetlenia w Google i wyświetlenia w AI. Strony z dużym ruchem w Google i prawie zerem w AI warto poprawić najpierw.

Jak to sprawdzić:

→ Bez programisty: Search Console ma już raport AI.
→ Z API: parametr scope = generativeAi. Dane dla każdej strony, kraju, urządzenia i dnia, wstecz do 18 maja 2026.

Sprawdzałeś już, które Twoje strony AI Google pokazuje, a które pomija?

## Pierwszy komentarz (zaraz po publikacji)

Ogłoszenie Google z przykładem zapytania: https://developers.google.com/search/blog/2026/12/search-console-api-ai-platforms

## Uwagi
- Bez linku do audytu i bez oferty w poście (prośba właściciela: wartość, nie marketing).
- Hashtagi: brak albo maks. 2: #SEO #SearchConsole
- „Kilkaset wyświetleń”: suma dzienna z API 18.05–8.12, bez podawania dokładnej liczby, żeby nie mylić się z sumą po stronach (różne agregacje: byProperty vs byPage).
- Nie pisać, że nowe wpisy podniosły stare strony (brak dowodu; tylko korelacja w czasie).
- Nie pisać, że AI „kradnie ruch”: mamy tylko 9 kliknięć i brak porównania z kliknięciami z AI sprzed maja.
