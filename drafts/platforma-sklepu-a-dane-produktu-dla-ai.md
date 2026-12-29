Platformy w naszej próbie dzieli różnica: 74,1% do 18,5%. Ale to tylko po 27 sklepów.

**Spis treści**
- [Czy platforma sklepu podaje AI dane produktu?](#tabela)
- [Dlaczego nie oceniamy platform?](#dlaczego)
- [Co może tłumaczyć różnice?](#hipotezy)
- [Jak sprawdzić własny sklep?](#test)
- [Czego to badanie nie mówi?](#ograniczenia)
- [Najczęściej zadawane pytania](#faq)
- [Źródła](#zrodla)

---

> **Krótka odpowiedź**
> W próbie 202 kart produktu dane produktu w JSON-LD miało 74,1% kart z IdoSell (20 z 27) i 18,5% kart z Shopera (5 z 27). PrestaShop miał 62,7% (51 kart), WooCommerce 68,8% (32). Przy tak małych próbach nie oceniamy jakości platform, bo wynik zależy od szablonu sklepu.
> *Autor: Mateusz Nowotka, 29 grudnia 2026*

---

Właściciel sklepu pyta: czy moja platforma daje AI dane o produktach sama z siebie? Nasze dane pokazują różnice. Pokazują też, czemu nie wolno z nich zrobić rankingu platform.

Dane pochodzą z [badania 1000 polskich sklepów](/blog/czy-chatgpt-widzi-polskie-sklepy-badanie). Każdy wiersz ma liczbę kart (N).

---

## Czy platforma sklepu podaje AI dane produktu? {#tabela}

W próbie bywa różnie. Udział kart z danym polem w JSON-LD zależy od platformy, ale liczebności są małe.

| Platforma | Karty (N) | Product | Cena | GTIN |
|---|---:|---:|---:|---:|
| PrestaShop | 51 | 62,7% | 60,8% | 37,3% |
| Platforma nieznana | 41 | 39,0% | 36,6% | 19,5% |
| WooCommerce | 32 | 68,8% | 65,6% | 18,8% |
| IdoSell | 27 | 74,1% | 74,1% | 7,4% |
| Shoper | 27 | 18,5% | 18,5% | 3,7% |
| Shopify | 8 | 75,0% | 75,0% | 50,0% |
| Magento | 6 | 66,7% | 50,0% | 50,0% |
| Pozostałe (SOTE, RedCart, Sellingo, AptusShop, ClickShop, WordPress bez WooCommerce) | 1–3 każda | nie czytać | nie czytać | nie czytać |

Wiersze z N poniżej 10 (Shopify, Magento i pozostałe) pokazujemy dla kompletności. Odsetek z 6 czy 8 kart nic nie znaczy.

---

## Dlaczego nie oceniamy platform? {#dlaczego}

Z trzech powodów. Każdy wystarcza osobno.

1. **Mała próba.** Jedna karta to 3,7 punktu procentowego przy N = 27. Różnica 74,1% do 18,5% to 20 do 5 sklepów.
2. **To nie jest platforma, tylko konkretny sklep.** Sklep wybiera szablon, wtyczki i ustawienia. Ten sam silnik może dawać różne wyniki.
3. **Nie wiemy, jak zapisano dane.** Raport nie rozstrzyga, czy tabela liczy tylko JSON-LD, czy też starszy format. Sklep z danymi w starszym formacie mógłby wyglądać tu na gorszy.
<!-- BRAK (autor): potwierdzić, czy tabela platform liczy mikrodane. -->

Dlatego nie piszemy „Shoper jest zły” ani „IdoSell jest lepszy”. Nie ma na to podstaw w tych danych.

---

## Co może tłumaczyć różnice? {#hipotezy}

To są hipotezy, nie wnioski. Badanie ich nie sprawdzało.

- **Szablon sklepu.** Starsze szablony mogą zapisywać dane w starszym formacie.
- **Wtyczki i ustawienia.** Niektóre sklepy włączają zapis danych produktu, inne nie.
- **Rozpoznanie platformy.** U 41 kart nie ustaliliśmy platformy, więc wiersz „nieznana” miesza różne systemy.

Żeby to sprawdzić, trzeba badania z większą próbą na platformę i danymi o szablonie.

---

## Jak sprawdzić własny sklep? {#test}

Nie pytaj, jaką masz platformę. Sprawdź swoją kartę produktu.

1. Wybierz jeden bestseller.
2. Poproś osobę od sklepu o pokazanie opisu produktu w kodzie strony.
3. Sprawdź sześć pól z [checklisty karty produktu](/blog/checklista-karty-produktu-pod-ai).

Wskazówki dla konkretnych platform: [Sklep na IdoSell w ChatGPT](/blog/sklep-idosell-w-chatgpt), [Sklep na Shoperze w ChatGPT](/blog/sklep-shoper-w-chatgpt), [Sklep na PrestaShop w ChatGPT](/blog/sklep-prestashop-w-chatgpt), [Sklep WooCommerce w ChatGPT](/blog/sklep-woocommerce-w-chatgpt).

---

## Czego to badanie nie mówi? {#ograniczenia}

- **Małe N.** Po 27 kart na IdoSell i Shoper, 51 na PrestaShop, 32 na WooCommerce.
- **Jedna karta na sklep.** To nie jest cały sklep.
- **Jedna data.** Pomiar z 29 grudnia 2026.
- **Rozpoznanie platformy.** U 41 kart go nie ustalono. Zgodność automatu z przeglądarką raport podaje dla Olsztyna, nie dla sklepów.
- **Przyczyny.** Badanie nie wyjaśnia, skąd różnice.

---

## Najczęściej zadawane pytania {#faq}

**Która platforma sklepowa jest najlepsza dla AI?**
Tego nie da się wywnioskować z tego badania. Próby są małe (po 27 kart na IdoSell i Shoper), a wynik zależy od szablonu sklepu.

**Ile kart z IdoSell miało dane produktu w JSON-LD?**
74,1%, czyli 20 z 27 kart.

**Ile kart z Shopera miało dane produktu w JSON-LD?**
18,5%, czyli 5 z 27 kart. To nie jest ocena platformy: może zależeć od szablonu albo od formatu zapisu danych.

**Czy mam zmienić platformę, żeby AI mnie polecało?**
Nie na podstawie tego badania. Najpierw sprawdź kartę produktu i ustawienia obecnego sklepu.

---

## Źródła {#zrodla}

1. BoostNow, Mateusz Nowotka (29 grudnia 2026). *Badanie 1000 polskich sklepów: dostęp robotów AI i dane produktu.* Raport liczbowy autora badania, N = 202 karty, pomiar z 29.12.2026.

---

## Sprawdzimy dane produktu w Twoim sklepie

Sprawdzimy kilka kart i pokażemy, co poprawić niezależnie od platformy. Audyt jest bezpłatny, potem pracujemy od 800 zł netto miesięcznie.

**[Bezpłatny audyt sklepu pod ChatGPT i AI →](/audyt-ai-dla-sklepu)**

---

*Powiązane:*
*[Badanie 1000 polskich sklepów: czy ChatGPT je widzi? →](/blog/czy-chatgpt-widzi-polskie-sklepy-badanie)*
*[Co robot AI widzi na karcie produktu →](/blog/co-robot-ai-widzi-na-karcie-produktu)*
*[Przygotowanie sklepu na agentów AI →](/blog/przygotowanie-sklepu-na-agentow-ai)*
