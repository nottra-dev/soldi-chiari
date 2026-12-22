import { execFileSync, spawn } from 'node:child_process';
import { readdir } from 'node:fs/promises';
import path from 'node:path';
import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';

const PORTA = 4321;
const BASE = `http://127.0.0.1:${PORTA}`;
const DIST = 'dist';

const pagineChiave = [
  '/',
  '/calcolatori/',
  '/calcolatori/stipendio-netto/',
  '/calcolatori/rata-mutuo/',
  '/calcolatori/bolletta/',
  '/calcolatori/gas/',
  '/bollette/come-leggere-bolletta-luce/',
  '/bollette/costo-al-kwh/',
  '/tasse/come-si-calcola-irpef/',
  '/risparmio/consumi-elettrodomestici/',
  '/trucchi/',
  '/trucchi/surroga-gratuita/',
  '/guide/',
  '/glossario/',
  '/aggiornamenti/',
  '/en/',
  '/en/calcolatori/',
  '/en/calcolatori/stipendio-netto/',
  '/en/trucchi/',
  '/en/trucchi/surroga-gratuita/',
  '/en/bollette/come-leggere-bolletta-luce/',
  '/en/glossario/',
  '/en/aggiornamenti/',
  '/en/privacy/',
];

const larghezzeTutte = [390, 768, 1280];
const larghezzeAxe = [390, 1280];

async function htmlFiles(dir) {
  const voci = await readdir(dir, { withFileTypes: true });
  const risultati = [];
  for (const voce of voci) {
    const completo = path.join(dir, voce.name);
    if (voce.isDirectory()) risultati.push(...(await htmlFiles(completo)));
    else if (voce.name.endsWith('.html')) risultati.push(completo);
  }
  return risultati.sort();
}

const percorsoDaFile = (file) => {
  const relativo = path.relative(DIST, file).replace(/\\/g, '/');
  if (relativo === 'index.html') return '/';
  if (relativo === '404.html') return '/404.html';
  return '/' + relativo.replace(/index\.html$/, '');
};

const server = spawn('npx', ['astro', 'preview', '--host', '127.0.0.1', '--port', String(PORTA)], {
  stdio: 'ignore',
});

