import { execFileSync, spawn } from 'node:child_process';
import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';

const PORTA = 4321;
const BASE = `http://127.0.0.1:${PORTA}`;

const pagine = [
  '/',
  '/bollette/',
  '/busta-paga/',
  '/tasse/',
  '/risparmio/',
  '/guide/',
  '/bollette/come-leggere-bolletta-luce/',
  '/bollette/come-leggere-bolletta-gas/',
  '/bollette/costo-al-kwh/',
  '/bollette/bolletta-stimata-o-effettiva/',
  '/bollette/cambiare-fornitore/',
  '/bollette/bolletta-troppo-alta/',
  '/bollette/mercato-libero-e-tutelato/',
  '/busta-paga/come-leggerla/',
  '/busta-paga/voci-della-busta-paga/',
  '/busta-paga/conguaglio-irpef/',
  '/busta-paga/detrazioni/',
  '/busta-paga/tfr/',
  '/busta-paga/stipendio-giusto-checklist/',
  '/tasse/come-si-calcola-irpef/',
  '/tasse/addizionali/',
  '/tasse/chi-deve-dichiarare/',
  '/tasse/730-precompilato/',
  '/risparmio/ridurre-bolletta-luce/',
  '/risparmio/consumi-elettrodomestici/',
  '/risparmio/bonus-sociale/',
  '/risparmio/costi-conto-corrente/',
  '/risparmio/leggere-estratto-conto/',
  '/bollette/disdetta-recesso-luce-gas/',
  '/risparmio/truffe-e-costi-nascosti/',
  '/tasse/spese-detraibili-730/',
  '/risparmio/conti-e-carte-senza-costi/',
  '/risparmio/risparmiare-sulla-spesa/',
  '/busta-paga/fondo-pensione/',
  '/risparmio/errori-nei-contratti/',
  '/tasse/agevolazioni-prima-casa/',
  '/busta-paga/certificazione-unica/',
  '/busta-paga/estratto-conto-contributivo-inps/',
  '/calcolatori/bolletta/',
  '/calcolatori/gas/',
  '/calcolatori/bioraria-monoraria/',
  '/calcolatori/isee/',
  '/trucchi/autolettura-luce-gas/',
  '/calcolatori/',
  '/calcolatori/stipendio-netto/',
  '/calcolatori/rata-mutuo/',
  '/trucchi/',
  '/trucchi/indennizzo-automatico-bolletta/',
  '/trucchi/bolletta-stimata-rettifica/',
  '/trucchi/bioraria-o-monoraria/',
  '/trucchi/standby-consumi-nascosti/',
  '/trucchi/bonus-sociale-automatico/',
  '/trucchi/contatore-starato/',
  '/trucchi/surroga-gratuita/',
  '/trucchi/estinzione-anticipata/',
  '/trucchi/sospendere-rate-mutuo/',
  '/trucchi/rinegoziare-mutuo/',
  '/trucchi/interessi-mutuo-detrazione/',
  '/trucchi/verbale-oltre-90-giorni/',
  '/trucchi/ricorso-multa/',
  '/trucchi/autovelox-omologazione/',
  '/trucchi/sconto-30-per-cento/',
  '/trucchi/sconti-bolletta-veri-o-finti/',
  '/trucchi/canone-conto-corrente/',
  '/trucchi/prezzo-scaffale-e-cassa/',
  '/trucchi/scadenza-o-preferibilmente-entro/',
  '/trucchi/sconto-volantino-prezzo-gonfiato/',
  '/trucchi/marca-supermercato-stabilimento/',
  '/trucchi/spese-detraibili-dimenticate/',
  '/trucchi/conguaglio-irpef-busta-paga/',
  '/trucchi/multa-vecchio-indirizzo/',
  '/trucchi/rateizzare-multa/',
  '/risparmio/abbonamenti-dimenticati/',
  '/risparmio/casa-spese-da-controllare/',
  '/risparmio/trasporti-abbonamenti-e-spese/',
  '/risparmio/volantini-e-marca-supermercato/',
  '/chi-siamo/',
  '/privacy/',
  '/cookie/',
  '/termini/',
  '/disclosure/',
  '/contatti/',
  '/accessibilita/',
  '/glossario/',
  '/aggiornamenti/',
  '/offline/',
  '/404.html',
];

