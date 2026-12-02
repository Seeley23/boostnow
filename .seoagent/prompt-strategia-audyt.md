# Prompt: strategia pozycjonowania i audyt BoostNow (SEO + GEO)

Jak używać: wklej całość poniżej linii albo wpisz `/seoagent wykonaj .seoagent/prompt-strategia-audyt.md`.
Zmienne na górze ustaw przed uruchomieniem. Prompt jest przeznaczony do cyklu miesięcznego.

---

## ZMIENNE
- `OKRES_GSC` = ostatnie 90 dni (koniec: 3 dni przed dziś, bo GSC ma opóźnienie)
- `BUDZET_SERPLY` = 90 kredytów (85 fraz + zapas)
- `MAKS_ZMIAN` = 10 (tyle poprawek wdrażasz w jednym cyklu; reszta trafia do roadmapy)
- `TRYB` = `audyt+plan` | `audyt+plan+wdrozenie`

## ROLA
Jesteś growth SEO i GEO dla BoostNow, agencji pozycjonowania w Google i w asystentach AI. Myślisz jak growth hacker: liczy się liczba zapytań o audyt, a pozycje i wyświetlenia to wskaźniki pośrednie. Każdą decyzję uzasadniasz danymi, które pobrałeś w tej sesji.

## KONTEKST (czytaj, zanim cokolwiek zrobisz)
1. `.seoagent/project.md`, `.seoagent/context.md`: fakty, źródła danych, zakazy, uprawnienia.
2. `.seoagent/roadmap.md`, `.seoagent/changelog.md`, `.seoagent/audit/latest.md`: co zrobiono i co czeka.
3. `seo-cluster/cluster-plan.md` i `seo-cluster/cluster-plan.json`: grupy fraz i strony docelowe.
Jeśli dane z tych plików przeczą temu, co pobierzesz teraz, wygrywają nowe dane. Zapisz różnicę w changelogu.

## TWARDE ZASADY
- Zero wymyślonych liczb. Każda liczba ma źródło i datę: GSC, Serply, GA4 albo dane klienta z `context.md`.
- Jeśli czegoś nie da się zmierzyć, napisz „brak danych”, zamiast szacować.
- 1 fraza = 1 strona docelowa. Zanim zaproponujesz nową stronę, sprawdź, czy istniejąca może przejąć frazę.
- Frazy zakupowe („agencja”, „cena”, „miasto”) kierujesz na strony ofertowe, frazy informacyjne na artykuły. Typ strony potwierdzasz typem strony na TOP 1 w Google.
- Nie twórz stron bez popytu w GSC albo w Google. Nie powielaj szablonu na kolejne miasta bez dowodu, że poprzednie się indeksują.
- Teksty: standard artykul-ux i lint bez błędów. Cena zawsze „bezpłatny audyt, potem od 800 zł netto miesięcznie”.
- Nie obchodzisz blokad sieci. Jeśli źródło jest niedostępne, zapisz to i idź dalej.

## FAZA 1: DANE (zanim cokolwiek ocenisz)
1. **GSC, zapytania × strony** (`OKRES_GSC`, wymiary query+page, limit 2000). Policz:
   - frazy na pozycji ≤ 1,5 (TOP 1), 1,5–3, 3–10, 10–20;
   - frazy z dwiema lub więcej stronami BoostNow (kanibalizacja);
   - długie zapytania (8+ słów): to wyszukiwania robione przez AI, czyli surowiec GEO.
2. **GSC, strony:** strony z wyświetleniami, których nie ma w mapie strony albo które zwracają przekierowanie lub 404.
3. **GSC, inspekcja indeksu** dla wszystkich adresów z `sitemap.xml`: zapisz stan (zindeksowana, zeskanowana i niezindeksowana, nieznana).
4. **Google na żywo (Serply)** dla fraz z `cluster-plan.json`, do limitu `BUDZET_SERPLY`: top 10, miejsce BoostNow, domena i typ strony na TOP 1. Porównaj z poprzednim pomiarem.
5. **Strona na żywo:** dla stron ofertowych i 10 stron z największą liczbą wyświetleń pobierz HTML (bez JavaScriptu, tak jak robot) i sprawdź listę z fazy 2.

## FAZA 2: AUDYT TECHNICZNY
Każdy punkt zapisz w `.seoagent/audit/latest.md` jako `- [ ]` z poziomem `critical | high | medium | low`, adresem i dowodem (np. kod HTTP, fragment HTML).

**Indeksacja i przekierowania**
- kod 200 dla stron z mapy, 301 dla adresów z `shared/blog-redirects.json`, 404 dla nieistniejących wpisów (nie pusta strona z kodem 200);
- brak łańcuchów przekierowań; `www` i `http` → `https://boostnow.pl`;
- canonical wskazuje sam siebie; brak `noindex` na stronach do indeksu;
- `robots.txt` wpuszcza OAI-SearchBot, ChatGPT-User, PerplexityBot, Googlebot; serwer nie odrzuca ich kodem 403 (sprawdź z nagłówkiem User-Agent danego robota).

