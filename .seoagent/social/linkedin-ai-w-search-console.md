# LinkedIn (profil prywatny): pomiar widoczności w AI Google na własnych danych

Stan: szkic 10.12.2026. Liczby: Search Console API dla boostnow.pl, zakres 18.05–8.12.2026 (scope=generativeAi), pobrane 10.12.2026.
Fakty o API: developers.google.com/search/blog/2026/12/search-console-api-ai-platforms (9.12.2026).

---

Wczoraj Google udostępnił w API Search Console dane z AI Overviews i trybu AI.

Podpiąłem swoją stronę. Trzy rzeczy mnie zaskoczyły.

1. Ranking w Google ≠ obecność w AI.

Mój wpis o cenach pozycjonowania ma 2911 wyświetleń w Google.
W odpowiedziach AI: 24.

Wpis o agencjach SEO AI: 625 wyświetleń w Google.
W odpowiedziach AI: 136.

Ta sama strona, ta sama domena. Zupełnie inny wynik.
Gdybym patrzył tylko na pozycje, uznałbym, że pierwszy wpis „działa” w AI. Nie działa.

2. AI pokazuje, ale rzadko odsyła.

Od 18 maja: kilkaset wyświetleń w odpowiedziach AI.
Kliknięcia: 9.

Kliknięcia z AI to słaba miara.
Liczę, ile razy AI pokazuje stronę. I którą.

3. Zmiana przyszła nagle.

Cały listopad: 176 wyświetleń w AI.
Pierwsze 7 dni grudnia: 219.

Bez tych danych tego bym nie zobaczył.

Jak to zmierzyć u siebie:

→ Bez programisty: Search Console ma już raport AI. Patrzysz na wyświetlenia i kliknięcia.
→ Z API: w zapytaniu dodajesz parametr scope = generativeAi. Dostajesz dane dla każdej strony, kraju, urządzenia i dnia. Wstecz do 18 maja 2026.
→ Porównaj dwie listy stron: wszystkie wyświetlenia w Google i wyświetlenia w AI. Strony z dużą różnicą to pierwsze do poprawy.

Czego nie zobaczysz:
→ fraz (nie wiesz, na jakie pytanie AI pokazało stronę),
→ średniej pozycji.

Mierzysz więc stronę, nie frazę. To zmienia sposób planowania treści.

Ja zaczynam od wpisu o cenach. Ma ruch, a w AI go prawie nie ma.

Sprawdzałeś już, które Twoje strony AI Google pokazuje, a które pomija?

## Pierwszy komentarz (zaraz po publikacji)

Ogłoszenie Google z przykładem zapytania: https://developers.google.com/search/blog/2026/12/search-console-api-ai-platforms

## Uwagi
- Bez linku do audytu i bez oferty w poście (prośba właściciela: wartość, nie marketing).
- Hashtagi: brak albo maks. 2: #SEO #SearchConsole
- „Kilkaset wyświetleń”: suma dzienna z API 18.05–8.12, bez podawania dokładnej liczby, żeby nie mylić się z sumą po stronach (różne agregacje: byProperty vs byPage).
- Nie pisać, że AI „kradnie ruch”: mamy tylko 9 kliknięć i brak porównania z kliknięciami z AI sprzed maja.
