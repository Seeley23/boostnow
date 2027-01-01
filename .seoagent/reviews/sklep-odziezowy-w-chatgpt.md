# Przegląd: sklep-odziezowy-w-chatgpt (15.12.2026, wpis z planu 15.12)

## Pytania i kąt
- Fraza z planu: „marka modowa i sklep odzieżowy w chatgpt”. Dowód popytu wg planu: brak poradnika dla branży, newsy o przymierzaniu (10.2026).
- Pytania właściciela: czy klient przymierzy moje ubranie w ChatGPT; czy rozmiar będzie dobry; skąd ChatGPT bierze ceny i opinie; co zrobić, żeby polecał mój sklep.
- Luka (do potwierdzenia świeżym SERP-em przed publikacją, tej sesji nie było Serpera): przymierzanie opisane jako funkcja, nie jako skutek dla zwrotów i rozmiarów.
- Kanibalizacja: do sprawdzenia w articles.json (sklep-specjalistyczny-w-chatgpt, opisy-produktow-pod-chatgpt to bliskie wpisy; linkujemy do nich).

## Fakty
- help.openai.com „Shopping with ChatGPT Search” (otwarte 15.12.2026): przycisk Try on, selfie, ChatGPT Images, „nie gwarantuje rozmiaru”, sprawdź wymiary i zwroty u sprzedawcy, ceny od podmiotów trzecich, opinie niezweryfikowane.
- Strona nie podaje krajów ani daty. Nie twierdzimy, że działa w Polsce.
- OAI-SearchBot, Business Hub 19.11.2026: z istniejących wpisów (źródła z 11.12).
- RudStudio: z context.md. Brak innych liczb. CTA /audyt-ai-dla-sklepu, 800 zł netto z context.md.

## Tytuł (skille seo-powerful-title, meta-description; 15.12)
Skille wywołane narzędziem Skill; skille dają instrukcję, warianty ułożone według ich szablonów i checklisty.
- Warianty title:
  - A „Sklep odzieżowy w ChatGPT: czy klient kupi swój rozmiar?” (56): WYBRANY. Fraza na początku, pytanie właściciela, skutek (zwroty/rozmiar). Inny wzorzec niż „Czy ChatGPT poleci…? 5 warunków” z IdoSell.
  - B „Sklep odzieżowy w ChatGPT: 5 warunków, by AI polecało Twoje ubrania” (67): za długi.
  - C „Marka modowa w ChatGPT: jak uniknąć zwrotów przez złe polecenie” (63): za długi, ciężka składnia.
- H1: „Marka modowa i sklep odzieżowy w ChatGPT: czy klient kupi swój rozmiar?”
- Meta (≤135):
  - A „Sprawdź, co ChatGPT pokaże o Twoich ubraniach i jak ograniczyć zwroty przez rozmiar.” (84) odrzucony: bez frazy.
  - B „Sklep odzieżowy w ChatGPT: co klient zobaczy przed zakupem. Sprawdź 5 warunków i zmniejsz zwroty przez rozmiar.” (111) WYBRANY. Uwaga: „zmniejsz zwroty” to cel, nie obietnica; do oceny przy przeglądzie.
  - C (116) odrzucony: za długi.
- Test właściciela: 1 tak (angielska nazwa tylko w treści), 2 tak (klient, rozmiar, zwroty), 3 tak.

## Do zrobienia przed publikacją
- editorial-seo-review, świeży SERP i kanibalizacja, FAQPage w Airtable, wpis w llms.txt, dopisanie do package.json lint:articles. Nic nie wdrożone.

## Poprawki i przegląd (15.12.2026, wątek „Sprawdź szkic”)
- SERP: Ahrefs bez dostępu (plan), 5 wyszukiwań w sieci: tematu nie opisuje żaden polski poradnik dla sklepu; newsy techniczne (Tabletowo, Spider's Web, Interia). Luka potwierdzona w wynikach ogólnych, bez pozycji.
- Kanibalizacja: intencja inna niż sklep-specjalistyczny-w-chatgpt; wspólne elementy skrócone (robot OpenAI → jedno zdanie z linkiem), trzecie pytanie testowe zmienione na modowe. Link zwrotny ze specjalistycznego dodany w osobnej zmianie.
- Fakty sprawdzone na help.openai.com (15.12): Try on, selfie, zapis zdjęcia, Favorites, „nie gwarantuje rozmiaru”. NIE potwierdzone u OpenAI: zrzut ekranu z innego sklepu i start globalny 1.10.2026 → w tekście jako „według mediów”, w źródłach oznaczone jako wtórne.
- RudStudio: przykład doprecyzowany (obok Carbonfact i Renoon, firmy technologiczne, nie sklepy), źródło context.md.
- Meta (skill meta-description, 15.12), wersje: A (114) „Sklep odzieżowy w ChatGPT: co klient zobaczy przed zakupem? Sprawdź 5 warunków, od tabeli rozmiarów po zwroty.” WYBRANA (fraza na początku, bez obietnicy skutku); B (115) „Klient przymierzy ubranie w ChatGPT, ale rozmiaru nie zagwarantuje. Sprawdź, co musi mieć Twój sklep odzieżowy.” odrzucona: fraza nie na początku; C (94) „Sprawdź, jak sklep odzieżowy wypada w ChatGPT: tabela rozmiarów, zwroty i test na 10 minut.” odrzucona: słabsza korzyść. Title i H1 bez zmian (wybór z 15.12).
- Lint: bez błędów, 2 uwagi o długości akapitów. Test linków wewnętrznych (vitest) nie uruchomiony: brak zależności w środowisku; pliki docelowych wpisów istnieją w client/public/blog-articles.
- Na żywo po wdrożeniu: do sprawdzenia (kod 200, title/H1, canonical, widok 390 px).

## Poprawka opisu RUD Studio (1.01.2027, polecenie GM)
- RUD Studio NIE jest marką modową. Opis wg GM: polska firma z Warszawy, od 2013 roku, upcykling odzieży roboczej, tekstyliów hotelowych, banerów i nadwyżek magazynowych z logo w nowe produkty B2B. FAQ „Czy marka modowa ma szansę…” nie używa już RUD Studio jako przykładu z branży mody, tylko jako przykład spoza mody. Liczby i źródła bez zmian (context.md). Do ręcznej poprawy w Airtable: pole FAQ/treść tego wpisu.
