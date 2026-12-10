# LinkedIn (profil prywatny): pomiar widoczności w AI Google na własnych danych

Stan: wersja 2 (10.12.2026), bez nazw wpisów na prośbę właściciela. Liczby: Search Console API dla boostnow.pl, zakres 18.05–8.12.2026 (scope=generativeAi), pobrane 10.12.2026.
Fakty o API: developers.google.com/search/blog/2026/12/search-console-api-ai-platforms (9.12.2026).

---

Wczoraj Google udostępnił w API Search Console dane z AI Overviews i trybu AI.

Podpiąłem swoją stronę. Trzy rzeczy mnie zaskoczyły.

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

3. Zmiana przyszła nagle.

Cały listopad: 176 wyświetleń w AI.
Pierwsze 7 dni grudnia: 219.

Bez tych danych bym tego nie zauważył.

Wnioski:

→ Pozycja w Google nie mówi, czy jesteś w AI. Trzeba to mierzyć osobno.
→ Mierzysz stronę, nie frazę. API nie pokazuje, na jakie pytanie AI wybrało stronę, ani średniej pozycji.
→ Najwięcej da porównanie dwóch list: wszystkie wyświetlenia w Google i wyświetlenia w AI. Strony z dużym ruchem w Google i prawie zerem w AI warto poprawić najpierw.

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
- Nie pisać, że AI „kradnie ruch”: mamy tylko 9 kliknięć i brak porównania z kliknięciami z AI sprzed maja.
