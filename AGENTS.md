# AGENTS.md — Kontekst biznesowy, projektowy i architektoniczny Vejer Properties

> **Uwaga dotycząca języka dokumentacji:** Niniejszy plik kontekstowy jest prowadzony w języku polskim na etapie projektowania i dewelopmentu. Przy przejściu projektu na środowisko produkcyjne dokumentacja zostanie przetłumaczona na język angielski, spójnie z `DESIGN_SYSTEM.md` oraz `CHANGELOG.md`.

Ten dokument stanowi nadrzędne źródło prawdy dla agentów AI oraz deweloperów pracujących nad nową stroną **Vejer Properties** (`https://vejerproperties.com/`). Każdą zmianę w makietach HTML/CSS/JS oraz w docelowym motywie i wtyczce WordPress należy weryfikować zarówno względem tego dokumentu, jak i specyfikacji wizualnej w `DESIGN_SYSTEM.md`.

---

## 1. Cel projektu i profil działalności klienta

### 1.1. Dlaczego przebudowujemy stronę
Obecnie działająca witryna `https://vejerproperties.com/` jest oparta na ciężkim motywie **Houzez**, nadmiarze wtyczek, page builderach oraz ociężałym systemie wielojęzyczności **WPML** („piekło wtyczek i builderów”), co skutkuje problemami ze stabilnością, wydajnością i utrzymaniem treści.

Naszym zadaniem jest dwuetapowa przebudowa:
1. **Etap 1 — Design System i lekkie makiety front-endowe (`design-system/`):** opracowanie czystego, lekkiego, luksusowego interfejsu opartego na natywnym HTML, CSS (BEM + tokeny) i Vanilla JS bez żadnego kroku budowania. Fundamenty w `DESIGN_SYSTEM.md`, katalog `design-system.html` oraz makieta strony głównej `index.html` są już gotowe.
2. **Etap 2 — Lekki, dedykowany WordPress (`wp-content/`):** wdrożenie autorskiego motywu i lekkiej wtyczki domenowej obsługującej katalog nieruchomości, zarządzanie ich statusem oraz własny, lekki system dwujęzyczności (**hiszpański `ES` / angielski `EN`**) — całkowicie bez page builderów, bez Houzez i bez WPML.

### 1.2. Profil działalności klienta (`De La Luz Properties S.L.`)
* **Podmiot prawny i marka:** **De La Luz Properties S.L.**, występująca pod marką i domeną **Vejer Properties** (`https://vejerproperties.com/`).
* **Specjalizacja i rynek:** Niezależna, butikowa agencja nieruchomości z **ponad 15-letnim doświadczeniem** na rynku lokalnym. Specjalizuje się w nieruchomościach z charakterem w białym miasteczku (*pueblo blanco*) **Vejer de la Frontera** (historyczne centrum i nowe dzielnice) oraz w wybranych lokalizacjach regionu **Costa de la Luz** w prowincji Kadyks (El Palmar, Los Caños de Meca, Conil de la Frontera, Zahara de los Atunes oraz okoliczne tereny wiejskie).
* **Trzy filary działalności:**
  1. **Sprzedaż nieruchomości (`Na sprzedaż` / `For Sale` / `En Venta`):** tradycyjne domy miejskie (*townhouses*), domy i apartamenty w zabytkowych andaluzyjskich dziedzińcach (*casas patio*), wiejskie posiadłości (*fincas / cortijos*), wille oraz działki. Kompleksowa obsługa klientów zagranicznych i hiszpańskich (współpraca z niezależnymi anglojęzycznymi prawnikami, pomoc w uzyskaniu numeru NIE, doradztwo formalne).
  2. **Wynajem wakacyjny (`Na wynajem` / `For Rent` / `Alquiler`):** wyselekcjonowane domy i apartamenty na pobyty krótkoterminowe/wakacyjne, często z prywatnymi tarasami na dachu (*azoteas*) i widokami na stare miasto lub ocean.
  3. **Remonty, renowacje i zarządzanie (`Reforms & Property Management`):** własny zespół prowadzący projekty renowacji zabytkowych nieruchomości w starym mieście (architektura, pozwolenia budowlane, nadzór wykonawczy, tarasy, baseny, hydroizolacje) oraz opieka nad domami po zakupie.
