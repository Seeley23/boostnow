# Agent widoczności w AI dla polskich sklepów (wzór: hirejeff.app)

Analiza strony z 11.12.2026 (przeczytana w przeglądarce, wersja v2.14.1 z changelogu).

## Co robi Jeff
- Agent AI dla firm B2B SaaS (rynek USA). Cel: żeby ChatGPT, Gemini, Claude, Perplexity, Google AI, Copilot i Grok polecały markę.
- Hasło: „You approve. He does the work.” Pracuje w kanale na Slacku. Klient klika „Yes” i nie dostaje dashboardu.
- 3 zadania:
  1. **Right facts.** Porównuje fakty o firmie (cena, okres próbny, siedziba) z G2, Capterra, Crunchbase i panelem Google. Przygotowuje gotową poprawkę i sprawdza, czy weszła.
  2. **Right pages.** Szuka list „najlepsze X”, które cytuje AI, i pisze pitch do redaktora. Pisze też strony porównawcze „marka vs konkurent”, profile w katalogach i prośby o opinie do prawdziwych klientów.
  3. **Right numbers.** Co poniedziałek zadaje 70 pytań 8 asystentom i liczy, jak często AI wymienia markę i kogo poleca zamiast niej.
- Technika: robots.txt (OAI-SearchBot), noindex, firewall blokujący ChatGPT-User, 404, sitemap, daty na stronach, ceny na stronie.
- Tryby Manual i Auto. Wszystko, co wychodzi z firmy, czeka na zgodę. Nigdy: fałszywe opinie, ukryty tekst, prośby o hasła. Komenda „@Jeff pause”.
- Start w 5 minut: adres strony, potem Slack, potem pierwszy audyt po ok. 15 minutach.
- Darmowy test (`/check`): adres strony i e-mail. Zadaje 20 pytań w ChatGPT, Google AI Mode i Perplexity. Wynik w 0–100, kogo AI poleca i 3 poprawki na start. Raport przychodzi mailem po 5–10 minutach. Jeden follow-up, potem może napisać założyciel.
- Ceny: brak na stronie. Kontakt do założyciela przez kalendarz.
- Changelog: 23 wydania od 6.11.2026, czyli produkt ma około miesiąca.

## Co przenosimy, co zmieniamy dla Polski
| Jeff | Polska wersja dla sklepów |
|---|---|
| B2B SaaS | Sklepy internetowe (Shoper, WooCommerce, PrestaShop, Shopify) i firmy usługowe |
| G2, Capterra, Crunchbase | Ceneo, Allegro, Opineo, Trustpilot, Google Merchant Center, Profil Firmy w Google, rankingi „najlepszy X 2026” |
| Fakty: cena planu, trial | Fakty: ceny produktów, koszt i czas dostawy, zwroty, dostępność, opinie |
| Slack | E-mail z przyciskiem „Tak”; ewentualnie WhatsApp (do decyzji) |
| Strony „vs” | Strony kategorii i porównania produktów, odpowiedzi na pytania kupujących |
| Raport w poniedziałek | Raport w poniedziałek (mamy już pomiar GSC AI i cotygodniowy trigger) |

## Lejek
Wpis na blogu → darmowy test AI sklepu (zastępuje /audyt-ai-dla-sklepu) → raport mailem → agent w abonamencie.
