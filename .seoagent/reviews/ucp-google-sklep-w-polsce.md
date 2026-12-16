# Przegląd: ucp-google-sklep-w-polsce (16.12.2026, wpis 1 rano, wiersz „UCP Google”)

## Pytania i kąt
- Fraza z planu: „universal commerce protocol (UCP) Google: co to znaczy dla sklepu” (Frazy „universal commerce protocol”, „ucp google”).
- SERP 16.12 (Serper PL, 3 zapytania): plan z 2.12 mówił „brak polskiej strony”. To już nieprawda: 10 polskich wyników z 2026 (mbridge, semtree, sempai, semcore, purepc, agencjawhites, rezulto, digitree i in.), plus strony Google po polsku. Fraza nie jest już błękitnym oceanem.
- Luka: polskie wyniki opisują UCP jako rewolucję i „czy Twój sklep jest gotowy”, bez odpowiedzi „czy to w ogóle działa w Polsce”. Strony Google mówią: USA, Kanada, Australia.
- Kanibalizacja: /blog/agentic-commerce (UCP w jednym akapicie), /blog/sklep-w-gemini (jedno zdanie). Linki w obie strony.

## Fakty (strony Google otwarte 16.12.2026; wszystkie 4 wczytane)
- support.google.com/merchants/answer/16837055 (pl i en): UCP to „nowy otwarty standard handlu agentowego”; artykuł dotyczy tylko kwalifikujących się produktów w Australii, Kanadzie i USA; funkcja płatności dostępna dla wybranych sprzedawców, udostępniana etapami; sprzedawca pozostaje zarejestrowanym sprzedawcą; wczesny dostęp wymaga konta w Konsoli Google Pay i Portfela Google; obsługiwane tylko karty zapisane w Portfelu Google. Polska i UE niewymienione.
- developers.google.com/.../merchant-center/overview: panel UCP w Merchant Center wchodzi stopniowo w USA, Australia i Kanada „early next year”; „if you work with a third-party platform, contact them directly”.
- developers.google.com/.../overview/merchant-center: wymagania (konto w dobrym stanie, zatwierdzone produkty, zasady zwrotów: koszt, termin, link; min. jeden kontakt; aktualna cena w price; atrybut native_commerce(checkout_eligibility) domyślnie FALSE; wyłączenia; dev.ucp.shopping.cart).
- developers.google.com/merchant/ucp: UCP „unlocks access to users on surfaces like AI Mode in Google Search and Gemini web (app coming soon)”; waitlist; Lodging i Food.
- Nie użyto: ucp.dev, github, artykułów prasowych i agencji (nie są stroną Google ani OpenAI). Koszt: na sprawdzonych stronach brak informacji (tak napisano w FAQ).

## Tytuł (skille seo-powerful-title, meta-description, seo-title-tag-generation-with-constraints; 16.12)
- Warianty title:
  - A „Czy Google AI kupi w Twoim sklepie? UCP w Polsce: stan na grudzień” (66): za długi.
  - B „Zakupy w Google AI: czy sklep w Polsce może z nich skorzystać?” (62): za długi, bez skrótu UCP.
  - C „Czy Google AI kupi w Twoim sklepie? Co UCP znaczy w Polsce” (58): WYBRANY. Skutek dla sprzedaży, pytanie właściciela, UCP po pytaniu, nie na początku, „Polsce” jako wyróżnik wobec wyników z hype.
  - D „UCP Google: czy działa w Polsce i co zrobić ze sklepem już dziś” (63): angielski skrót na początku, odpada w teście właściciela.
- H1: „Czy Google AI kupi w Twoim sklepie? UCP w Polsce, stan na grudzień 2026” (71).
- Meta (3 warianty): A „UCP Google dotyczy na razie USA, Kanady i Australii…” (121) odrzucony (angielski skrót na początku). B „Czy sklep w Polsce kupi przez czat AI Google?…” (114) odrzucony (obiecuje, że kupi). C WYBRANY: „Google nie wymienia Polski wśród krajów, gdzie działa UCP. Zobacz, co to znaczy dla sklepu i co przygotujesz sam.” (113).
- Test właściciela: 1 tak, 2 tak, 3 tak.

## Przegląd redakcyjny
- Poprawione: „sklep w Polsce nie ma czego włączać” zastąpione „nie ma ścieżki włączenia” (brak informacji w dokumentacji nie dowodzi, że nie można); FAQ: „na sprawdzonych stronach Google nie ma ścieżki dla Polski”. Zdanie bez źródła o „osobnej integracji dla każdej pary” usunięte (pochodziło z ucp.dev, którego nie otwarto).
- Brak liczb poza datą i listą krajów (źródło Google). Brak nazw konkurentów, brak gwarancji. CTA /audyt-ai-dla-sklepu. FAQ w treści = FAQPage (5). Lint OK.
- Do sprawdzenia na żywo: 200, title/H1/canonical, noindex, sitemap, linki przychodzące, llms.txt, 390 px.
