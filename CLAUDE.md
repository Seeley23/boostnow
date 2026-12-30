# BoostNow: zasady pracy (czytane na starcie każdej sesji, także zaplanowanych)

## Tytuły, H1, meta (polecenie właściciela, 8.12.2026)
- Każdy title, H1 i meta description tworzysz ZAWSZE przez wywołanie skilla `anthropic-skills:seo-powerful-title` (title i H1) oraz `anthropic-skills:meta-description` (meta). Dotyczy nowych wpisów, odświeżeń i poprawek tytułów.
- Nie układasz tytułu samodzielnie i nie pomijasz skilla „bo tytuł jest oczywisty”.
- Dowód: w `.seoagent/reviews/<slug>.md` sekcja „Tytuł” z 3 wariantami ze skilla, wybranym wariantem i powodem. Bez tej sekcji wpis nie trafia do Airtable.
- Wybrany tytuł przechodzi „Test właściciela” (krok 3a w `.seoagent/content-plan-30.md`): zrozumiały dla właściciela sklepu bez wiedzy technicznej, mówi o skutku dla sprzedaży, angielska nazwa funkcji nie na początku.

## Standard hybrydowy (polecenie właściciela, 24.12.2026)
- Każdy wpis ma być jednocześnie: 1) idealny pod AI (SEO/GEO/AEO: ramka „Krótka odpowiedź”, nagłówki jako pytania, tabela, FAQ + schema, fakty ze źródłem), 2) idealnie czytelny dla człowieka. Kolejność ważności: najpierw zasady pod AI, potem czytelność. Czytelność nigdy nie usuwa elementów pod AI.
- Czytelność: skill `artykul-ux`: hak do 15 słów z luką informacyjną, scena 2 zdań (nie opowieść), otwarta pętla (bez nieźródłowych twierdzeń), akapity 1–3 zdania, zdania do 20 słów, proste słowa, zero lania wody, wynik/krok do zrobienia, mobile first, skanowalność (hak, nagłówki, pogrubienia).
- Wzorzec: `drafts/przygotowanie-sklepu-na-agentow-ai.md`.

## Dane z badań w każdym wpisie (polecenie właściciela, 28.12.2026)
- Wpis opieraj na badaniach i danych z otwartych źródeł, a nie na samych radach. Przytaczaj je w treści: kto zbadał, kiedy, wielkość próby, wynik i ograniczenia (korelacja to nie przyczyna). To zwiększa szanse na cytowanie przez AI i wysoką pozycję w Google (hipoteza, nie gwarancja).
- Liczbę wolno podać tylko po otwarciu źródła pierwotnego w sesji. Jeśli źródło jest niedostępne albo jest tylko cytowane w cudzym tekście, pomijamy wątek (nie dopisujemy „nie sprawdzono”, chyba że to pytanie czytelnika).
- W treści nie piszemy o konkurencji ani o tym, że zrobiliśmy wpis w odpowiedzi na cudzy artykuł. Autorów badań, które są agencjami, opisujemy neutralnie („polska agencja”, „raport z listopada 2026”).
- Przy odświeżaniu wpisu sprawdź, czy liczby nie są nieaktualne (np. udział ruchu z AI).

## Prosty, precyzyjny język (polecenie właściciela, 30.12.2026)
Cel: najmniejsze tarcie poznawcze czytelnika. Piszemy tak, żeby właściciel małej firmy zrozumiał zdanie za pierwszym razem, bez wiedzy o stronach i marketingu.
- Klątwa wiedzy: nie zakładaj, że czytelnik zna nasze pojęcia. Zamiast abstrakcji (zakres prac, realizacja, uruchomienie, widoczność, opowiadać o firmie) pisz o konkretnych rzeczach i czynnościach: co zrobimy, ile to kosztuje, do kiedy, co klient zobaczy, jaki przycisk kliknie.
- Żargon i skróty (podstrony, funkcje, widełki, dane strukturalne, AI) tłumacz zwykłymi słowami albo pomiń.
- Nie komplikuj, żeby brzmieć mądrze. Prosty tekst czyta się płynniej i autor wydaje się kompetentniejszy.
- Zdania aktywne, z podmiotem: „Zrobimy stronę”, nie „Strona zostanie wykonana”.
- Bez asekuracji (zwykle, w pewnym stopniu, raczej) i bez cudzysłowów dystansujących. Wyjątek: ograniczenia badań i brak gwarancji miejsca w Google podajemy wprost.
- Bez języka „swoich”: nie szyfrujemy treści pod branżę ani instytucję. Używamy słów klienta.
- Szablon z innej strony nie jest dowodem, że zdanie jest dobre. Każde zdanie sprawdzamy testem: czy właściciel firmy zrozumie je od razu?

## Pozostałe zasady
- Pełne zasady treści, faktów i publikacji: `.seoagent/context.md` i `.seoagent/content-plan-30.md`.
