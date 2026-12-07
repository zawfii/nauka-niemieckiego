# Niemiecki dla Mamy i Taty — plan strony

Stan: propozycja do akceptacji. Nic jeszcze nie jest zbudowane.

## 1. Ustalenia i założenia

**Ustalone:**
- Strona dla rodziców, w całości po polsku.
- Bez grywalizacji: żadnych punktów, serii dni, odznak, serduszek, rankingów ani animacji z nagrodami.
- Nauka codziennie, minimum 30 minut.

**Moje założenia — popraw, jeśli się mylę:**

| Założenie | Co przyjąłem | Co się zmieni, jeśli jest inaczej |
|---|---|---|
| Poziom | zupełnie od zera | jeśli coś już umieją — pomijamy moduły 0–2 |
| Cel | radzenie sobie na co dzień w Niemczech (sklep, lekarz, urząd, rozmowa) | praca w konkretnym zawodzie → osobny moduł ze słownictwem branżowym |
| Urządzenie | telefon lub tablet, czasem komputer | — (strona działa wszędzie) |

## 2. Charakter strony: kurs, nie gra

Strona działa jak podręcznik z nauczycielem, tylko w przeglądarce: lekcja ma początek, środek i koniec, a po niej rodzice wiedzą, czego się nauczyli.

Co zostaje, bo służy nauce, a nie zabawie:
- **Sprawdzanie odpowiedzi** w ćwiczeniach — od razu widać, co jest dobrze, a co źle, i jak powinno być.
- **Fiszki z powtórkami w odstępach** — strona sama pilnuje, które słowa trzeba dziś powtórzyć.
- **Spis lekcji z zaznaczeniem, gdzie skończyli** — żeby wiedzieć, od czego zacząć następnego dnia.

Dlaczego fiszki z odstępami: w badaniu, w którym starsze i młodsze osoby uczyły się par słów z obcego języka, powtórki rozłożone w czasie dały lepszy wynik po 10 dniach niż powtórki „na raz”; osobne badanie fiszek cyfrowych pokazało, że samodzielne przypominanie sobie słowa działa lepiej niż ponowne czytanie. Uwaga: nie znalazłem badania wprost o seniorach uczących się języka w aplikacji — to wniosek z badań pamięci, nie pewnik.

## 3. Trzy sposoby zbudowania — i który polecam

| | A. Strona z linkami | **B. Własny kurs (polecam)** | C. Pełna aplikacja |
|---|---|---|---|
| Co to jest | plan tygodnia + linki do darmowych kursów | własne lekcje + fiszki + ćwiczenia, a darmowe kursy jako uzupełnienie | konta, serwer, synchronizacja, rozmowa z AI |
| Plus | gotowe w godzinę | jedno miejsce, wszystko po polsku, dopasowane do rodziców | wygląda „poważnie” |
| Minus | brak fiszek i ćwiczeń, rodzice gubią się między stronami | trzeba napisać treść lekcji | dużo pracy i kosztów dla dwóch osób |

Wybieram **B**: strona statyczna, bez serwera i bez logowania. Postęp zapisuje się w przeglądarce na urządzeniu.

## 4. Jak wygląda strona

```
┌─────────────────────────────┐
│  Niemiecki — Mama           │
│                             │
│  Dzisiejsza lekcja          │
│  3.2  Mój, twój             │
│  ┌───────────────────────┐  │
│  │    ZACZNIJ LEKCJĘ     │  │
│  └───────────────────────┘  │
│                             │
│  Fiszki do powtórki: 14     │
│                             │
│ [Spis lekcji][Fiszki]       │
│ [Słownik][Gramatyka]        │
│ [Materiały][Ustawienia]     │
└─────────────────────────────┘
```

Ekrany:

1. **Kto się uczy?** — wybór „Mama” / „Tata” (osobny postęp dla każdego, bez haseł).
2. **Start** — dzisiejsza lekcja i liczba fiszek do powtórki. Nic więcej.
3. **Spis lekcji** — moduły i lekcje jak spis treści w podręczniku; każdą można otworzyć ponownie.
4. **Lekcja** — siedem części, opis niżej.
5. **Fiszki** — powtórka słów, których termin przypada dziś.
6. **Słownik** — wszystkie poznane słowa i zwroty według tematu, z głosem; działa jak rozmówki.
7. **Gramatyka** — wszystkie reguły z lekcji zebrane w jednym miejscu, do zajrzenia w każdej chwili.
8. **Materiały** — linki do darmowych kursów (sekcja 7).
9. **Ustawienia** — rozmiar tekstu, tempo mowy, wyzerowanie postępu.

Zasady wyglądu: duża czcionka (min. 18–20 px), duże przyciski, mocny kontrast, jedna rzecz na ekranie, spokojne kolory, żadnych odliczań ani wyskakujących nagród.

## 5. Jak wygląda jedna lekcja (30–40 minut)

| Część | Co robią | Czas |
|---|---|---|
| 1. Powtórka | fiszki z poprzednich lekcji, których termin przypada dziś | 5–10 min |
| 2. Scenka | dialog z życia (6–10 kwestii): najpierw samo słuchanie, potem tekst z polskim tłumaczeniem | 5 min |
| 3. Słownictwo | 12–15 słów z rodzajnikiem, liczbą mnogą i zdaniem przykładowym, każde z głosem | 5 min |
| 4. Gramatyka | jedna reguła wyjaśniona po polsku, z tabelką i porównaniem do polskiego | 5 min |
| 5. Ćwiczenia | 20–25 zadań różnych typów | 10 min |
| 6. Czytanie lub słuchanie | krótki tekst (SMS, ogłoszenie, formularz, rozmowa) i 3–6 pytań do niego | 5 min |
| 7. Mówienie i pisanie | powtarzanie zdań na głos za lektorem; napisanie 2–3 zdań o sobie i porównanie ze wzorem | 5 min |

Typy ćwiczeń:
- wybierz tłumaczenie,
- dopasuj pary,
- posłuchaj i wybierz,
- der / die / das?,
- ułóż zdanie z kafelków,
- uzupełnij lukę,
- wpisz słowo lub zdanie (od modułu 3; przyciski ä ö ü ß, „ae/oe/ue/ss” też zaliczone).

Przy błędzie strona pokazuje poprawną odpowiedź, a pytanie wraca na koniec części ćwiczeniowej. Lekcję można przerwać i dokończyć później.

Część 7 strona nie ocenia: wymowę porównują sami z lektorem, a napisane zdania — ze wzorem.

### Fiszki — system pięciu pudełek

Dwa przyciski: **Wiem** / **Nie wiem**.
- „Wiem” przesuwa fiszkę do następnego pudełka; wraca po 1, 2, 4, 8, 16 dniach.
- „Nie wiem” cofa ją do pierwszego pudełka.

### Rytm tygodnia

| Dzień | Co |
|---|---|
| poniedziałek–czwartek | nowa lekcja (30–40 min) |
| piątek | powtórka modułu i sprawdzian |
| sobota–niedziela | fiszki (ok. 10 min) i odcinek Nicos Weg albo Deutschtrainer do tematu tygodnia (ok. 20 min) |

Jeden moduł to jeden tydzień.

## 6. Program kursu — poziom A1

10 modułów po 4 lekcje i powtórce, plus 2 lekcje wymowy: **52 jednostki, ok. 600 słów i zwrotów**, czyli prawie cały zakres oficjalnej listy słownictwa egzaminu Goethe A1 (Start Deutsch 1). W rytmie z sekcji 5 to **około 11 tygodni**.

