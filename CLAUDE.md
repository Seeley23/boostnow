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

## Pozostałe zasady
- Pełne zasady treści, faktów i publikacji: `.seoagent/context.md` i `.seoagent/content-plan-30.md`.