const larghezze = [360, 390, 768, 1024, 1280, 1440];
const pagineLayout = [
  '/',
  '/trucchi/',
  '/trucchi/indennizzo-automatico-bolletta/',
  '/trucchi/verbale-oltre-90-giorni/',
  '/trucchi/canone-conto-corrente/',
  '/calcolatori/',
  '/calcolatori/stipendio-netto/',
  '/calcolatori/rata-mutuo/',
  '/trucchi/prezzo-scaffale-e-cassa/',
  '/trucchi/spese-detraibili-dimenticate/',
  '/trucchi/rateizzare-multa/',
  '/termini/',
  '/bollette/come-leggere-bolletta-luce/',
  '/tasse/come-si-calcola-irpef/',
  '/risparmio/consumi-elettrodomestici/',
  '/busta-paga/stipendio-giusto-checklist/',
  '/bollette/disdetta-recesso-luce-gas/',
  '/risparmio/truffe-e-costi-nascosti/',
  '/tasse/spese-detraibili-730/',
  '/risparmio/conti-e-carte-senza-costi/',
  '/risparmio/risparmiare-sulla-spesa/',
  '/busta-paga/fondo-pensione/',
  '/risparmio/errori-nei-contratti/',
  '/tasse/agevolazioni-prima-casa/',
  '/busta-paga/certificazione-unica/',
  '/busta-paga/estratto-conto-contributivo-inps/',
  '/calcolatori/bolletta/',
  '/calcolatori/gas/',
  '/calcolatori/bioraria-monoraria/',
  '/calcolatori/isee/',
  '/trucchi/autolettura-luce-gas/',
  '/glossario/',
  '/aggiornamenti/',
];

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

const problemi = [];
let browser;

