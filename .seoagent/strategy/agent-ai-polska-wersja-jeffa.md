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

## Koszty tańszego pakietu (policzone 11.12.2026)
Ceny sprawdzone 11.12.2026:
- OpenAI (developers.openai.com/api/docs/pricing):
  - gpt-5.4-mini kosztuje $0.75 za 1M tokenów wejścia i $4.50 za 1M tokenów wyjścia.
  - Web search to $10 za 1k wywołań. Do tego dochodzą tokeny z wyników wyszukiwania, liczone po stawce modelu.
- Claude (platform.claude.com/docs/en/about-claude/pricing):
  - Sonnet 5.5 kosztuje $2 za 1M tokenów wejścia i $10 za 1M wyjścia. Opus 5.5 kosztuje $4 i $20.
  - Web search to $10 za 1k wyszukiwań. Batch daje 50% zniżki.

Założenia na jednego klienta miesięcznie (moje, do skorygowania po pierwszych testach):
| Pozycja | Założenie | Koszt |
|---|---|---|
| Pomiar ChatGPT | 30 pytań co tydzień, 1 wyszukiwanie i ok. 10k tokenów wyników na pytanie | $2.77 |
| Raport tygodniowy (Sonnet) | 30k tokenów wejścia i 5k wyjścia tygodniowo | $0.48 |
| Zadania i poprawki (Sonnet) | 10 zadań po 50k/8k tokenów i 5 wyszukiwań | $2.30 |
| **Razem** | | **$5.55 (ok. 22 zł)** |
| Z buforem ×2 | | $11.09 (ok. 44 zł) |
| Jednorazowo: audyt startowy | 150k/20k tokenów | $0.50 |
| Darmowy test (koszt za 1 lead) | 20 pytań i analiza strony | $0.56 (ok. 2,2 zł) |

Kurs 1 $ = 4,00 zł to założenie, nie kurs NBP.

Nie sprawdzono:
- **Gemini / Google AI Mode:** cennik przeniesiono na aistudio.google.com, którego nie ma na liście dozwolonych hostów. Google AI w Search Console jest za darmo.
- **Perplexity:** strona z cennikiem blokuje automatyczne wejścia.
- **Serwer (Hetzner):** ceny ładują się z cdn.hetzner.com, który jest niedozwolony.

## Lejek
Wpis na blogu → darmowy test AI sklepu (zastępuje /audyt-ai-dla-sklepu) → raport mailem → agent w abonamencie.