| Moduł | Lekcje | Gramatyka |
|---|---|---|
| **0. Wymowa** | 0.1 Alfabet, ä ö ü ß · 0.2 Połączenia liter: ei, ie, eu, ch, sch, sp, st, z, w, v | — |
| **1. Pierwsze kontakty** | 1.1 Powitania i pożegnania · 1.2 Jak się nazywasz · 1.3 Skąd jesteś, gdzie mieszkasz · 1.4 „Nie rozumiem, proszę wolniej” | sein; ich / du / Sie; końcówki czasownika; pytania Wie? Wo? Woher? |
| **2. Liczby i dane** | 2.1 Liczby 0–20 · 2.2 Liczby 21–100 · 2.3 Wiek, telefon, adres · 2.4 Literowanie i formularz | haben; odwrócone liczby (einundzwanzig) |
| **3. Rodzina i ludzie** | 3.1 Rodzina · 3.2 Mój, twój · 3.3 Zawód i praca · 3.4 Opisywanie ludzi | der / die / das; mein / dein / Ihr; er / sie / es; nicht |
| **4. Jedzenie i picie** | 4.1 Jedzenie · 4.2 Napoje i śniadanie · 4.3 W kawiarni i restauracji · 4.4 Lubię / nie lubię | biernik (einen / eine / ein); möchten; kein; essen, trinken |
| **5. Zakupy** | 5.1 Ile to kosztuje · 5.2 Ilości i opakowania · 5.3 Ubrania i kolory · 5.4 Przy kasie | liczby do 1000; biernik z den / die / das; zu groß, zu klein |
| **6. Czas i codzienność** | 6.1 Która godzina · 6.2 Dni tygodnia i pory dnia · 6.3 Mój dzień · 6.4 Umawianie się | czasowniki rozdzielne (aufstehen); czasownik na drugim miejscu; am, um |
| **7. Mieszkanie i miasto** | 7.1 Mieszkanie · 7.2 W mieście · 7.3 Pytanie o drogę · 7.4 Autobus, pociąg, tramwaj | es gibt; Wo ist…?; grzecznościowe „Gehen Sie…”; mit dem Bus |
| **8. Zdrowie** | 8.1 Ciało · 8.2 Co mi dolega · 8.3 U lekarza i w aptece · 8.4 Nagłe sytuacje, numer 112 | müssen, dürfen, können |
| **9. Podróż i urzędy** | 9.1 Na dworcu · 9.2 Hotel, daty i miesiące · 9.3 Urząd i formularze · 9.4 Rozmowa przez telefon | wollen / möchten; daty (am 3. Mai) |
| **10. Przeszłość i rozmowa** | 10.1 Byłem, miałem · 10.2 Czas przeszły z haben · 10.3 Czas przeszły z sein · 10.4 Pogoda i luźna rozmowa | war, hatte; Perfekt |

Piąta jednostka każdego modułu to powtórka ze sprawdzianem; moduł 10 kończy sprawdzian z całego A1.

Przykład treści lekcji 1.1:
- Scenka: „Guten Tag! — Guten Tag! Wie geht es Ihnen? — Gut, danke. Und Ihnen? — Auch gut.”
- Słowa: Hallo, Guten Morgen, Guten Tag, Guten Abend, Gute Nacht, Tschüss, Auf Wiedersehen, danke, bitte, ja, nein, gut, auch.
- Gramatyka: „Guten Morgen” mówimy mniej więcej do 10–11, „Guten Tag” w ciągu dnia, „Guten Abend” wieczorem. „Tschüss” do znajomych, „Auf Wiedersehen” oficjalnie. Do obcych dorosłych zawsze „Sie”, nie „du”.
- Mówienie i pisanie: przywitaj się i pożegnaj na trzy sposoby.

## 7. Darmowe materiały, które znalazłem

Do podlinkowania na ekranie „Materiały” i przy modułach. Nie kopiujemy ich treści, tylko linkujemy.

