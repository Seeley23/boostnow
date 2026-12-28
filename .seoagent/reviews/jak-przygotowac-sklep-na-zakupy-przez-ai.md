# Przegląd: jak-przygotowac-sklep-na-zakupy-przez-ai (szkic 28.12.2026, temat od GM)

## Kąt i różnica od istniejących wpisów
- Polecenie GM: era agentów zakupowych AI i przygotowanie sklepu. Temat pokrywa się z 8 wpisami (przygotowanie-sklepu-na-agentow-ai, agenci-zakupowi-ai, agentic-commerce, agentic-checkout, ucp-google-sklep-w-polsce, chatgpt-nie-widzi-sklepu, google-merchant-center-konfiguracja, czy-polacy-kupuja-przez-ai).
- Odróżnienie: ten wpis to MAPA 5 warstw (lista produktów, opis w kodzie, dostęp robotów, wiarygodność, protokoły) ze źródłami pierwotnymi i statusem dla Polski. Przygotowanie-sklepu = lista TAK/NIE bez źródeł; agentic-commerce = definicja; UCP/checkout = pojedyncze protokoły. Wpis linkuje do nich zamiast powtarzać.
- Ryzyko kanibalizacji: fraza „przygotowanie sklepu na agentów AI” jest już w przygotowanie-sklepu-na-agentow-ai. Ten wpis celuje w „jak przygotować sklep na zakupy przez AI” i pytania o protokoły ACP/UCP/AP2. Decyzja GM: zostawić jako osobny wpis czy scalić.

## Tytuł (skille seo-powerful-title, meta-description; 28.12)
- Warianty title: A „Jak przygotować sklep na zakupy przez AI: 5 kroków” (50) WYBRANY; B „Sklep na agentów zakupowych AI: co działa w Polsce” (50), „agentów zakupowych” brzmi technicznie; C „Zakupy przez AI: co zrobić w sklepie, a co poczekać” (51), słabsza fraza.
- Powód wyboru: fraza „jak przygotować sklep” na początku, liczba, skutek (co zrobić), bez angielskiej nazwy. Odbiega od title wpisu „Sklep gotowy na zakupy przez AI? Lista kontrolna na 20 minut”.
- H1: „Jak przygotować sklep na zakupy przez AI? 5 kroków i co działa w Polsce”.
- Meta (98): „Co agent AI czyta w sklepie? Sprawdź 5 kroków i zobacz, co dziś działa w Polsce, a co tylko w USA.” Warianty odrzucone: „Agent AI nie ogląda sklepu, tylko go czyta…” (103, mniej konkretny).
- Test właściciela: 1 tak (bez wiedzy technicznej), 2 tak (co zrobić, co czeka), 3 tak (brak angielskiej nazwy na początku).

## Fakty (źródła pierwotne otwarte 28.12.2026)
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
| UOKiK >220 tys. zł | NIE otwarto w tej sesji; liczba przeniesiona z katalogu .seoagent/research/zrodla-agentic-commerce.md (poz. 12). Do ponownego otwarcia przed publikacją albo usunąć zdanie. Brak pozycji w liście źródeł wpisu. |

## Czego nie udało się zweryfikować
- ap2-protocol.org, platform.openai.com, agenticcommerce.dev: hosty niedozwolone w sesji. Opis AP2 ogranicza się do zdań z posta Google; ACP nie ma własnej strony specyfikacji w źródłach.
- Polska strona OpenAI dla sprzedawców (chatgpt.com/pl-PL/merchants) nie była otwarta w tej sesji; stan dla Polski opisany tylko jako „w otwartych dokumentach nie ma Polski”.
- Nie sprawdzono, czy Gemini obsługuje sklepy w Polsce poza Merchant Center.

## Do uzupełnienia przez autora (hybryda)
- Komentarz `<!-- BRAK (autor) -->` we wstępie: 1–2 zdania w pierwszej osobie z datą i zrzut ekranu rozjazdu strona/lista produktów.
- Przykład przewodni (sklep rowerowy w Olsztynie) oznaczony jako wymyślony; wraca tylko we wstępie. Decyzja: użyć prawdziwego przypadku SU-2 za zgodą klienta?

## Przegląd redakcyjny
- Lint: 0 błędów, 3 uwagi (akapit 4 zdania, komentarz BRAK). Brak nazw konkurentów; Allegro opisane neutralnie w tekście („duża platforma handlowa”), nazwa tylko w źródle.
- FAQ w treści (5) = do FAQPage przy wdrożeniu do Airtable. Nie wdrożono do Airtable: czeka na zatwierdzenie GM.
