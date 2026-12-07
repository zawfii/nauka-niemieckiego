// Ekrany strony. Logika: logika.js, treść lekcji: lekcje.js.
'use strict';

const KLUCZ = 'niemiecki-v1';
const OSOBY = {
  mama: { imie: 'Mama', wolacz: 'Mamo', dla: 'dla Mamy' },
  tata: { imie: 'Tata', wolacz: 'Tato', dla: 'dla Taty' },
};
const KROKI = [
  ['powtorka', 'Powtórka'],
  ['scenka', 'Scenka'],
  ['slowa', 'Słownictwo'],
  ['gramatyka', 'Gramatyka'],
  ['cwiczenia', 'Ćwiczenia'],
  ['rozumienie', 'Słuchanie i czytanie'],
  ['mowienie', 'Mówienie i pisanie'],
];
const ROZMIARY = [['normalny', 'Normalny'], ['duzy', 'Duży'], ['ogromny', 'Bardzo duży']];
const TEMPA = [[0.7, 'Wolno'], [0.85, 'Spokojnie'], [1, 'Normalnie']];
const PROBA_GLOSU = 'Guten Tag! Wie geht es Ihnen?';
const MATERIALY = [
  ['Nicos Weg — Deutsche Welle', 'https://learngerman.dw.com/pl/', 'Darmowy kurs wideo A1: serial o Nico z omówioną gramatyką. Strona po polsku. Najlepszy dodatek na weekend.'],
  ['Deutschtrainer — Deutsche Welle', 'https://learngerman.dw.com/pl/', 'Słówka i krótkie zdania na 100 codziennych tematów, krótkie filmy dwujęzyczne. Strona po polsku.'],
  ['Easy German — „Super Easy German”', 'https://www.easygerman.org', 'Wolno mówione filmy dla początkujących na YouTube. Napisy niemieckie i angielskie.'],
  ['Radio D — Deutsche Welle', 'https://www.dw.com/de/deutsch-lernen/radio-d/s-9603', 'Kurs do słuchania dla początkujących, 2 serie po 26 odcinków.'],
  ['vhs-Lernportal', 'https://www.vhs-lernportal.de', 'Darmowy kurs A1 niemieckich uniwersytetów ludowych. Wymaga założenia konta.'],
  ['Deutsch für dich — Goethe-Institut', 'https://www.goethe.de/prj/dfd/de/home.cfm', 'Ćwiczenia i gry od Goethe-Institut. Strona po niemiecku.'],
];

// ---------- zapis postępu ----------

function wczytaj() {
  try { return JSON.parse(localStorage.getItem(KLUCZ)) || {}; } catch { return {}; }
}
const dane = wczytaj();
dane.profile ||= {};
function zapisz() {
  try { localStorage.setItem(KLUCZ, JSON.stringify(dane)); } catch { /* tryb prywatny: działa do zamknięcia karty */ }
}
function profil() {
  return dane.profile[dane.osoba] ||= { lekcje: {}, fiszki: {}, ustawienia: { tekst: 'duzy', tempo: 0.85 } };
}

// ---------- treść ----------

const SPIS = KURS.moduly.flatMap(m => m.lekcje.map(([id, tytul]) => ({ id, tytul, modul: m })));
const lekcjaDane = id => KURS.lekcje[id] && { ...SPIS.find(l => l.id === id), ...KURS.lekcje[id] };
const SLOWA = {};
for (const l of Object.values(KURS.lekcje)) for (const w of l.slowa) SLOWA[L.forma(w)] = w;

// ---------- lektor ----------
// Czyta nagrania z audio/ (robi je nagraj.js). Syntezator przeglądarki tylko awaryjnie,
// gdy zdania nie nagrano — bywa, że przeglądarka czyta wtedy polskim głosem.

const glosnik = new Audio(); // jeden odtwarzacz: iOS gra kolejne nagrania tylko z elementu odblokowanego dotknięciem
const mowa = 'speechSynthesis' in window ? window.speechSynthesis : null;
let odtwarzanie = 0; // numer bieżącego czytania; nowe przerywa poprzednie

function syntezator(tekst, tempo, potem) {
  if (!mowa) return potem();
  const u = new SpeechSynthesisUtterance(tekst);
  const g = L.glosyNiemieckie(mowa.getVoices())[0];
  u.lang = g ? g.lang : 'de-DE';
  if (g) u.voice = g;
  u.rate = tempo;
  u.onend = u.onerror = potem;
  mowa.speak(u);
}

function zatrzymaj() {
  odtwarzanie++;
  glosnik.pause();
  mowa?.cancel();
}