const attendi = async () => {
  for (let i = 0; i < 60; i += 1) {
    try {
      const risposta = await fetch(BASE, { signal: AbortSignal.timeout(1000) });
      if (risposta.ok) return;
    } catch {
      // server non ancora pronto
    }
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error('Server di anteprima non raggiungibile');
};

async function apri(pagina, percorso) {
  for (let tentativo = 0; tentativo < 4; tentativo += 1) {
    try {
      await pagina.goto(BASE + percorso, { waitUntil: 'load' });
      return;
    } catch (errore) {
      if (!/interrupted by another navigation|Execution context was destroyed|ERR_ABORTED/i.test(String(errore))) throw errore;
      await pagina.waitForLoadState('load').catch(() => {});
    }
  }
  await pagina.goto(BASE + percorso, { waitUntil: 'load' });
}

async function valuta(pagina, funzione) {
  for (let tentativo = 0; tentativo < 4; tentativo += 1) {
    try {
      return await pagina.evaluate(funzione);
    } catch (errore) {
      if (!/Execution context was destroyed|navigat/i.test(String(errore))) throw errore;
      await pagina.waitForLoadState('load').catch(() => {});
    }
  }
  return pagina.evaluate(funzione);
}

const problemi = [];
let browser;

try {
  await attendi();
  browser = await chromium.launch({
    args: ['--no-sandbox', '--disable-dev-shm-usage', '--disable-gpu'],
  });

  const contesto = await browser.newContext({ viewport: { width: 390, height: 900 } });
  const pagina = await contesto.newPage();

  // Axe, overflow e un solo h1 sulle pagine chiave, a 390 e 1280.
  for (const larghezza of larghezzeAxe) {
    await pagina.setViewportSize({ width: larghezza, height: 900 });
    for (const percorso of pagineChiave) {
      await apri(pagina, percorso);
      await valuta(pagina, () => document.fonts.ready);

      const risultati = await new AxeBuilder({ page: pagina })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22a', 'wcag22aa'])
        .analyze();

      if (risultati.violations.length > 0) {
        for (const violazione of risultati.violations) {
          problemi.push(`axe ${percorso} a ${larghezza}px: ${violazione.id} (${violazione.nodes.length} nodi)`);
        }
      }

      const overflow = await valuta(
        pagina,
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth
      );
      if (overflow > 0) problemi.push(`overflow a ${larghezza}px in ${percorso}: ${overflow}px`);

      const h1 = await pagina.locator('h1').count();
      if (h1 !== 1) problemi.push(`h1 in ${percorso}: ${h1} elementi`);

      const titolo = await pagina.title();
      if (!titolo) problemi.push(`titolo mancante in ${percorso}`);
    }
  }

  // Overflow su tutte le pagine generate, a 390, 768 e 1280.
  const tutteLePagine = (await htmlFiles(DIST)).map(percorsoDaFile);
  for (const larghezza of larghezzeTutte) {
    await pagina.setViewportSize({ width: larghezza, height: 900 });
    for (const percorso of tutteLePagine) {
      await apri(pagina, percorso);
      const overflow = await valuta(
        pagina,
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth
      );
      if (overflow > 0) problemi.push(`overflow pagina ${percorso} a ${larghezza}px: ${overflow}px`);
    }
  }

  // Tabelle: devono stare dentro lo schermo a tutte le larghezze.
  for (const percorso of pagineChiave) {
    for (const larghezza of [390, 768, 1280]) {
      await pagina.setViewportSize({ width: larghezza, height: 900 });
      await apri(pagina, percorso);
      const letturaTabelle = await valuta(pagina, () =>
        [...document.querySelectorAll('.tabella-scorrimento')].every((c) => c.getBoundingClientRect().width <= window.innerWidth)
      );
      if (!letturaTabelle) problemi.push(`tabella fuori schermo in ${percorso} a ${larghezza}px`);
    }
  }

  // Calcolatori con la tastiera
  await pagina.setViewportSize({ width: 390, height: 900 });

  const calcolatori = [
    { percorso: '/calcolatori/bolletta/', campi: [['kwh', '250'], ['prezzo', '0,15']], atteso: '41,25' },
    { percorso: '/calcolatori/gas/', campi: [['smc', '120'], ['prezzo', '0,50']], atteso: '60,00' },
    { percorso: '/calcolatori/gas/', campi: [['smc', '120'], ['prezzo', '0,50']], selettore: '[data-kwh]', atteso: '1.284' },
    {
      percorso: '/calcolatori/bioraria-monoraria/',
      campi: [['f1', '100'], ['f2', '200'], ['f3', '300']],
      atteso: '140,00',
    },
    { percorso: '/tasse/come-si-calcola-irpef/', campi: [['reddito', '30000']], atteso: '24.636,36' },
    { percorso: '/risparmio/consumi-elettrodomestici/', campi: [['potenza', '2000'], ['ore', '1'], ['prezzo', '0,15']], atteso: '9,00' },
    {
      percorso: '/calcolatori/stipendio-netto/',
      campi: [['ral', '30000']],
      seleziona: [['regione', 'lombardia']],
      atteso: '23.426',
    },
    {
      percorso: '/calcolatori/stipendio-netto/',
      campi: [['ral', '30000']],
      seleziona: [['regione', 'lombardia']],
      selettore: '[data-mensile]',
      atteso: '1.802',
    },
    {
      percorso: '/calcolatori/rata-mutuo/',
      campi: [['importo', '150000'], ['anni', '30'], ['tasso', '3'], ['stipendio', '1900']],
      selettore: '[data-rata]',
      atteso: '632,41',
    },
    { percorso: '/en/calcolatori/bolletta/', campi: [['kwh', '250'], ['prezzo', '0.15']], atteso: '€41.25' },
    { percorso: '/en/calcolatori/gas/', campi: [['smc', '120'], ['prezzo', '0.50']], atteso: '€60.00' },
    { percorso: '/en/calcolatori/gas/', campi: [['smc', '120'], ['prezzo', '0.50']], selettore: '[data-kwh]', atteso: '1,284' },
    {
      percorso: '/en/calcolatori/bioraria-monoraria/',
      campi: [['f1', '1200'], ['f23', '1800'], ['mono', '0.20'], ['p1', '0.22'], ['p23', '0.16']],
      atteso: 'The two-rate plan is cheaper',
    },
    {
      percorso: '/en/calcolatori/bioraria-monoraria/',
      campi: [['f1', '1200'], ['f23', '1800'], ['mono', '0.20'], ['p1', '0.22'], ['p23', '0.16']],
      selettore: '[data-costo-bio]',
      atteso: '552.00',
    },
    { percorso: '/en/tasse/come-si-calcola-irpef/', campi: [['lordo', '30000']], seleziona: [['regione', 'lombardia']], atteso: '23,426' },
    { percorso: '/en/risparmio/consumi-elettrodomestici/', campi: [['potenza', '2000'], ['ore', '1'], ['prezzo', '0.15']], atteso: '9.00' },
    {
      percorso: '/en/calcolatori/stipendio-netto/',
      campi: [['ral', '30000']],
      seleziona: [['regione', 'lombardia']],
      atteso: '23,426',
    },
    {
      percorso: '/en/calcolatori/rata-mutuo/',
      campi: [['importo', '150000'], ['anni', '30'], ['tasso', '3'], ['stipendio', '1900']],
      selettore: '[data-rata]',
      atteso: '632.41',
    },
  ];

  for (const calcolatore of calcolatori) {
    // Contesto nuovo per ogni calcolatore: il browser non ripristina i vecchi valori.
    const contestoCalc = await browser.newContext({ viewport: { width: 390, height: 900 } });
    const paginaCalc = await contestoCalc.newPage();
    try {
      await paginaCalc.goto(BASE + calcolatore.percorso, { waitUntil: 'load' });
      for (const [nome, valore] of calcolatore.seleziona ?? []) {
        await paginaCalc.selectOption(`[name="${nome}"]`, valore);
      }
      for (const [nome, valore] of calcolatore.campi) {
        await paginaCalc.focus(`[name="${nome}"]`);
        await paginaCalc.keyboard.type(valore);
      }
      const testo = await paginaCalc.locator(calcolatore.selettore ?? '[data-risultato]').innerText();
      if (!testo.includes(calcolatore.atteso)) {
        problemi.push(`calcolatore ${calcolatore.percorso}: atteso ${calcolatore.atteso}, trovato ${testo}`);
      }
    } finally {
      await contestoCalc.close();
    }
  }

  // Checklist: spunta e conta
  await apri(pagina, '/busta-paga/stipendio-giusto-checklist/');
  const caselle = pagina.locator('[data-checklist]');
  const totale = await caselle.count();
  if (totale === 0) problemi.push('checklist assente nella pagina con la checklist');
  else {
    await caselle.first().check();
    const esito = await pagina.locator('[data-checklist-esito]').first().innerText();
    if (!esito.includes('1 di')) problemi.push(`checklist non aggiorna il conteggio: "${esito}"`);
  }

  // Ricerca della home
  await apri(pagina, '/');
  await pagina.focus('[data-filtro]');
  await pagina.keyboard.type('tfr');
  const visibili = await pagina.locator('[data-guida]:not([hidden])').count();
  if (visibili === 0 || visibili > 20) problemi.push(`filtro della home: ${visibili} schede visibili con "tfr"`);

  // Glossario: ricerca, filtro per lettera, mostra altri
  await apri(pagina, '/glossario/');
  const vociIniziali = await pagina.locator('[data-glossario-voce]:not([hidden])').count();
  if (vociIniziali === 0 || vociIniziali > 30) problemi.push(`glossario: ${vociIniziali} termini visibili all'avvio`);
  await pagina.focus('[data-glossario-cerca]');
  await pagina.keyboard.type('tfr');
  const vociTfr = await pagina.locator('[data-glossario-voce]:not([hidden])').count();
  if (vociTfr === 0) problemi.push('glossario: nessun risultato per "tfr"');
  await pagina.fill('[data-glossario-cerca]', '');
  await pagina.click('[data-glossario-lettera="B"]');
  const vociB = await pagina.locator('[data-glossario-voce]:not([hidden])').count();
  if (vociB === 0) problemi.push('glossario: filtro lettera B senza risultati');
  await pagina.click('[data-glossario-lettera=""]');
  await pagina.click('[data-glossario-altri-bottone]');
  const vociDopo = await pagina.locator('[data-glossario-voce]:not([hidden])').count();
  if (vociDopo <= vociIniziali) problemi.push('glossario: "Mostra altri" non aggiunge termini');

  // Aggiornamenti: ricerca, filtro tipo, mostra altri
  await apri(pagina, '/aggiornamenti/');
  const aggIniziali = await pagina.locator('[data-aggiornamento]:not([hidden])').count();
  if (aggIniziali === 0 || aggIniziali > 25) problemi.push(`aggiornamenti: ${aggIniziali} voci visibili all'avvio`);
  await pagina.click('[data-agg-tipo="Trucco"]');
  const aggTrucchi = await pagina.locator('[data-aggiornamento]:not([hidden])').count();
  if (aggTrucchi === 0) problemi.push('aggiornamenti: filtro Trucchi senza risultati');
  await pagina.click('[data-agg-tipo=""]');
  await pagina.click('[data-agg-altri-bottone]');
  const aggDopo = await pagina.locator('[data-aggiornamento]:not([hidden])').count();
  if (aggDopo <= aggIniziali) problemi.push('aggiornamenti: "Mostra altre" non aggiunge voci');

  // Ricerca globale da tastiera
  await apri(pagina, '/');
  await pagina.focus('[data-apri-ricerca]');
  await pagina.keyboard.press('Enter');
  await pagina.waitForSelector('[data-ricerca-dialog][open]');
  await pagina.keyboard.type('bioraria');
  await pagina.waitForSelector('[data-ricerca-risultati] a');
  const risultatiRicerca = await pagina.locator('[data-ricerca-risultati] a').allInnerTexts();
  if (!risultatiRicerca.some((t) => t.toLowerCase().includes('bioraria'))) {
    problemi.push(`ricerca globale: nessun risultato per bioraria (${risultatiRicerca.length})`);
  }
  await pagina.keyboard.press('ArrowDown');
  const focusRisultato = await pagina.evaluate(() => document.activeElement?.tagName);
  if (focusRisultato !== 'A') problemi.push('ricerca globale: freccia giù non porta a un risultato');
  await pagina.keyboard.press('Escape');
  await pagina.waitForFunction(() => !document.querySelector('[data-ricerca-dialog]')?.hasAttribute('open'));
  const focusTorna = await pagina.evaluate(() => document.activeElement?.hasAttribute('data-apri-ricerca'));
  if (!focusTorna) problemi.push('ricerca globale: il focus non torna al pulsante dopo Esc');
  // Ricerca globale in inglese
  await apri(pagina, '/en/');
  await pagina.focus('[data-apri-ricerca]');
  await pagina.keyboard.press('Enter');
  await pagina.waitForSelector('[data-ricerca-dialog][open]');
  await pagina.keyboard.type('electricity');
  await pagina.waitForSelector('[data-ricerca-risultati] a');
  const risultatiRicercaEn = await pagina.locator('[data-ricerca-risultati] a').allInnerTexts();
  if (!risultatiRicercaEn.some((t) => t.toLowerCase().includes('electricity') || t.toLowerCase().includes('bill'))) {
    problemi.push(`ricerca globale EN: nessun risultato utile per electricity (${risultatiRicercaEn.length})`);
  }
  await pagina.keyboard.press('Escape');

  // Filtro della home inglese
  await apri(pagina, '/en/');
  await pagina.focus('[data-filtro]');
  await pagina.keyboard.type('tfr');
  const visibiliEn = await pagina.locator('[data-guida]:not([hidden])').count();
  if (visibiliEn === 0 || visibiliEn > 20) problemi.push(`filtro home EN: ${visibiliEn} schede visibili con "tfr"`);

  // Glossario in inglese: ricerca e filtro
  await apri(pagina, '/en/glossario/');
  const vociGlEn = await pagina.locator('[data-glossario-voce]:not([hidden])').count();
  if (vociGlEn === 0) problemi.push('glossario EN: nessun termine visibile all\'avvio');
  await pagina.focus('[data-glossario-cerca]');
  await pagina.keyboard.type('tfr');
  const vociTfrEn = await pagina.locator('[data-glossario-voce]:not([hidden])').count();
  if (vociTfrEn === 0) problemi.push('glossario EN: nessun risultato per "tfr"');

  // Aggiornamenti in inglese: filtro tipo
  await apri(pagina, '/en/aggiornamenti/');
  const aggEn = await pagina.locator('[data-aggiornamento]:not([hidden])').count();
  if (aggEn === 0) problemi.push('aggiornamenti EN: nessuna voce visibile all\'avvio');

  // Cambio lingua: dal italiano all'inglese e ritorno
  await apri(pagina, '/bollette/');
  const linguaHeader = await pagina.locator('header a.lingua').getAttribute('href');
  if (linguaHeader !== '/en/bollette/') problemi.push(`cambio lingua header IT: ${linguaHeader}`);
  const linguaFooter = await pagina.locator('footer a.lingua-piede').getAttribute('href');
  if (linguaFooter !== '/en/bollette/') problemi.push(`cambio lingua footer IT: ${linguaFooter}`);
  await apri(pagina, '/en/bollette/');
  const linguaHeaderEn = await pagina.locator('header a.lingua').getAttribute('href');
  if (linguaHeaderEn !== '/bollette/') problemi.push(`cambio lingua header EN: ${linguaHeaderEn}`);
  const linguaFooterEn = await pagina.locator('footer a.lingua-piede').getAttribute('href');
  if (linguaFooterEn !== '/bollette/') problemi.push(`cambio lingua footer EN: ${linguaFooterEn}`);
} finally {
  if (browser) await browser.close();
  server.kill();
}

// Leggibilità: media sotto 20 parole, nessun periodo oltre 30, sigle spiegate.
try {
  const esito = execFileSync('node', ['scripts/leggibilita.mjs'], { encoding: 'utf8' });
  console.log(esito.trim().split('\n').slice(-1)[0]);
} catch (errore) {
  const output = errore.stdout?.toString() ?? '';
  const sezioneProblemi = output.split('Problemi di leggibilità:')[1] ?? '';
  for (const riga of sezioneProblemi.split('\n')) {
    if (riga.startsWith(' - ')) problemi.push(`leggibilita ${riga.slice(3)}`);
  }
  if (!sezioneProblemi.includes(' - ')) problemi.push('leggibilita: script fallito');
}

if (problemi.length) {
  console.log('Problemi trovati:');
  for (const problema of problemi) console.log(' - ' + problema);
  process.exit(1);
}

console.log(`Pagine verificate con axe: ${pagineChiave.length} pagine chiave a ${larghezzeAxe.join(' e ')} px. Zero violazioni.`);
console.log(`Overflow verificato su ${(await htmlFiles(DIST)).length} pagine a ${larghezzeTutte.join(', ')} px. Nessun overflow.`);
console.log('Calcolatori verificati da tastiera. Checklist, glossario, aggiornamenti e ricerca funzionanti.');
