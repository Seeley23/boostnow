Pusty kod GTIN potrafi zablokować produkt. Nie zawsze, a naprawa bywa prosta.

**Spis treści**
- [Czym jest GTIN i po co Google go chce?](#co)
- [Czy zawsze trzeba podać GTIN?](#kiedy)
- [Co zrobić, gdy produkt nie ma GTIN?](#kroki)
- [Czego nie robić?](#bledy)
- [Czego nie wiemy?](#nie)
- [Najczęściej zadawane pytania](#faq)
- [Źródła](#zrodla)

---

> **Krótka odpowiedź**
> GTIN to numer spod kodu kreskowego produktu. Według pomocy Google produkty wysłane bez niego lub z błędnym mogą mieć ograniczoną widoczność. Nie każdy produkt ma jednak GTIN, na przykład własna marka sklepu: wtedy podaj markę i numer producenta (MPN). Jeśli numer istnieje, poproś o niego producenta. Nigdy go nie wymyślaj.
> *Aktualizacja: 28 grudnia 2026*

---

Wyobraź sobie sklep z setkami produktów. Po wgraniu feedu w Merchant Center część z nich ma ostrzeżenie o braku identyfikatora.

Co wpisać w pustą kolumnę? Odpowiedź zależy od produktu.

---

## Czym jest GTIN i po co Google go chce? {#co}

GTIN to unikalny, międzynarodowy numer produktu. Znajdziesz go przy kodzie kreskowym na opakowaniu. W Europie to zwykle 13 cyfr (EAN).

Google wyjaśnia, że produkty bez unikalnego identyfikatora trudno zaklasyfikować. Mogą też nie kwalifikować się do części programów Google Shopping.

**Wynik:** GTIN pomaga Google rozpoznać, jaki to produkt. Bez niego Twoja oferta ma mniejsze szanse na pełną widoczność.

---

## Czy zawsze trzeba podać GTIN? {#kiedy}

Nie. Google pisze wprost, że część produktów nie ma numeru GTIN, więc nie trzeba go wysyłać. Dotyczy to na przykład produktów pod własną marką sklepu.

| Sytuacja | Co zrobić |
|---|---|
| Producent nadał GTIN | Podaj GTIN (najlepiej razem z MPN) |
| Własna marka sklepu, brak GTIN | Podaj markę i MPN |
| Wyrób na zamówienie, rękodzieło | Oznacz, że produkt nie ma identyfikatora (`identifier_exists`: `no`) |

**Wynik:** brak GTIN to błąd tylko wtedy, gdy produkt ma numer od producenta, a Ty go nie podałeś.

---

## Co zrobić, gdy produkt nie ma GTIN? {#kroki}

1. **Sprawdź opakowanie.** Numer jest przy kodzie kreskowym. Każdy wariant (rozmiar, kolor) ma własny GTIN.
2. **Zapytaj producenta lub hurtownię.** Google radzi poprosić producenta o numer. Jeśli dostajesz go od osoby trzeciej, sprawdź, czy jest wiarygodny.
3. **Uzupełnij markę i MPN.** Dla produktów bez GTIN to podstawa.
4. **Oznacz produkty bez identyfikatorów.** Wartość `no` ustaw tylko wtedy, gdy masz pewność, że produkt nie ma żadnego identyfikatora. W przeciwnym razie Google pokaże ostrzeżenie.

Jak zestawić całą konfigurację, opisujemy w artykule [Konfiguracja Google Merchant Center](/blog/google-merchant-center-konfiguracja). Inne przyczyny odrzuceń znajdziesz w tekście [Odrzucone produkty w Merchant Center](/blog/odrzucone-produkty-merchant-center).

Wolisz, żebyśmy sprawdzili feed za Ciebie? **[Bezpłatny audyt →](/audyt-ai-dla-sklepu)** Potem pracujemy od 800 zł netto miesięcznie, bez długich umów.

---

## Czego nie robić? {#bledy}

- **Nie wymyślaj numeru.** Google: „Nie zgaduj ani nie wymyślaj wartości”. Jeśli nie masz pewności, nie wysyłaj numeru.
- **Nie ustawiaj `no` na produktach z GTIN.** Takie produkty dostaną ostrzeżenie.
- **Nie dawaj jednego numeru różnym produktom.** Każdy produkt i wariant ma własny GTIN.
- **Nie pomijaj numeru, gdy producent go nadał.** Produkt może zostać odrzucony.

**Wynik:** uczciwe puste pole jest lepsze niż zmyślony numer.

---

## Czego nie wiemy? {#nie}

- O ile dokładnie brak GTIN obniża widoczność. Google mówi o „ograniczonej widoczności”, ale nie podaje liczb.
- Jak to wpływa na polecenia w czatach AI. Nie znaleźliśmy otwartych danych na ten temat.

Nikt nie może zagwarantować, że po uzupełnieniu GTIN produkt będzie wyżej.

---

## Najczęściej zadawane pytania {#faq}

**Co to jest GTIN?**
To unikalny, międzynarodowy numer produktu, zwykle widoczny przy kodzie kreskowym. W Europie ma najczęściej 13 cyfr (EAN).

**Czy mogę wystawić produkty w Merchant Center bez GTIN?**
Tak, jeśli produkt nie ma numeru nadanego przez producenta. Podaj wtedy markę i MPN.

**Skąd wziąć GTIN?**
Z kodu kreskowego na opakowaniu lub od producenta. Google radzi poprosić producenta o numer.

**Czy mogę wymyślić GTIN?**
Nie. Google wprost zaleca nie zgadywać ani nie wymyślać wartości.

**Ile kosztuje sprawdzenie feedu produktowego?**
Zaczynamy od bezpłatnego audytu. Potem pracujemy od 800 zł netto miesięcznie, bez długich umów.

---

## Źródła {#zrodla}

1. Google. *Znajdowanie numeru GTIN*. Pomoc Google Merchant Center. https://support.google.com/merchants/answer/6219078?hl=pl (otwarte 28 grudnia 2026).
2. Google. *GTIN [gtin]*. Pomoc Google Merchant Center. https://support.google.com/merchants/answer/6324461?hl=pl (otwarte 28 grudnia 2026).
3. Google. *Z identyfikatorem [identifier_exists]*. Pomoc Google Merchant Center. https://support.google.com/merchants/answer/6324478?hl=pl (otwarte 28 grudnia 2026).

---

## Sprawdzimy feed Twojego sklepu

Sprawdzimy, które produkty mają braki w danych i co poprawić najpierw. Audyt jest bezpłatny, potem pracujemy od 800 zł netto miesięcznie.

**[Bezpłatny audyt sklepu pod ChatGPT i AI →](/audyt-ai-dla-sklepu)** · Masz firmę bez sklepu? **[Bezpłatny audyt firmy →](/pozycjonowanie-geo#formularz)**

---

*Powiązane:*
*[Konfiguracja Google Merchant Center: 7 kroków →](/blog/google-merchant-center-konfiguracja)*
*[Odrzucone produkty w Merchant Center →](/blog/odrzucone-produkty-merchant-center)*
*[IdoSell i Google Merchant Center →](/blog/idosell-google-merchant-center)*
