# Preregistracja badań 1, 9 i 5 (zapisana 29.12.2026, przed zbieraniem danych)
Zgoda GM na start: 29.12.2026. Pełny plan: `10-wlasnych-badan-boostnow-plan-2026-12-29.md` w plikach projektu.

## Badanie 1: roboty AI w polskich sklepach
- **Pytanie:** jaki odsetek polskich sklepów internetowych blokuje roboty AI (a) w robots.txt (`Disallow: /` dla bota lub dla `*` bez wyjątku), (b) kodem HTTP 403 po nazwie User-Agent?
- **Boty:** GPTBot, OAI-SearchBot, ChatGPT-User, PerplexityBot, ClaudeBot, Google-Extended.
- **Próba:** 1000 losowych domen sklepów. Lista: publiczne katalogi sklepów i sitemapy platform; losowanie z ustalonym ziarnem, zapisana lista wyjściowa. Domeny martwe lub bez strony głównej (kod 0, 5xx) liczymy osobno jako „niedostępne” i nie wliczamy do mianownika.
- **Definicje:** „blokuje w robots.txt” = grupa dla bota (albo `*`, gdy brak grupy bota) ma `Disallow: /` i nie ma `Allow: /`. „Blokuje kodem” = 403/401/429 przy żądaniu strony głównej z UA bota, gdy ta sama strona z UA przeglądarki daje 200.
- **Narzędzie:** `scripts/research/ai-bots-audit.mjs` (parser robots.txt i logika kodów przetestowane na przykładach; jedno żądanie na raz, przerwa 1 s, UA z adresem kontaktowym).
- **Ograniczenia (do raportu):** kod 403 przy podrobionym UA z innego adresu IP nie musi znaczyć, że prawdziwy bot jest blokowany (zapory często weryfikują IP bota); robots.txt to deklaracja, nie wymuszenie; wynik z jednego dnia i jednej lokalizacji; próba z katalogów może zaniżać mniejsze sklepy.

## Badanie 9: gotowość danych produktu
- **Pytanie:** jaki odsetek sklepów ma w HTML bez JavaScript kompletne dane produktu (JSON-LD Product z Offer, ceną, dostępnością, GTIN)?
- **Próba:** 300 sklepów z próby badania 1, jedna karta produktu na sklep (pierwszy produkt z sitemapy produktowej, jeśli jest; w innym razie z kategorii). Sklepy bez wykrytej karty: osobna kategoria.
- **Miary:** produkt, oferta, cena, dostępność, GTIN, ocena (AggregateRating). Funkcja `productSignals`.
- **Ograniczenia:** nie renderujemy JavaScript (część sklepów dopisuje dane po stronie przeglądarki); GTIN nie zawsze dotyczy produktów bez kodu; nie sprawdzamy poprawności danych, tylko obecność.

## Badanie 5: strony firm z Olsztyna i okolic
- **Pytanie:** jaki odsetek stron firm z Warmii i Mazur ma cenę, przycisk telefonu, zapis online, dane strukturalne, wersję mobilną, blokadę robotów AI?
- **Próba:** do 1000 adresów firm z OpenStreetMap (Overpass, pole `website`) dla Olsztyna i powiatu; ręczna kontrola 100 losowych stron dla oceny trafności automatu.
- **Definicje:** takie jak w raporcie Arlek.pl z 16.11.2026 (cena, „zadzwoń”, zapis online wykrywane w HTML), żeby wynik dało się porównać z danymi krajowymi.
- **Ograniczenia:** OSM nie obejmuje wszystkich firm i faworyzuje te z dopisanym adresem strony; ceny w PDF i zapis w zewnętrznym systemie są niewidoczne dla automatu.

## Wspólne
Surowe dane w CSV bez nazw firm w raporcie, ograniczenia na górze, powtórka po 3 miesiącach, wyniki niekorzystne dla nas publikujemy tak samo.
