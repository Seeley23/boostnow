# Przegląd: przygotowanie-sklepu-na-agentow-ai (wiersz 20.12, zrobiony 23.12.2026)

## Pytania i kąt
- SERP 23.12 (Serper PL, 3 zapytania): 10 polskich poradników (aiready, brand.ceo, clawrock, idosell, dotspice, shoper, sempai, linkjuice i in.). Nie jest to błękitny ocean. Kąt: krótka lista TAK/NIE do odhaczenia w 20 minut dla właściciela bez wiedzy technicznej, bez żargonu i bez faktów, które wymagałyby źródeł platform.
- Kanibalizacja: /blog/chatgpt-nie-widzi-sklepu (przyczyny), /blog/agentic-commerce (definicja), /blog/opisy-produktow-pod-chatgpt. Wpis ma inną rolę: lista kontrolna. Linki wzajemne.

## Fakty
- Brak liczb i faktów o OpenAI/Google/Perplexity. Cena od 800 zł netto i brak umów z context.md. Punkty listy to zalecenia porządkowe, nie twierdzenia o działaniu platform.

## Tytuł (skille seo-powerful-title, meta-description; 23.12)
- Warianty title: A „Sklep gotowy na zakupy przez AI? Lista kontrolna na 20 minut” (60) WYBRANY; B „Przygotowanie sklepu na agentów AI: 8 punktów do sprawdzenia” (fraza dokładna, ale „agentów AI” brzmi technicznie); C „Czy sklep jest gotowy na zakupy przez AI? 8 pytań, 20 minut” (59).
- H1: „Sklep gotowy na zakupy przez AI? Lista kontrolna na 20 minut: 8 punktów TAK/NIE”.
- Meta (117): „Czy klient kupi przez czat AI w Twoim sklepie? Sprawdź 8 punktów w 20 minut i zobacz, co poprawisz sam, a co zlecisz.”
- Test właściciela: 1 tak, 2 tak, 3 tak.

## Przegląd redakcyjny
- Brak gwarancji, brak nazw konkurentów. Zdanie „nikt nie może zagwarantować” w FAQ. Lint OK. FAQ w treści = FAQPage (5).


## Scalenie 28.12.2026 (decyzja GM: scalić zamiast osobnego wpisu)
- Do wpisu dodano z szkicu „jak przygotować sklep na zakupy przez AI”: sekcje „Czy agenci zakupowi AI kupują już w polskich sklepach?” (status Polski, SE Ranking, badanie Minds&Roses), lista produktów (specyfikacja Google i OpenAI), opis w kodzie strony, roboty OpenAI (OAI-SearchBot, GPTBot, ChatGPT-User), protokoły ACP/UCP/AP2, „Czego dziś nie wiemy”, FAQ rozszerzone do 7, źródła (10). Lista TAK/NIE i tabela „sam/zlecić” zostały, uzupełnione.
- Tytuł, H1 i meta bez zmian (wybrane skillami 23.12): zmiana treści nie zmienia frazy „sklep gotowy na zakupy przez AI”. Do rozważenia przez GM: title „Jak przygotować sklep na zakupy przez AI: 5 kroków” NIE jest użyty, bo wpis ma teraz 8 pytań, nie 5 kroków. Meta „8 punktów w 20 minut” nadal prawdziwe.
- Nowy hak: „Agent AI nie ogląda Twojego sklepu. Czyta go warstwa po warstwie.” Wstęp ze sklepem rowerowym w Olsztynie (wymyślony, oznaczony).
- Komentarz BRAK (autor) zastąpiony 1.01.2027 zdaniem z testu na boostnow.pl (na polecenie GM „dopisz”): 29.12.2026 i 1.01.2027 curl z podszytym UA: GPTBot, ClaudeBot, PerplexityBot 403; OAI-SearchBot, ChatGPT-User 200; robots.txt: Allow dla wszystkich. Zastrzeżenie o adresie IP jest w tekście. Brak zrzutu ekranu (wynik curl w wątku). Do potwierdzenia przez Mateusza i sprawdzenia logów hostingu.
- Usunięto ze szkicu zdanie o karach UOKiK (źródło nieotwarte w sesji).
- Do wdrożenia: Airtable (wiersz przygotowanie-sklepu-na-agentow-ai) dopiero po zatwierdzeniu GM; FAQPage 7 pytań; dateModified; sekcja Źródła.