try {
  await attendi();
  browser = await chromium.launch({
    args: ['--no-sandbox', '--disable-dev-shm-usage', '--disable-gpu'],
  });

  const contesto = await browser.newContext({ viewport: { width: 390, height: 900 } });
  const pagina = await contesto.newPage();

  for (const percorso of pagine) {
    await pagina.goto(BASE + percorso, { waitUntil: 'load' });
    await pagina.evaluate(() => document.fonts.ready);

    const risultati = await new AxeBuilder({ page: pagina })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22a', 'wcag22aa'])
      .analyze();

    if (risultati.violations.length > 0) {
      for (const violazione of risultati.violations) {
        problemi.push(`axe ${percorso}: ${violazione.id} (${violazione.nodes.length} nodi)`);
      }
    }

    const overflow = await pagina.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth
    );
    if (overflow > 0) problemi.push(`overflow a 390px in ${percorso}: ${overflow}px`);

    const titolo = await pagina.title();
    if (!titolo) problemi.push(`titolo mancante in ${percorso}`);
  }

  for (const percorso of pagineLayout) {
    for (const larghezza of larghezze) {
      await pagina.setViewportSize({ width: larghezza, height: 900 });
      await pagina.goto(BASE + percorso, { waitUntil: 'load' });
      await pagina.evaluate(() => document.fonts.ready);
      const esito = await pagina.evaluate(() => {
        const overflowPagina = document.documentElement.scrollWidth - document.documentElement.clientWidth;
        return { overflowPagina };
      });
      if (esito.overflowPagina > 0) problemi.push(`overflow pagina ${percorso} a ${larghezza}px: ${esito.overflowPagina}px`);
      const letturaTabelle = await pagina.evaluate(() =>
        [...document.querySelectorAll('.tabella-scorrimento')].every((c) => c.getBoundingClientRect().width <= window.innerWidth)
      );
      if (!letturaTabelle) problemi.push(`tabella fuori schermo in ${percorso} a ${larghezza}px`);
    }
  }

  // Calcolatori con la tastiera
  await pagina.setViewportSize({ width: 390, height: 900 });

  const calcolatori = [
    { percorso: '/bollette/costo-al-kwh/', campi: [['kwh', '250'], ['prezzo', '0,15']], atteso: '41,25' },
    { percorso: '/calcolatori/gas/', campi: [['smc', '120'], ['prezzo', '0,50']], atteso: '60,00' },
    { percorso: '/calcolatori/gas/', campi: [['smc', '120'], ['prezzo', '0,50']], selettore: '[data-kwh]', atteso: '1.284' },
    {
      percorso: '/calcolatori/bioraria-monoraria/',
      campi: [['f1', '1200'], ['f23', '1800'], ['mono', '0,20'], ['p1', '0,22'], ['p23', '0,16']],
      atteso: 'Conviene la bioraria',
    },
    {
      percorso: '/calcolatori/bioraria-monoraria/',
      campi: [['f1', '1200'], ['f23', '1800'], ['mono', '0,20'], ['p1', '0,22'], ['p23', '0,16']],
      selettore: '[data-costo-bio]',
      atteso: '552,00',
    },
    {
      percorso: '/calcolatori/bioraria-monoraria/',
      campi: [['f1', '1200'], ['f23', '1800'], ['mono', '0,20'], ['p1', '0,22'], ['p23', '0,16']],
      selettore: '[data-soglia]',
      atteso: '66,7%',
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
  ];

  for (const calcolatore of calcolatori) {
    await pagina.goto(BASE + calcolatore.percorso, { waitUntil: 'load' });
    for (const [nome, valore] of calcolatore.campi) {
      await pagina.focus(`[name="${nome}"]`);
      await pagina.keyboard.type(valore);
    }
    for (const [nome, valore] of calcolatore.seleziona ?? []) {
      await pagina.selectOption(`[name="${nome}"]`, valore);
    }
    const testo = await pagina.locator(calcolatore.selettore ?? '[data-risultato]').innerText();
    if (!testo.includes(calcolatore.atteso)) {
      problemi.push(`calcolatore ${calcolatore.percorso}: atteso ${calcolatore.atteso}, trovato ${testo}`);
    }
  }

  // Checklist: spunta e conta
  await pagina.goto(BASE + '/busta-paga/stipendio-giusto-checklist/', { waitUntil: 'load' });
  const caselle = pagina.locator('[data-checklist]');
  const totale = await caselle.count();
  if (totale === 0) problemi.push('checklist assente nella pagina con la checklist');
  else {
    await caselle.first().check();
    const esito = await pagina.locator('[data-checklist-esito]').first().innerText();
    if (!esito.includes('1 di')) problemi.push(`checklist non aggiorna il conteggio: "${esito}"`);
  }

  // Ricerca della home
  await pagina.goto(BASE + '/', { waitUntil: 'load' });
  await pagina.focus('[data-filtro]');
  await pagina.keyboard.type('tfr');
  const visibili = await pagina.locator('[data-guida]:not([hidden])').count();
  if (visibili === 0 || visibili > 5) problemi.push(`filtro della home: ${visibili} schede visibili con "tfr"`);

  // Ricerca globale da tastiera
  await pagina.goto(BASE + '/', { waitUntil: 'load' });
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
  for (const riga of output.split('\n')) {
    if (riga.startsWith(' - ')) problemi.push(`leggibilita ${riga.slice(3)}`);
  }
  if (!output.includes(' - ')) problemi.push('leggibilita: script fallito');
}

if (problemi.length) {
  console.log('Problemi trovati:');
  for (const problema of problemi) console.log(' - ' + problema);
  process.exit(1);
}

console.log(`Pagine verificate con axe: ${pagine.length}. Zero violazioni.`);
console.log(`Layout verificato a ${larghezze.join(', ')} px. Nessun overflow.`);
console.log('Calcolatori verificati da tastiera. Checklist e ricerca funzionanti.');