* **Dane kontaktowe i biuro:**
  * **Adres:** Plaza de España 23a, 11150 Vejer de la Frontera, Cádiz, Hiszpania
  * **Telefon biurowy:** `+34 956 450 889`
  * **Telefon komórkowy:** `+34 655 206 482`
  * **E-mail:** `info@vejerproperties.com`
  * **Godziny otwarcia biura:** Poniedziałek – Piątek, `10:00 – 14:00` (spotkania indywidualne po wcześniejszym umówieniu: Poniedziałek – Sobota)
  * **Instagram:** `@vejerproperties` (`https://www.instagram.com/vejerproperties/`)

### 1.3. Model konwersji: *Human-Agent First* (twarde ograniczenia zakresu)
Klient stawia wyłącznie na **bezpośrednią relację z fizycznym agentem obsługi klienta**.
* **NIE budujemy:** systemów rezerwacji online, kalendarzy dostępności, bramek płatności, koszyków, systemów logowania użytkowników, schowków wymagających konta ani paneli klienta.
* **Każda ścieżka konwersji** kieruje użytkownika do **formularza kontaktowego** (ogólnego lub przypisanego do konkretnej nieruchomości) albo do **bezpośredniego kontaktu telefonicznego / mailowego**.

### 1.4. Wzorcowe treści sekcji „O nas” (zredagowane na bazie `vejerproperties.com/about-us/`)

**Wersja angielska (EN):**
* **Eyebrow:** `About De La Luz Properties`
* **Nagłówek:** `Independent local specialists in Vejer de la Frontera.`
* **Lead:** `For over fifteen years, De La Luz Properties S.L. has guided international and Spanish clients through buying, selling, reforming and managing properties in the award-winning white hill town of Vejer de la Frontera and across the Costa de la Luz.`
* **Tekst główny:** `Finding the right town, coastal or countryside home takes deep local insight and genuine personal care. From our office on Plaza de España, we support owners long after purchase — from legal coordination, architectural planning and period reforms with our in-house project team to holiday rental and home management.`

**Wersja hiszpańska (ES):**
* **Eyebrow:** `Sobre De La Luz Properties`
* **Nagłówek:** `Especialistas locales e independientes en Vejer de la Frontera.`
* **Lead:** `Durante más de quince años, De La Luz Properties S.L. ha acompañado a clientes nacionales e internacionales en la compraventa, reforma y gestión de propiedades con carácter en Vejer de la Frontera y la Costa de la Luz.`
* **Tekst główny:** `Encontrar la vivienda adecuada en el casco antiguo, junto al mar o en el campo requiere un profundo conocimiento local y un trato cercano. Desde nuestra oficina en la Plaza de España, acompañamos a cada propietario mucho después de la compra: desde el asesoramiento legal y proyectos integrales de reforma hasta la gestión y el alquiler vacacional.`

---

## 2. Filozofia Designu i zasady UI/UX

Szczegółowe tokeny kolorów, typografii, odstępów i komponentów BEM znajdują się w `DESIGN_SYSTEM.md` oraz w plikach `css/tokens.css`, `css/base.css`, `css/components.css` i `css/pages.css`. Każdy nowy widok musi bezwzględnie przestrzegać poniższych zasad:

1. **Czysty, cichy luksus (*Quiet Editorial Luxury*):**
   * Jasne, ciepłe tła (`--color-pure-white`, `--color-soft-alabaster`, `--color-warm-ivory`, `--color-cream`) skontrastowane z głębokim granatem tekstów i głównych akcji (`--color-deep-navy`, `--color-soft-navy`) oraz oszczędnym akcentem szlachetnego złota (`--color-muted-gold`, `--color-deepened-gold`).
   * Typografia redakcyjna: szeryfowy `Newsreader` dla nagłówków, eyebrowów, cytatów i etykiet pól formularzy; bezszeryfowy `Hanken Grotesk` dla tekstu ciągłego, nawigacji, przycisków i metadanych.