// teksty: zdanie albo lista zdań czytana po kolei; glosy[i]: 'k' albo 'm'; naStart(i) — do podświetlania kwestii
function mow(teksty, { tempo, glosy = [], naStart, naKoniec } = {}) {
  zatrzymaj();
  const nr = odtwarzanie, lista = [].concat(teksty);
  const szybkosc = tempo || profil().ustawienia.tempo;
  const czytaj = i => {
    if (nr !== odtwarzanie) return;
    if (i === lista.length) return naKoniec?.();
    naStart?.(i);
    const potem = () => setTimeout(() => czytaj(i + 1), 350);
    const nagranie = NAGRANIA[glosy[i] || 'k'][lista[i]] || NAGRANIA.k[lista[i]];
    if (!nagranie) return syntezator(lista[i], szybkosc, potem);
    glosnik.src = `audio/${nagranie}.mp3`;
    glosnik.defaultPlaybackRate = glosnik.playbackRate = szybkosc;
    glosnik.onended = potem;
    glosnik.play().catch(e => { if (e.name !== 'AbortError') syntezator(lista[i], szybkosc, potem); });
  };
  czytaj(0);
}

function mowRozmowe(kwestie, prefiks) {
  const zaznacz = i => {
    document.querySelectorAll('.kwestia.mowi').forEach(e => e.classList.remove('mowi'));
    if (i != null) document.getElementById(prefiks + i)?.classList.add('mowi');
  };
  mow(kwestie.map(k => k[1]), { glosy: kwestie.map(k => L.glosOsoby(KURS, k[0])), naStart: zaznacz, naKoniec: () => zaznacz(null) });
}

// ---------- kawałki HTML ----------

const $app = document.getElementById('app');
const esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const IKONA = '<svg class="ikona" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5H4z" fill="currentColor"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
const glosBtn = tekst => `<button class="glos" data-a="mow" data-t="${esc(tekst)}" aria-label="Posłuchaj: ${esc(tekst)}">${IKONA}</button>`;
const formaHtml = w => (w.rodzajnik ? `<span class="r-${w.rodzajnik}">${w.rodzajnik}</span> ` : '') + w.de;
const przyklad = w => w.przyklad
  ? `<p class="przyklad"><button class="link" lang="de" data-a="mow" data-t="${esc(w.przyklad[0])}">${w.przyklad[0]}</button><span>${w.przyklad[1]}</span></p>` : '';

const slowkoHtml = w => `<li class="slowko">${glosBtn(L.forma(w))}<div>
  <p class="de" lang="de">${formaHtml(w)}${w.mn ? ` <span class="mn">· l. mn. <span lang="de">${w.mn}</span></span>` : ''}</p>
  ${w.czyt ? `<p class="czyt">czyt. [${w.czyt}]</p>` : ''}
  <p class="pl">${w.pl}</p>
  ${w.uwaga ? `<p class="drobne">${w.uwaga}</p>` : ''}
  ${przyklad(w)}</div></li>`;

function dialogHtml(kwestie, prefiks) {
  const osoby = [...new Set(kwestie.map(k => k[0]))];
  return `<ol class="dialog">${kwestie.map(([kto, de, pl], i) => `
    <li id="${prefiks}${i}" class="kwestia o${osoby.indexOf(kto) % 2}">
      <span class="kto">${kto}</span>
      <button class="link de" lang="de" data-a="mow" data-t="${esc(de)}" data-g="${L.glosOsoby(KURS, kto)}">${de}</button>
      ${pl ? `<span class="pl">${pl}</span>` : ''}
    </li>`).join('')}</ol>`;
}

const gramatykaHtml = g => `
  <h2>${g.tytul}</h2>
  ${g.akapity.map(a => `<p>${a}</p>`).join('')}
  ${g.tabela ? `<div class="tabela"><table>
    <thead><tr>${g.tabela.naglowki.map(h => `<th scope="col">${h}</th>`).join('')}</tr></thead>
    <tbody>${g.tabela.wiersze.map(([nazwa, ...r]) => `<tr><th scope="row">${nazwa}</th>${r.map(c =>
      `<td><button class="link" lang="de" data-a="mow" data-t="${esc(c)}">${c}</button></td>`).join('')}</tr>`).join('')}</tbody>
  </table></div>` : ''}
  ${(g.wiecej || []).map(a => `<p>${a}</p>`).join('')}`;

const naglowek = (tytul, wstecz = '<a class="wstecz" href="#/start">← Start</a>') => `
  <header class="pasek">${wstecz}<span class="marka">Niemiecki <i>${OSOBY[dane.osoba].dla}</i></span></header>
  <h1 tabindex="-1">${tytul}</h1>`;

const kiedy = t => {
  const n = L.roznicaDni(L.dzis(), t);
  return n === 1 ? 'jutro' : n === 2 ? 'pojutrze' : `za ${n} dni`;
};
function nastepnaPowtorka() {
  const dzis = L.dzis();
  const terminy = Object.values(profil().fiszki).map(k => k.termin).filter(t => t > dzis).sort();
  if (!terminy.length) return '';
  const ile = terminy.filter(t => t === terminy[0]).length;
  return `<p>Następna powtórka: <b>${kiedy(terminy[0])}</b> (${ile} ${L.odmiana(ile, 'słówko', 'słówka', 'słówek')}).</p>`;
}

// ---------- rysowanie i kliknięcia ----------

