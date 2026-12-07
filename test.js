// Sprawdzenie logiki i treści lekcji. Uruchom: node test.js
const assert = require('node:assert/strict');
const L = require('./logika.js');
const KURS = require('./lekcje.js');
const NAGRANIA = require('./nagrania.js');
const fs = require('node:fs');

// daty
assert.equal(L.dodajDni('2026-12-31', 1), '2027-01-01');
assert.equal(L.dodajDni('2026-03-28', 2), '2026-03-30'); // przez zmianę czasu
assert.equal(L.roznicaDni('2026-11-18', '2026-11-20'), 2);

// fiszki: „wiem” przesuwa 1→2→3→4→5 i zostaje w 5, „nie wiem” wraca do 1 na jutro
let k = L.nowaKarta('2026-11-18');
assert.deepEqual(k, { pudelko: 1, termin: '2026-11-19' });
const kroki = [];
for (let i = 0; i < 5; i++) {
  k = L.ocen(k, true, '2026-11-19');
  kroki.push([k.pudelko, L.roznicaDni('2026-11-19', k.termin)]);
}
assert.deepEqual(kroki, [[2, 2], [3, 4], [4, 8], [5, 16], [5, 16]]);
assert.deepEqual(L.ocen(k, false, '2026-11-19'), { pudelko: 1, termin: '2026-11-20' });
const fiszki = { a: { termin: '2026-11-18' }, b: { termin: '2026-11-19' }, c: { termin: '2026-11-17' } };
assert.deepEqual(L.doPowtorki(fiszki, '2026-11-18').sort(), ['a', 'c']);

// polska odmiana
assert.deepEqual([1, 2, 5, 12, 22, 25].map(n => L.odmiana(n, 'słówko', 'słówka', 'słówek')),
  ['słówko', 'słówka', 'słówek', 'słówek', 'słówka', 'słówek']);

assert.deepEqual(L.kafelki('Gut, danke. Und Ihnen?'), ['Gut', 'danke', 'Und', 'Ihnen']);

// głosy: niemieckie dobre najpierw, robotyczne na końcu, inne języki odpadają
const glosy = L.glosyNiemieckie([
  { name: 'Samantha', lang: 'en-US' }, { name: 'Grandma', lang: 'de-DE' }, { name: 'Anna', lang: 'de-DE' },
  { name: 'Helvetia', lang: 'de-CH' }, { name: 'Google Deutsch', lang: 'de_DE' },
]);
assert.deepEqual(glosy.map(g => g.name), ['Anna', 'Google Deutsch', 'Helvetia', 'Grandma']);

// treść: każda gotowa lekcja jest w spisie, a każde ćwiczenie ma poprawną odpowiedź
const spis = KURS.moduly.flatMap(m => m.lekcje.map(l => l[0]));
for (const [id, l] of Object.entries(KURS.lekcje)) {
  assert.ok(spis.includes(id), `${id}: brak w spisie`);
  for (let proba = 0; proba < 50; proba++) {
    const cw = L.zbudujCwiczenia(l);
    assert.ok(cw.length >= 20 && cw.length <= 30, `${id}: ${cw.length} ćwiczeń`);
    for (const z of cw) {
      for (const t of [z.audio, z.mow]) if (t) assert.ok(NAGRANIA.k[t], `${id}: brak nagrania „${t}” — uruchom node nagraj.js`);
      if (z.typ === 'wybor') {
        assert.ok(z.opcje.includes(z.poprawna), `${id}: brak poprawnej w „${z.polecenie}”`);
        assert.equal(new Set(z.opcje).size, z.opcje.length, `${id}: powtórzona opcja w „${z.polecenie}”`);
        assert.ok(z.opcje.length >= 2);
      }
      if (z.typ === 'pary') assert.equal(new Set(z.pary.map(p => p[1])).size, z.pary.length);
      if (z.typ === 'uloz') {
        assert.deepEqual([...z.kafelki].sort(), L.kafelki(z.de).sort());
        assert.notEqual(z.kafelki.join(' '), L.kafelki(z.de).join(' '), 'kafelki już ułożone');
      }
    }
  }
  for (const t of l.rozumienie?.teksty || [])
    for (const q of t.pytania) assert.ok(q.opcje.includes(q.poprawna), `${id}: ${q.pytanie}`);
}

// lektor: każde niemieckie zdanie ma nagranie i plik istnieje
for (const { tekst, glos } of L.tekstyNiemieckie(KURS)) {
  const plik = NAGRANIA[glos][tekst];
  assert.ok(plik, `brak nagrania „${tekst}” (${glos}) — uruchom node nagraj.js`);
  assert.ok(fs.existsSync(`${__dirname}/audio/${plik}.mp3`), `brak pliku audio/${plik}.mp3`);
}
assert.equal(L.glosOsoby(KURS, 'Jan'), 'm');
assert.equal(L.glosOsoby(KURS, 'Anna'), 'k');

console.log('OK');