2. **Zakaz zbędnych ozdobników, gradientów i separatorów:**
   * **Brak dekoracyjnych gradientów** na tłach sekcji, przyciskach, kartach czy nagłówkach. Jedynym dopuszczalnym wyjątkiem jest funkcjonalny woal czytelności tekstu na fotografii Hero (`.hero__veil`).
   * **Brak ozdobnych separatorów i linii dzielących sekcje.** Rytm strony buduje duży oddech pionowy (`--space-10: 112px`) oraz naprzemienne, subtelne zmiany odcienia tła (`--surface-page` vs `--surface-alt` vs `--surface-quote`). Cienkie linie `1px` (`--color-hairline`, `--color-field-line`) stosujemy wyłącznie funkcjonalnie wewnątrz komponentów (np. pola formularzy, przełącznik języka, przyklejony po przewinięciu nagłówek, tabela parametrów).
   * **Brak przeładowania ikonami** — ikony liniowe ze wspólnego sprite'a SVG (`#i-*`) pełnią wyłącznie rolę nawigacyjną lub komunikacyjną, nigdy dekoracyjną.
3. **Prosty, intuicyjny układ i subtelny ruch:**
   * Siatka oparta o kontener `--container: 1280px` i marginesy boczne `--gutter: 80px` (dla bazowego viewportu desktopowego `1440px`), z pełną responsywnością mobilną dopasowaną do treści.
   * Animacje wyłącznie jako delikatny dodatek (płynne przejścia `--dur-fast: 160ms` / `--dur-base: 320ms` na krzywej `--ease-out`, subtelne zbliżenie zdjęcia karty przy `:hover`), zawsze z pełnym poszanowaniem `@media (prefers-reduced-motion: reduce)`.

---

## 3. Docelowa struktura i specyfikacja widoków

### 3.1. Strona główna (wzorzec zrealizowany w `index.html`)
1. **Nagłówek (`.site-header`):** logo (`#logo-mark`), menu główne (`For Sale`, `For Rent`, `Sold`, `About`, `Contact`), szybki kontakt (telefon + e-mail) oraz przełącznik języka (`ES / EN`, `.lang-switch`). Nad Hero przezroczysty, po przewinięciu białe tło z dolną linią `--color-hairline`.
2. **Hero section (`.hero`):** pełnoekranowe zdjęcie nieruchomości, eyebrow, dwuwierszowy nagłówek, lead, przyciski CTA oraz **jedyna na stronie głównej kompaktowa wyszukiwarka nieruchomości** (`.search-bar`: Kategoria, Lokalizacja — wyłącznie `Casco Antiguo / Old Town` i `La Noria / New Town`, Typ nieruchomości, Cena maksymalna przełączana dynamicznie między progami zakupu a stawkami za noc).
3. **3 kategorie oferty (`#portfolio`):** układ 3 kart (`.card-category`): *Sprzedaż* (`for-sale.html`), *Na wynajem* (`for-rent.html`), *Sprzedane* (`properties.html?status=sold`).
4. **Sekcja „O nas” (`#about`):** treści zredagowane wg sekcji 1.4, kluczowe fakty (`15+ lat`, `End-to-end`, `Plaza de España`), zdjęcie oraz bezpośredni odnośnik do **Instagrama** (`@vejerproperties`).
5. **Karuzela opinii klientów (`.section--quote`):** karty referencji (`.card-testimonial`) ze sterowaniem klawiaturą, przyciskami poprzedni/następny i licznikiem `01 / 03`.
6. **Stopka (`.site-footer`):** logo, krótki opis i pełne dane kontaktowe biura (adres, godziny, telefony, e-mail), powtórzony link do **Instagrama**, wbudowany **formularz kontaktowy** oraz dolny pasek prawny z przełącznikiem języka.

