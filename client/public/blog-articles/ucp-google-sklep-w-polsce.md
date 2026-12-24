Google uczy czat AI kupować w sklepach. Polski na liście krajów nie ma.

**Spis treści:**
- [Co to jest UCP prostym językiem?](#co-to)
- [Czy sklep w Polsce może z tego korzystać?](#polska)
- [Gdzie klient zobaczy zakupy w Google AI?](#gdzie)
- [Co możesz przygotować już teraz?](#przygotowanie)
- [Co zrobisz sam, a co zlecisz?](#kto)
- [Szczegóły dla osoby od sklepu](#technika)
- [Najczęściej zadawane pytania](#faq)
- [Źródła](#zrodla)

---

> **Krótka odpowiedź**
> UCP (Universal Commerce Protocol) to otwarty standard Google, który pozwala agentom AI kupować w sklepach. Według pomocy Google dotyczy na razie produktów kwalifikujących się w USA, Kanadzie i Australii, i to wybranych sprzedawców. Polski Google nie wymienia. Dla sklepu w Polsce nie ma więc ścieżki włączenia, ale możesz już uporządkować dane w Merchant Center.
> *Aktualizacja: 16 grudnia 2026*

---

Czytasz o rewolucji w zakupach przez AI. Pytanie jest proste: czy dotyczy Twojego sklepu w Polsce?

Odpowiadamy na podstawie tego, co pisze sam Google, według stron sprawdzonych 16 grudnia 2026. Jedna z odpowiedzi może Cię zdziwić: na końcu pokazujemy, co zrobić już dziś.

---

## Co to jest UCP prostym językiem? {#co-to}

UCP to wspólny język, którym agent AI rozmawia ze sklepem. Agent to program, który szuka, porównuje i kupuje za klienta.

Google opisuje UCP jako nowy otwarty standard handlu agentowego, w którym agenci i systemy współpracują w ramach jednego ekosystemu.

Ty nadal jesteś sprzedawcą. Strona pomocy Google pisze, że pozostajesz zarejestrowanym sprzedawcą.

---

## Czy sklep w Polsce może z tego korzystać? {#polska}

Według Google: na razie nie. Pomoc Google pisze, że artykuł dotyczy tylko kwalifikujących się produktów w Australii, Kanadzie i Stanach Zjednoczonych.

Funkcja płatności jest dostępna dla wybranych sprzedawców i będzie udostępniana etapami. Panel UCP w Merchant Center wchodzi najpierw w USA, a Australia i Kanada mają dołączyć później. Google nie podaje dat dla innych krajów.

Polska ani Unia Europejska nie pojawiają się na żadnej z czterech stron, które sprawdziliśmy. To nie znaczy, że nigdy nie wejdą. To znaczy, że dziś nie ma oficjalnej informacji.

---

## Gdzie klient zobaczy zakupy w Google AI? {#gdzie}

Google pisze, że UCP daje dostęp do klientów w czacie AI w wyszukiwarce (przycisk Tryb AI) i w Gemini w przeglądarce. Aplikacja Gemini ma dołączyć wkrótce.

Klient kończy zakup w Google, ale sprzedawcą pozostajesz Ty. Kupno dotyczy dziś tylko kart płatniczych zapisanych w Portfelu Google.

---

## Co możesz przygotować już teraz? {#przygotowanie}

Google podaje wymagania dla sklepów, które chcą dołączyć. Większość z nich porządkuje sklep także pod zwykłe polecenia AI.

1. **Konto Merchant Center w dobrym stanie.** To panel Google, do którego sklep wysyła listę produktów. Produkty muszą być zatwierdzone.
2. **Aktualne ceny.** Cena w pliku z produktami musi się zgadzać z ceną w sklepie.
3. **Zasady zwrotów.** Google wymaga kosztu zwrotu, terminu i linku do pełnych zasad.
4. **Kontakt do obsługi.** Wystarczy jeden: strona, e-mail albo telefon.

Jeśli prowadzisz sklep na platformie, Google radzi zapytać jej dostawcę o plany wobec UCP.

Porządek w danych pomaga też bez UCP. Wolisz, żebyśmy sprawdzili dane sklepu za Ciebie? [Bezpłatny audyt →](/audyt-ai-dla-sklepu). Opisujemy to w artykule [Produkty sklepu w Gemini](/blog/sklep-w-gemini).

---

## Co zrobisz sam, a co zlecisz? {#kto}

| Punkt | Zrobisz sam | Lepiej zlecić |
|---|---|---|
| Sprawdzenie, czy sklep ma konto Merchant Center | tak | – |
| Zasady zwrotów i kontakt na stronie | tak | – |
| Zgodność cen w sklepie i w pliku produktów | sprawdzisz sam | poprawki w ustawieniach |
| Zapytanie dostawcy platformy o UCP | tak | – |
| Włączenie UCP w krajach, gdzie jest dostępne | – | zadanie dla programisty |

---

## Szczegóły dla osoby od sklepu {#technika}

Ten fragment możesz przekazać osobie, która opiekuje się sklepem. Dotyczy rynków, w których Google udostępnia UCP.

- **Produkty:** atrybut `native_commerce(checkout_eligibility)` jest typu logicznego i domyślnie ma wartość FALSE. Tylko produkty z włączonym atrybutem pokazują przycisk kupna.
- **Cena:** Google wymaga aktualnej ceny w atrybucie `price` w pliku produktów. Do aktualizacji poleca Merchant API.
- **Wyłączenia:** subskrypcje, przedsprzedaże, produkty personalizowane, towary z ograniczeniem wieku i usługi cyfrowe.
- **Koszyk:** przekazanie koszyka wymaga pozycji `dev.ucp.shopping.cart` w profilu UCP.

---

## Najczęściej zadawane pytania {#faq}

**Czy UCP działa w Polsce?**
Google nie wymienia Polski. Pomoc Google dotyczy kwalifikujących się produktów w USA, Kanadzie i Australii.

**Czy muszę coś wdrażać w sklepie już dziś?**
Nie. Na sprawdzonych stronach Google nie ma ścieżki włączenia dla Polski. Warto uporządkować dane w Merchant Center.

**Czy UCP odbiera mi klienta?**
Według Google pozostajesz zarejestrowanym sprzedawcą. Klient kupuje w Google, ale sprzedawcą jesteś Ty.

**Ile kosztuje UCP?**
Na sprawdzonych stronach Google nie ma informacji o opłacie.

**Czy UCP to to samo co zakupy w ChatGPT?**
Nie. UCP to standard Google. Zakupy w ChatGPT to osobna sprawa, opisana w artykule o płatności w ChatGPT.

---

## Źródła {#zrodla}

1. Google Merchant Center Pomoc. *Informacje o protokole Universal Commerce Protocol (UCP) i funkcji płatności obsługiwanej przez UCP w Google* (sprawdzone 16 grudnia 2026). https://support.google.com/merchants/answer/16837055?hl=pl
2. Google for Developers. *Informacje o centrum integracji UCP w Merchant Center* (sprawdzone 16 grudnia 2026). https://developers.google.com/merchant/ucp/guides/merchant-center/overview
3. Google for Developers. *Przygotuj konto Merchant Center* (sprawdzone 16 grudnia 2026). https://developers.google.com/merchant/ucp/guides/overview/merchant-center
4. Google for Developers. *Universal Commerce Protocol (UCP) Guide* (sprawdzone 16 grudnia 2026). https://developers.google.com/merchant/ucp

---

## Sprawdzimy, czy Google i ChatGPT widzą Twój sklep

Sprawdzimy Twój sklep w ChatGPT, Gemini, Perplexity i Google. Pokażemy, co blokuje polecenia i co poprawić najpierw. Audyt jest bezpłatny, potem pracujemy od 800 zł netto miesięcznie.

**[Bezpłatny audyt sklepu pod ChatGPT i AI →](/audyt-ai-dla-sklepu)** · Masz firmę bez sklepu? **[Bezpłatny audyt firmy →](/pozycjonowanie-geo#formularz)**

---

*Powiązane:*
*[Produkty sklepu w Gemini →](/blog/sklep-w-gemini)*
*[Agentic commerce: co to jest? →](/blog/agentic-commerce)*
*[Jak pojawić się w Google AI Mode? →](/blog/jak-pojawic-sie-w-google-ai-mode)*
*[Płatność w ChatGPT: czy klient zapłaci w czacie, czy w sklepie? →](/blog/chatgpt-instant-checkout)*
