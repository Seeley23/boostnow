WooCommerce pisze, że agent AI może już zapłacić w Twoim sklepie. Ale nie wszędzie.

**Spis treści**
- [Co WooCommerce mówi, że już działa?](#status)
- [Czy AI może kupić w moim sklepie?](#kupno)
- [Czy to dotyczy Polski?](#polska)
- [Co zrobić dziś w 4 krokach?](#kroki)
- [Czego nie wiemy?](#nie)
- [Najczęściej zadawane pytania](#faq)
- [Źródła](#zrodla)

---

> **Krótka odpowiedź**
> Według strony WooCommerce (otwarta 28 grudnia 2026) agent AI płacący przez Link (Stripe) może kupić w każdym sklepie przyjmującym płatności kartą, bez dodatkowych ustawień. Protokoły Google (UCP) i Stripe (ACP) mają status „wkrótce”. Strona nie wymienia Polski. Na dziś najlepiej uporządkować dane produktów i opinie oraz sprawdzić, czy dostawca płatności obsługuje taki sposób zapłaty.
> *Aktualizacja: 28 grudnia 2026*

---

Wyobraź sobie klienta, który prosi asystenta AI o plecak do 300 zł. Asystent wybiera sklep i płaci kartą.

Czy Twój sklep na WooCommerce może to obsłużyć? Sprawdzamy, co mówi o tym sam producent.

---

## Co WooCommerce mówi, że już działa? {#status}

Strona WooCommerce o agentic commerce ma tabelę statusów. Producent pisze, że będzie ją aktualizował. Strona nie podaje daty.

| Element | Status wg WooCommerce | Co to znaczy |
|---|---|---|
| Płatności agentów przez Link (Stripe) | działa | agent płaci kartą w sklepach z WooPayments lub Stripe |
| Abilities API (WordPress) | działa | sklep opisuje, co potrafi, w formacie zrozumiałym dla AI |
| MCP (dostęp AI do produktów i zamówień) | beta | wymaga WooCommerce 10.9 i WordPress 6.9 |
| UCP (protokół Google) | wkrótce | podstawą jest synchronizacja z Google Merchant Center |
| ACP (protokół Stripe) | wkrótce | sprzedaż wprost w czacie AI przez Stripe |

**Wynik:** płacenie przez agenta działa już dziś. Sprzedaż wprost w czacie jest jeszcze zapowiedzią.

Pamiętaj o jednym. To informacje producenta o własnym produkcie. Nie testowaliśmy ich w polskim sklepie.

---

## Czy AI może kupić w moim sklepie? {#kupno}

WooCommerce pisze, że jeśli sklep przyjmuje płatności kartą, agent AI może zamówić tak jak klient. Nie trzeba niczego instalować ani włączać.

Link działa według producenta z WooPayments i Stripe for WooCommerce. Czy te usługi są dostępne dla Twojego sklepu w Polsce, zapytaj dostawcę płatności. Tego strona nie rozstrzyga.

Dlaczego to ważne? Agent, który nie może zapłacić, nie sfinalizuje zakupu. Agent, który nie znajdzie produktu, nawet nie zacznie.

---

## Czy to dotyczy Polski? {#polska}

Strona WooCommerce nie wymienia żadnego kraju, więc Polski też nie. Google napisał 10 grudnia 2026, że WooCommerce i PayPal dołączą do zakupów w reklamach YouTube „w najbliższej przyszłości”. Mówił o USA.

Skala ruchu z AI jest na razie mała.

SE Ranking (22 grudnia 2026) podaje, że w listopadzie 2026 AI dawało około 1,18% wizyt w krajach UE. Tyle samo wyszło średnio na świecie. To próba 101 574 stron z podłączoną analityką, nie polskie sklepy.

**Wynik:** na zakupy w czacie w Polsce jeszcze nie czekaj. Przygotuj sklep, bo to się opłaca także w Google.

---

## Co zrobić dziś w 4 krokach? {#kroki}

1. **Sprawdź płatności.** Zapytaj dostawcę, czy kartą płacą także agenci AI i czy Link jest dostępny w Polsce.
2. **Zsynchronizuj produkty z Google Merchant Center.** WooCommerce pisze, że to podstawa pod protokół Google (UCP).
3. **Uporządkuj dane 5 najlepszych produktów.** Cena, dostępność, parametry i zdjęcia mają zgadzać się ze sklepem.
4. **Zadaj czatowi 5 pytań o swój produkt.** Zapisz odpowiedzi i popraw błędy.

Pełny test masz w artykule [Produkty w ChatGPT](/blog/produkty-w-chatgpt). Co sprawdzić w samym sklepie, opisujemy w artykule [Sklep WooCommerce w ChatGPT](/blog/sklep-woocommerce-w-chatgpt).

Wolisz, żebyśmy sprawdzili to za Ciebie? **[Bezpłatny audyt →](/audyt-ai-dla-sklepu)** Potem pracujemy od 800 zł netto miesięcznie, bez długich umów.

---

## Czego nie wiemy? {#nie}

- Kiedy protokoły Google i Stripe dla WooCommerce będą dostępne. Producent pisze tylko „wkrótce”.
- Czy płatność agenta przez Link działa w polskich sklepach. Strona tego nie opisuje.
- Ile sprzedaży z AI mają polskie sklepy na WooCommerce. Tych danych nie znaleźliśmy.

Nikt nie może zagwarantować, że AI poleci lub kupi w Twoim sklepie.

---

## Najczęściej zadawane pytania {#faq}

**Czy agenci AI mogą kupować w sklepie na WooCommerce?**
Według WooCommerce tak, jeśli sklep przyjmuje płatności kartą, a agent płaci przez Link. Producent pisze, że nie trzeba nic instalować. Nie testowaliśmy tego w polskim sklepie.

**Co to jest agentic commerce w WooCommerce?**
To zakupy, w których asystent AI szuka, porównuje i płaci w imieniu klienta. WooCommerce opisuje, jak jego sklepy mają być czytelne dla takich agentów.

**Czy WooCommerce obsługuje protokół Google (UCP)?**
Według strony WooCommerce protokół UCP ma status „wkrótce”. Podstawą jest synchronizacja z Google Merchant Center.

**Czy to działa w Polsce?**
Strona WooCommerce nie wymienia krajów. Nie znaleźliśmy oficjalnej informacji dla Polski.

**Ile kosztuje przygotowanie sklepu?**
Zaczynamy od bezpłatnego audytu. Potem pracujemy od 800 zł netto miesięcznie, bez długich umów.

---

## Źródła {#zrodla}

1. WooCommerce. *Agentic Commerce* (strona producenta, bez daty). https://woocommerce.com/agentic-commerce/ (otwarte 28 grudnia 2026).
2. Google (10 grudnia 2026). *UCP checkout expansion.* https://blog.google/products-and-platforms/products/shopping/ucp-checkout-expansion/ (otwarte 26 grudnia 2026).
3. SE Ranking (22 grudnia 2026). *Web traffic from AI platforms hits an all-time high.* https://seranking.com/blog/ai-traffic-research-study/ (otwarte 28 grudnia 2026).

---

## Sprawdzimy, czy AI zna Twój sklep

Sprawdzimy sklep w ChatGPT, Gemini, Perplexity i Google. Pokażemy, co poprawić najpierw. Audyt jest bezpłatny, potem pracujemy od 800 zł netto miesięcznie.

**[Bezpłatny audyt sklepu pod ChatGPT i AI →](/audyt-ai-dla-sklepu)** · Masz firmę bez sklepu? **[Bezpłatny audyt firmy →](/pozycjonowanie-geo#formularz)**

---

*Powiązane:*
*[Agentic commerce: co to jest? →](/blog/agentic-commerce)*
*[Czy agentic commerce się opłaca małemu sklepowi? →](/blog/agentic-commerce-czy-warto)*
*[Sklep WooCommerce w ChatGPT →](/blog/sklep-woocommerce-w-chatgpt)*