## Fakty dopisane (źródła otwarte 28.12.2026) (źródła pierwotne otwarte 28.12.2026)
| Twierdzenie | Źródło |
|---|---|
| ACP: otwarty standard, współtworzony z Stripe; 29.09.2025; tylko USA | openai.com/index/buy-it-in-chatgpt/ |
| 24.03.2026: listy produktów przez ACP, własny koszyk sklepu, Shopify automatycznie | openai.com/index/powering-product-discovery-in-chatgpt/ |
| Lista dla ChatGPT: 9 pól wymaganych; target_countries US, CA, MX; „obecnie dotyczy USA”; nagłówek Signature-Agent (chatgpt.com), allowlista | developers.openai.com/commerce (llms-full.txt) |
| OAI-SearchBot / GPTBot / ChatGPT-User, ok. 24 h na robots.txt | developers.openai.com/api/docs/bots |
| UCP: 11.01.2026, współtwórcy Shopify, Etsy, Wayfair, Target, Walmart; zgodny z A2A, AP2, MCP; AP2 wprowadzony „rok wcześniej” | blog.google (agentic-commerce-ai-tools…) |
| UCP checkout: Australia, Kanada, USA; wczesny dostęp; sprzedawca pozostaje sprzedawcą | support.google.com/merchants/answer/16837055?hl=pl |
| Atrybuty feedu, zgodność ceny/dostępności, zdjęcia 500x500 od 31.01.2027, GTIN nie zgadywać | support.google.com/merchants/answer/7052112?hl=pl (przeczytano 100 000 z 152 726 znaków) |
| Dane strukturalne + feed = większa kwalifikowalność | developers.google.com/search/docs/.../product |
| SE Ranking 1,18%, 101 574 stron | seranking.com/blog/ai-traffic-research-study/ |
| Allegro/Minds&Roses 33%, 53/19/13% | media.allegro.pl/478795-… |
| UOKiK (kary za opinie) | zdanie usunięte ze szkicu: źródło nieotwarte w tej sesji |

## Czego nie udało się zweryfikować
- ap2-protocol.org, platform.openai.com, agenticcommerce.dev: hosty niedozwolone w sesji. Opis AP2 ogranicza się do zdań z posta Google; ACP nie ma własnej strony specyfikacji w źródłach.
- Polska strona OpenAI dla sprzedawców (chatgpt.com/pl-PL/merchants) nie była otwarta w tej sesji; stan dla Polski opisany tylko jako „w otwartych dokumentach nie ma Polski”.
- Nie sprawdzono, czy Gemini obsługuje sklepy w Polsce poza Merchant Center.

## Do uzupełnienia przez autora (hybryda)
- Komentarz `<!-- BRAK (autor) -->` we wstępie: 1–2 zdania w pierwszej osobie z datą i zrzut ekranu rozjazdu strona/lista produktów.
- Przykład przewodni (sklep rowerowy w Olsztynie) oznaczony jako wymyślony; wraca tylko we wstępie. Decyzja: użyć prawdziwego przypadku SU-2 za zgodą klienta?

## Czego nie udało się zweryfikować
- ap2-protocol.org, platform.openai.com, agenticcommerce.dev: hosty niedozwolone w sesji; opis AP2 ogranicza się do posta Google.
- Polska strona OpenAI dla sprzedawców nie była otwarta w tej sesji: stan dla Polski opisany jako „w otwartych dokumentach nie ma Polski”.