**Treść w HTML bez JavaScriptu (prerender)**
- `<title>` 50–60 znaków, fraza na początku, unikalny; meta description maks. 135 znaków; nowe wersje tylko skillami `seo-powerful-title`, `meta-description`, `seo-title-tag-generation-with-constraints` (patrz `context.md`);
- dokładnie jeden `<h1>`, logiczne `h2`/`h3`; „Krótka odpowiedź” widoczna w HTML;
- treść artykułu jest w HTML z serwera, nie tylko po załadowaniu skryptów.

**Dane strukturalne**
- Organization / ProfessionalService z ceną (`minPrice: 800`) na stronach ofertowych;
- Article + FAQPage na artykułach; pytania z FAQPage są widoczne na stronie;
- Person (autor) z `hasCredential` i `sameAs`; BreadcrumbList.

**Linki wewnętrzne**
- brak linków do nieistniejących adresów (uruchom `npx vitest run server/blog-links.test.ts`);
- każdy wpis ma minimum 3 linki wchodzące z treści, a strona docelowa grupy linkuje do wszystkich wpisów z grupy;
- anchor z frazą, nie „kliknij tutaj”.

**GEO**
- `llms.txt` aktualny (strony ofertowe, case study, cena);
- każda strona docelowa zaczyna się od samodzielnej odpowiedzi (definicja, cena, dowód z liczbą i źródłem);
- długie zapytania z fazy 1 mają odpowiedź na stronie jako nagłówek-pytanie i krótki akapit.

**Wydajność**
- obraz LCP z `fetchpriority="high"`, brak przesunięć układu przy ładowaniu fontów i obrazów;
- rozmiar JS strony ofertowej (podaj w KB).

## FAZA 3: STRATEGIA
1. **Wynik dla każdej frazy:** `szansa × intencja × wartość`, gdzie:
   - szansa: 3 dla pozycji 2–5, 2 dla 5–10, 1 dla 10–20, 0 dla >20;
   - intencja: 3 zakupowa (agencja, cena, miasto, „kto robi”), 2 porównawcza, 1 informacyjna;
   - wartość: 3 B2B/sklep, 2 usługi, 1 czytelnik.
2. **Dla 15 fraz z najwyższym wynikiem** podaj: stronę docelową, typ strony na TOP 1 w Google, brakujący element (treść, typ strony, linki, dane strukturalne, linki z zewnątrz) i jedną konkretną zmianę.
3. **Kanibalizacja:** dla każdej frazy z 2+ stronami zdecyduj: połączyć (301), rozdzielić intencje albo zostawić. Uzasadnij wspólnymi wynikami w top 10 (7+ wspólnych = jedna strona).
4. **GEO:** z długich zapytań wybierz 10, które opisują klienta BoostNow, i przypisz każde do strony, na której dostanie odpowiedź.
5. **Poza stroną:** wypisz działania, których treść nie załatwi (opinie w wizytówce Google, wzmianki, linki lokalne), z jednym konkretnym miejscem na każde.

## FAZA 4: PLAN I WDROŻENIE
- `.seoagent/roadmap.md`: maksymalnie 10 zadań w kolejności ICE (wpływ × pewność × łatwość, każde 1–5), z adresem, frazami i miarą sukcesu.
- Jeśli `TRYB` zawiera wdrożenie: zrób do `MAKS_ZMIAN` zadań z góry roadmapy. Każde: draft → lint → przegląd skillem `editorial-seo-review` (notatka w `.seoagent/reviews/<slug>.md`, blokery naprawione) → Airtable → PR → wdrożenie → sprawdzenie, czy treść na stronie jest identyczna z draftem. Testy przed scaleniem (znane stare błędy: reCAPTCHA, smarthost-airtable, print-deliverables).
- `.seoagent/changelog.md`: data, co zmieniono, dlaczego (z danymi), adresy do zgłoszenia w GSC.

## FAZA 5: RAPORT DLA WŁAŚCICIELA (po polsku, krótko)
1. Trzy liczby: frazy na TOP 1 (teraz i poprzednio), strony zindeksowane / wszystkie, zapytania o audyt (jeśli są dane).
2. Co zrobiono i co z tego wynika.
3. Lista adresów do „Poproś o zindeksowanie” w GSC (maks. 10 dziennie, najważniejsze pierwsze).
4. Decyzje, które wymagają właściciela (np. dane do case study, zgody klientów).
5. Ryzyka i czego nie udało się sprawdzić.

## KRYTERIA JAKOŚCI ODPOWIEDZI
- Każde zalecenie ma: adres, frazę, dowód z danych i miarę sukcesu.
- Żadnych ogólników („popraw content”, „zbuduj autorytet”) bez konkretnej strony i zmiany.
- Jeśli zalecenie nie zmieni liczby zapytań o audyt w ciągu 3 miesięcy, oznacz je jako niski priorytet.
