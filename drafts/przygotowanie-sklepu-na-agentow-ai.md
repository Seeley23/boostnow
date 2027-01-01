Agent AI nie ogląda Twojego sklepu. Czyta go warstwa po warstwie.

**Spis treści**
- [Dlaczego AI pomija część sklepów?](#dlaczego)
- [Czy agenci zakupowi AI kupują już w polskich sklepach?](#polska)
- [Czy Twój sklep jest gotowy? 8 pytań TAK/NIE](#lista)
- [Czy lista produktów jest kompletna i zgodna ze stroną?](#feed)
- [Czy opis produktu jest zapisany w kodzie strony?](#kod)
- [Czy roboty AI wchodzą do sklepu?](#roboty)
- [Czym są protokoły ACP, UCP i AP2 i czy trzeba je wdrażać?](#protokoly)
- [Co zrobisz sam, a co zlecisz?](#kto)
- [Jak sprawdzić w ChatGPT, czy poleca Twój sklep?](#test)
- [Czego dziś nie wiemy?](#nie)
- [Najczęściej zadawane pytania](#faq)
- [Źródła](#zrodla)

---

> **Krótka odpowiedź**
> Sklep gotowy na zakupy przez AI ma aktualne ceny i dostępność, opisy z parametrami, jasne zasady zwrotu i dostawy, pełne dane firmy i brak blokad dla robotów. Sprawdzisz to sam w 20 minut, odpowiadając TAK albo NIE na 8 pytań. Protokoły zakupu (ACP, UCP) mogą poczekać: w otwartych dziś dokumentach OpenAI i Google nie ma Polski.
> *Aktualizacja: grudzień 2026*

---

Wyobraź sobie sklep rowerowy w Olsztynie (przykład wymyślony, dla ilustracji). Klient pyta czat AI o rower gravel do 5000 zł. Czat nie otwiera pięciu sklepów po kolei. Porównuje dane, które z nich odczyta.

Sklep z niekompletnymi albo sprzecznymi danymi odpada na starcie. Właściciel tego nie widzi, bo na stronie wszystko wygląda dobrze. Dziś sprawdzisz, gdzie dane się rozjeżdżają.

**Sprawdziliśmy to na własnej stronie.** 1 stycznia 2027 plik robots.txt boostnow.pl wpuszczał roboty AI, a serwer odpowiadał trzem z nich kodem 403. Test poszedł z adresu spoza firm, które robią te roboty, więc prawdziwe roboty mogą dostać inną odpowiedź.

---

## Dlaczego AI pomija część sklepów? {#dlaczego}

Czat AI poleca sklepy, z których łatwo odczytać trzy rzeczy: co sprzedajesz, za ile i na jakich zasadach.

Chaotyczny sklep AI pomija albo podaje o nim nieaktualne dane. Lista poniżej nie obiecuje polecenia. Pokazuje, co poprawisz od razu.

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

## Czy Twój sklep jest gotowy? 8 pytań TAK/NIE {#lista}

Zapisuj każde NIE. Na końcu policzysz wynik.

1. **Czy ceny są aktualne?** Cena na stronie produktu ma zgadzać się z ceną w koszyku i na liście produktów ([jak to sprawdzić](#feed)).
2. **Czy widać dostępność?** Klient i robot mają zobaczyć, czy produkt jest na stanie.
3. **Czy każdy produkt ma parametry?** Rozmiar, materiał, zastosowanie, dla kogo. Samo „najlepszy produkt” nic nie mówi.
4. **Czy zasady zwrotu są na stronie?** Termin, koszt i sposób, w jednym miejscu.
5. **Czy zasady dostawy są jasne?** Cena, czas, kraje.
6. **Czy dane firmy są pełne?** Nazwa, adres, e-mail, strona „O nas”.
7. **Czy sklep nie zamyka drzwi robotom?** Ustawienia mogą blokować roboty wyszukiwarek i czatów AI, a Ty tego nie widzisz. Szczegóły są [niżej](#roboty).
8. **Czy klienci wystawiają opinie?** Opinie pomagają AI ocenić, czy sklepowi można zaufać.

**Wynik:** policz TAK. Każde NIE to zadanie. Zacznij od cen i opisów, bo tu zysk jest najszybszy.

Wolisz, żebyśmy sprawdzili sklep za Ciebie? **[Bezpłatny audyt →](/audyt-ai-dla-sklepu)**

---

## Czy lista produktów jest kompletna i zgodna ze stroną? {#feed}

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

## Czy opis produktu jest zapisany w kodzie strony? {#kod}

Tak, warto go mieć, bo Google łączy dane ze strony i z listy produktów. Opis produktu w kodzie strony (dane strukturalne, schema Product) to ukryty dla klienta zapis nazwy, ceny i dostępności.

Google pisze w dokumentacji danych produktu, że dane strukturalne razem z listą w Merchant Center zwiększają szansę na kwalifikację. Dodaje, że część funkcji łączy oba źródła. Fragment z ceną może pochodzić z listy, gdy kod strony jej nie zawiera.

Wynik dla sklepu: gdy cena w kodzie i na liście się różnią, Google musi wybierać. Nie wiemy, jak wybierze. Dlatego daj mu jedną wersję.

Wiele platform sklepowych dodaje taki zapis automatycznie. Zapytaj osobę od sklepu, czy jest włączony i czy cena w nim jest aktualna.

---

## Czy roboty AI wchodzą do sklepu? {#roboty}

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

## Czym są protokoły ACP, UCP i AP2 i czy trzeba je wdrażać? {#protokoly}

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

Większość punktów załatwisz sam w jedno popołudnie.

| Punkt | Zrobisz sam | Lepiej zlecić |
|---|---|---|
| Ceny i dostępność | sprawdzisz sam | poprawki w ustawieniach sklepu |
| Opisy z parametrami | kilka produktów | większa liczba produktów |
| Zwroty i dostawa | tak | – |
| Dane firmy | tak | – |
| Lista produktów (feed) | porównanie 10 produktów, uzupełnienie opisów | konfiguracja i naprawa listy dla całego katalogu |
| Opis produktu w kodzie strony | pytanie do osoby od sklepu | sprawdzenie i poprawka kodu |
| Blokady dla robotów | – | odczyt robots.txt, zapory i logów |
| Protokoły ACP, UCP | obserwacja komunikatów platformy | wdrożenie, gdy będzie dostępne |
| Opinie klientów | prośba do klientów | – |
| Stała praca nad widocznością w Google i czatach AI | – | od 800 zł netto miesięcznie |

---

## Jak sprawdzić w ChatGPT, czy poleca Twój sklep? {#test}

Wpisz pytanie, które zadałby Twój klient. Na przykład: „Poleć sklep, w którym kupię [Twój produkt]”.

Zapisz, czy Twój sklep się pojawił i co o nim napisano. Powtórz test za miesiąc, a zobaczysz, czy poprawki działają.

Czemu ChatGPT może nie widzieć sklepu, opisujemy w artykule [ChatGPT nie widzi mojego sklepu](/blog/chatgpt-nie-widzi-sklepu#test). Zakupy w Perplexity opisujemy w artykule [Perplexity zakupy](/blog/perplexity-zakupy). O podróbkach sklepów piszemy w artykule [ChatGPT poleca fałszywe sklepy](/blog/chatgpt-poleca-falszywe-sklepy). O opiniach klientów piszemy w artykule [Opinie klientów a polecenia ChatGPT](/blog/opinie-klientow-a-polecenia-chatgpt). O wyborze produktów przez Google AI piszemy w artykule [Jak Google AI wybiera produkty](/blog/jak-google-ai-wybiera-produkty). Co sprawdza bezpłatny audyt sklepu, opisujemy w artykule [Audyt sklepu pod AI](/blog/audyt-sklepu-pod-ai). Jak sprawdzić jeden produkt w ChatGPT, piszemy w artykule [Produkty w ChatGPT](/blog/produkty-w-chatgpt). Co zmieniło się w zakupach przez AI w grudniu, opisujemy w artykule [Zakupy przez AI w grudniu 2026](/blog/zakupy-przez-ai-grudzien-2026).

---

## Czego dziś nie wiemy? {#nie}

Nie wiemy trzech rzeczy i nie będziemy udawać, że jest inaczej.

- **Kiedy zakupy w czacie dotrą do Polski.** Żaden z otwartych dokumentów nie podaje terminu dla Polski.
- **Ile sprzedaży da AI polskiemu sklepowi.** SE Ranking mierzy wizyty, nie sprzedaż. Badanie ankietowe mierzy deklaracje.
- **Jak dokładnie agent wybiera sklep.** Platformy nie publikują reguł rankingu. Kolejność warstw wynika z wymagań ich dokumentacji, nie z gwarancji polecenia.

Dlatego nie obiecujemy miejsca w odpowiedziach AI. Obiecujemy porządek w danych, który pomaga także w zwykłym Google.

---

## Najczęściej zadawane pytania {#faq}

**Czy sklep musi być gotowy na zakupy przez AI już dziś?**
Nie musi. W otwartych dokumentach OpenAI i Google nie ma Polski wśród krajów z zakupem w czacie. Uporządkowane ceny, opisy i zasady pomagają jednak klientom i wyszukiwarkom także bez AI.

**Od czego zacząć przygotowanie sklepu?**
Od ośmiu pytań z listy. Każde NIE poprawiaj w kolejności: ceny, opisy, zasady zwrotu i dostawy. Potem porównaj 10 najlepiej sprzedających się produktów na stronie, w koszyku i na liście produktów.

**Czy blokada GPTBot wyrzuci mój sklep z ChatGPT?**
Nie. Według OpenAI GPTBot służy do trenowania modeli, a OAI-SearchBot do wyszukiwania. Każdy ustawia się osobno.

**Czy muszę wdrażać ACP albo UCP?**
Nie dziś. Protokoły wdraża zwykle platforma sklepu lub operator płatności. Obserwuj komunikaty swojej platformy.

**Czy to gwarantuje polecenie sklepu przez ChatGPT?**
Nie. Nikt nie może tego zagwarantować. Lista pokazuje, co możesz poprawić.

**Ile kosztuje przygotowanie sklepu pod AI?**
Zaczynamy od bezpłatnego audytu. Potem pracujemy od 800 zł netto miesięcznie, bez długich umów.

**Czy lista dotyczy każdej platformy sklepu?**
Tak. Punkty 1–8 dotyczą treści i zasad sklepu, a nie konkretnego programu.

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
*[ChatGPT nie widzi mojego sklepu →](/blog/chatgpt-nie-widzi-sklepu)*
*[Opisy produktów pod ChatGPT →](/blog/opisy-produktow-pod-chatgpt)*
*[Marketing dla agentów AI: jak zostać wybranym →](/blog/marketing-dla-agentow-ai)*
*[Agentic commerce: gdy AI kupuje za klienta →](/blog/agentic-commerce)*
*[Czy Polacy kupują przez AI? →](/blog/czy-polacy-kupuja-przez-ai)*
