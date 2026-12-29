# Przegląd: /blog/seo-co-to (scalenie 29.12.2026)

Kontekst: wpis główny dla tematu „SEO” po połączeniu `seo` i `co-to-jest-seo` (PR #245). Nowa wersja treści: `drafts/seo-co-to.md`. Do Airtable nie trafia, dopóki właściciel jej nie zaakceptuje.

## Tytuł (skill seo-powerful-title)
Fraza główna: „seo co to” (intencja informacyjna, czytelnik: właściciel firmy bez wiedzy technicznej).

| Wariant | Tytuł | Znaków | Uwagi |
|---|---|---|---|
| A | SEO co to jest? Jak firma zdobywa klientów z Google i AI | 56 | skutek dla sprzedaży, ale obiecuje „jak”, a artykuł głównie wyjaśnia i wycenia |
| B | SEO co to jest? Ile kosztuje, ile trwa i czy się opłaca | 55 | trzy pytania, które czytelnik zadaje po definicji |
| C | SEO co to jest? Ile kosztuje i czy się opłaca Twojej firmie | 59 | fraza na początku, skutek (koszt i opłacalność), zwrot do czytelnika |

**Wybrany: C.** Powód: pasuje do treści (sekcje o kosztach, „policz to sam”, 4 pytania decyzyjne), 59 znaków mieści się w limicie, bez sufiksu „| BoostNow” (zgodnie z zasadą rdzenia do 60 znaków bez sufiksu). Test właściciela: zrozumiały bez wiedzy technicznej, mówi o skutku, brak angielskiej nazwy na początku (SEO jest frazą wyszukiwaną).

**H1:** SEO co to jest? Co daje firmie i ile kosztuje w 2026 (52 znaki). Różni się od title, ale ma ten sam zamiar.

## Meta description (skill meta-description)
Fraza: „seo co to”, artykuł informacyjny.
- A (111 zn.): Sprawdź, co to jest SEO, ile kosztuje w 2026 i jak wybrać agencję. 4 pytania, czy SEO ma sens dla Twojej firmy.
- B (96 zn.): SEO co to? Poznaj 3 ery SEO, ceny od 800 zł i 4 pytania, które pokażą, czy SEO się Tobie opłaci.
- C (111 zn.): Dowiedz się, co daje SEO firmie, ile kosztuje i jak wybrać agencję. Prosta odpowiedź plus 4 pytania do decyzji.

**Wybrana: A.** Zaczyna od czasownika, ma frazę, koszt, wybór agencji i konkret (4 pytania), jest poniżej 135 znaków. B ma błąd stylistyczny („Tobie”), C jest bardziej ogólna. Cena „od 800 zł” zostaje w treści, nie w meta.

## Co dołożono z połączonych wpisów
- Z `seo`: „Jak zmieniało się SEO: trzy ery” (bez liczby „40% zapytań”, bo źródło nie było otwarte), „Gdzie zacząć: mapa tematów” (linki do klastrów).
- Z `co-to-jest-seo`: „Jak wybrać agencję SEO” (4 kryteria), „Ile klientów tracisz bez SEO?” jako instrukcja własnego liczenia. Tabelę CTR z Backlinko (27,6% / 15,8% / 11%) pominięto: z sandboxa nie ma dostępu do backlinko.com, a zasada wymaga otwarcia źródła pierwotnego.
- Dodane pytania FAQ: „Jak sprawdzić, czy moja strona ma SEO?”, „Czy SEO to to samo co pozycjonowanie?”.
- Usunięte samolinki do `/blog/seo` i `/blog/co-to-jest-seo`. Lint (`scripts/article-lint.mjs`): 0 błędów, zostały uwagi o długich zdaniach w starych sekcjach.

## Liczby usunięte ze szkicu 29.12 (brak źródła pierwotnego otwartego w sesji)
„42% użytkowników poniżej 35 lat używa AI search” (Statista), podział 60/40 klasyczne SEO do GEO (3 miejsca), „40% zapytań”, „95% ofert to oszustwo” (2 miejsca), „ChatGPT 700M+ użytkowników”, źródło Statista z listy. Zostały sformułowania bez liczb.
Rozstrzygnięte przez właściciela 29.12: widełki cen to dane BoostNow i zostają; liczby Carumy podajemy precyzyjnie („z 1 209 do 151 795 wyświetleń, +12 455%”), bez „od zera” (wprowadzone w szkicu). Pozostaje do sprawdzenia: widełki cen w tabeli kosztów (dane własne? wpisać „cennik BoostNow”) oraz „Caruma +12 455% / 151 795 wyświetleń”: w innym wpisie ustalono, że przed wdrożeniem Caruma miała 1 209 wyświetleń, więc trzeba uzgodnić ujęcie z `.seoagent/context.md`. Źródła Ahrefs i Search Engine Land z listy: sprawdzić, czy jeszcze coś potwierdzają.

## Następny krok
Po akceptacji: wgrać treść i metadane do rekordu `seo-co-to` w Airtable (z `drafts/seo-co-to.md`), z aktualizacją `dateModified`, następnie sync. Rekordy `seo` i `co-to-jest-seo` zarchiwizować.