### 3.2. Osobne strony siatek nieruchomości (`for-sale.html`, `for-rent.html`, `Sold`)
1. **Osobne listy sprzedaży i wynajmu + zwijane filtry na mobile:**
   * Sprzedaż (`for-sale.html`) prezentuje progi cenowe zakupu (`€250,000 – €1,000,000`), a wynajem (`for-rent.html`) progi **za noc** (`€150 – €350 / night`) oraz filtr liczby gości (`Guests`).
   * Lokalizacje są uproszczone do **dwóch stref Vejer**: `Casco Antiguo / Old Town` oraz `La Noria / New Town`.
   * Na desktopie panel filtrów jest zawsze widoczny; na urządzeniach mobilnych (`<= 760px`) jest **domyślnie zwinięty** pod przyciskiem `Filters` (`.filter-toggle`) z licznikiem aktywnych filtrów.
   * Siatka kart w układzie **3 równych kolumn** na desktopie (2 kolumny na tablecie, 1 na telefonie).
2. **Wyraźne komunikaty rynkowe zamiast `Featured`:**
   * Mechanizm *Featured* został wycofany. W jego miejsce oferty mogą posiadać wyraźną plakietkę `RESERVED` (`.badge--reserved`) lub `REDUCED` (`.badge--reduced`, bez przekreślonej poprzedniej ceny — wyświetlana jest wyłącznie nowa cena).
3. **Infinite scroll + przycisk powrotu na górę:**
   * Automatyczne doładowywanie kolejnych porcji ofert podczas przewijania (`IntersectionObserver`) oraz pływający przycisk *Back to top*.
4. **Anatomia miniaturki nieruchomości (`.card-property`):**
   * **Zdjęcie** z plakietką statusu i opcjonalną plakietką `RESERVED` / `REDUCED`,
   * **Tytuł nieruchomości** + strefa (`Casco Antiguo / Old Town` lub `La Noria / New Town`) i `Ref.`,
   * **Cena** (dla sprzedaży: np. `€395,000`; dla wynajmu: **cena za noc bez słowa „From”**, np. `€185 / night`; dla sprzedanych: `Sold`),
   * **Parametry:** dla sprzedaży metraż (`m²`), sypialnie i łazienki; dla wynajmu jasno wyeksponowane **sypialnie**, **maks. liczba gości** i metraż,
   * **Oznaczenie posiadania tarasu** oraz **patio / ogrodu** (gdy dotyczy).

### 3.3. Strona szczegółów nieruchomości (Single Property)
1. **Widok desktopowy vs mobilny:**
   * **Desktop (`> 760px`):** klasyczny nagłówek oferty (breadcrumbs, status + `RESERVED`/`REDUCED`, `Ref.`, tytuł, strefa Vejer i cena) oraz **grid z dokładnie 3 zdjęciami** (`.property-gallery`, bez osadzonego wideo). Wideo oraz dodatkowe zdjęcia pojawiają się dopiero po kliknięciu w zdjęcie i otwarciu galerii modalnej.
   * **Mobile (`<= 760px`):** pełnoekranowe Hero (`.property-mobile-hero`, `100svh`) pod przezroczystym menu — tłem jest wideo w pętli (jeśli oferta je posiada) lub główne zdjęcie. W lewym dolnym rogu widoczne są **wyłącznie plakietki i tytuł** (bez breadcrumbs i bez lokalizacji), a **cena oraz `Ref.`** (oraz parametry najmu) wyświetlane są niżej tuż nad opisem (`.property-mobile-meta`).
2. **Odchudzona pełnoekranowa galeria modalna (`.modal--lightbox`):**
   * Brak nagłówka `Gallery`, podpisów i bocznych paddingów.
   * Przyciski zamknięcia oraz nawigacji lewo/prawo (`.lightbox__fixed-btn`) i licznik są osadzone na stałe (`position: fixed`, wyższy `z-index`).
   * Wideo wypełnia pionowo cały ekran komórki (`100vw × 100dvh`, `object-fit: cover`).
   * Zdjęcia poziome po kliknięciu/tapnięciu powiększają się na maksymalną wysokość ekranu (`100dvh`) z płynnym przesuwaniem palcem w prawo i lewo (ponowne tapnięcie pomniejsza); nawigacja między slajdami odbywa się przyciskami.
3. **Brak map i dokładnych adresów:**
   * Zrezygnowano z map i ujawniania dokładnych ulic. Nieruchomości przypisywane są wyłącznie do strefy `Casco Antiguo / Old Town` albo `La Noria / New Town`.
