// Treść kursu. Spis wszystkich lekcji + pełna treść tych, które są gotowe.
// Ćwiczenia „co to znaczy”, „posłuchaj”, „pary”, „der/die/das” i „ułóż zdanie” strona robi sama ze słówek;
// w „cwiczenia” są tylko zadania sytuacyjne napisane ręcznie.

const modul = (nr, tytul, lekcje) => ({
  nr, tytul,
  lekcje: [
    ...lekcje.map((t, i) => [`${nr}.${i + 1}`, t]),
    ...(nr ? [[`${nr}.5`, nr === 10 ? 'Powtórka i sprawdzian z całego A1' : 'Powtórka i sprawdzian']] : []),
  ],
});

const KURS = {
  // osoby z rozmów czytane głosem męskim; wszystkie inne — kobiecym
  mezczyzni: ['Jan', 'Pan Weber', 'Max', 'Sprzedawca'],

  moduly: [
    modul(0, 'Wymowa', ['Alfabet, ä ö ü ß', 'Połączenia liter: ei, ie, eu, ch, sch, sp, st, z, w, v']),
    modul(1, 'Pierwsze kontakty', ['Powitania i pożegnania', 'Jak się nazywasz?', 'Skąd jesteś, gdzie mieszkasz', '„Nie rozumiem, proszę wolniej”']),
    modul(2, 'Liczby i dane', ['Liczby 0–20', 'Liczby 21–100', 'Wiek, telefon, adres', 'Literowanie i formularz']),
    modul(3, 'Rodzina i ludzie', ['Rodzina', 'Mój, twój', 'Zawód i praca', 'Opisywanie ludzi']),
    modul(4, 'Jedzenie i picie', ['Jedzenie', 'Napoje i śniadanie', 'W kawiarni i restauracji', 'Lubię, nie lubię']),
    modul(5, 'Zakupy', ['Ile to kosztuje?', 'Ilości i opakowania', 'Ubrania i kolory', 'Przy kasie']),
    modul(6, 'Czas i codzienność', ['Która godzina?', 'Dni tygodnia i pory dnia', 'Mój dzień', 'Umawianie się']),
    modul(7, 'Mieszkanie i miasto', ['Mieszkanie', 'W mieście', 'Pytanie o drogę', 'Autobus, pociąg, tramwaj']),
    modul(8, 'Zdrowie', ['Ciało', 'Co mi dolega', 'U lekarza i w aptece', 'Nagłe sytuacje, numer 112']),
    modul(9, 'Podróż i urzędy', ['Na dworcu', 'Hotel, daty i miesiące', 'Urząd i formularze', 'Rozmowa przez telefon']),
    modul(10, 'Przeszłość i rozmowa', ['Byłem, miałem', 'Czas przeszły z „haben”', 'Czas przeszły z „sein”', 'Pogoda i luźna rozmowa']),
  ],

  lekcje: {
    '1.1': {
      cel: 'Przywitasz się i pożegnasz o każdej porze dnia: grzecznie z obcymi i swobodnie ze znajomymi.',

      scenka: [
        {
          tytul: 'Rano w piekarni',
          opis: 'Jan kupuje chleb. On i sprzedawczyni się nie znają, więc mówią do siebie „pan” i „pani”.',
          kwestie: [
            ['Sprzedawczyni', 'Guten Morgen!', 'Dzień dobry!'],
            ['Jan', 'Guten Morgen!', 'Dzień dobry!'],
            ['Sprzedawczyni', 'Wie geht es Ihnen?', 'Jak się pan miewa?'],
            ['Jan', 'Gut, danke. Und Ihnen?', 'Dobrze, dziękuję. A pani?'],
            ['Sprzedawczyni', 'Auch gut, danke. Bitte schön?', 'Też dobrze, dziękuję. Słucham pana?'],
            ['Jan', 'Ein Brot, bitte.', 'Poproszę chleb.'],
            ['Sprzedawczyni', 'Bitte schön.', 'Proszę bardzo.'],
            ['Jan', 'Danke schön! Auf Wiedersehen!', 'Dziękuję bardzo! Do widzenia!'],
            ['Sprzedawczyni', 'Auf Wiedersehen! Schönen Tag noch!', 'Do widzenia! Miłego dnia!'],
          ],
        },
        {
          tytul: 'Chwilę później na ulicy',
          opis: 'Jan spotyka sąsiadkę Annę. Znają się dobrze, więc mówią sobie na „ty”.',
          kwestie: [
            ['Anna', 'Hallo, Jan!', 'Cześć, Janku!'],
            ['Jan', "Hallo, Anna! Wie geht's?", 'Cześć, Anno! Co słychać?'],
            ['Anna', 'Super, danke! Und dir?', 'Super, dzięki! A u ciebie?'],
            ['Jan', 'Es geht.', 'Jako tako.'],
            ['Anna', 'Tschüss, Jan! Bis morgen!', 'Pa, Janku! Do jutra!'],
            ['Jan', 'Tschüss!', 'Pa!'],
          ],
        },
      ],

      slowa: [
        { de: 'Guten Morgen!', pl: 'Dzień dobry! (rano)', czyt: 'guten morgen', przyklad: ['Guten Morgen, Frau Schmidt!', 'Dzień dobry, pani Schmidt!'] },
        { de: 'Guten Tag!', pl: 'Dzień dobry! (w ciągu dnia)', czyt: 'guten tak', przyklad: ['Guten Tag, Herr Weber!', 'Dzień dobry, panie Weber!'] },
        { de: 'Guten Abend!', pl: 'Dobry wieczór!', czyt: 'guten abent', przyklad: ['Guten Abend, Frau Becker!', 'Dobry wieczór, pani Becker!'] },
        { de: 'Gute Nacht!', pl: 'Dobranoc!', czyt: 'gute nacht', przyklad: ['Gute Nacht, Anna!', 'Dobranoc, Anno!'] },
        { de: 'Hallo!', pl: 'Cześć! (na powitanie)', czyt: 'halo', przyklad: ['Hallo, Peter!', 'Cześć, Peter!'] },
        { de: 'Tschüss!', pl: 'Pa! Cześć! (na pożegnanie)', czyt: 'czys', przyklad: ['Tschüss, bis morgen!', 'Pa, do jutra!'] },
        { de: 'Auf Wiedersehen!', pl: 'Do widzenia!', czyt: 'ałf wider-zeen', przyklad: ['Danke schön. Auf Wiedersehen!', 'Dziękuję bardzo. Do widzenia!'] },
        { de: 'Bis morgen!', pl: 'Do jutra!', czyt: 'bis morgen', przyklad: ['Bis morgen, Herr Weber!', 'Do jutra, panie Weber!'] },
        { de: 'Wie geht es Ihnen?', pl: 'Jak się pan / pani miewa?', czyt: 'wi get es inen', przyklad: ['Guten Tag! Wie geht es Ihnen?', 'Dzień dobry! Jak się pan miewa?'] },
        { de: "Wie geht's?", pl: 'Co słychać? (do znajomych)', czyt: 'wi gets', przyklad: ["Hallo, Anna! Wie geht's?", 'Cześć, Anno! Co słychać?'] },
        { de: 'Gut, danke.', pl: 'Dobrze, dziękuję.', czyt: 'gut, danke', przyklad: ['Gut, danke. Und Ihnen?', 'Dobrze, dziękuję. A pan?'] },
        { de: 'Und Ihnen?', pl: 'A pan? A pani? (grzecznie)', czyt: 'unt inen', przyklad: ['Danke, gut. Und Ihnen?', 'Dziękuję, dobrze. A pani?'] },
        { de: 'Und dir?', pl: 'A ty? A u ciebie? (do znajomych)', czyt: 'unt dir', przyklad: ['Super, danke. Und dir?', 'Super, dzięki. A u ciebie?'] },
        { de: 'danke', pl: 'dziękuję', czyt: 'danke', przyklad: ['Danke schön!', 'Dziękuję bardzo!'] },
        { de: 'bitte', pl: 'proszę', czyt: 'bite', uwaga: 'Także gdy coś komuś podajesz: „Bitte schön” = „Proszę bardzo”.', przyklad: ['Ein Brot, bitte.', 'Poproszę chleb.'] },
        { de: 'Herr', rodzajnik: 'der', mn: 'die Herren', pl: 'pan', czyt: 'her', przyklad: ['Das ist Herr Weber.', 'To jest pan Weber.'] },
        { de: 'Frau', rodzajnik: 'die', mn: 'die Frauen', pl: 'pani; kobieta', czyt: 'frał', przyklad: ['Das ist Frau Schmidt.', 'To jest pani Schmidt.'] },
      ],

      gramatyka: {
        tytul: '„Sie” czy „du”? Jak zwracać się do ludzi',
        akapity: [
          'Do obcych dorosłych — w sklepie, u lekarza, w urzędzie — mówimy <b lang="de">Sie</b>. To jak nasze „pan / pani”. Piszemy je zawsze wielką literą.',
          'Do rodziny, przyjaciół i dzieci mówimy <b lang="de">du</b>, czyli „ty”.',
          'Ułatwienie w porównaniu z polskim: <b lang="de">Sie</b> pasuje i do mężczyzny, i do kobiety. <span lang="de">„Wie geht es Ihnen?”</span> znaczy więc zarówno „Jak się pan miewa?”, jak i „Jak się pani miewa?”.',
        ],
        tabela: {
          naglowki: ['', 'grzecznie (Sie)', 'do znajomych (du)'],
          wiersze: [
            ['powitanie', 'Guten Tag!', 'Hallo!'],
            ['pytanie', 'Wie geht es Ihnen?', "Wie geht's?"],
            ['odpowiedź', 'Gut, danke. Und Ihnen?', 'Gut, danke. Und dir?'],
            ['pożegnanie', 'Auf Wiedersehen!', 'Tschüss!'],
          ],
        },
        wiecej: [
          '<b>Pora dnia.</b> <span lang="de">Guten Morgen</span> mówimy mniej więcej do 10–11, <span lang="de">Guten Tag</span> w ciągu dnia, <span lang="de">Guten Abend</span> od około 18. <span lang="de">Gute Nacht</span> mówimy tylko przed snem — to nie jest powitanie.',
          '<b>Pan i pani.</b> <span lang="de">Herr</span> i <span lang="de">Frau</span> łączymy z nazwiskiem, nie z imieniem: <span lang="de">Frau Schmidt</span>, <span lang="de">Herr Weber</span>. Po polsku mówimy czasem „panie Janie”, po niemiecku tak się nie mówi.',
          '<b>W razie wątpliwości.</b> Gdy nie wiesz, czy mówić „Sie”, czy „du”, wybierz „Sie”. Niemcy sami zaproponują „du”, gdy będą chcieli. <span lang="de">Tschüss</span> usłyszysz też w sklepach, ale <span lang="de">Auf Wiedersehen</span> zawsze jest bezpieczne.',
        ],
      },

      cwiczenia: [
        { polecenie: 'Jest 8:00 rano. Wchodzisz do piekarni. Co mówisz?', opcje: ['Guten Morgen!', 'Gute Nacht!', 'Guten Abend!', 'Tschüss!'], poprawna: 'Guten Morgen!', jezykOpcji: 'de' },
        { polecenie: 'Jest 19:30. Spotykasz sąsiada, pana Webera. Co mówisz?', opcje: ['Guten Abend, Herr Weber!', 'Gute Nacht, Herr Weber!', 'Guten Morgen, Herr Weber!', 'Hallo, Weber!'], poprawna: 'Guten Abend, Herr Weber!', jezykOpcji: 'de', wyjasnienie: '„Gute Nacht” mówimy tylko przed snem, nie na powitanie.' },
        { polecenie: 'Wychodzisz z gabinetu lekarza. Jak się żegnasz?', opcje: ['Auf Wiedersehen!', 'Hallo!', 'Guten Tag!', 'Gute Nacht!'], poprawna: 'Auf Wiedersehen!', jezykOpcji: 'de' },
        { polecenie: 'Wnuczka idzie spać. Co jej mówisz?', opcje: ['Gute Nacht!', 'Guten Abend!', 'Guten Tag!', 'Auf Wiedersehen!'], poprawna: 'Gute Nacht!', jezykOpcji: 'de' },
        { polecenie: 'Uzupełnij. Mówisz do pani w urzędzie:', tekst: 'Guten Tag! Wie geht es ___?', jezyk: 'de', opcje: ['Ihnen', 'dir'], poprawna: 'Ihnen', jezykOpcji: 'de', wyjasnienie: 'Do obcych dorosłych mówimy „Ihnen” — to forma od „Sie”.' },
        { polecenie: 'Uzupełnij. Odpowiadasz koleżance:', tekst: 'Gut, danke. Und ___?', jezyk: 'de', opcje: ['dir', 'Ihnen'], poprawna: 'dir', jezykOpcji: 'de', wyjasnienie: 'Do znajomych mówimy „dir” — to forma od „du”.' },
        { polecenie: 'Pani w sklepie pyta: „Wie geht es Ihnen?”. Co odpowiadasz?', opcje: ['Gut, danke. Und Ihnen?', 'Gut, danke. Und dir?', 'Guten Tag!', 'Tschüss!'], poprawna: 'Gut, danke. Und Ihnen?', jezykOpcji: 'de' },
        { polecenie: 'Jak grzecznie zwrócić się do pani, która nazywa się Monika Schmidt?', opcje: ['Frau Schmidt', 'Frau Monika', 'Herr Schmidt', 'Schmidt'], poprawna: 'Frau Schmidt', jezykOpcji: 'de', wyjasnienie: '„Frau” i „Herr” łączymy z nazwiskiem, nie z imieniem.' },
        { polecenie: 'Sprzedawczyni podaje ci chleb. Co mówisz?', opcje: ['Danke schön!', 'Gute Nacht!', 'Hallo!', 'Bis morgen!'], poprawna: 'Danke schön!', jezykOpcji: 'de' },
      ],

      rozumienie: {
        sluchanie: true,
        tytul: 'Trzy krótkie rozmowy',
        polecenie: 'Posłuchaj każdej rozmowy i odpowiedz na pytania. Jeśli nie zrozumiesz, posłuchaj jeszcze raz albo pokaż tekst.',
        teksty: [
          {
            tytul: 'Rozmowa 1',
            kwestie: [
              ['Pan Weber', 'Guten Abend, Frau Becker!', 'Dobry wieczór, pani Becker!'],
              ['Pani Becker', 'Guten Abend, Herr Weber! Wie geht es Ihnen?', 'Dobry wieczór, panie Weber! Jak się pan miewa?'],
              ['Pan Weber', 'Danke, gut. Und Ihnen?', 'Dziękuję, dobrze. A pani?'],
              ['Pani Becker', 'Auch gut, danke.', 'Też dobrze, dziękuję.'],
            ],
            pytania: [
              { pytanie: 'Jaka jest pora dnia?', opcje: ['rano', 'wieczór', 'noc'], poprawna: 'wieczór' },
              { pytanie: 'Jak te osoby zwracają się do siebie?', opcje: ['per pan / pani', 'na „ty”'], poprawna: 'per pan / pani' },
            ],
          },
          {
            tytul: 'Rozmowa 2',
            kwestie: [
              ['Max', "Hallo, Lisa! Wie geht's?", 'Cześć, Liso! Co słychać?'],
              ['Lisa', 'Es geht. Und dir?', 'Jako tako. A u ciebie?'],
              ['Max', 'Super, danke!', 'Super, dzięki!'],
              ['Lisa', 'Tschüss, Max! Bis morgen!', 'Pa, Max! Do jutra!'],
              ['Max', 'Tschüss!', 'Pa!'],
            ],
            pytania: [
              { pytanie: 'Jak się czuje Lisa?', opcje: ['świetnie', 'jako tako', 'bardzo źle'], poprawna: 'jako tako' },
              { pytanie: 'Kiedy znowu się zobaczą?', opcje: ['dziś wieczorem', 'jutro', 'za tydzień'], poprawna: 'jutro' },
            ],
          },
          {
            tytul: 'Rozmowa 3',
            kwestie: [
              ['Klientka', 'Guten Morgen! Ein Brot, bitte.', 'Dzień dobry! Poproszę chleb.'],
              ['Sprzedawca', 'Bitte schön.', 'Proszę bardzo.'],
              ['Klientka', 'Danke schön! Auf Wiedersehen!', 'Dziękuję bardzo! Do widzenia!'],
              ['Sprzedawca', 'Auf Wiedersehen!', 'Do widzenia!'],
            ],
            pytania: [
              { pytanie: 'Gdzie są te osoby?', opcje: ['u lekarza', 'w piekarni', 'na dworcu'], poprawna: 'w piekarni' },
              { pytanie: 'Co kupuje klientka?', opcje: ['chleb', 'kawę', 'gazetę'], poprawna: 'chleb' },
            ],
          },
        ],
      },

      mowienie: {
        zdania: [
          ['Guten Morgen!', 'Dzień dobry!'],
          ['Wie geht es Ihnen?', 'Jak się pan / pani miewa?'],
          ['Gut, danke. Und Ihnen?', 'Dobrze, dziękuję. A pan / pani?'],
          ["Hallo! Wie geht's?", 'Cześć! Co słychać?'],
          ['Tschüss! Bis morgen!', 'Pa! Do jutra!'],
          ['Auf Wiedersehen!', 'Do widzenia!'],
        ],
        pisanie: {
          polecenie: 'Rano spotykasz w sklepie panią Schmidt. Napisz waszą rozmowę: przywitaj się, zapytaj, jak się miewa, i pożegnaj się.',
          wzor: [
            ['Ty', 'Guten Morgen, Frau Schmidt! Wie geht es Ihnen?', 'Dzień dobry, pani Schmidt! Jak się pani miewa?'],
            ['Pani Schmidt', 'Gut, danke. Und Ihnen?', 'Dobrze, dziękuję. A pan / pani?'],
            ['Ty', 'Auch gut, danke. Auf Wiedersehen!', 'Też dobrze, dziękuję. Do widzenia!'],
            ['Pani Schmidt', 'Auf Wiedersehen!', 'Do widzenia!'],
          ],
        },
      },
    },
  },
};

if (typeof module !== 'undefined') module.exports = KURS;
