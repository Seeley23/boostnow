# Przegląd: /blog/search-console-raport-ai

- **Data:** 2026-12-02, po wdrożeniu (commit 8d963b0)
- **Wersja:** `drafts/search-console-raport-ai.md` = treść w `articles.json` na main (identyczna)
- **Werdykt:** gotowy, bez blokerów

## Fakty i źródła
- [x] 4 nowości, przedziały udziału (0–20% … 80–100%), próg 100 wyświetleń, stopniowe udostępnianie, warunek „2 właściwości, w tym 1 platformy”: zgodne z wpisem Google z 1.12.2026 (otwarty w tej sesji).
- [x] Daty wcześniejszych wpisów: 3.06.2026 (raporty AI), 7.07.2026 (platformy): zgodne ze stronami źródłowymi.
- [x] „323 zapytań, 63 z 8+ słowami”: GSC zapytania×strony 1.09–29.11.2026, pobrane 2.12.2026.
- [x] Przykład „agencja GEO w Polsce, 20–40%” jest oznaczony jako przykład, nie jako nasze dane.
- [ ] support.google.com/webmasters/answer/18965102: nie sprawdzono (host zablokowany w sandboxie). Adres pochodzi z wpisu Google.

## Zasady BoostNow
- [x] Cena: „bezpłatny audyt, potem od 800 zł netto miesięcznie”, bez innych kwot.
- [x] Brak warunków umów klientów, brak nazw konkurentów, brak obietnic pozycji.
- [x] CTA do /pozycjonowanie-geo#formularz.

## Strona na żywo
- [x] 200, canonical na siebie, `index, follow`, title i H1 w HTML bez JS.
- [x] Linki wewnętrzne: /blog/geo-co-to-jest, /blog/jak-pojawic-sie-w-google-ai-mode, /blog/seo-pod-ai-overviews, /pozycjonowanie-geo → 200.
- [x] Linki do developers.google.com → 200.
- [x] FAQ w treści = 5 pytań w FAQPage.
- [x] Telefon 390 px: brak poziomego przewijania strony.

## Opcjonalne (nie blokują)
- Tabela z 3 kolumnami na telefonie przewija się w bok, ale nic tego nie sugeruje: trzecia kolumna („Dla kogo”) jest poza ekranem. Dotyczy wszystkich tabel na blogu (`client/src/index.css`, `.article-body table`). Możliwa poprawka: cień/gradient przy prawej krawędzi albo karty na telefonie, jak na /pozycjonowanie-geo.
