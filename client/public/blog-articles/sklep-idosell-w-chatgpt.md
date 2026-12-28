Asystent zakupowy AI w IdoSell sprzedaje w Twoim sklepie, a nie w ChatGPT.

**Spis treści:**
- [Czym asystent IdoSell różni się od ChatGPT?](#roznica)
- [Czy IdoSell jest połączony z ChatGPT?](#polaczenie)
- [Co musisz mieć: 5 punktów](#lista)
- [Co zrobisz sam, a co zlecisz?](#kto)
- [Szczegóły dla osoby od sklepu](#technika)
- [Najczęściej zadawane pytania](#faq)
- [Źródła](#zrodla)

---

> **Krótka odpowiedź**
> Agentic Checkout w IdoSell to czat zakupowy AI w Twoim sklepie. Nie wprowadza sklepu do ChatGPT. Według OpenAI gotową integrację mają tylko sklepy z Shopify i Etsy. Sklep na IdoSell musi więc być czytelny dla robota OpenAI, mieć aktualne ceny i jasne opisy. Profil sklepu w ChatGPT założysz sam.
> *Aktualizacja: grudzień 2026*

---

Platforma IdoSell ma własną funkcję o nazwie Agentic Checkout. Łatwo ją pomylić z zakupami w ChatGPT.

To dwie różne rzeczy. Poniżej sprawdzisz, co robi każda z nich i co musi mieć sklep, żeby ChatGPT go polecał.

---

## Czym asystent IdoSell różni się od ChatGPT? {#roznica}

Agentic Checkout to asystent zakupowy AI w sklepie na IdoSell. Klient rozmawia z nim w oknie czatu na stronie sklepu.

IdoSell pisze wprost, że rozmowa i złożenie zamówienia odbywają się na stronie sklepu, a nie w zewnętrznym asystencie AI. Zakupy w ChatGPT odbywają się w interfejsie OpenAI.

Asystent pomaga klientom, którzy już są w Twoim sklepie. ChatGPT działa wcześniej: decyduje, czy klient w ogóle do Ciebie trafi.

Według IdoSell nie ma opłaty stałej za asystenta. Płacisz za wykorzystanie, w jednostkach zużycia AI (tokenach), według cennika IdoSell.

---

## Czy IdoSell jest połączony z ChatGPT? {#polaczenie}

Nie automatycznie. Na stronie OpenAI dla sprzedawców gotową integrację mają tylko sklepy z Shopify i Etsy.

Sklep na IdoSell ChatGPT może poznać na dwa sposoby. Pierwszy to sama strona sklepu, którą ChatGPT czyta w internecie. Drugi to profil sklepu w ChatGPT, który zakładasz sam.

---

## Co musisz mieć: 5 punktów {#lista}

### 1. Robot OpenAI musi mieć wstęp do sklepu

ChatGPT korzysta z robota OAI-SearchBot, który odwiedza strony. OpenAI pisze, że strony, które go blokują, nie pojawią się w odpowiedziach z wyszukiwania ChatGPT.

Reguły dla robotów są w pliku robots.txt. Błąd w tym pliku może odciąć sklep od wyszukiwarek, więc zmiany zostaw osobie od techniki.

### 2. Aktualna cena i dostępność

Według OpenAI ceny w ChatGPT pochodzą od firm zewnętrznych. Jeśli cena w sklepie różni się od tej w innych miejscach, klient może zobaczyć złą.

Co robić, gdy ChatGPT pokazuje złą cenę, opisujemy w artykule [ChatGPT pokazuje złą cenę produktu?](/blog/chatgpt-zla-cena-produktu).

### 3. Jasne nazwy i opisy produktów

OpenAI pisze, że ChatGPT może tworzyć uproszczone nazwy i opisy produktów. Najważniejsze informacje muszą być na początku: co to jest, dla kogo, czym się różni.

Dobre opisy pracują podwójnie. IdoSell zaznacza, że jakość odpowiedzi własnego asystenta zależy od opisów towarów i parametrów w sklepie.

Zasady opisujemy w artykule [Opisy produktów pod ChatGPT](/blog/opisy-produktow-pod-chatgpt).

### 4. Te same dane w Google

Jeśli wysyłasz produkty do Google Merchant Center, sprawdź zgodność danych. To panel Google, do którego sklep wysyła listę produktów.

Cena i dostępność w sklepie i w Merchant Center muszą być takie same. Dzięki temu Google i ChatGPT nie trafią na sprzeczne dane.

### 5. Profil sklepu w ChatGPT

Od 19 listopada 2026 sklepy spoza USA mogą przejąć swój profil w ChatGPT. Robi się to w panelu Business Hub.

Instrukcję krok po kroku podajemy w artykule [Jak dodać sklep do ChatGPT](/blog/jak-dodac-sklep-do-chatgpt).

---

## Co zrobisz sam, a co zlecisz? {#kto}

| Punkt | Zrobisz sam | Lepiej zlecić |
|---|---|---|
| Profil sklepu w ChatGPT | tak | – |
| Opisy i nazwy produktów | tak | przy setkach produktów |
| Zgodność cen w sklepie i w Google | sprawdzisz sam | poprawki w ustawieniach |
| Dostęp dla robota OpenAI | – | tak |
| Włączenie asystenta IdoSell | według instrukcji IdoSell | konfiguracja wiedzy i reguł |

Najpierw sprawdź, czy ChatGPT w ogóle widzi Twój sklep. Test opisujemy w artykule [ChatGPT nie widzi mojego sklepu?](/blog/chatgpt-nie-widzi-sklepu).

---

## Szczegóły dla osoby od sklepu {#technika}

Ten fragment możesz przekazać osobie, która opiekuje się sklepem na IdoSell.

- **robots.txt:** nie blokować `OAI-SearchBot`. Sprawdzić też serwer i zabezpieczenia, które mogą odrzucać roboty. Według OpenAI zmiana działa po około 24 godzinach.
- **Dane produktu:** Google zaleca dane `Product` z ceną w początkowym HTML. Dane dodawane skryptem Google może czytać rzadziej.
- **Google Merchant Center:** sprawdzić w diagnostyce, czy ceny z pliku zgadzają się ze stroną.
- **Asystent IdoSell:** ustawienia wiedzy i reguł znajdziesz w panelu w sekcji SKLEP > Agentic checkout, według instrukcji IdoSell.

---

## Najczęściej zadawane pytania {#faq}

**Czy Agentic Checkout w IdoSell to to samo co zakupy w ChatGPT?**
Nie. Według IdoSell rozmowa i zamówienie odbywają się na stronie sklepu, a nie w zewnętrznym asystencie AI. Zakupy w ChatGPT odbywają się w interfejsie OpenAI.

**Czy sklep na IdoSell może pojawić się w ChatGPT?**
Tak. ChatGPT czyta strony sklepów w internecie. Warunkiem jest, żeby sklep nie blokował robota OpenAI.

**Czy muszę włączyć asystenta IdoSell, żeby ChatGPT polecał mój sklep?**
Nie. ChatGPT czyta stronę sklepu w internecie, a asystent IdoSell działa na stronie sklepu. To dwie osobne sprawy.

**Ile kosztuje Agentic Checkout w IdoSell?**
Według IdoSell nie ma opłaty stałej. Płacisz za wykorzystanie, w jednostkach zużycia AI (tokenach), według cennika IdoSell.

**Jak dodać sklep na IdoSell do ChatGPT?**
Przejmij profil sklepu w panelu Business Hub w ChatGPT. Od 19 listopada 2026 mogą to zrobić także sklepy spoza USA.

---

## Źródła {#zrodla}

1. OpenAI. *Lepsze znajdowanie produktów w ChatGPT* (strona dla sprzedawców, sprawdzona 11 grudnia 2026). https://chatgpt.com/pl-PL/merchants/
2. OpenAI. *Overview of OpenAI Crawlers* (sprawdzone 11 grudnia 2026). https://developers.openai.com/api/docs/bots
3. OpenAI Help Center. *Shopping with ChatGPT Search* (sprawdzone 11 grudnia 2026). https://help.openai.com/en/articles/11128490-shopping-with-chatgpt-search
4. OpenAI. *Introducing Businesses in ChatGPT* (aktualizacja 19 listopada 2026). https://openai.com/index/introducing-businesses-chatgpt/
5. Google Search Central. *Product snippet structured data* (sprawdzone 11 grudnia 2026). https://developers.google.com/search/docs/appearance/structured-data/product-snippet
6. IdoSell. *Agentic Checkout: zakupy z agentem AI w czacie* (sprawdzone 15 grudnia 2026). https://www.idosell.com/pl/agentic-checkout/
7. IdoSell Pomoc. *Agentic Checkout: instrukcja konfiguracji* (sprawdzone 15 grudnia 2026). https://pomoc.idosell.com/sprzedaz/agentic-checkout/agentic-checkout-instrukcja-konfiguracji

---

## Sprawdzimy, czy ChatGPT widzi Twój sklep na IdoSell

Sprawdzimy Twój sklep w ChatGPT, Gemini, Perplexity i Google. Pokażemy, co blokuje polecenia i co poprawić najpierw. Audyt jest bezpłatny, potem pracujemy od 800 zł netto miesięcznie.

**[Bezpłatny audyt sklepu pod ChatGPT i AI →](/audyt-ai-dla-sklepu)** · Masz firmę bez sklepu? **[Bezpłatny audyt firmy →](/pozycjonowanie-geo#formularz)**

---

*Powiązane:*
*[Sklep na Shoperze w ChatGPT →](/blog/sklep-shoper-w-chatgpt)*
*[Sklep na PrestaShop w ChatGPT →](/blog/sklep-prestashop-w-chatgpt)*
*[Sklep na WooCommerce w ChatGPT →](/blog/sklep-woocommerce-w-chatgpt)*
*[Płatność w ChatGPT: czy klient zapłaci w czacie, czy w sklepie? →](/blog/chatgpt-instant-checkout)*
*[IdoSell i Google Merchant Center →](/blog/idosell-google-merchant-center)*
