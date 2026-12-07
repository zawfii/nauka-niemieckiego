// Nagrywa wszystkie niemieckie zdania z lekcje.js do audio/<głos>/*.mp3 i zapisuje ich spis w nagrania.js.
// Głosy neuronowe Microsoftu przez edge-tts: potrzebny internet i uv (brew install uv). Bez konta i za darmo.
// Uruchom na Macu po każdej zmianie treści lub głosów:  node nagraj.js
// Inne głosy (lista: uvx edge-tts --list-voices):  GLOS_K=de-AT-IngridNeural GLOS_M=de-AT-JonasNeural node nagraj.js
const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const L = require('./logika.js');
const KURS = require('./lekcje.js');

const GLOSY = { k: process.env.GLOS_K || 'de-DE-TanjaNeural', m: process.env.GLOS_M || 'de-DE-ChristophNeural' };
const katalog = path.join(__dirname, 'audio');
const folder = { k: L.nazwaPliku(GLOSY.k), m: L.nazwaPliku(GLOSY.m) };

const spis = { k: {}, m: {} };
let nowe = 0;
for (const { tekst, glos } of L.tekstyNiemieckie(KURS)) {
  const nazwa = `${folder[glos]}/${L.nazwaPliku(tekst)}`;
  const plik = path.join(katalog, `${nazwa}.mp3`);
  if (!fs.existsSync(plik)) {
    fs.mkdirSync(path.dirname(plik), { recursive: true });
    // najpierw do pliku tymczasowego: przerwane nagranie nie zostanie uznane za gotowe
    execFileSync('uvx', ['edge-tts', '--voice', GLOSY[glos], '--text', tekst, '--write-media', `${plik}.czesc`], { stdio: 'ignore' });
    fs.renameSync(`${plik}.czesc`, plik);
    nowe++;
  }
  spis[glos][tekst] = nazwa;
}

// nagrania starymi głosami nie są już potrzebne
for (const wpis of fs.readdirSync(katalog))
  if (!Object.values(folder).includes(wpis)) fs.rmSync(path.join(katalog, wpis), { recursive: true });

fs.writeFileSync(path.join(__dirname, 'nagrania.js'),
  `// Spis nagrań lektora: głos (k — kobieta, m — mężczyzna) → tekst → audio/<plik>.mp3.\n`
  + `// Tworzy go nagraj.js — nie edytuj ręcznie. Głosy: ${GLOSY.k} / ${GLOSY.m}.\n`
  + `const NAGRANIA = ${JSON.stringify(spis, null, 1)};\n`
  + "if (typeof module !== 'undefined') module.exports = NAGRANIA;\n");
console.log(`Głos kobiecy: ${GLOSY.k}, męski: ${GLOSY.m}. Nagrań: ${Object.keys(spis.k).length + Object.keys(spis.m).length}, nowych: ${nowe}.`);