let akcje = {};
function rysuj(html, a = {}, fokus = true) {
  akcje = a;
  $app.innerHTML = html;
  if (fokus) {
    $app.querySelector('h1')?.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
}
const WSPOLNE = { mow: el => mow(el.dataset.t, { tempo: el.dataset.tempo && +el.dataset.tempo, glosy: [el.dataset.g] }) };
$app.addEventListener('click', e => {
  const el = e.target.closest('[data-a]');
  if (!el || el.disabled) return;
  (akcje[el.dataset.a] || WSPOLNE[el.dataset.a])?.(el);
});

// ---------- ekrany ----------

function ekranKto() {
  rysuj(`<main class="ekran-kto">
    <p class="znak">Niemiecki</p>
    <h1 tabindex="-1">Kto się dziś uczy?</h1>
    <div class="osoby">${Object.entries(OSOBY).map(([k, o]) =>
      `<button class="osoba" data-a="wybierz" data-osoba="${k}">${o.imie}</button>`).join('')}</div>
    <p class="drobne">Każda osoba ma swój postęp i swoje fiszki.</p>
  </main>`, {
    wybierz: el => { dane.osoba = el.dataset.osoba; profil(); zapisz(); location.hash = '#/start'; },
  });
}

function ekranStart() {
  const p = profil(), o = OSOBY[dane.osoba];
  const nast = SPIS.find(l => KURS.lekcje[l.id] && !p.lekcje[l.id]?.ukonczona);
  const ile = L.doPowtorki(p.fiszki, L.dzis()).length;
  const maFiszki = Object.keys(p.fiszki).length > 0;
  const [de, pl] = L.powitanie(new Date().getHours());
  const dzien = new Date().getDay();
  rysuj(`
    <header class="pasek"><span class="marka">Niemiecki <i>${o.dla}</i></span><a class="wstecz" href="#/kto">Zmień osobę</a></header>
    <p class="powitanie"><span lang="de">${de}, ${o.imie}!</span> <span class="pl">${pl}, ${o.wolacz}!</span></p>
    <h1 tabindex="-1" class="niewidoczne">Start</h1>
    <section class="karta glowna">
      <p class="etykieta">Dzisiejsza lekcja</p>
      ${nast ? `
        <h2><span class="nr-lekcji">${nast.id}</span> ${nast.tytul}</h2>
        <p class="drobne">Moduł ${nast.modul.nr}: ${nast.modul.tytul} · 30–40 minut</p>
        <a class="glowny" href="#/lekcja/${nast.id}">${p.lekcje[nast.id]?.krok ? 'Dokończ lekcję' : 'Zacznij lekcję'}</a>`
      : '<p>Wszystkie gotowe lekcje są ukończone. Kolejne są w przygotowaniu — do tego czasu powtarzaj fiszki i oglądaj „Nicos Weg”.</p>'}
    </section>
    <section class="karta">
      <p class="etykieta">Fiszki</p>
      <p>${ile ? `Do powtórki dziś: <b>${ile}</b>` : maFiszki ? 'Na dziś wszystko powtórzone.' : 'Fiszki pojawią się po pierwszej lekcji.'}</p>
      ${ile ? '<a class="drugi" href="#/fiszki">Powtórz fiszki</a>' : ''}
    </section>
    <p class="plan">${L.planDnia(dzien)}${dzien === 0 || dzien === 6 ? ' <a href="#/materialy">Gdzie to znaleźć?</a>' : ''}</p>
    <nav class="menu" aria-label="Menu">
      <a href="#/spis"><b>Spis lekcji</b><span>cały kurs A1</span></a>
      <a href="#/fiszki"><b>Fiszki</b><span>powtórka słówek</span></a>
      <a href="#/slownik"><b>Słownik</b><span>poznane słowa</span></a>
      <a href="#/gramatyka"><b>Gramatyka</b><span>wszystkie reguły</span></a>
      <a href="#/materialy"><b>Materiały</b><span>filmy i kursy</span></a>
      <a href="#/ustawienia"><b>Ustawienia</b><span>tekst i głos</span></a>
    </nav>`);
}

function ekranSpis() {
  const p = profil();
  rysuj(naglowek('Spis lekcji') + KURS.moduly.map(m => `
    <section class="modul">
      <h2><span class="nr-modulu">${m.nr}</span> ${m.tytul}</h2>
      <ul class="lekcje">${m.lekcje.map(([id, tytul]) => {
        const st = p.lekcje[id] || {}, jest = !!KURS.lekcje[id];
        const status = st.ukonczona ? '<span class="status ok">ukończona</span>'
          : st.krok ? '<span class="status">w trakcie</span>'
          : jest ? '' : '<span class="status">wkrótce</span>';
        const wnetrze = `<span class="nr-lekcji">${id}</span><span class="t">${tytul}</span>${status}`;
        return `<li>${jest ? `<a class="lekcja" href="#/lekcja/${id}">${wnetrze}</a>` : `<div class="lekcja nieaktywna">${wnetrze}</div>`}</li>`;
      }).join('')}</ul>
    </section>`).join(''));
}

// --- fiszki (osobny ekran i pierwsza część lekcji) ---

function sesjaFiszek() {
  const ids = L.tasuj(L.doPowtorki(profil().fiszki, L.dzis()));
  return { kolejka: ids, ile: ids.length, ocenione: new Set(), odkryta: false };
}

function widokFiszek(f, odswiez) {
  if (!f.kolejka.length) return {
    html: `<div class="info"><p>Powtórka skończona: ${f.ile} ${L.odmiana(f.ile, 'słówko', 'słówka', 'słówek')}.</p>${nastepnaPowtorka()}</div>`,
    dalej: true,
  };
  const p = profil(), id = f.kolejka[0], w = SLOWA[id], karta = p.fiszki[id];
  const odwrotna = karta.pudelko >= 3; // dobrze znane słówka: z polskiego na niemiecki
  const de = `<p class="fiszka-de" lang="de">${formaHtml(w)}</p>${glosBtn(id)}`;
  const pl = `<p class="fiszka-pl">${w.pl}</p>`;
  const ocen = wiem => {
    if (!f.ocenione.has(id)) { p.fiszki[id] = L.ocen(karta, wiem, L.dzis()); f.ocenione.add(id); zapisz(); }
    f.kolejka.shift();
    if (!wiem) f.kolejka.push(id); // wraca jeszcze raz w tej powtórce
    f.odkryta = false;
    odswiez();
  };
  return {
    html: `
      <p class="licznik">Zostało: ${f.kolejka.length}</p>
      <div class="fiszka">
        ${odwrotna ? pl : de}
        <p class="podpowiedz">${odwrotna ? 'Jak to powiesz po niemiecku?' : 'Co to znaczy?'}</p>
        ${f.odkryta ? `<div class="odpowiedz">${odwrotna ? de : pl}${w.czyt ? `<p class="czyt">czyt. [${w.czyt}]</p>` : ''}${przyklad(w)}</div>` : ''}
      </div>
      <div class="przyciski">${f.odkryta
        ? '<button class="drugi" data-a="niewiem">Nie wiem</button><button class="glowny" data-a="wiem">Wiem</button>'
        : '<button class="glowny" data-a="odkryj">Pokaż odpowiedź</button>'}</div>`,
    akcje: {
      odkryj: () => { f.odkryta = true; odswiez(); mow(id); },
      wiem: () => ocen(true),
      niewiem: () => ocen(false),
    },
  };
}

let sf = null;
function ekranFiszki() { sf = sesjaFiszek(); rysujFiszki(); }
function rysujFiszki(fokus = true) {
  if (!Object.keys(profil().fiszki).length)
    return rysuj(naglowek('Fiszki') + '<p class="info">Fiszki pojawią się po pierwszej lekcji: wszystkie nowe słówka trafiają tu same.</p>');
  const w = sf.ile ? widokFiszek(sf, () => rysujFiszki(false))
    : { html: `<div class="info"><p>Na dziś wszystko powtórzone.</p>${nastepnaPowtorka()}</div>` };
  rysuj(naglowek('Fiszki') + w.html + (sf.kolejka.length ? '' : '<a class="glowny" href="#/start">Wróć do startu</a>'), w.akcje, fokus);
}

// --- lekcja ---

let s = null; // bieżąca lekcja

function ekranLekcja(id) {
  const l = lekcjaDane(id);
  if (!l) return location.replace('#/spis');
  const stan = profil().lekcje[id] || {};
  const kroki = KROKI.filter(([k]) => k === 'powtorka' || k === 'cwiczenia' || l[k])
    .map(([k, n]) => [k, k === 'rozumienie' ? (l.rozumienie.sluchanie ? 'Słuchanie' : 'Czytanie') : n]);
  s = { l, kroki, krok: Math.min(stan.krok || 0, kroki.length - 1) };
  wejdz();
  rysujLekcje();
}

function wejdz() {
  const k = s.kroki[s.krok][0];
  s.tekst = {};
  if (k === 'powtorka') s.f = sesjaFiszek();
  if (k === 'cwiczenia') s.cw = { kolejka: L.zbudujCwiczenia(s.l), stan: {}, wynik: null };
  if (k === 'rozumienie') s.odp = {};
  if (k === 'mowienie') { s.wzor = false; s.pisanie = ''; }
  const p = profil();
  p.lekcje[s.l.id] = { ...p.lekcje[s.l.id], krok: s.krok };
  zapisz();
}

function dalej() {
  if (s.krok === s.kroki.length - 1) return zakoncz();
  s.krok++;
  wejdz();
  rysujLekcje();
}

function rysujLekcje(fokus = true) {
  const [klucz, nazwa] = s.kroki[s.krok];
  const w = WIDOKI[klucz]();
  rysuj(`
    <header class="pasek"><a class="wstecz" href="#/start">← Przerwij</a><span class="marka">Lekcja ${s.l.id} · ${s.l.tytul}</span></header>
    <ol class="kroki" aria-label="Części lekcji">${s.kroki.map(([, n], i) =>
      `<li class="${i < s.krok ? 'zrobiony' : i === s.krok ? 'teraz' : ''}"${i === s.krok ? ' aria-current="step"' : ''}><span class="nr">${i + 1}</span><span class="nazwa">${n}</span></li>`).join('')}</ol>
    <p class="kroki-opis">Część ${s.krok + 1} z ${s.kroki.length}</p>
    <h1 tabindex="-1">${nazwa}</h1>
    ${s.krok === 0 ? `<p class="cel"><b>Cel lekcji:</b> ${s.l.cel}</p>` : ''}
    <div class="tresc${fokus ? ' wejscie' : ''}">${w.html}</div>
    ${w.dalej ? `<button class="glowny dalej" data-a="dalej">${w.dalej === true ? 'Dalej →' : w.dalej}</button>` : ''}
    <p class="drobne zapis">Możesz przerwać w każdej chwili — wrócisz do tej części.</p>`,
  { ...w.akcje, dalej }, fokus);
}

const WIDOKI = {
  powtorka() {
    if (!s.f.ile) return { html: '<p class="info">Dziś nie ma słówek do powtórki. Zaczynamy od scenki.</p>', dalej: true };
    return widokFiszek(s.f, () => rysujLekcje(false));
  },

  scenka() {
    const html = `<p class="instrukcja">Najpierw posłuchaj bez czytania i spróbuj zgadnąć, o czym mowa. Potem pokaż tekst i posłuchaj jeszcze raz.</p>`
      + s.l.scenka.map((c, ci) => `
        <section class="blok">
          <h2>${c.tytul}</h2>
          <p class="opis">${c.opis}</p>
          <div class="przyciski">
            <button class="glowny" data-a="rozmowa" data-c="${ci}">${IKONA} Posłuchaj rozmowy</button>
            <button class="drugi" data-a="tekst" data-c="${ci}">${s.tekst[ci] ? 'Ukryj tekst' : 'Pokaż tekst'}</button>
          </div>
          ${s.tekst[ci] ? dialogHtml(c.kwestie, `k${ci}-`) : ''}
        </section>`).join('');
    return {
      html, dalej: true,
      akcje: {
        rozmowa: el => mowRozmowe(s.l.scenka[el.dataset.c].kwestie, `k${el.dataset.c}-`),
        tekst: el => { s.tekst[el.dataset.c] = !s.tekst[el.dataset.c]; rysujLekcje(false); },
      },
    };
  },

  slowa() {
    return {
      html: `<p class="instrukcja">Posłuchaj każdego słowa i powtórz je na głos. Dotknij przykładu, żeby go usłyszeć. Po lekcji wszystkie te słowa trafią do fiszek.</p>
        <button class="drugi" data-a="wszystkie">${IKONA} Posłuchaj wszystkich po kolei</button>
        <ul class="slowka">${s.l.slowa.map(slowkoHtml).join('')}</ul>`,
      akcje: { wszystkie: () => mow(s.l.slowa.map(L.forma)) },
      dalej: true,
    };
  },

  gramatyka() {
    return { html: `<div class="blok gramatyka">${gramatykaHtml(s.l.gramatyka)}</div>`, dalej: true };
  },

  cwiczenia() {
    const c = s.cw;
    if (!c.kolejka.length) return { html: '<p class="info">Wszystkie ćwiczenia zrobione.</p>', dalej: true };
    const z = c.kolejka[0];
    const w = CWICZENIA[z.typ](z, c);
    return {
      html: `<p class="licznik">Zostało zadań: ${c.kolejka.length}</p>
        <div class="zadanie">${w.html}</div>${c.wynik ? ocenaHtml(c.wynik, z) : ''}`,
      akcje: { ...w.akcje, nastepne },
    };
  },

  rozumienie() {
    const r = s.l.rozumienie;
    const html = `<h2>${r.tytul}</h2><p class="instrukcja">${r.polecenie}</p>` + r.teksty.map((t, ti) => `
      <section class="blok">
        <h3>${t.tytul}</h3>
        ${r.sluchanie ? `<div class="przyciski">
          <button class="glowny" data-a="sluchaj" data-t="${ti}">${IKONA} Posłuchaj</button>
          <button class="drugi" data-a="tekst" data-t="${ti}">${s.tekst[ti] ? 'Ukryj tekst' : 'Pokaż tekst'}</button>
        </div>` : ''}
        ${!r.sluchanie || s.tekst[ti] ? dialogHtml(t.kwestie, `r${ti}-`) : ''}
        ${t.pytania.map((q, qi) => {
          const klucz = `${ti}-${qi}`, odp = s.odp[klucz];
          return `<fieldset class="pytanie-blok"><legend>${q.pytanie}</legend><div class="opcje">${q.opcje.map(o =>
            `<button class="opcja ${odp ? (o === q.poprawna ? 'dobrze' : o === odp ? 'zle' : 'wygaszona') : ''}" data-a="odp" data-k="${klucz}" data-o="${esc(o)}"${odp ? ' disabled' : ''}>${o}</button>`).join('')}</div></fieldset>`;
        }).join('')}
      </section>`).join('');
    return {
      html, dalej: true,
      akcje: {
        sluchaj: el => mowRozmowe(r.teksty[el.dataset.t].kwestie, `r${el.dataset.t}-`),
        tekst: el => { s.tekst[el.dataset.t] = !s.tekst[el.dataset.t]; rysujLekcje(false); },
        odp: el => { s.odp[el.dataset.k] = el.dataset.o; rysujLekcje(false); },
      },
    };
  },

  mowienie() {
    const m = s.l.mowienie;
    const html = `
      <h2>Mówienie</h2>
      <p class="instrukcja">Posłuchaj zdania, a potem powiedz je na głos. Każde powtórz trzy razy. Jeśli idzie za szybko, wybierz „Wolniej”.</p>
      <ul class="zdania">${m.zdania.map(([de, pl]) => `
        <li><p class="de" lang="de">${de}</p><p class="pl">${pl}</p>
          <div class="przyciski male">
            <button class="drugi" data-a="mow" data-t="${esc(de)}">${IKONA} Posłuchaj</button>
            <button class="drugi" data-a="mow" data-t="${esc(de)}" data-tempo="0.65">Wolniej</button>
          </div></li>`).join('')}</ul>
      <h2>Pisanie</h2>
      <p class="instrukcja">${m.pisanie.polecenie}</p>
      <textarea lang="de" rows="6" spellcheck="false" aria-label="Twoja rozmowa">${esc(s.pisanie)}</textarea>
      <p class="drobne">Niemieckie litery ä, ö, ü, ß: na telefonie przytrzymaj palec na a, o, u lub s.</p>
      ${s.wzor
        ? `<div class="blok wzor"><h3>Wzór</h3>${dialogHtml(m.pisanie.wzor, 'w-')}<p class="drobne">Porównaj ze swoją wersją. Twoja może być inna i też dobra.</p></div>`
        : '<button class="drugi" data-a="wzor">Pokaż wzór</button>'}`;
    return {
      html, dalej: 'Zakończ lekcję',
      akcje: { wzor: () => { s.pisanie = $app.querySelector('textarea').value; s.wzor = true; rysujLekcje(false); } },
    };
  },
};

// --- ćwiczenia ---

const poNiemiecku = z => z.jezykOpcji === 'de' || z.typ === 'uloz';

function odpowiedz(ok, z) {
  s.cw.wynik = { ok };
  if (z.mow) mow(z.mow);
  rysujLekcje(false);
  $app.querySelector('.ocena')?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
}

function nastepne() {
  const c = s.cw, z = c.kolejka.shift();
  if (!c.wynik.ok) c.kolejka.push(z); // błędne zadanie wraca na koniec
  c.wynik = null;
  c.stan = {};
  rysujLekcje();
  const nowe = c.kolejka[0];
  if (nowe && nowe.audio && !nowe.tekst) mow(nowe.audio); // „posłuchaj i wybierz” od razu mówi
}

function ocenaHtml(wynik, z) {
  const odp = z.typ === 'uloz' ? z.de : z.poprawna, de = poNiemiecku(z) ? ' lang="de"' : '';
  return `<div class="ocena ${wynik.ok ? 'dobrze' : 'zle'}" role="status">
    <p class="werdykt">${wynik.tekst || (wynik.ok ? 'Dobrze.' : 'Niestety nie.')}</p>
    ${z.typ === 'pary' ? '' : wynik.ok ? (z.typ === 'uloz' ? `<p${de}><b>${odp}</b></p>` : '') : `<p>Poprawnie: <b${de}>${odp}</b></p>`}
    ${z.wyjasnienie ? `<p>${z.wyjasnienie}</p>` : ''}
    ${wynik.ok ? '' : '<p class="drobne">To zadanie wróci jeszcze raz na końcu.</p>'}
    <button class="glowny" data-a="nastepne">Dalej →</button>
  </div>`;
}

const CWICZENIA = {
  wybor(z, c) {
    const wybrana = c.stan.wybrana;
    return {
      html: `
        <p class="polecenie">${z.polecenie}</p>
        ${z.tekst ? `<p class="pytanie"${z.jezyk === 'de' ? ' lang="de"' : ''}>${z.tekst}</p>` : ''}
        ${z.audio ? `<button class="glos duzy" data-a="mow" data-t="${esc(z.audio)}" aria-label="Posłuchaj jeszcze raz">${IKONA}</button>` : ''}
        ${z.podpowiedz ? `<p class="podpowiedz">${z.podpowiedz}</p>` : ''}
        <div class="opcje${z.rodzajnik ? ' rodzajniki' : ''}">${z.opcje.map(o => {
          const stan = !c.wynik ? '' : o === z.poprawna ? 'dobrze' : o === wybrana ? 'zle' : 'wygaszona';
          return `<button class="opcja ${z.rodzajnik ? 'r-' + o : ''} ${stan}" data-a="wybierz" data-o="${esc(o)}"${z.jezykOpcji === 'de' ? ' lang="de"' : ''}${c.wynik ? ' disabled' : ''}>${o}</button>`;
        }).join('')}</div>`,
      akcje: { wybierz: el => { c.stan.wybrana = el.dataset.o; odpowiedz(el.dataset.o === z.poprawna, z); } },
    };
  },

  pary(z, c) {
    const st = c.stan;
    st.lewa ||= L.tasuj(z.pary.map(p => p[0]));
    st.prawa ||= L.tasuj(z.pary.map(p => p[1]));
    st.gotowe ||= [];
    const gotowePl = st.gotowe.map(de => z.pary.find(p => p[0] === de)[1]);
    return {
      html: `
        <p class="polecenie">Połącz w pary: dotknij słowa po lewej, a potem jego tłumaczenia po prawej.</p>
        ${st.podpowiedz ? '<p class="podpowiedz">Najpierw dotknij słowa niemieckiego po lewej stronie.</p>' : ''}
        <div class="pary">
          <div>${st.lewa.map(de => {
            const ok = st.gotowe.includes(de);
            return `<button class="opcja ${ok ? 'para-ok' : st.zaznaczona === de ? 'zaznaczona' : ''}" lang="de" data-a="lewa" data-o="${esc(de)}"${ok ? ' disabled' : ''}>${de}</button>`;
          }).join('')}</div>
          <div>${st.prawa.map(pl => {
            const ok = gotowePl.includes(pl);
            return `<button class="opcja ${ok ? 'para-ok' : st.blad === pl ? 'zle' : ''}" data-a="prawa" data-o="${esc(pl)}"${ok ? ' disabled' : ''}>${pl}</button>`;
          }).join('')}</div>
        </div>`,
      akcje: {
        lewa: el => { st.zaznaczona = el.dataset.o; st.blad = null; st.podpowiedz = false; mow(st.zaznaczona); rysujLekcje(false); },
        prawa: el => {
          if (!st.zaznaczona) { st.podpowiedz = true; return rysujLekcje(false); }
          if (z.pary.some(p => p[0] === st.zaznaczona && p[1] === el.dataset.o)) {
            st.gotowe.push(st.zaznaczona);
            st.zaznaczona = null;
            st.blad = null;
            if (st.gotowe.length === z.pary.length) c.wynik = { ok: true, tekst: 'Wszystkie pary połączone.' };
          } else st.blad = el.dataset.o;
          rysujLekcje(false);
        },
      },
    };
  },

  uloz(z, c) {
    const st = c.stan;
    st.ulozone ||= []; // numery kafelków w kolejności ułożenia
    return {
      html: `
        <p class="polecenie">Ułóż to zdanie po niemiecku:</p>
        <p class="pytanie">${z.pl}</p>
        <div class="linia-odp" aria-label="Twoje zdanie">${st.ulozone.map((i, n) =>
          `<button class="kafelek" lang="de" data-a="zdejmij" data-n="${n}"${c.wynik ? ' disabled' : ''}>${z.kafelki[i]}</button>`).join('')
          || '<span class="pusto">Dotykaj słów poniżej, po kolei.</span>'}</div>
        <div class="kafelki">${z.kafelki.map((k, i) =>
          `<button class="kafelek" lang="de" data-a="poloz" data-i="${i}"${st.ulozone.includes(i) || c.wynik ? ' disabled' : ''}>${k}</button>`).join('')}</div>
        ${c.wynik ? '' : `<button class="glowny" data-a="sprawdz"${st.ulozone.length < z.kafelki.length ? ' disabled' : ''}>Sprawdź</button>`}`,
      akcje: {
        poloz: el => { st.ulozone.push(+el.dataset.i); rysujLekcje(false); },
        zdejmij: el => { st.ulozone.splice(+el.dataset.n, 1); rysujLekcje(false); },
        sprawdz: () => odpowiedz(st.ulozone.map(i => z.kafelki[i]).join(' ') === L.kafelki(z.de).join(' '), z),
      },
    };
  },
};

function zakoncz() {
  const p = profil(), dzis = L.dzis();
  let nowe = 0;
  for (const w of s.l.slowa) {
    const id = L.forma(w);
    if (!p.fiszki[id]) { p.fiszki[id] = L.nowaKarta(dzis); nowe++; }
  }
  p.lekcje[s.l.id] = { ukonczona: true, data: dzis };
  zapisz();
  const nast = SPIS[SPIS.findIndex(l => l.id === s.l.id) + 1];
  rysuj(`
    <header class="pasek"><a class="wstecz" href="#/start">← Start</a><span class="marka">Lekcja ${s.l.id}</span></header>
    <h1 tabindex="-1">Lekcja ukończona</h1>
    <section class="karta">
      <p><b>${s.l.id} ${s.l.tytul}</b></p>
      <p>${nowe ? `Nowe słówka w fiszkach: ${nowe}. Pierwsza powtórka jutro.` : 'Słówka z tej lekcji są już w fiszkach.'}</p>
      ${nast ? `<p>Następna lekcja: <b>${nast.id} ${nast.tytul}</b>${KURS.lekcje[nast.id] ? '' : ' — jeszcze w przygotowaniu.'}</p>` : ''}
    </section>
    <a class="glowny" href="#/start">Wróć do startu</a>`);
}

// --- słownik, gramatyka, materiały, ustawienia ---

function poznaneLekcje() {
  const p = profil();
  return SPIS.filter(l => KURS.lekcje[l.id] && (p.lekcje[l.id]?.ukonczona || p.lekcje[l.id]?.krok >= 2));
}

function ekranSlownik() {
  const lekcje = poznaneLekcje();
  rysuj(naglowek('Słownik') + (lekcje.length
    ? '<p class="instrukcja">Wszystkie poznane słowa według lekcji. Dotknij głośnika, żeby usłyszeć.</p>'
      + lekcje.map(l => `<section class="blok"><h2>${l.id} ${l.tytul}</h2><ul class="slowka">${KURS.lekcje[l.id].slowa.map(slowkoHtml).join('')}</ul></section>`).join('')
    : '<p class="info">Tu pojawią się słowa z lekcji.</p>'));
}

function ekranGramatyka() {
  const lekcje = poznaneLekcje();
  rysuj(naglowek('Gramatyka') + (lekcje.length
    ? lekcje.map(l => `<details class="blok gramatyka" open><summary>${l.id} ${l.tytul}</summary>${gramatykaHtml(KURS.lekcje[l.id].gramatyka)}</details>`).join('')
    : '<p class="info">Tu pojawią się reguły z lekcji.</p>'));
}

function ekranMaterialy() {
  rysuj(naglowek('Materiały') + `<p class="instrukcja">Darmowe kursy i filmy na dodatkową naukę — najlepiej w weekend. Otwierają się w nowej karcie.</p>
    <ul class="materialy">${MATERIALY.map(([t, url, opis]) =>
      `<li><a href="${url}" target="_blank" rel="noopener">${t} ↗</a><p>${opis}</p></li>`).join('')}</ul>`);
}

function ekranUstawienia(fokus = true) {
  const u = profil().ustawienia, o = OSOBY[dane.osoba];
  const wybor = (nazwa, opcje, aktywna) => `<div class="segment">${opcje.map(([v, t]) =>
    `<button class="${String(v) === String(aktywna) ? 'aktywna' : ''}" data-a="${nazwa}" data-v="${v}" aria-pressed="${String(v) === String(aktywna)}">${t}</button>`).join('')}</div>`;
  rysuj(naglowek('Ustawienia') + `
    <section class="karta"><h2>Wielkość tekstu</h2>${wybor('tekst', ROZMIARY, u.tekst)}</section>
    <section class="karta"><h2>Tempo lektora</h2>${wybor('tempo', TEMPA, u.tempo)}
      <button class="drugi" data-a="test">${IKONA} Posłuchaj próbki</button>
    </section>
    <section class="karta"><h2>Osoba</h2><p>Teraz uczy się: <b>${o.imie}</b></p><a class="drugi" href="#/kto">Zmień osobę</a></section>
    <section class="karta"><h2>Postęp</h2>
      <p class="drobne">Postęp jest zapisany tylko na tym urządzeniu i w tej przeglądarce. Wyczyszczenie danych przeglądarki go usuwa.</p>
      <button class="drugi niebezpieczny" data-a="zeruj">Wyzeruj postęp: ${o.imie}</button>
    </section>`, {
    tekst: el => { u.tekst = el.dataset.v; zapisz(); ustawRozmiar(); ekranUstawienia(false); },
    tempo: el => { u.tempo = +el.dataset.v; zapisz(); ekranUstawienia(false); mow(PROBA_GLOSU); },
    test: () => mow(PROBA_GLOSU),
    zeruj: () => {
      if (!confirm(`Na pewno usunąć cały postęp i fiszki: ${o.imie}? Tego nie da się cofnąć.`)) return;
      delete dane.profile[dane.osoba];
      zapisz();
      location.hash = '#/start';
    },
  }, fokus);
}

// ---------- start ----------

const EKRANY = {
  kto: ekranKto, start: ekranStart, spis: ekranSpis, lekcja: ekranLekcja, fiszki: ekranFiszki,
  slownik: ekranSlownik, gramatyka: ekranGramatyka, materialy: ekranMaterialy, ustawienia: ekranUstawienia,
};

function ustawRozmiar() {
  document.documentElement.dataset.tekst = dane.osoba ? profil().ustawienia.tekst : 'duzy';
}

function pokaz() {
  const [nazwa, arg] = location.hash.replace(/^#\/?/, '').split('/');
  if (!dane.osoba && nazwa !== 'kto') return location.replace('#/kto');
  zatrzymaj();
  ustawRozmiar();
  (EKRANY[nazwa] || ekranStart)(arg);
}

addEventListener('hashchange', pokaz);
pokaz();
