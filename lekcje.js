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
  mezczyzni: ['Jan', 'Pan Weber', 'Max', 'Sprzedawca', 'Paul', 'Pan Huber', 'Urzędnik', 'Lekarz'],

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
    '1.2': {
      cel: 'Przedstawisz się imieniem i nazwiskiem, zapytasz kogoś, jak się nazywa, i przedstawisz drugą osobę.',

      scenka: [
        {
          tytul: 'Pierwszy dzień kursu',
          opis: 'Jan przychodzi na kurs niemieckiego i poznaje nauczycielkę. Nie znają się, więc mówią do siebie „pan” i „pani”.',
          kwestie: [
            ['Pani Klein', 'Guten Tag und herzlich willkommen!', 'Dzień dobry i serdecznie witamy!'],
            ['Jan', 'Guten Tag!', 'Dzień dobry!'],
            ['Pani Klein', 'Ich bin Sabine Klein. Wie heißen Sie?', 'Jestem Sabine Klein. Jak się pan nazywa?'],
            ['Jan', 'Ich heiße Jan Nowak.', 'Nazywam się Jan Nowak.'],
            ['Pani Klein', 'Nowak ist Ihr Nachname?', 'Nowak to pana nazwisko?'],
            ['Jan', 'Ja, Nowak ist mein Nachname. Mein Vorname ist Jan.', 'Tak, Nowak to moje nazwisko. Mam na imię Jan.'],
            ['Pani Klein', 'Freut mich, Herr Nowak!', 'Miło mi, panie Nowak!'],
            ['Jan', 'Freut mich auch!', 'Mnie również!'],
          ],
        },
        {
          tytul: 'Na przerwie',
          opis: 'Jan rozmawia z Marią, która też chodzi na kurs. Na kursie wszyscy szybko przechodzą na „ty”.',
          kwestie: [
            ['Maria', 'Hallo! Ich bin Maria. Wie heißt du?', 'Cześć! Jestem Maria. Jak masz na imię?'],
            ['Jan', 'Ich heiße Jan. Freut mich!', 'Mam na imię Jan. Miło mi!'],
            ['Maria', 'Freut mich auch! Und wer ist das?', 'Mnie też! A kto to jest?'],
            ['Jan', 'Das ist Paul. Er ist auch neu hier.', 'To jest Paul. On też jest tu nowy.'],
            ['Paul', 'Hallo, Maria!', 'Cześć, Mario!'],
            ['Maria', 'Hallo, Paul!', 'Cześć, Paul!'],
          ],
        },
      ],

      slowa: [
        { de: 'Wie heißen Sie?', pl: 'Jak się pan / pani nazywa?', czyt: 'wi hajsen zi', przyklad: ['Guten Tag! Wie heißen Sie?', 'Dzień dobry! Jak się pani nazywa?'] },
        { de: 'Wie heißt du?', pl: 'Jak masz na imię? (do znajomych)', czyt: 'wi hajst du', przyklad: ['Hallo! Wie heißt du?', 'Cześć! Jak masz na imię?'] },
        { de: 'ich heiße', pl: 'nazywam się', czyt: 'ich hajse', przyklad: ['Ich heiße Jan Nowak.', 'Nazywam się Jan Nowak.'] },
        { de: 'Name', rodzajnik: 'der', mn: 'die Namen', pl: 'nazwisko; imię i nazwisko', czyt: 'name', przyklad: ['Mein Name ist Nowak.', 'Nazywam się Nowak.'] },
        { de: 'Vorname', rodzajnik: 'der', mn: 'die Vornamen', pl: 'imię', czyt: 'forname', przyklad: ['Mein Vorname ist Jan.', 'Mam na imię Jan.'] },
        { de: 'Nachname', rodzajnik: 'der', mn: 'die Nachnamen', pl: 'nazwisko (na formularzu)', czyt: 'nachname', przyklad: ['Wie ist Ihr Nachname?', 'Jak brzmi pana nazwisko?'] },
        { de: 'ich bin', pl: 'jestem', czyt: 'ich bin', przyklad: ['Ich bin Anna.', 'Jestem Anna.'] },
        { de: 'du bist', pl: 'jesteś', czyt: 'du bist', przyklad: ['Wer bist du?', 'Kim jesteś?'] },
        { de: 'Sie sind', pl: 'pan jest / pani jest', czyt: 'zi zint', przyklad: ['Sind Sie Frau Klein?', 'Czy pani jest panią Klein?'] },
        { de: 'das ist', pl: 'to jest', czyt: 'das ist', przyklad: ['Das ist Paul.', 'To jest Paul.'] },
        { de: 'Wer ist das?', pl: 'Kto to jest?', czyt: 'wer ist das', przyklad: ['Und wer ist das?', 'A kto to jest?'] },
        { de: 'Freut mich!', pl: 'Miło mi!', czyt: 'frojt mich', uwaga: 'Odpowiedź: „Freut mich auch!” — „Mnie też miło!”.', przyklad: ['Freut mich, Frau Klein!', 'Miło mi, pani Klein!'] },
        { de: 'Herzlich willkommen!', pl: 'Serdecznie witamy!', czyt: 'herclich wilkomen', przyklad: ['Herzlich willkommen im Kurs!', 'Serdecznie witamy na kursie!'] },
        { de: 'ja', pl: 'tak', czyt: 'ja', przyklad: ['Ja, ich bin Jan.', 'Tak, jestem Jan.'] },
        { de: 'nein', pl: 'nie', czyt: 'najn', przyklad: ['Nein, ich heiße Paul.', 'Nie, nazywam się Paul.'] },
      ],

      gramatyka: {
        tytul: '„Ich bin”, „ich heiße” — czasownik zależy od osoby',
        akapity: [
          'Po niemiecku, tak jak po polsku, czasownik zmienia się zależnie od osoby: <b lang="de">ich bin</b> — jestem, <b lang="de">du bist</b> — jesteś. Różnica: po niemiecku osobę mówimy zawsze. Samo <span lang="de">„bin”</span> nie wystarczy — mówimy <span lang="de">„ich bin”</span>.',
          '<b lang="de">sein</b> (być) jest nieregularny: każdą formę trzeba zapamiętać, tak jak po polsku „jestem, jesteś, jest”. <b lang="de">heißen</b> (nazywać się) jest regularny — o końcówkach takich czasowników więcej w następnej lekcji.',
        ],
        tabela: {
          naglowki: ['', 'sein — być', 'heißen — nazywać się'],
          wiersze: [
            ['ja', 'ich bin', 'ich heiße'],
            ['ty', 'du bist', 'du heißt'],
            ['on', 'er ist', 'er heißt'],
            ['ona', 'sie ist', 'sie heißt'],
            ['pan / pani', 'Sie sind', 'Sie heißen'],
          ],
        },
        wiecej: [
          '<b>Trzy sposoby, żeby się przedstawić.</b> <span lang="de">Ich heiße Jan.</span> · <span lang="de">Ich bin Jan.</span> · <span lang="de">Mein Name ist Jan Nowak.</span> Wszystkie są dobre. Ostatni brzmi najbardziej oficjalnie — pasuje do urzędu i do lekarza.',
          '<b>Imię i nazwisko.</b> <span lang="de">Vorname</span> to imię, <span lang="de">Nachname</span> to nazwisko. Na formularzach zobaczysz też <span lang="de">Familienname</span> — to również nazwisko. Gdy w urzędzie pytają o <span lang="de">Name</span>, zwykle chodzi o nazwisko.',
          '<b>Wielka litera ma znaczenie.</b> <span lang="de">Sie sind</span> (wielką literą) to „pan jest / pani jest”, a <span lang="de">sie ist</span> (małą) to „ona jest”. W mowie różnicę słychać po czasowniku: <span lang="de">sind</span> albo <span lang="de">ist</span>.',
          '<b>Litera ß</b> w <span lang="de">heißen</span> czyta się jak zwykłe ostre „s”: [hajsen].',
        ],
      },

      cwiczenia: [
        { polecenie: 'Pani w urzędzie chce wiedzieć, jak się nazywasz. O co pyta?', opcje: ['Wie heißen Sie?', 'Wie heißt du?', 'Wer ist das?', 'Wie geht es Ihnen?'], poprawna: 'Wie heißen Sie?', jezykOpcji: 'de' },
        { polecenie: 'Na placu zabaw pytasz małą dziewczynkę o imię. Co mówisz?', opcje: ['Wie heißt du?', 'Wie heißen Sie?', 'Wie geht es Ihnen?', 'Auf Wiedersehen!'], poprawna: 'Wie heißt du?', jezykOpcji: 'de', wyjasnienie: 'Do dzieci mówimy na „ty”: „Wie heißt du?”.' },
        { polecenie: 'Uzupełnij:', tekst: 'Ich ___ Jan.', jezyk: 'de', opcje: ['bin', 'bist', 'sind'], poprawna: 'bin', jezykOpcji: 'de', wyjasnienie: '„ich bin” — jestem.' },
        { polecenie: 'Uzupełnij:', tekst: 'Wer ___ du?', jezyk: 'de', opcje: ['bist', 'bin', 'ist'], poprawna: 'bist', jezykOpcji: 'de', wyjasnienie: '„du bist” — jesteś.' },
        { polecenie: 'Uzupełnij. Pytasz pana w urzędzie:', tekst: 'Wie ___ Sie?', jezyk: 'de', opcje: ['heißen', 'heißt', 'heiße'], poprawna: 'heißen', jezykOpcji: 'de', wyjasnienie: 'Z „Sie” czasownik ma końcówkę -en: „Sie heißen”.' },
        { polecenie: 'Uzupełnij:', tekst: 'Wer ist das? — Das ___ Maria.', jezyk: 'de', opcje: ['ist', 'bin', 'sind'], poprawna: 'ist', jezykOpcji: 'de' },
        { polecenie: 'Ktoś mówi: „Ich heiße Klein.” Co odpowiadasz?', opcje: ['Freut mich!', 'Gute Nacht!', 'Bis morgen!', 'Tschüss!'], poprawna: 'Freut mich!', jezykOpcji: 'de' },
        { polecenie: 'Przedstawiasz koleżance swojego kolegę Paula. Co mówisz?', opcje: ['Das ist Paul.', 'Ich bin Paul.', 'Wer ist Paul?', 'Du bist Paul.'], poprawna: 'Das ist Paul.', jezykOpcji: 'de' },
        { polecenie: 'W formularzu jest rubryka „Vorname”. Co w niej wpisujesz?', opcje: ['imię', 'nazwisko', 'miasto', 'datę urodzenia'], poprawna: 'imię' },
      ],

      rozumienie: {
        sluchanie: true,
        tytul: 'Trzy krótkie rozmowy',
        polecenie: 'Posłuchaj każdej rozmowy i odpowiedz na pytania. Jeśli nie zrozumiesz, posłuchaj jeszcze raz albo pokaż tekst.',
        teksty: [
          {
            tytul: 'Rozmowa 1',
            kwestie: [
              ['Recepcjonistka', 'Guten Tag! Wie heißen Sie, bitte?', 'Dzień dobry! Jak się pan nazywa?'],
              ['Pan Huber', 'Mein Name ist Huber.', 'Nazywam się Huber.'],
              ['Recepcjonistka', 'Und Ihr Vorname?', 'A pana imię?'],
              ['Pan Huber', 'Thomas.', 'Thomas.'],
              ['Recepcjonistka', 'Danke, Herr Huber. Herzlich willkommen!', 'Dziękuję, panie Huber. Serdecznie witamy!'],
            ],
            pytania: [
              { pytanie: 'Jakie nazwisko ma ten pan?', opcje: ['Huber', 'Thomas', 'Weber'], poprawna: 'Huber' },
              { pytanie: 'Jakie ma imię?', opcje: ['Paul', 'Thomas', 'Jan'], poprawna: 'Thomas' },
            ],
          },
          {
            tytul: 'Rozmowa 2',
            kwestie: [
              ['Lisa', 'Hallo! Ich bin Lisa. Und du?', 'Cześć! Jestem Lisa. A ty?'],
              ['Max', 'Ich heiße Max. Freut mich!', 'Mam na imię Max. Miło mi!'],
              ['Lisa', 'Freut mich auch! Wer ist das?', 'Mnie też! Kto to jest?'],
              ['Max', 'Das ist Paul.', 'To jest Paul.'],
            ],
            pytania: [
              { pytanie: 'Jak ma na imię chłopak, który rozmawia z Lisą?', opcje: ['Paul', 'Max', 'Jan'], poprawna: 'Max' },
              { pytanie: 'Jak te osoby zwracają się do siebie?', opcje: ['per pan / pani', 'na „ty”'], poprawna: 'na „ty”' },
            ],
          },
          {
            tytul: 'Rozmowa 3',
            kwestie: [
              ['Pan Weber', 'Guten Tag! Sind Sie Frau Klein?', 'Dzień dobry! Czy pani jest panią Klein?'],
              ['Pani Becker', 'Nein, ich bin Frau Becker. Das ist Frau Klein.', 'Nie, jestem pani Becker. To jest pani Klein.'],
              ['Pan Weber', 'Ach so! Danke.', 'Aha! Dziękuję.'],
            ],
            pytania: [
              { pytanie: 'Kogo szuka pan Weber?', opcje: ['pani Klein', 'pani Becker', 'pana Hubera'], poprawna: 'pani Klein' },
              { pytanie: 'Z kim rozmawia?', opcje: ['z panią Klein', 'z panią Becker'], poprawna: 'z panią Becker' },
            ],
          },
        ],
      },

      mowienie: {
        zdania: [
          ['Wie heißen Sie?', 'Jak się pan / pani nazywa?'],
          ['Ich heiße Jan Nowak.', 'Nazywam się Jan Nowak.'],
          ['Mein Vorname ist Jan.', 'Mam na imię Jan.'],
          ['Wie heißt du?', 'Jak masz na imię?'],
          ['Freut mich!', 'Miło mi!'],
          ['Das ist Maria.', 'To jest Maria.'],
        ],
        pisanie: {
          polecenie: 'Na kursie poznajesz panią Klein. Napisz waszą rozmowę: przywitaj się, przedstaw się swoim imieniem i nazwiskiem i powiedz, że miło ci ją poznać.',
          wzor: [
            ['Pani Klein', 'Guten Tag! Wie heißen Sie?', 'Dzień dobry! Jak się pan / pani nazywa?'],
            ['Ty', 'Guten Tag! Ich heiße Jan Nowak.', 'Dzień dobry! Nazywam się Jan Nowak.'],
            ['Pani Klein', 'Freut mich! Ich bin Sabine Klein.', 'Miło mi! Jestem Sabine Klein.'],
            ['Ty', 'Freut mich auch, Frau Klein!', 'Mnie też miło, pani Klein!'],
          ],
        },
      },
    },
    '1.3': {
      cel: 'Powiesz, skąd pochodzisz i gdzie mieszkasz, i zapytasz o to innych. Poznasz końcówki niemieckich czasowników.',

      scenka: [
        {
          tytul: 'Na kursie: skąd jesteście?',
          opis: 'Pani Klein pyta uczestników kursu, skąd pochodzą i gdzie mieszkają. Mówi do nich „pan” i „pani”.',
          kwestie: [
            ['Pani Klein', 'Herr Nowak, woher kommen Sie?', 'Panie Nowak, skąd pan pochodzi?'],
            ['Jan', 'Ich komme aus Polen.', 'Pochodzę z Polski.'],
            ['Pani Klein', 'Und wo wohnen Sie?', 'A gdzie pan mieszka?'],
            ['Jan', 'Ich wohne jetzt in Berlin.', 'Teraz mieszkam w Berlinie.'],
            ['Pani Klein', 'Und Sie, Frau Rossi? Woher kommen Sie?', 'A pani, pani Rossi? Skąd pani pochodzi?'],
            ['Maria', 'Ich komme aus Italien, aus Rom.', 'Pochodzę z Włoch, z Rzymu.'],
            ['Pani Klein', 'Und wo wohnen Sie?', 'A gdzie pani mieszka?'],
            ['Maria', 'Ich wohne in Potsdam.', 'Mieszkam w Poczdamie.'],
          ],
        },
        {
          tytul: 'Przy kawie',
          opis: 'Po lekcji Jan i Maria piją kawę i mówią sobie na „ty”.',
          kwestie: [
            ['Maria', 'Jan, woher kommst du genau?', 'Janku, skąd dokładnie jesteś?'],
            ['Jan', 'Ich komme aus Krakau. Das ist in Polen.', 'Jestem z Krakowa. To jest w Polsce.'],
            ['Maria', 'Und wohnst du schon lange hier?', 'A długo już tu mieszkasz?'],
            ['Jan', 'Nein, ich wohne erst seit Mai hier.', 'Nie, mieszkam tu dopiero od maja.'],
            ['Maria', 'Berlin ist schön, oder?', 'Berlin jest piękny, prawda?'],
            ['Jan', 'Ja! Aber Krakau ist auch schön.', 'Tak! Ale Kraków też jest piękny.'],
          ],
        },
      ],

      slowa: [
        { de: 'Woher kommen Sie?', pl: 'Skąd pan / pani pochodzi?', czyt: 'woher komen zi', przyklad: ['Frau Klein, woher kommen Sie?', 'Pani Klein, skąd pani pochodzi?'] },
        { de: 'Woher kommst du?', pl: 'Skąd jesteś? (do znajomych)', czyt: 'woher komst du', przyklad: ['Hallo, Maria! Woher kommst du?', 'Cześć, Mario! Skąd jesteś?'] },
        { de: 'kommen', pl: 'przychodzić; pochodzić', czyt: 'komen', przyklad: ['Ich komme aus Polen.', 'Pochodzę z Polski.'] },
        { de: 'Wo wohnen Sie?', pl: 'Gdzie pan / pani mieszka?', czyt: 'wo wonen zi', przyklad: ['Und wo wohnen Sie jetzt?', 'A gdzie pan teraz mieszka?'] },
        { de: 'Wo wohnst du?', pl: 'Gdzie mieszkasz? (do znajomych)', czyt: 'wo wonst du', przyklad: ['Anna, wo wohnst du?', 'Anno, gdzie mieszkasz?'] },
        { de: 'wohnen', pl: 'mieszkać', czyt: 'wonen', przyklad: ['Ich wohne in Berlin.', 'Mieszkam w Berlinie.'] },
        { de: 'aus', pl: 'z (skądś, np. z Polski)', czyt: 'ałs', przyklad: ['Paul kommt aus Österreich.', 'Paul pochodzi z Austrii.'] },
        { de: 'Polen', pl: 'Polska', czyt: 'polen', przyklad: ['Krakau ist in Polen.', 'Kraków jest w Polsce.'] },
        { de: 'Deutschland', pl: 'Niemcy', czyt: 'dojczlant', przyklad: ['Wir wohnen jetzt in Deutschland.', 'Mieszkamy teraz w Niemczech.'] },
        { de: 'Österreich', pl: 'Austria', czyt: 'esterajch', przyklad: ['Wien ist in Österreich.', 'Wiedeń jest w Austrii.'] },
        { de: 'jetzt', pl: 'teraz', czyt: 'ject', przyklad: ['Maria wohnt jetzt in Potsdam.', 'Maria mieszka teraz w Poczdamie.'] },
        { de: 'hier', pl: 'tutaj', czyt: 'hir', przyklad: ['Ich wohne hier.', 'Mieszkam tutaj.'] },
        { de: 'Land', rodzajnik: 'das', mn: 'die Länder', pl: 'kraj', czyt: 'lant', przyklad: ['Polen ist ein Land in Europa.', 'Polska to kraj w Europie.'] },
        { de: 'Stadt', rodzajnik: 'die', mn: 'die Städte', pl: 'miasto', czyt: 'sztat', przyklad: ['Berlin ist eine Stadt in Deutschland.', 'Berlin to miasto w Niemczech.'] },
      ],

      gramatyka: {
        tytul: 'Końcówki czasownika: ich wohne, du wohnst, er wohnt',
        akapity: [
          'Większość niemieckich czasowników odmienia się tak samo. Od bezokolicznika odcinamy <b lang="de">-en</b> (<span lang="de">wohn-en</span>, <span lang="de">komm-en</span>) i dokładamy końcówkę.',
          'Końcówki do zapamiętania: <b>ich -e, du -st, er / sie -t, wir -en, Sie -en</b>. Forma dla „Sie” (pan / pani) wygląda tak samo jak bezokolicznik — tę zapamiętasz najłatwiej.',
          'Jak po polsku: <span lang="de">ich wohne</span> — mieszkam, <span lang="de">du wohnst</span> — mieszkasz, <span lang="de">er wohnt</span> — mieszka. Tylko po niemiecku zawsze mówimy też osobę: <span lang="de">ich</span>, <span lang="de">du</span>, <span lang="de">er</span>.',
        ],
        tabela: {
          naglowki: ['', 'wohnen — mieszkać', 'kommen — pochodzić'],
          wiersze: [
            ['ja', 'ich wohne', 'ich komme'],
            ['ty', 'du wohnst', 'du kommst'],
            ['on', 'er wohnt', 'er kommt'],
            ['ona', 'sie wohnt', 'sie kommt'],
            ['my', 'wir wohnen', 'wir kommen'],
            ['pan / pani', 'Sie wohnen', 'Sie kommen'],
          ],
        },
        wiecej: [
          '<b>Pytania: Wie? Wo? Woher?</b> <span lang="de">Wie</span> — jak, <span lang="de">Wo</span> — gdzie, <span lang="de">Woher</span> — skąd. Po słowie pytającym od razu stoi czasownik: <span lang="de">Wo wohnen Sie?</span> · <span lang="de">Woher kommst du?</span>',
          '<b>Uwaga na „wo”.</b> Niemieckie <span lang="de">wo</span> znaczy „gdzie”. „Kto” to <span lang="de">wer</span> — łatwo je pomylić.',
          '<b>aus czy in?</b> Skąd? — <span lang="de">aus</span>: <span lang="de">Ich komme aus Polen.</span> Gdzie? — <span lang="de">in</span>: <span lang="de">Ich wohne in Berlin.</span> Przed nazwami miast i większości krajów nie ma rodzajnika.',
          '<b>Polskie miasta po niemiecku.</b> Kraków to <span lang="de">Krakau</span>, Warszawa — <span lang="de">Warschau</span>. Możesz mówić po polsku „Kraków”, ale warto rozpoznać niemiecką nazwę, gdy ją usłyszysz.',
          '<b>Pozostałe osoby</b> — „wy” (<span lang="de">ihr wohnt</span>) i „oni” (<span lang="de">sie wohnen</span>) — poznasz w kolejnych lekcjach.',
        ],
      },

      cwiczenia: [
        { polecenie: 'Uzupełnij:', tekst: 'Ich ___ in Berlin.', jezyk: 'de', opcje: ['wohne', 'wohnst', 'wohnt'], poprawna: 'wohne', jezykOpcji: 'de', wyjasnienie: 'Z „ich” końcówka -e: „ich wohne”.' },
        { polecenie: 'Uzupełnij:', tekst: 'Woher ___ du?', jezyk: 'de', opcje: ['kommst', 'komme', 'kommen'], poprawna: 'kommst', jezykOpcji: 'de', wyjasnienie: 'Z „du” końcówka -st: „du kommst”.' },
        { polecenie: 'Uzupełnij:', tekst: 'Maria ___ aus Italien.', jezyk: 'de', opcje: ['kommt', 'komme', 'kommst'], poprawna: 'kommt', jezykOpcji: 'de', wyjasnienie: 'Maria to „ona” (sie), więc końcówka -t: „sie kommt”.' },
        { polecenie: 'Uzupełnij. Pytasz panią Becker:', tekst: 'Wo ___ Sie?', jezyk: 'de', opcje: ['wohnen', 'wohnst', 'wohne'], poprawna: 'wohnen', jezykOpcji: 'de', wyjasnienie: 'Z „Sie” końcówka -en: „Sie wohnen”.' },
        { polecenie: 'Uzupełnij:', tekst: 'Ich komme ___ Polen.', jezyk: 'de', opcje: ['aus', 'in'], poprawna: 'aus', jezykOpcji: 'de', wyjasnienie: 'Skąd? — „aus”. Gdzie? — „in”.' },
        { polecenie: 'Uzupełnij:', tekst: 'Ich wohne ___ Deutschland.', jezyk: 'de', opcje: ['in', 'aus'], poprawna: 'in', jezykOpcji: 'de', wyjasnienie: 'Gdzie? — „in”. Skąd? — „aus”.' },
        { polecenie: 'Pan w urzędzie pyta: „Woher kommen Sie?”. Co odpowiadasz?', opcje: ['Ich komme aus Polen.', 'Ich wohne in Berlin.', 'Ich heiße Jan.', 'Gut, danke.'], poprawna: 'Ich komme aus Polen.', jezykOpcji: 'de', wyjasnienie: '„Woher?” znaczy „skąd?”. Odpowiadamy: „Ich komme aus…”.' },
        { polecenie: 'Chcesz zapytać sąsiadkę, panią Becker, gdzie mieszka. Co mówisz?', opcje: ['Wo wohnen Sie?', 'Wo wohnst du?', 'Woher kommen Sie?', 'Wie heißen Sie?'], poprawna: 'Wo wohnen Sie?', jezykOpcji: 'de', wyjasnienie: 'Do pani Becker mówimy „Sie”, a „gdzie” to „wo”.' },
        { polecenie: 'Co znaczy „Woher?”', opcje: ['skąd?', 'gdzie?', 'jak?', 'kto?'], poprawna: 'skąd?' },
      ],

      rozumienie: {
        sluchanie: false,
        tytul: 'Kto jest na kursie?',
        polecenie: 'Przeczytaj, jak przedstawiają się trzy osoby z kursu, i odpowiedz na pytania. Tłumaczenia tu nie ma — spróbuj zrozumieć tekst bez niego. Zdanie możesz też odsłuchać, gdy w nie stukniesz.',
        teksty: [
          {
            tytul: 'Ewa',
            kwestie: [
              ['Ewa', 'Hallo! Ich heiße Ewa Kowalska.'],
              ['Ewa', 'Ich komme aus Polen, aus Warschau.'],
              ['Ewa', 'Ich wohne jetzt in Hamburg.'],
            ],
            pytania: [
              { pytanie: 'Skąd pochodzi Ewa?', opcje: ['z Polski', 'z Niemiec', 'z Austrii'], poprawna: 'z Polski' },
              { pytanie: 'Gdzie teraz mieszka?', opcje: ['w Warszawie', 'w Hamburgu', 'w Berlinie'], poprawna: 'w Hamburgu' },
            ],
          },
          {
            tytul: 'Pan Huber',
            kwestie: [
              ['Pan Huber', 'Guten Tag! Mein Name ist Huber, Thomas Huber.'],
              ['Pan Huber', 'Ich komme aus Österreich, aus Wien.'],
              ['Pan Huber', 'Ich wohne in Berlin. Berlin ist eine schöne Stadt.'],
            ],
            pytania: [
              { pytanie: 'Jakie imię ma pan Huber?', opcje: ['Thomas', 'Huber', 'Wien'], poprawna: 'Thomas' },
              { pytanie: 'Skąd pochodzi?', opcje: ['z Niemiec', 'z Austrii', 'z Polski'], poprawna: 'z Austrii' },
            ],
          },
          {
            tytul: 'Maria',
            kwestie: [
              ['Maria', 'Hallo! Ich bin Maria.'],
              ['Maria', 'Ich komme aus Italien, aus Rom.'],
              ['Maria', 'Ich wohne jetzt in Potsdam.'],
            ],
            pytania: [
              { pytanie: 'Skąd pochodzi Maria?', opcje: ['z Polski', 'z Włoch', 'z Niemiec'], poprawna: 'z Włoch' },
              { pytanie: 'Gdzie mieszka?', opcje: ['w Rzymie', 'w Berlinie', 'w Poczdamie'], poprawna: 'w Poczdamie' },
            ],
          },
        ],
      },

      mowienie: {
        zdania: [
          ['Ich komme aus Polen.', 'Pochodzę z Polski.'],
          ['Ich wohne in Deutschland.', 'Mieszkam w Niemczech.'],
          ['Woher kommen Sie?', 'Skąd pan / pani pochodzi?'],
          ['Wo wohnen Sie?', 'Gdzie pan / pani mieszka?'],
          ['Woher kommst du?', 'Skąd jesteś?'],
          ['Ich komme aus Krakau, aus Polen.', 'Jestem z Krakowa, z Polski.'],
        ],
        pisanie: {
          polecenie: 'Przedstaw się grupie na kursie: napisz, jak się nazywasz, skąd pochodzisz i gdzie teraz mieszkasz. Wpisz swoje prawdziwe dane.',
          wzor: [
            ['Ty', 'Guten Tag! Ich heiße Jan Nowak.', 'Dzień dobry! Nazywam się Jan Nowak.'],
            ['Ty', 'Ich komme aus Polen, aus Krakau.', 'Pochodzę z Polski, z Krakowa.'],
            ['Ty', 'Ich wohne jetzt in Berlin.', 'Teraz mieszkam w Berlinie.'],
          ],
        },
      },
    },
    '1.4': {
      cel: 'Poradzisz sobie, gdy czegoś nie rozumiesz: poprosisz o powtórzenie i wolniejsze mówienie, zapytasz, co znaczy słowo, i powiesz, jakie znasz języki.',

      scenka: [
        {
          tytul: 'W urzędzie',
          opis: 'Jan załatwia sprawę w urzędzie. Urzędnik mówi szybko, a Jan nie wszystko rozumie.',
          kwestie: [
            ['Urzędnik', 'Guten Tag! Was kann ich für Sie tun?', 'Dzień dobry! W czym mogę panu pomóc?'],
            ['Jan', 'Entschuldigung, wie bitte?', 'Przepraszam, słucham?'],
            ['Urzędnik', 'Was kann ich für Sie tun?', 'W czym mogę panu pomóc?'],
            ['Jan', 'Ich verstehe nicht. Ich spreche nur ein bisschen Deutsch.', 'Nie rozumiem. Mówię tylko trochę po niemiecku.'],
            ['Urzędnik', 'Kein Problem. Sprechen Sie Englisch?', 'Nie ma problemu. Mówi pan po angielsku?'],
            ['Jan', 'Nein, leider nicht. Langsamer, bitte.', 'Nie, niestety nie. Proszę wolniej.'],
            ['Urzędnik', 'Gut. Ihr Name, bitte?', 'Dobrze. Pana nazwisko, proszę?'],
            ['Jan', 'Nowak. Jan Nowak.', 'Nowak. Jan Nowak.'],
          ],
        },
        {
          tytul: 'Na ulicy',
          opis: 'Turystka pyta Jana o drogę. Jan nie dosłyszał, a potem nie zna odpowiedzi.',
          kwestie: [
            ['Turystka', 'Entschuldigung! Wo ist hier der Bahnhof?', 'Przepraszam! Gdzie tu jest dworzec?'],
            ['Jan', 'Wie bitte? Noch einmal, bitte.', 'Słucham? Jeszcze raz, proszę.'],
            ['Turystka', 'Wo ist der Bahnhof?', 'Gdzie jest dworzec?'],
            ['Jan', 'Tut mir leid, ich weiß nicht. Ich bin nicht von hier.', 'Przykro mi, nie wiem. Nie jestem stąd.'],
            ['Turystka', 'Ach so. Trotzdem danke!', 'Aha. I tak dziękuję!'],
            ['Jan', 'Bitte, kein Problem.', 'Proszę, nie ma problemu.'],
          ],
        },
      ],

      slowa: [
        { de: 'Entschuldigung!', pl: 'Przepraszam!', czyt: 'entszuldigung', przyklad: ['Entschuldigung, wie bitte?', 'Przepraszam, słucham?'] },
        { de: 'Wie bitte?', pl: 'Słucham? Proszę? (gdy nie dosłyszysz)', czyt: 'wi bite', przyklad: ['Wie bitte? Noch einmal, bitte.', 'Słucham? Jeszcze raz, proszę.'] },
        { de: 'Ich verstehe nicht.', pl: 'Nie rozumiem.', czyt: 'ich fersztee nicht', przyklad: ['Entschuldigung, ich verstehe nicht.', 'Przepraszam, nie rozumiem.'] },
        { de: 'Langsamer, bitte.', pl: 'Wolniej, proszę.', czyt: 'langzamer, bite', przyklad: ['Langsamer, bitte. Ich verstehe nicht.', 'Proszę wolniej. Nie rozumiem.'] },
        { de: 'Noch einmal, bitte.', pl: 'Jeszcze raz, proszę.', czyt: 'noch ajnmal, bite', przyklad: ['Können Sie das noch einmal sagen?', 'Czy może pan to powtórzyć?'] },
        { de: 'Was bedeutet das?', pl: 'Co to znaczy?', czyt: 'was bedojtet das', przyklad: ['Entschuldigung, was bedeutet das?', 'Przepraszam, co to znaczy?'] },
        { de: 'Wie sagt man das auf Deutsch?', pl: 'Jak to się mówi po niemiecku?', czyt: 'wi zakt man das ałf dojcz', przyklad: ['Entschuldigung, wie sagt man das auf Deutsch?', 'Przepraszam, jak to się mówi po niemiecku?'] },
        { de: 'Ich weiß nicht.', pl: 'Nie wiem.', czyt: 'ich wajs nicht', przyklad: ['Tut mir leid, ich weiß nicht.', 'Przykro mi, nie wiem.'] },
        { de: 'Tut mir leid.', pl: 'Przykro mi.', czyt: 'tut mir lajt', przyklad: ['Tut mir leid, ich verstehe nicht.', 'Przykro mi, nie rozumiem.'] },
        { de: 'Kein Problem!', pl: 'Nie ma problemu!', czyt: 'kajn problem', przyklad: ['Kein Problem, ich spreche langsam.', 'Nie ma problemu, mówię powoli.'] },
        { de: 'sprechen', pl: 'mówić', czyt: 'szprechen', uwaga: 'Uwaga: „du sprichst”, „er spricht” — szczegóły w gramatyce.', przyklad: ['Sprechen Sie Polnisch?', 'Czy mówi pan po polsku?'] },
        { de: 'ein bisschen', pl: 'trochę', czyt: 'ajn bisien', przyklad: ['Ich spreche ein bisschen Deutsch.', 'Mówię trochę po niemiecku.'] },
        { de: 'Deutsch', pl: 'język niemiecki; po niemiecku', czyt: 'dojcz', przyklad: ['Ich lerne Deutsch.', 'Uczę się niemieckiego.'] },
        { de: 'Polnisch', pl: 'język polski; po polsku', czyt: 'polnisz', przyklad: ['Ich spreche Polnisch und ein bisschen Deutsch.', 'Mówię po polsku i trochę po niemiecku.'] },
        { de: 'Sprache', rodzajnik: 'die', mn: 'die Sprachen', pl: 'język (którym się mówi)', czyt: 'szprache', przyklad: ['Deutsch ist eine schwere Sprache.', 'Niemiecki to trudny język.'] },
        { de: 'Wort', rodzajnik: 'das', mn: 'die Wörter', pl: 'słowo', czyt: 'wort', przyklad: ['Was bedeutet das Wort?', 'Co znaczy to słowo?'] },
        { de: 'Frage', rodzajnik: 'die', mn: 'die Fragen', pl: 'pytanie', czyt: 'frage', przyklad: ['Ich habe eine Frage.', 'Mam pytanie.'] },
      ],

      gramatyka: {
        tytul: 'Dwa rodzaje pytań',
        akapity: [
          '<b>Pytania ze słowem pytającym</b> (<span lang="de">wie, wo, woher, was, wer</span>): najpierw słowo pytające, zaraz po nim czasownik. <span lang="de">Was bedeutet das?</span> · <span lang="de">Wo wohnen Sie?</span>',
          '<b>Pytania „tak / nie”</b>: czasownik stoi na samym początku. Po polsku dodajemy „czy”, a po niemiecku zamieniamy kolejność słów: <span lang="de">Sie sprechen Polnisch.</span> — Pan mówi po polsku. <span lang="de">Sprechen Sie Polnisch?</span> — Czy pan mówi po polsku?',
          'Na takie pytanie odpowiadamy <span lang="de">Ja</span> albo <span lang="de">Nein</span>, czasem z dodatkiem: <span lang="de">Ja, ein bisschen.</span> (Tak, trochę.) · <span lang="de">Nein, leider nicht.</span> (Nie, niestety nie.)',
        ],
        tabela: {
          naglowki: ['', 'zdanie', 'pytanie „tak / nie”'],
          wiersze: [
            ['pan / pani', 'Sie sprechen Deutsch.', 'Sprechen Sie Deutsch?'],
            ['ty', 'Du sprichst Polnisch.', 'Sprichst du Polnisch?'],
            ['on', 'Er wohnt in Berlin.', 'Wohnt er in Berlin?'],
            ['ona', 'Sie kommt aus Polen.', 'Kommt sie aus Polen?'],
          ],
        },
        wiecej: [
          '<b>„sprechen” jest trochę nieregularny.</b> <span lang="de">ich spreche</span>, ale <span lang="de">du sprichst</span> i <span lang="de">er / sie spricht</span> — w środku „e” zmienia się w „i”. Końcówki są takie same jak w poprzedniej lekcji. Forma z „Sie” jest regularna: <span lang="de">Sprechen Sie…?</span>',
          '<b>Ratunkowe zdania.</b> Gdy ktoś mówi za szybko, nie udawaj, że rozumiesz. Niemcy chętnie powtórzą: <span lang="de">Entschuldigung, ich verstehe nicht. Langsamer, bitte.</span> To grzeczne i zupełnie normalne.',
          '<b>„Wie bitte?”</b> to po prostu „Słucham?”. Samo <span lang="de">Was?</span> („Co?”) brzmi niegrzecznie.',
          '<b>Nazwy języków</b> piszemy wielką literą i bez słówka „po”: <span lang="de">Ich spreche Deutsch.</span> — Mówię po niemiecku.',
        ],
      },

      cwiczenia: [
        { polecenie: 'Urzędnik mówi bardzo szybko. Co mówisz?', opcje: ['Langsamer, bitte.', 'Tschüss!', 'Gute Nacht!', 'Freut mich!'], poprawna: 'Langsamer, bitte.', jezykOpcji: 'de' },
        { polecenie: 'Nie dosłyszysz, co powiedziała sprzedawczyni. Jak grzecznie poprosić o powtórzenie?', opcje: ['Wie bitte?', 'Was?', 'Bis morgen!', 'Danke schön!'], poprawna: 'Wie bitte?', jezykOpcji: 'de', wyjasnienie: '„Was?” znaczy „Co?” i brzmi niegrzecznie.' },
        { polecenie: 'Słyszysz nowe słowo i chcesz wiedzieć, co znaczy. O co pytasz?', opcje: ['Was bedeutet das?', 'Wie heißen Sie?', 'Woher kommen Sie?', 'Wo wohnen Sie?'], poprawna: 'Was bedeutet das?', jezykOpcji: 'de' },
        { polecenie: 'Turysta pyta cię o drogę, a ty jej nie znasz. Co mówisz?', opcje: ['Tut mir leid, ich weiß nicht.', 'Kein Problem!', 'Herzlich willkommen!', 'Freut mich!'], poprawna: 'Tut mir leid, ich weiß nicht.', jezykOpcji: 'de' },
        { polecenie: 'Uzupełnij. Pytasz pana w urzędzie:', tekst: '___ Sie Polnisch?', jezyk: 'de', opcje: ['Sprechen', 'Sprichst', 'Spreche'], poprawna: 'Sprechen', jezykOpcji: 'de', wyjasnienie: 'Z „Sie” czasownik ma końcówkę -en: „Sprechen Sie…?”.' },
        { polecenie: 'Jak zapytać kolegę: „Czy mówisz po niemiecku?”', opcje: ['Sprichst du Deutsch?', 'Sprechen du Deutsch?', 'Spreche du Deutsch?'], poprawna: 'Sprichst du Deutsch?', jezykOpcji: 'de', wyjasnienie: 'W pytaniu „tak / nie” czasownik stoi na początku. Z „du”: „sprichst”.' },
        { polecenie: 'Pani pyta: „Sprechen Sie Deutsch?”. Mówisz trochę. Co odpowiadasz?', opcje: ['Ja, ein bisschen.', 'Nein, danke.', 'Guten Tag!', 'Ich komme aus Polen.'], poprawna: 'Ja, ein bisschen.', jezykOpcji: 'de' },
        { polecenie: 'Uzupełnij, żeby powiedzieć „Nie rozumiem”:', tekst: 'Ich ___ nicht.', jezyk: 'de', opcje: ['verstehe', 'verstehst', 'versteht'], poprawna: 'verstehe', jezykOpcji: 'de', wyjasnienie: 'Z „ich” końcówka -e: „ich verstehe”.' },
        { polecenie: 'Co znaczy „Tut mir leid”?', opcje: ['Przykro mi.', 'Nie ma problemu.', 'Nie wiem.', 'Jeszcze raz.'], poprawna: 'Przykro mi.' },
      ],

      rozumienie: {
        sluchanie: true,
        tytul: 'Trzy krótkie rozmowy',
        polecenie: 'Posłuchaj każdej rozmowy i odpowiedz na pytania. Jeśli nie zrozumiesz, posłuchaj jeszcze raz albo pokaż tekst.',
        teksty: [
          {
            tytul: 'Rozmowa 1',
            kwestie: [
              ['Pani Becker', 'Entschuldigung, sprechen Sie Polnisch?', 'Przepraszam, czy mówi pan po polsku?'],
              ['Pan Weber', 'Nein, tut mir leid. Ich spreche Deutsch und Englisch.', 'Nie, przykro mi. Mówię po niemiecku i po angielsku.'],
              ['Pani Becker', 'Ach so. Kein Problem.', 'Aha. Nie ma problemu.'],
            ],
            pytania: [
              { pytanie: 'Czy pan Weber mówi po polsku?', opcje: ['tak', 'nie', 'trochę'], poprawna: 'nie' },
              { pytanie: 'Jakie języki zna pan Weber?', opcje: ['niemiecki i angielski', 'polski i niemiecki', 'tylko niemiecki'], poprawna: 'niemiecki i angielski' },
            ],
          },
          {
            tytul: 'Rozmowa 2',
            kwestie: [
              ['Max', 'Hallo, Anna! Was bedeutet „Feierabend”?', 'Cześć, Anno! Co znaczy „Feierabend”?'],
              ['Anna', 'Das bedeutet: Die Arbeit ist vorbei.', 'To znaczy: praca się skończyła.'],
              ['Max', 'Ach so! Danke, Anna.', 'Aha! Dzięki, Anno.'],
            ],
            pytania: [
              { pytanie: 'O co pyta Max?', opcje: ['co znaczy jakieś słowo', 'gdzie mieszka Anna', 'skąd jest Anna'], poprawna: 'co znaczy jakieś słowo' },
              { pytanie: 'Co znaczy „Feierabend”?', opcje: ['koniec pracy', 'śniadanie', 'urlop'], poprawna: 'koniec pracy' },
            ],
          },
          {
            tytul: 'Rozmowa 3',
            kwestie: [
              ['Urzędniczka', 'Wie ist Ihr Nachname?', 'Jak brzmi pana nazwisko?'],
              ['Jan', 'Wie bitte? Langsamer, bitte.', 'Słucham? Wolniej, proszę.'],
              ['Urzędniczka', 'Ihr Nachname, bitte.', 'Pana nazwisko, proszę.'],
              ['Jan', 'Ach so! Nowak.', 'Aha! Nowak.'],
            ],
            pytania: [
              { pytanie: 'O co prosi Jan najpierw?', opcje: ['żeby mówić wolniej', 'o długopis', 'o formularz'], poprawna: 'żeby mówić wolniej' },
              { pytanie: 'O co pyta urzędniczka?', opcje: ['o nazwisko', 'o imię', 'o miasto'], poprawna: 'o nazwisko' },
            ],
          },
        ],
      },

      mowienie: {
        zdania: [
          ['Entschuldigung, ich verstehe nicht.', 'Przepraszam, nie rozumiem.'],
          ['Langsamer, bitte.', 'Wolniej, proszę.'],
          ['Noch einmal, bitte.', 'Jeszcze raz, proszę.'],
          ['Was bedeutet das?', 'Co to znaczy?'],
          ['Sprechen Sie Polnisch?', 'Czy mówi pan / pani po polsku?'],
          ['Ich spreche ein bisschen Deutsch.', 'Mówię trochę po niemiecku.'],
        ],
        pisanie: {
          polecenie: 'Lekarz mówi do ciebie bardzo szybko. Napisz, co mu odpowiesz: przeproś, powiedz, że nie rozumiesz i że mówisz tylko trochę po niemiecku, i poproś, żeby mówił wolniej i powtórzył.',
          wzor: [
            ['Ty', 'Entschuldigung, ich verstehe nicht.', 'Przepraszam, nie rozumiem.'],
            ['Ty', 'Ich spreche nur ein bisschen Deutsch.', 'Mówię tylko trochę po niemiecku.'],
            ['Ty', 'Langsamer, bitte. Noch einmal, bitte.', 'Wolniej, proszę. Jeszcze raz, proszę.'],
            ['Lekarz', 'Kein Problem.', 'Nie ma problemu.'],
          ],
        },
      },
    },
  },
};

if (typeof module !== 'undefined') module.exports = KURS;