4. **Sekcja szczegółów technicznych:**
   * **Pola stałe:** `Numer referencyjny`, `Typ nieruchomości`, `Lokalizacja` (`Casco Antiguo / Old Town` lub `La Noria / New Town`), `Metraż`, `Sypialnie`, `Łazienki`, `Taras`, `Patio / Garden`.
   * **Pola kontekstowe:** dla `Na wynajem` — `Nightly rate`, `Cleaning fee` (stała jednorazowa opłata niezależna od długości pobytu) i `Max. guests`; dla `Na sprzedaż` — `Klasa energetyczna (CEE)` oraz dyskretna nota prawna dot. ITP; opcjonalnie `Licencja turystyczna (VFT)`.
   * **Alternatywne warianty nagłówka/galerii do wyboru przez klienta:** oprócz klasycznego `property.html` utrzymujemy dwa warianty testowe z białym paskiem breadcrumbs: `property-box.html` (bento box z danymi oferty otoczony 3 zdjęciami) oraz `property-overlay.html` (dane oferty nałożone w lewym dolnym rogu głównego zdjęcia).
5. **Kontakt z agentem przy ofercie:**
   * Dedykowany formularz kontaktowy (z automatycznie zaszytym tytułem i numerem `Ref.`) oraz klikalne numery telefonów (`tel:`).

### 3.4. Strona kontaktu
Prosty, przejrzysty układ dwukolumnowy (bez mapy i bez rozpraszaczy):
* **Formularz kontaktowy** (imię i nazwisko, e-mail, telefon opcjonalnie, temat zainteresowania, treść wiadomości),
* **Bezpośrednie dane firmy:** telefony (`+34 956 450 889`, `+34 655 206 482`), e-mail (`info@vejerproperties.com`), tekstowy adres biura (`Plaza de España 23a, 11150 Vejer de la Frontera, Cádiz`), godziny otwarcia oraz link do Instagrama `@vejerproperties`.

---

## 4. Docelowa architektura WordPress i dwujęzyczności (Etap 2)

Po zatwierdzeniu wszystkich makiet HTML/CSS przenosimy projekt na WordPressa w katalogu `app/public/wp-content/`, zachowując maksymalną lekkość i czytelność kodu.

### 4.1. Rozdział odpowiedzialności: Motyw vs Wtyczka domenowa
* **Lekki dedykowany motyw (`vejerproperties`):** odpowiada wyłącznie za warstwę prezentacji — ładuje arkusze CSS oparte bezpośrednio na `tokens.css`, `base.css`, `components.css`, `pages.css` oraz lekki skrypt Vanilla JS (`main.js`), renderując czysty, semantyczny HTML5 bez narzutu Gutenberga/builderów w widokach katalogowych.
* **Dedykowana wtyczka domenowa (`vejer-core`):** rejestruje model danych, zarządzanie ofertami w `wp-admin`, system dwujęzyczności EN/ES, endpointy filtrowania oraz obsługę formularzy kontaktowych.

### 4.2. Zarządzanie nieruchomościami i ich statusem (CPT `property`)
* Własny typ wpisu `property` z przejrzystym, natywnym panelem edycji w `wp-admin` (bez ciężkich zewnętrznych frameworków meta-boxów).
* **Szybkie zarządzanie statusem:** jednoznaczne pole statusu (`for-sale` / `for-rent` / `sold`) oraz przełącznik `is_featured` (*Wyróżniona*), edytowalne zarówno wewnątrz oferty, jak i bezpośrednio z poziomu kolumn listy nieruchomości w panelu administracyjnym (*Quick Edit* / przełącznik w tabeli).
* **Pola techniczne (wspólne dla obu języków):** `ref_id`, `status`, `is_featured`, `location`, `property_type`, `price`, `price_period` (jednorazowo / za noc), `area_m2`, `bedrooms`, `bathrooms`, `has_terrace`, `has_roof_terrace`, `has_land_or_patio`, `max_guests`, `cee_rating`, `vft_license`, `map_address` / `map_coords`, `gallery_ids`, `vertical_video_id` (lub URL pliku MP4).
* **Endpoint REST API (`/wp-json/vejer/v1/properties`):** obsługuje filtrowanie po wszystkich parametrach wyszukiwarki, sortowanie (z wymuszeniem `is_featured DESC` na pierwszej pozycji) oraz lekką paginację dla *infinite scroll*.

