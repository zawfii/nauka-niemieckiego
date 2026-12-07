// Logika bez dostępu do strony: fiszki, daty, ćwiczenia, wybór głosu.
// Działa w przeglądarce (globalne L) i w Node (test.js).
const L = (() => {
  // pudełko → za ile dni wraca fiszka
  const ODSTEPY = { 1: 1, 2: 2, 3: 4, 4: 8, 5: 16 };

  function dzis(d = new Date()) {
    const p = n => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
  }
  const naDate = s => { const [r, m, d] = s.split('-').map(Number); return [r, m - 1, d]; };
  const dodajDni = (data, n) => { const [r, m, d] = naDate(data); return dzis(new Date(r, m, d + n)); };
  const roznicaDni = (a, b) => Math.round((Date.UTC(...naDate(b)) - Date.UTC(...naDate(a))) / 864e5);

  const nowaKarta = data => ({ pudelko: 1, termin: dodajDni(data, 1) });
  function ocen(karta, wiem, data) {
    const pudelko = wiem ? Math.min(karta.pudelko + 1, 5) : 1;
    return { pudelko, termin: dodajDni(data, ODSTEPY[pudelko]) };
  }
  const doPowtorki = (fiszki, data) => Object.keys(fiszki).filter(id => fiszki[id].termin <= data);

  function odmiana(n, jeden, kilka, wiele) {
    if (n === 1) return jeden;
    const j = n % 10, d = n % 100;
    return j >= 2 && j <= 4 && (d < 12 || d > 14) ? kilka : wiele;
  }

  function tasuj(tab, los = Math.random) {
    const a = tab.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(los() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  const forma = s => (s.rodzajnik ? s.rodzajnik + ' ' : '') + s.de;
  const kafelki = zdanie => zdanie.replace(/[.,!?;:—]/g, ' ').split(/\s+/).filter(Boolean);

  function opcje(poprawna, pula, ile, los) {
    const inne = tasuj([...new Set(pula)].filter(x => x !== poprawna), los).slice(0, ile - 1);
    return tasuj([poprawna, ...inne], los);
  }

  // Ćwiczenia lekcji: z jej słówek i zdań plus zadania napisane ręcznie w lekcje.js.
  // Kolejność: od rozpoznawania do samodzielnego układania.
  function zbudujCwiczenia(lekcja, los = Math.random) {
    const s = lekcja.slowa;
    const de = s.map(forma), pl = s.map(x => x.pl);
    const losowe = n => tasuj(s, los).slice(0, n);
    const doPar = tasuj(s, los);
    const zdania = tasuj(s.filter(x => x.przyklad && kafelki(x.przyklad[0]).length >= 3), los).slice(0, 3);
    return [
      ...losowe(4).map(x => ({
        typ: 'wybor', polecenie: 'Co to znaczy?', tekst: forma(x), jezyk: 'de', audio: forma(x),
        opcje: opcje(x.pl, pl, 4, los), poprawna: x.pl, mow: forma(x),
      })),
      ...losowe(3).map(x => ({
        typ: 'wybor', polecenie: 'Posłuchaj i wybierz, co słyszysz.', audio: forma(x),
        opcje: opcje(forma(x), de, 4, los), poprawna: forma(x), jezykOpcji: 'de', mow: forma(x),
      })),
      { typ: 'pary', pary: doPar.slice(0, 5).map(x => [forma(x), x.pl]) },
      ...(doPar.length >= 8 ? [{ typ: 'pary', pary: doPar.slice(5, 10).map(x => [forma(x), x.pl]) }] : []),
      ...losowe(3).map(x => ({
        typ: 'wybor', polecenie: 'Jak to powiedzieć po niemiecku?', tekst: x.pl,
        opcje: opcje(forma(x), de, 4, los), poprawna: forma(x), jezykOpcji: 'de', mow: forma(x),
      })),
      ...s.filter(x => x.rodzajnik).map(x => ({
        typ: 'wybor', polecenie: 'Jaki rodzajnik?', tekst: x.de, jezyk: 'de', podpowiedz: x.pl,
        opcje: ['der', 'die', 'das'], poprawna: x.rodzajnik, jezykOpcji: 'de', rodzajnik: true, mow: forma(x),
      })),
      ...tasuj(lekcja.cwiczenia || [], los).map(z => ({
        typ: 'wybor', ...z, opcje: tasuj(z.opcje, los), mow: z.jezykOpcji === 'de' ? z.poprawna : undefined,
      })),
      ...zdania.map(x => {
        const wlasciwe = kafelki(x.przyklad[0]);
        let k = tasuj(wlasciwe, los);
        for (let i = 0; i < 20 && k.join(' ') === wlasciwe.join(' '); i++) k = tasuj(wlasciwe, los);
        return { typ: 'uloz', pl: x.przyklad[1], de: x.przyklad[0], kafelki: k, mow: x.przyklad[0] };
      }),
    ];
  }

  // 'm' — głos męski, 'k' — kobiecy (domyślny)
  const glosOsoby = (kurs, kto) => ((kurs.mezczyzni || []).includes(kto) ? 'm' : 'k');

  // Wszystkie niemieckie teksty, które strona może przeczytać na głos, z głosem — do nagrania przez nagraj.js.
  function tekstyNiemieckie(kurs) {
    const t = new Map();
    const dodaj = (tekst, glos = 'k') => t.set(`${glos}|${tekst}`, { tekst, glos });
    const rozmowa = kwestie => kwestie.forEach(([kto, de]) => dodaj(de, glosOsoby(kurs, kto)));
    for (const l of Object.values(kurs.lekcje)) {
      for (const w of l.slowa) { dodaj(forma(w)); if (w.przyklad) dodaj(w.przyklad[0]); }
      for (const c of l.scenka || []) rozmowa(c.kwestie);
      for (const [, ...r] of l.gramatyka?.tabela?.wiersze || []) r.forEach(x => dodaj(x));
      for (const z of l.cwiczenia || []) if (z.jezykOpcji === 'de') dodaj(z.poprawna);
      for (const r of l.rozumienie?.teksty || []) rozmowa(r.kwestie);
      for (const [de] of l.mowienie?.zdania || []) dodaj(de);
      if (l.mowienie?.pisanie) rozmowa(l.mowienie.pisanie.wzor);
    }
    return [...t.values()];
  }
  const nazwaPliku = tekst => tekst.toLowerCase()
    .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60);

  // Awaryjnie, gdy zdania nie nagrano: najlepszy niemiecki głos przeglądarki.
  const DOBRE = /google|anna|helena|petra|markus|yannick|martin|katja|conrad|amala|killian|seraphina|florian|natural|online|premium|enhanced|neural/i;
  const SLABE = /eddy|\bflo\b|grandma|grandpa|\boma\b|\bopa\b|reed|rocko|sandy|shelley/i;
  function glosyNiemieckie(glosy) {
    const ocena = g => (/^de[-_]DE$/i.test(g.lang) ? 1 : 0) + (DOBRE.test(g.name) ? 2 : 0) - (SLABE.test(g.name) ? 3 : 0);
    return glosy.filter(g => /^de([-_]|$)/i.test(g.lang)).sort((a, b) => ocena(b) - ocena(a));
  }

  function powitanie(godzina) {
    if (godzina < 11) return ['Guten Morgen', 'Dzień dobry'];
    if (godzina < 18) return ['Guten Tag', 'Dzień dobry'];
    return ['Guten Abend', 'Dobry wieczór'];
  }

  function planDnia(dzienTygodnia) {
    if (dzienTygodnia >= 1 && dzienTygodnia <= 4) return 'Dziś: nowa lekcja, 30–40 minut.';
    if (dzienTygodnia === 5) return 'Piątek: powtórka tygodnia — fiszki, słownik i gramatyka z ostatnich lekcji.';
    return 'Weekend: fiszki (około 10 minut) i jeden odcinek „Nicos Weg” (około 20 minut).';
  }

  return {
    dzis, dodajDni, roznicaDni, nowaKarta, ocen, doPowtorki, odmiana, tasuj, forma, kafelki,
    zbudujCwiczenia, glosOsoby, tekstyNiemieckie, nazwaPliku, glosyNiemieckie, powitanie, planDnia,
  };
})();

if (typeof module !== 'undefined') module.exports = L;
