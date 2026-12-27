Ilu klientów przysłał Ci ChatGPT? Google Analytics pokaże to w minutę.

**Spis treści:**
- [Gdzie w Google Analytics jest ruch z ChatGPT?](#gdzie)
- [Jak to sprawdzić krok po kroku?](#kroki)
- [Czego ten kanał nie pokazuje?](#czego-nie)
- [Jak czytać wynik?](#wynik)
- [Ile ruchu z AI to norma?](#norma)
- [Najczęściej zadawane pytania](#faq)
- [Źródła](#zrodla)

---

> **Krótka odpowiedź**
> Google Analytics 4 ma osobny kanał „Asystent AI”. Trafiają do niego wizyty ze źródeł takich jak ChatGPT, Gemini, Copilot, Deepseek czy Grok. Znajdziesz go w raporcie pozyskiwania ruchu, w domyślnej grupie kanałów. Kanał nie obejmuje kliknięć z przeglądów od AI i Trybu AI w Google. Te sprawdzisz w Google Search Console.
> *Aktualizacja: 27 grudnia 2026*

---

Klient zapytał ChatGPT, gdzie kupić produkt, i trafił do Twojego sklepu. Do niedawna trudno było to w ogóle zobaczyć.

Teraz Google Analytics pokazuje takie wizyty osobno. Wystarczy wiedzieć, gdzie kliknąć.

---

## Gdzie w Google Analytics jest ruch z ChatGPT? {#gdzie}

Google Analytics dzieli wizyty na kanały, na przykład wyszukiwanie, reklamy czy e-mail. Według pomocy Google jednym z domyślnych kanałów jest „Asystent AI”.

Według Google tym kanałem przychodzą wizyty ze źródeł takich jak ChatGPT, Gemini, Deepseek, Copilot czy Grok.

Nie musisz nic ustawiać. Gdy wizyta przychodzi z asystenta AI z listy Google, Analytics sam przypisuje ją do tego kanału.

---

## Jak to sprawdzić krok po kroku? {#kroki}

1. Zaloguj się do Google Analytics i wybierz usługę swojego sklepu.
2. Otwórz **Raporty**, potem **Pozyskiwanie** i **Pozyskiwanie ruchu**.
3. Sprawdź, czy tabela jest pogrupowana według domyślnej grupy kanałów sesji.
4. Znajdź wiersz **Asystent AI**. To wizyty z ChatGPT i innych asystentów.
5. Żeby zobaczyć, który asystent przysłał klientów, zmień wymiar na **źródło sesji**.

Ustaw zakres dat na ostatnie 90 dni. Krótszy okres w małym sklepie może dać zbyt mało wizyt, żeby coś z nich wyczytać.

---

## Czego ten kanał nie pokazuje? {#czego-nie}

Google pisze wprost, że kanał „Asystent AI” nie obejmuje przeglądów od AI i Trybu AI w Google.

Kliknięć z odpowiedzi AI w wyszukiwarce Google nie znajdziesz więc w tym kanale. Jak je sprawdzić, opisujemy w artykule [Czy Google AI przysyła Ci klientów?](/blog/search-console-raport-ai).

Analytics nie pokaże też, ile razy ChatGPT wspomniał Twój sklep bez kliknięcia. Takie dane OpenAI pokazuje w panelu Business Hub dla firm, które przejęły swój profil w ChatGPT. Piszemy o tym w artykule [ChatGPT poleca Twój produkt u innego sprzedawcy?](/blog/chatgpt-poleca-produkt-u-innego-sprzedawcy).

---

## Jak czytać wynik? {#wynik}

**Kanał „Asystent AI” jest pusty albo prawie pusty.** AI może nie polecać Twojego sklepu. Sprawdź to testem z artykułu [ChatGPT poleca konkurencję?](/blog/chatgpt-poleca-konkurencje).

**Wizyty są, ale bez zakupów.** Zobacz, na które strony trafiają ci klienci. Często to wpisy na blogu, a nie produkty.

**Wizyty rosną z miesiąca na miesiąc.** Zapisz, które strony ściągają ruch z AI, i rozwijaj podobne treści.

Porównuj zawsze te same okresy, na przykład miesiąc do miesiąca. Pojedynczy dzień nic nie mówi.

---

## Ile ruchu z AI to norma? {#norma}

SE Ranking zbadał 101 574 strony z podłączoną analityką. Dane obejmują okres od stycznia 2025 do listopada 2026.

W listopadzie 2026 AI dawało średnio 1,18% wizyt, czyli około jednej na 85. Rok wcześniej było to 0,32%. ChatGPT dawał 95,66% wizyt z AI.

**Wynik:** około 1% wizyt z kanału „Asystent AI” to typowy poziom.

Pamiętaj o ograniczeniach. To średnia ze świata, nie z Polski, a wizyty to jeszcze nie sprzedaż. Czy warto za to płacić, opisujemy w artykule [Czy agentic commerce się opłaca?](/blog/agentic-commerce-czy-warto)

---

## Najczęściej zadawane pytania {#faq}

**Jak sprawdzić ruch z ChatGPT w Google Analytics?**
Otwórz raport pozyskiwania ruchu i znajdź kanał „Asystent AI” w domyślnej grupie kanałów. Żeby zobaczyć sam ChatGPT, zmień wymiar na źródło sesji.

**Czy trzeba coś ustawiać, żeby widzieć ruch z ChatGPT?**
Nie. Według pomocy Google kanał „Asystent AI” jest jednym z domyślnych kanałów. Analytics przypisuje do niego wizyty z asystentów AI z listy Google.

**Czy ruch z przeglądów od AI w Google też jest w kanale „Asystent AI”?**
Nie. Google pisze, że ten kanał nie obejmuje przeglądów od AI i Trybu AI w Google. Te kliknięcia sprawdzisz w Google Search Console.

**Jakie asystenty AI obejmuje ten kanał?**
Google wymienia jako przykłady ChatGPT, Gemini, Deepseek, Copilot i Grok.

**Mój sklep nie ma ruchu z ChatGPT. Co zrobić?**
Sprawdź, czy ChatGPT w ogóle poleca Twój sklep. Zadaj mu pytania, które zadają Twoi klienci, i zapisz, kogo poleca.

---

## Źródła {#zrodla}

1. Pomoc Google Analytics. *Domyślna grupa kanałów* (sprawdzone 6 grudnia 2026). https://support.google.com/analytics/answer/9756891?hl=pl
2. OpenAI. *Introducing Businesses in ChatGPT* (10 listopada 2026, aktualizacja 19 listopada 2026). https://openai.com/index/introducing-businesses-chatgpt/
3. SE Ranking (22 grudnia 2026). *Web traffic from AI platforms hits an all-time high.* https://seranking.com/blog/ai-traffic-research-study/ (liczby z notatki z odczytu z 28 grudnia 2026).

---

## Sprawdzimy, czy AI przysyła Ci klientów

Sprawdzimy Twój sklep w ChatGPT, Gemini, Perplexity i Google oraz ruch z AI w Twoim Google Analytics. Pokażemy, co poprawić najpierw. Audyt jest bezpłatny, potem pracujemy od 800 zł netto miesięcznie.

**[Bezpłatny audyt sklepu pod ChatGPT i AI →](/audyt-ai-dla-sklepu)** · Masz firmę bez sklepu? **[Bezpłatny audyt firmy →](/pozycjonowanie-geo#formularz)**

---

*Powiązane:*
*[Czy Google AI przysyła Ci klientów? →](/blog/search-console-raport-ai)*
*[ChatGPT poleca konkurencję? →](/blog/chatgpt-poleca-konkurencje)*
*[Zakupy w ChatGPT: 6 zmian dla Twojego sklepu →](/blog/zakupy-w-chatgpt)*