### 4.3. Lekki system dwujęzyczności (Hiszpański `ES` / Angielski `EN`) — bez WPML
Aby wyeliminować największą wadę WPML (duplikowanie wpisów w `wp_posts` i rozjeżdżanie się cen, galerii oraz statusów między wersjami językowymi):
* **Jedno źródło prawdy (Single Record Architecture):** każda nieruchomość istnieje w bazie jako **jeden wpis `property`**. Zmiana statusu na *Sprzedano*, zmiana ceny lub kolejności zdjęć automatycznie obowiązuje w obu językach.
* **Pola językowe w zakładkach `EN` / `ES`:** w edytorze oferty tłumaczone są wyłącznie treści tekstowe: `Tytuł (EN / ES)`, `Slug URL (EN / ES)`, `Opis (EN / ES)` oraz opcjonalny krótki dopisek lokalizacyjny/SEO. Strony statyczne (Kontakt, Polityka prywatności) korzystają z tego samego lekkiego mechanizmu zakładek `EN` / `ES`.
* **Routing URL i SEO:** czyste prefiksy URL (np. `/...` dla domyślnego języka `EN` oraz `/es/...` dla `ES`), automatyczne tagi `<link rel="alternate" hreflang="en|es" ...>`, przełącznik języka `.lang-switch` kierujący bezpośrednio do odpowiednika bieżącej podstrony w drugim języku oraz lekki słownik PHP/JSON dla stałych etykiet interfejsu.

### 4.4. Lekka i bezpieczna obsługa formularzy kontaktowych
* Brak ciężkich kombajnów formularzowych (typu Contact Form 7 z kilkoma dodatkami).
* Dedykowany endpoint formularza zabezpieczony przez WordPress Nonce, ukryte pole *honeypot* przeciw botom, walidację serwerową oraz *rate-limiting* po IP/sesji.
* Wiadomości trafiają bezpośrednio na skrzynkę agenta (`info@vejerproperties.com`) z czytelnym tematem (np. `[Zapytanie DLZ33] Casa Tola — Jan Kowalski`) i ustawionym nagłówkiem `Reply-To` na adres klienta.

---

## 5. Konwencje techniczne i zasady pracy w repozytorium

1. **Jedno źródło tokenów:** nigdy nie wpisuj „magicznych” kolorów HEX ani przypadkowych rozmiarów fontów w CSS — używaj zmiennych z `css/tokens.css`. Po każdej zmianie udokumentowanych tokenów uruchom:
   ```powershell
   ./scripts/sync-tokens.ps1
   ./scripts/sync-tokens.ps1 -Check
   ```
2. **Komponenty BEM:** przed dodaniem nowej klasy w `css/components.css` lub `css/pages.css` sprawdź istniejące komponenty opisane w `DESIGN_SYSTEM.md` (`.btn`, `.field`, `.toggle`, `.search-bar`, `.badge`, `.card-category`, `.pill-link`, `.text-link`).
3. **Czysty Vanilla JS (`js/main.js`):** brak zależności zewnętrznych, brak bundlerów na etapie makiet. Hooki interakcji przypinaj wyłącznie przez atrybuty `data-*` (nigdy przez klasy stylujące CSS), dbając o atrybuty ARIA (`aria-expanded`, `aria-pressed`, `aria-current`, `aria-live`, zarządzanie fokusem w modalu).
4. **Dostępność i wydajność:** każdy element interaktywny musi posiadać widoczny stan `:focus-visible`, poprawne powiązanie `<label>` z kontrolką formularza, zdefiniowane `width`/`height` oraz `loading="lazy"` dla obrazów poniżej pierwszego ekranu (`fetchpriority="high"` wyłącznie dla głównego zdjęcia Hero).
