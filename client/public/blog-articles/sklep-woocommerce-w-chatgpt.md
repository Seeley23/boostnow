Masz sklep na WooCommerce i chcesz, żeby ChatGPT go polecał? Zacznij od tej listy.

**Spis treści:**
- [Czy WooCommerce jest połączony z ChatGPT?](#polaczenie)
- [Co musisz mieć: 5 punktów](#lista)
- [A plik z produktami dla ChatGPT?](#plik)
- [Co zrobisz sam, a co zlecisz?](#kto)
- [Szczegóły dla osoby od sklepu](#technika)
- [Najczęściej zadawane pytania](#faq)
- [Źródła](#zrodla)

---

> **Krótka odpowiedź**
> Sklep na WooCommerce nie jest automatycznie połączony z ChatGPT. OpenAI podaje, że gotową integrację mają sklepy z Shopify i Etsy. Twój sklep ChatGPT może jednak znaleźć na stronie, jeśli jej nie blokujesz. Najważniejsze są: dostęp dla robota OpenAI, aktualne ceny i jasne opisy produktów. Plik z produktami dla ChatGPT jest na razie przygotowany głównie pod USA.
> *Aktualizacja: grudzień 2026*

---

Większość poradników o WooCommerce i ChatGPT jest po angielsku. Wiele z nich zaczyna od instalowania dodatków. Masz sklep na Shoperze? Zobacz [Czy ChatGPT poleci Twój sklep na Shoperze?](/blog/sklep-shoper-w-chatgpt). Sklep na PrestaShop? Zobacz [Czy ChatGPT poleci Twój sklep na PrestaShop?](/blog/sklep-prestashop-w-chatgpt). Sklep na IdoSell? Zobacz [Czy ChatGPT poleci Twój sklep na IdoSell?](/blog/sklep-idosell-w-chatgpt).

Ten artykuł zaczyna od pytania, które warto zadać najpierw: czy ChatGPT w ogóle widzi Twój sklep.

---

## Czy WooCommerce jest połączony z ChatGPT? {#polaczenie}

Nie automatycznie. Na stronie OpenAI dla sprzedawców gotową integrację mają tylko sklepy z Shopify i Etsy. Ich katalog jest już w ChatGPT bez dodatkowej pracy.

Inne sklepy mogą przekazać dane o produktach na dwa sposoby. Pierwszy to sama strona sklepu, którą ChatGPT czyta w internecie. Drugi to plik z produktami wysłany do OpenAI.

OpenAI pisze w pytaniach i odpowiedziach, że plik daje większą kontrolę nad tym, jak produkty są pokazane. Nie jest więc jedyną drogą.

---

## Co musisz mieć: 5 punktów {#lista}

### 1. Robot OpenAI musi mieć dostęp do sklepu

ChatGPT korzysta z robota OAI-SearchBot, który odwiedza strony. OpenAI pisze, że strony, które go blokują, nie pojawią się w odpowiedziach z wyszukiwania ChatGPT.

OpenAI zaleca wpuścić tego robota. Po zmianie ustawień może minąć około 24 godzin, zanim ChatGPT to uwzględni.

### 2. Cena i dostępność widoczne od razu

Cena i stan magazynu powinny być w kodzie strony produktu od pierwszej chwili. Jeśli ładują się dopiero po chwili, roboty mogą odczytać je rzadziej i mniej pewnie. Tak pisze Google o danych produktu.

Gdy ChatGPT pokazuje złą cenę, zobacz [ChatGPT pokazuje złą cenę produktu?](/blog/chatgpt-zla-cena-produktu).

### 3. Jasne nazwy i opisy produktów

OpenAI pisze, że ChatGPT może skracać nazwy i opisy produktów. Najważniejsze informacje muszą więc być na początku. Zasady opisujemy w artykule [Opisy produktów pod ChatGPT](/blog/opisy-produktow-pod-chatgpt).

### 4. Te same dane wszędzie

Cena na stronie, w danych dla wyszukiwarek i w pliku dla Google Merchant Center musi być taka sama. Według OpenAI ceny w ChatGPT pochodzą od firm zewnętrznych, więc nie wiesz, którą wersję zobaczy klient.

### 5. Profil firmy w ChatGPT

Od 19 listopada 2026 sklepy spoza USA mogą przejąć swój profil firmy w ChatGPT. Robi się to w Business Hub. Szczegóły opisujemy w artykule [ChatGPT poleca Twój produkt u innego sprzedawcy?](/blog/chatgpt-poleca-produkt-u-innego-sprzedawcy).

---

## A plik z produktami dla ChatGPT? {#plik}

Plik z produktami wysyła się do OpenAI przez Business Hub. OpenAI wymaga przy tym weryfikacji tożsamości firmy.

Według specyfikacji OpenAI standardowy plik jest na razie przygotowany pod USA. Zakupy w ChatGPT też działają na razie w USA.

Dla polskiego sklepu ważniejsze dziś są więc punkty 1–5. Czy i kiedy zgłaszać sklep, opisujemy w artykule [Zgłoszenie sklepu do ChatGPT: czy warto?](/blog/chatgpt-merchants).

---

## Co zrobisz sam, a co zlecisz? {#kto}

| Punkt | Zrobisz sam | Lepiej zlecić |
|---|---|---|
| Profil firmy w Business Hub | tak | – |
| Opisy i nazwy produktów | tak | przy setkach produktów |
| Zgodność cen w sklepie i w Google | sprawdzisz sam | poprawki w ustawieniach |
| Dostęp dla robota OpenAI | – | tak |
| Cena widoczna od razu w kodzie | – | tak |

Najpierw sprawdź, czy ChatGPT w ogóle widzi Twój sklep. Test opisujemy w artykule [ChatGPT nie widzi mojego sklepu?](/blog/chatgpt-nie-widzi-sklepu).

---

## Szczegóły dla osoby od sklepu {#technika}

Ten fragment możesz przekazać osobie, która opiekuje się Twoim WooCommerce.

- **robots.txt:** nie blokować `OAI-SearchBot`. Sprawdzić też wtyczki bezpieczeństwa i ustawienia serwera, które mogą blokować roboty.
- **Dane strukturalne produktu:** `Product` z `offers` (cena, waluta, dostępność) w początkowym HTML strony, nie dodawane skryptem. Tak zaleca Google.
- **Plik dla OpenAI:** według OpenAI wysyłany ręcznie, z adresu HTTPS albo przez SFTP, jeden wiersz na wariant produktu, stałe `item_id`.

---

## Najczęściej zadawane pytania {#faq}

**Czy sklep na WooCommerce może pojawić się w ChatGPT?**
Tak. ChatGPT czyta strony sklepów w internecie. Warunkiem jest, żeby sklep nie blokował robota OpenAI.

**Czy WooCommerce ma gotowe połączenie z ChatGPT jak Shopify?**
Według strony OpenAI dla sprzedawców gotową integrację mają sklepy z Shopify i Etsy. Sklep na WooCommerce takiej nie ma.

**Czy muszę instalować dodatek do WooCommerce?**
Nie, żeby ChatGPT mógł znaleźć sklep. Plik z produktami dla OpenAI jest na razie przygotowany głównie pod USA.

**Co jest najważniejsze na start?**
Dostęp dla robota OpenAI, cena i dostępność widoczne od razu na stronie oraz jasne nazwy i opisy produktów.

**Ile czasu ChatGPT potrzebuje po zmianie ustawień robota?**
OpenAI podaje, że po zmianie pliku robots.txt może minąć około 24 godzin.

---

## Źródła {#zrodla}

1. OpenAI. *Lepsze znajdowanie produktów w ChatGPT* (strona dla sprzedawców, sprawdzona 9 grudnia 2026). https://chatgpt.com/pl-PL/merchants/
2. OpenAI. *Overview of OpenAI Crawlers* (sprawdzone 9 grudnia 2026). https://developers.openai.com/api/docs/bots
3. OpenAI. *Submit product feeds* (sprawdzone 9 grudnia 2026). https://developers.openai.com/commerce/guides/submit-product-feeds
4. OpenAI. *Product feed specification* (sprawdzone 9 grudnia 2026). https://developers.openai.com/commerce/specs/file-upload/products
5. OpenAI Help Center. *Shopping with ChatGPT Search* (sprawdzone 9 grudnia 2026). https://help.openai.com/en/articles/11128490-shopping-with-chatgpt-search
6. OpenAI. *Introducing Businesses in ChatGPT* (aktualizacja 19 listopada 2026). https://openai.com/index/introducing-businesses-chatgpt/
7. Google Search Central. *Product snippet structured data* (sprawdzone 9 grudnia 2026). https://developers.google.com/search/docs/appearance/structured-data/product-snippet

---

## Sprawdzimy, czy ChatGPT widzi Twój sklep na WooCommerce

Sprawdzimy Twój sklep w ChatGPT, Gemini, Perplexity i Google. Pokażemy, co blokuje polecenia i co poprawić najpierw. Audyt jest bezpłatny, potem pracujemy od 800 zł netto miesięcznie.

**[Bezpłatny audyt sklepu pod ChatGPT i AI →](/audyt-ai-dla-sklepu)** · Masz firmę bez sklepu? **[Bezpłatny audyt firmy →](/pozycjonowanie-geo#formularz)**

---

*Powiązane:*
*[ChatGPT nie widzi mojego sklepu? →](/blog/chatgpt-nie-widzi-sklepu)*
*[Zgłoszenie sklepu do ChatGPT: czy warto? →](/blog/chatgpt-merchants)*
*[ChatGPT pokazuje złą cenę produktu? →](/blog/chatgpt-zla-cena-produktu)*
*[WooCommerce i agentic commerce: co działa dziś →](/blog/agentic-commerce-woocommerce)*
