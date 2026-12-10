import { spawn } from 'node:child_process';
import lighthouse from 'lighthouse';
import { chromium } from 'playwright';

const PORTA_SITO = 4322;
const PORTA_CDP = 9222;
const BASE = `http://127.0.0.1:${PORTA_SITO}`;
const SOGLIA = 95;

const pagine = [
  '/',
  '/bollette/',
  '/bollette/come-leggere-bolletta-luce/',
  '/bollette/costo-al-kwh/',
  '/busta-paga/stipendio-giusto-checklist/',
  '/tasse/come-si-calcola-irpef/',
  '/risparmio/consumi-elettrodomestici/',
  '/risparmio/bonus-sociale/',
  '/guide/',
  '/chi-siamo/',
];

const server = spawn('npx', ['astro', 'preview', '--host', '127.0.0.1', '--port', String(PORTA_SITO)], { stdio: 'ignore' });

const attendi = async () => {
  for (let i = 0; i < 60; i += 1) {
    try {
      const risposta = await fetch(BASE, { signal: AbortSignal.timeout(1000) });
      if (risposta.ok) return;
    } catch {
      // server non pronto
    }
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error('Anteprima non raggiungibile');
};

let browser;
const esiti = [];
const fallimenti = [];

try {
  await attendi();
  browser = await chromium.launch({
    args: ['--no-sandbox', '--disable-dev-shm-usage', '--disable-gpu', `--remote-debugging-port=${PORTA_CDP}`],
  });

  for (const percorso of pagine) {
    const risultato = await lighthouse(
      BASE + percorso,
      { port: PORTA_CDP, output: 'json', logLevel: 'error' },
      {
        extends: 'lighthouse:default',
        settings: {
          formFactor: 'mobile',
          screenEmulation: { mobile: true, width: 390, height: 844, deviceScaleFactor: 3, disabled: false },
        },
      }
    );

    const categorie = risultato.lhr.categories;
    const punteggi = {
      performance: Math.round(categorie.performance.score * 100),
      accessibility: Math.round(categorie.accessibility.score * 100),
      'best-practices': Math.round((categorie['best-practices']?.score ?? 0) * 100),
      seo: Math.round(categorie.seo.score * 100),
    };

    esiti.push({ percorso, ...punteggi });

    for (const [nome, punteggio] of Object.entries(punteggi)) {
      if (punteggio < SOGLIA) fallimenti.push(`${percorso} ${nome}: ${punteggio}`);
    }
  }
} finally {
  if (browser) await browser.close();
  server.kill();
}

for (const esito of esiti) {
  console.log(
    `${esito.percorso} — performance ${esito.performance}, accessibilità ${esito.accessibility}, best practices ${esito['best-practices']}, SEO ${esito.seo}`
  );
}

if (fallimenti.length) {
  console.log(`\nSotto la soglia ${SOGLIA}:`);
  for (const fallimento of fallimenti) console.log(' - ' + fallimento);
  process.exit(1);
}

console.log(`\nTutte le pagine sopra ${SOGLIA} in tutte le categorie.`);
