Agent AI nie ogląda Twojego sklepu. Czyta go warstwa po warstwie.

**Spis treści**
- [Czy agenci zakupowi AI kupują już w polskich sklepach?](#polska)
- [Jakie 5 warstw sklepu czyta agent AI?](#warstwy)
- [1. Czy lista produktów jest kompletna i zgodna ze stroną?](#feed)
- [2. Czy opis produktu jest zapisany w kodzie strony?](#kod)
- [3. Czy roboty AI wchodzą do sklepu?](#roboty)
- [4. Czy sklep wygląda na wiarygodny?](#zaufanie)
- [5. Czym są protokoły ACP, UCP i AP2 i czy trzeba je wdrażać?](#protokoly)
- [Co zrobisz sam, a co zlecisz?](#kto)
- [Czego dziś nie wiemy?](#nie)
- [Najczęściej zadawane pytania](#faq)
- [Źródła](#zrodla)

---

> **Krótka odpowiedź**
> Agent zakupowy AI to program, który szuka, porównuje i poleca produkty za klienta. Przygotujesz sklep w pięciu krokach: kompletna lista produktów, opis produktu w kodzie strony, otwarte drzwi dla robotów AI, widoczna wiarygodność i dopiero na końcu protokoły. W otwartych dziś dokumentach OpenAI i Google nie ma Polski, więc protokoły mogą poczekać.
> *Aktualizacja: grudzień 2026*

---

Wyobraź sobie sklep rowerowy w Olsztynie (przykład wymyślony, dla ilustracji). Klient pyta czat AI o rower gravel do 5000 zł. Czat nie otwiera pięciu sklepów po kolei. Porównuje dane, które z nich odczyta.

Sklep, którego dane są niekompletne albo sprzeczne, odpada na starcie. Właściciel tego nie widzi, bo na stronie wszystko wygląda dobrze. Pięć warstw poniżej pokazuje, gdzie dane się rozjeżdżają.

<!-- BRAK (autor): 1–2 zdania w pierwszej osobie z datą: jaki test na własnym lub klienckim sklepie pokazał rozjazd między stroną a listą produktów (zrzut ekranu z datą). Bez faktu nie piszemy anegdoty. -->

---

## Czy agenci zakupowi AI kupują już w polskich sklepach? {#polska}

Na razie prawie nie. Dokumenty OpenAI i Google, które otworzyliśmy 28 grudnia 2026, nie wymieniają Polski wśród krajów, gdzie klient kupuje w czacie AI.

Co mówią źródła:

- **OpenAI.** Specyfikacja listy produktów dla ChatGPT „obecnie dotyczy USA”, a wspólny format zawiera USA, Kanadę i Meksyk. Kolejne rynki wymagają potwierdzenia przez OpenAI. Wpis o zakupach w ChatGPT z 29 września 2025 wymienia tylko USA.
- **Google.** Pomoc Merchant Center opisuje płatność w czacie AI dla Australii, Kanady i USA. Działa tylko dla wybranych sprzedawców we wcześniejszym dostępie. Google zapowiedział 11 stycznia 2026 rozszerzenie usługi na świat w kolejnych miesiącach.

Co mówią badania o zachowaniu klientów:

| Badanie | Wynik | Ograniczenia |
|---|---|---|
| SE Ranking, 22.12.2026, 101 574 stron, 250 krajów | AI przysłało 1,18% wszystkich wizyt w listopadzie 2026, czyli ok. 1 na 85 | Strony klientów jednego narzędzia, bez danych o sprzedaży, wynik może nie pasować do każdej branży |
| Minds&Roses na zlecenie dużej platformy handlowej, kwiecień 2026, N = 2000 | 33% kupujących online użyło AI przy zakupach. Po poleceniu AI zakup kończy się: na platformie 53%, w sklepie stacjonarnym 19%, w aplikacji AI 13% | Zleceniodawca ma interes handlowy, ankieta deklaratywna, polski panel online |

Z tych danych wynika jedno. AI doradza już dziś, ale klient w Polsce zwykle kończy zakup poza czatem. Dlatego liczy się, czy AI poleci Twój sklep i czy zakup u Ciebie przebiegnie gładko.

---

## Jakie 5 warstw sklepu czyta agent AI? {#warstwy}

Agent czyta pięć warstw: listę produktów, opis w kodzie strony, dostęp robotów, sygnały wiarygodności i protokoły zakupu.

| # | Warstwa | Co robisz | Dlaczego |
|---|---|---|---|
| 1 | Lista produktów (feed) | Uzupełniasz dane i zgrywasz je ze stroną | Z niej AI bierze cenę i dostępność |
| 2 | Opis w kodzie strony | Sprawdzasz, czy cena i dostępność są też w kodzie | Strona i lista mówią to samo |
| 3 | Dostęp robotów | Sprawdzasz blokady robotów AI | Zablokowany robot nie odczyta sklepu |
| 4 | Wiarygodność | Pokazujesz zwroty, dostawę, dane firmy, opinie | Klient i AI muszą Ci zaufać |
| 5 | Protokoły | Czekasz lub włączasz to, co oferuje platforma | Dotyczy dziś głównie USA |

Kolejność ma znaczenie. Warstwy 1–4 pomagają także w zwykłym Google. Warstwa 5 to dodatek na później.

---

## 1. Czy lista produktów jest kompletna i zgodna ze stroną? {#feed}

Lista produktów (feed) działa, gdy każdy produkt ma komplet danych i zgadza się ze stroną.

Google wymaga w specyfikacji: identyfikatora, tytułu (do 150 znaków), opisu (do 5000), linku, zdjęcia, dostępności i ceny z walutą. Dla większości nowych produktów wymaga też marki.

Numer GTIN podajesz, gdy go masz. Google pisze wprost, żeby go nie zgadywać ani nie wymyślać.

Dwie reguły z tej strony pomocy mają znaczenie dla sprzedaży:

- cena i dostępność muszą zgadzać się ze stroną produktu i z koszykiem;
- zdjęcie ma mieć co najmniej 500 × 500 pikseli, a Google zaczyna to egzekwować od 31 stycznia 2027.

OpenAI opisuje podobny zestaw. Lista dla ChatGPT wymaga dziewięciu pól: identyfikatora, tytułu, opisu, linku, marki, nazwy sprzedawcy, zdjęcia, dostępności i ceny. Dodatkowo wymaga kraju docelowego.

**Pierwszy krok na dziś:** wybierz 10 najlepiej sprzedających się produktów. Porównaj cenę i dostępność na stronie, w koszyku i na liście.

Jak założyć konto i listę, opisujemy w artykule [Merchant Center: konfiguracja krok po kroku](/blog/google-merchant-center-konfiguracja). Przyczyny odrzuceń są w tekście [odrzucone produkty w Merchant Center](/blog/odrzucone-produkty-merchant-center).

---

## 2. Czy opis produktu jest zapisany w kodzie strony? {#kod}

Tak, warto go mieć, bo Google łączy dane ze strony i z listy produktów. Opis produktu w kodzie strony (dane strukturalne, schema Product) to ukryty dla klienta zapis nazwy, ceny i dostępności.

Google pisze w dokumentacji danych produktu, że dane strukturalne razem z listą w Merchant Center zwiększają szansę na kwalifikację. Dodaje, że część funkcji łączy oba źródła. Fragment z ceną może pochodzić z listy, gdy kod strony jej nie zawiera.

Wynik dla sklepu: gdy cena w kodzie i na liście się różnią, Google musi wybierać. Nie wiemy, jak wybierze. Dlatego daj mu jedną wersję.

Wiele platform sklepowych dodaje taki zapis automatycznie. Zapytaj osobę od sklepu, czy jest włączony i czy cena w nim jest aktualna.

---

## 3. Czy roboty AI wchodzą do sklepu? {#roboty}

Nie zawsze. Sklep może blokować roboty AI przez plik robots.txt, zaporę albo ustawienia hostingu, a właściciel o tym nie wie.

OpenAI opisuje trzy roboty i każdy robi co innego:

| Robot | Do czego służy | Co z blokadą |
|---|---|---|
| OAI-SearchBot | Pokazuje strony w wyszukiwaniu ChatGPT | Strona nie trafia do odpowiedzi ChatGPT. Zmiana w robots.txt działa po ok. 24 godzinach |
| GPTBot | Zbiera treści, które mogą służyć do trenowania modeli | Blokada oznacza „nie trenujcie na mojej stronie”. Nie wpływa na wyszukiwanie |
| ChatGPT-User | Odwiedza stronę, gdy użytkownik o to poprosi | Zasady robots.txt mogą nie obowiązywać, bo działa na prośbę człowieka |

Z tej tabeli wynika ważna decyzja. Możesz zablokować GPTBot, jeśli nie chcesz oddawać treści do trenowania, i dalej być w wyszukiwaniu ChatGPT. Blokada OAI-SearchBot zabiera Cię z odpowiedzi.

Dla agentów, które działają w przeglądarce w chmurze, OpenAI zaleca dodać profil agenta ChatGPT do listy dozwolonych w zaporze. Żądania mają nagłówek podpisu z adresem chatgpt.com.

**Co zrobić:** poproś osobę od sklepu o trzy rzeczy.

1. Odczyt pliku robots.txt.
2. Sprawdzenie, czy zapora nie zwraca kodu 403 dla robotów OpenAI.
3. Porównanie adresów robota ze stroną OpenAI.

Objawy blokady opisujemy w tekście [ChatGPT nie widzi mojego sklepu](/blog/chatgpt-nie-widzi-sklepu).

---

## 4. Czy sklep wygląda na wiarygodny? {#zaufanie}

Tak, jeśli klient i robot znajdą w sklepie zwroty, dostawę, dane firmy i opinie w jednym, łatwym do znalezienia miejscu.

Lista produktów nie opisze zwrotów, dostawy, danych firmy i opinii. Dopisz je na stronie. Sprawdza je też człowiek przed zakupem.

Nie kupuj opinii. UOKiK w komunikacie z 5 listopada 2026 podał, że kary za fałszywe opinie przekroczyły łącznie 220 tys. zł (decyzje nieprawomocne). O zbieraniu opinii zgodnie z zasadami: [opinie klientów a polecenia ChatGPT](/blog/opinie-klientow-a-polecenia-chatgpt).

---

## 5. Czym są protokoły ACP, UCP i AP2 i czy trzeba je wdrażać? {#protokoly}

Protokół to wspólny język, w którym agent AI rozmawia ze sklepem. Dla polskiego sklepu to dziś warstwa na przyszłość, nie zadanie na ten tydzień.

| Protokół | Kto | Do czego | Stan dla Polski |
|---|---|---|---|
| ACP (Agentic Commerce Protocol) | OpenAI razem ze Stripe, 29.09.2025 | Wymiana danych o produktach i zamówieniu z ChatGPT | W dokumentach OpenAI nie ma Polski |
| UCP (Universal Commerce Protocol) | Google z Shopify, Etsy, Wayfair, Target i Walmart, 11.01.2026 | Zakup w czacie AI Google i w Gemini | Pomoc Google: Australia, Kanada, USA, wybrani sprzedawcy |
| AP2 (Agent Payments Protocol) | Google, wprowadzony w 2025 | Bezpieczne płatności inicjowane przez agentów | UCP jest z nim zgodny. Poza tym nie sprawdziliśmy szczegółów |

Jedna zmiana jest ważna dla sklepów. 24 marca 2026 OpenAI napisało, że pierwsza wersja płatności w czacie miała za mało elastyczności.

Sklepy mogą teraz używać własnego koszyka. Listy produktów trafiają do ChatGPT przez ACP, na przykład przez Stripe albo Salesforce. Dane sklepów Shopify trafiają tam automatycznie.

Co z tego wynika dla Ciebie: protokoły wdraża zwykle platforma sklepu albo operator płatności, a nie Ty. W UCP sprzedawca zostaje zarejestrowanym sprzedawcą i trzyma dane klientów. Szczegóły: [UCP w Polsce](/blog/ucp-google-sklep-w-polsce) i [płatność w czacie AI](/blog/agentic-checkout).

---

## Co zrobisz sam, a co zlecisz? {#kto}

Warstwy 1, 2 i 4 zrobisz w większości sam. Warstwa 3 wymaga osoby od sklepu. Warstwa 5 zwykle czeka na platformę.

| Warstwa | Zrobisz sam | Lepiej zlecić |
|---|---|---|
| Lista produktów | porównanie 10 produktów, uzupełnienie opisów | konfiguracja i naprawa listy dla całego katalogu |
| Opis w kodzie strony | pytanie do osoby od sklepu | sprawdzenie i poprawka kodu |
| Dostęp robotów | nie | odczyt robots.txt, zapory i logów |
| Wiarygodność | teksty zwrotów, dostawy, prośby o opinie | – |
| Protokoły | obserwacja komunikatów platformy | wdrożenie, gdy będzie dostępne |
| Stała praca nad widocznością w Google i czatach AI | – | od 800 zł netto miesięcznie |

---

## Czego dziś nie wiemy? {#nie}

Nie wiemy trzech rzeczy i nie będziemy udawać, że jest inaczej.

- **Kiedy zakupy w czacie dotrą do Polski.** Żaden z otwartych dokumentów nie podaje terminu dla Polski.
- **Ile sprzedaży da AI polskiemu sklepowi.** SE Ranking mierzy wizyty, nie sprzedaż. Badanie ankietowe mierzy deklaracje.
- **Jak dokładnie agent wybiera sklep.** Platformy nie publikują reguł rankingu. Kolejność warstw wynika z wymagań ich dokumentacji, nie z gwarancji polecenia.

Dlatego nie obiecujemy miejsca w odpowiedziach AI. Obiecujemy porządek w danych, który pomaga także w zwykłym Google.

---

## Najczęściej zadawane pytania {#faq}

**Czy mój sklep musi być dziś gotowy na agentów zakupowych AI?**
Nie musi. W otwartych dokumentach OpenAI i Google nie ma Polski wśród krajów z zakupem w czacie. Warstwy 1–4 poprawiają jednak widoczność w zwykłym Google i w poleceniach AI.

**Od czego zacząć przygotowanie sklepu?**
Od porównania 10 najlepiej sprzedających się produktów. Cena i dostępność mają być takie same na stronie, w koszyku i na liście produktów.

**Czy blokada GPTBot wyrzuci mój sklep z ChatGPT?**
Nie. Według OpenAI GPTBot służy do trenowania modeli, a OAI-SearchBot do wyszukiwania. Każdy ustawia się osobno.

**Czy muszę wdrażać ACP albo UCP?**
Nie dziś. To protokoły, które wdraża zwykle platforma sklepu lub operator płatności. Obserwuj komunikaty swojej platformy.

**Ile kosztuje przygotowanie sklepu na zakupy przez AI?**
Zaczynamy od bezpłatnego audytu. Potem pracujemy od 800 zł netto miesięcznie, bez długich umów. Nie gwarantujemy polecenia przez ChatGPT.

---

## Źródła {#zrodla}

1. OpenAI (29 września 2025). *Buy it in ChatGPT: Instant Checkout and the Agentic Commerce Protocol.* https://openai.com/index/buy-it-in-chatgpt/ (otwarte 28 grudnia 2026).
2. OpenAI (24 marca 2026). *Powering Product Discovery in ChatGPT.* https://openai.com/index/powering-product-discovery-in-chatgpt/ (otwarte 28 grudnia 2026).
3. OpenAI. *Commerce docs: product feed schema i dostęp przeglądarki w chmurze.* https://developers.openai.com/commerce (otwarte 28 grudnia 2026).
4. OpenAI. *Crawlers (OAI-SearchBot, GPTBot, ChatGPT-User).* https://developers.openai.com/api/docs/bots (otwarte 28 grudnia 2026).
5. Google (11 stycznia 2026). *New tech and tools for retailers to succeed in an agentic shopping era.* https://blog.google/products/ads-commerce/agentic-commerce-ai-tools-protocol-retailers-platforms/ (otwarte 28 grudnia 2026).
6. Google Merchant Center Pomoc. *O protokole UCP i płatności obsługiwanej przez UCP.* https://support.google.com/merchants/answer/16837055?hl=pl (otwarte 28 grudnia 2026).
7. Google Merchant Center Pomoc. *Specyfikacja danych produktów.* https://support.google.com/merchants/answer/7052112?hl=pl (otwarte 28 grudnia 2026).
8. Google for Developers. *Dane strukturalne Product.* https://developers.google.com/search/docs/appearance/structured-data/product (otwarte 28 grudnia 2026).
9. SE Ranking (22 grudnia 2026). *Web traffic from AI platforms hits an all-time high.* https://seranking.com/blog/ai-traffic-research-study/ (otwarte 28 grudnia 2026).
10. Allegro (23 listopada 2026). *AI doradza, marketplace’y sprzedają* (komunikat o badaniu Minds&Roses, kwiecień 2026, N = 2000). https://media.allegro.pl/478795-ai-doradza-marketplacey-sprzedaja-juz-co-trzeci-badany-konsument-online-korzysta-ze-sztucznej-inteligencji (otwarte 28 grudnia 2026).

---

## Sprawdzimy, czy agenci AI czytają Twój sklep

Sprawdzimy listę produktów, opis w kodzie, blokady robotów i odpowiedzi ChatGPT, Gemini i Google. Pokażemy, co poprawić najpierw. Audyt jest bezpłatny, potem pracujemy od 800 zł netto miesięcznie.

**[Bezpłatny audyt sklepu pod ChatGPT i AI →](/audyt-ai-dla-sklepu)** · Masz firmę bez sklepu? **[Bezpłatny audyt firmy →](/pozycjonowanie-geo#formularz)**

---

*Powiązane:*
*[Sklep gotowy na zakupy przez AI: lista kontrolna →](/blog/przygotowanie-sklepu-na-agentow-ai)*
*[Agentic commerce: gdy AI kupuje za klienta →](/blog/agentic-commerce)*
*[Czy Polacy kupują przez AI? →](/blog/czy-polacy-kupuja-przez-ai)*