| Materiał | Co to | Po polsku? |
|---|---|---|
| [DW Nauka niemieckiego](https://learngerman.dw.com/pl/) — **Nicos Weg** | darmowy kurs wideo A1 z omówioną gramatyką (serial o Nico) | tak, sprawdziłem — strona ma polską wersję |
| DW **Deutschtrainer** (ta sama strona) | słownictwo i krótkie zdania na 100 codziennych tematów, filmy dwujęzyczne | tak |
| [Goethe-Institut — lista słów A1](https://www.goethe.de/pro/relaunch/prf/ca/A1_SD1_Wortliste_02.pdf) | oficjalny zakres słownictwa egzaminu A1; nasz punkt odniesienia przy doborze słów | nie (PDF po niemiecku) |
| [Goethe — Deutsch für dich](https://www.goethe.de/prj/dfd/de/home.cfm) | darmowa społeczność, ok. 190 ćwiczeń i gier | nie potwierdziłem |
| [vhs-Lernportal](https://www.vhs-lernportal.de) | darmowy kurs A1 niemieckich uniwersytetów ludowych, aplikacja działa bez internetu; wymaga e-maila | nie potwierdziłem |
| [Easy German](https://www.easygerman.org) (YouTube, seria „Super Easy German”) | wolno mówione filmy dla początkujących | napisy niemieckie i angielskie; polskich nie potwierdziłem |
| [DW Radio D](https://www.dw.com/de/deutsch-lernen/radio-d/s-9603) | kurs audio dla początkujących, 2 × 26 odcinków | nie potwierdziłem |
| [Tatoeba](https://tatoeba.org/downloads) | baza zdań z tłumaczeniami na licencji CC BY (wymaga podania źródła) | pary niemiecko-polskie do pobrania; liczby nie sprawdzałem |

Treść lekcji (słowa, zdania, wyjaśnienia) piszę sam, żeby nie naruszać praw autorskich DW ani Goethe.

## 8. Technika — celowo prosto

- Pliki: `index.html`, `style.css`, `app.js` (ekrany), `logika.js` (fiszki, ćwiczenia), `lekcje.js` (treść). Bez frameworka, bez instalowania czegokolwiek. Treść jest w `.js`, nie `.json`, żeby strona działała też otwarta prosto z dysku.
- Lekcja w `lekcje.js` to: scenka, słowa, zdania, notka gramatyczna, tekst do słuchania lub czytania z pytaniami, zadanie pisemne ze wzorem. Ćwiczenia z części 5 strona układa sama ze słów i zdań.
- Postęp w pamięci przeglądarki (`localStorage`), osobno dla Mamy i Taty.
- Głos: nagrania neuronowymi głosami Microsoftu (Tanja i Christoph, darmowe `edge-tts`, bez konta) w `audio/`, robione skryptem `node nagraj.js`. Syntezator przeglądarki tylko awaryjnie — w testach przeglądarka ignorowała niemiecki głos i czytała polskim.
- Sprawdzenie: `node test.js` (fiszki, ćwiczenia, czy każde niemieckie zdanie ma nagranie).
- Hosting: dowolny darmowy dla stron statycznych (np. GitHub Pages).

**Po dopisaniu lekcji:** `node nagraj.js`, potem `node test.js`.

**Ograniczenie:** postęp jest przypisany do urządzenia i przeglądarki. Zmiana telefonu lub wyczyszczenie danych przeglądarki go kasuje.

### Czego świadomie nie robię (i kiedy dodać)

| Pominięte | Dodać, gdy… |
|---|---|
| konta i synchronizacja między urządzeniami | rodzice zechcą uczyć się na dwóch urządzeniach naraz |
| ocenianie wymowy przez mikrofon | okaże się, że mówienie idzie im najgorzej |
| rozmowa z AI | skończą A1 i będą chcieli ćwiczyć swobodną rozmowę |
| działanie bez internetu | będą się uczyć tam, gdzie nie ma zasięgu |
| poziom A2 | dojdą do modułu 6 — przy tym tempie A1 skończą w niecałe 3 miesiące |

## 9. Kolejność budowy

1. **Prototyp:** strona, fiszki i pełna lekcja 1.1 → test na telefonach rodziców (głos, wielkość liter, czy lekcja faktycznie zajmuje około 30 minut).
2. **Moduły 0–3** → rodzice zaczynają naukę.
3. **Moduły 4–10** dopisywane w trakcie — jeden moduł to dla nich tydzień, więc treść trzeba mieć z wyprzedzeniem co najmniej dwóch modułów.
4. **Publikacja** pod stałym adresem i skrót na ekranie głównym telefonu.
