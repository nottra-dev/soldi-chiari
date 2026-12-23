import { access, readFile, readdir, mkdir } from 'node:fs/promises';
import { spawn } from 'node:child_process';
import path from 'node:path';
import { chromium } from 'playwright';

const DIST = 'dist';
const BASE = 'http://127.0.0.1:4876';
const SITE = 'https://soldi-chiari.pages.dev';
const problemi = [];

const esiste = async (file) => {
  try {
    await access(file);
    return true;
  } catch {
    return false;
  }
};

const pulisci = (testo) =>
  testo
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<svg[\s\S]*?<\/svg>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&#38;|&amp;/g, '&')
    .replace(/&nbsp;|\u00a0/g, ' ')
    .replace(/&euro;/g, '€')
    .replace(/\s+/g, ' ')
    .trim();

const numeriIt = (testo) =>
  (testo.match(/-?[\d.]+(?:,\d+)?/g) ?? []).map((n) => Number(n.replace(/\./g, '').replace(',', '.'))).filter(Number.isFinite);

const numeriEn = (testo) =>
  ((testo.replace(/-\s*€/g, '-').match(/-?[\d,]+(?:\.\d+)?/g) ?? []).map((n) => Number(n.replace(/,/g, ''))).filter(Number.isFinite));

const percorsi = async () => {
  const scenari = (await readdir(path.join(DIST, 'scenari'), { withFileTypes: true }))
    .filter((v) => v.isDirectory())
    .map((v) => v.name)
    .sort();
  const en = (await readdir(path.join(DIST, 'en', 'scenari'), { withFileTypes: true }))
    .filter((v) => v.isDirectory())
    .map((v) => v.name)
    .sort();
  return { scenari, en };
};

const { scenari, en } = await percorsi();
if (scenari.length !== 25) problemi.push(`scenari IT: ${scenari.length}, attesi 25`);
if (en.length !== 25) problemi.push(`scenari EN: ${en.length}, attesi 25`);
if (JSON.stringify(scenari) !== JSON.stringify(en)) problemi.push('slug IT e EN non coincidono o non sono nello stesso ordine');

const valoriTabella = (html, lang) => {
  const corpo = html.match(/<tbody>([\s\S]*?)<\/tbody>/)?.[1] ?? '';
  const celle = [...corpo.matchAll(/<td class="num">([\s\S]*?)<\/td>/g)].map((m) => pulisci(m[1]));
  return celle.map((testo) => (lang === 'it' ? numeriIt(testo) : numeriEn(testo)));
};

for (const slug of scenari) {
  const htmlIt = await readFile(path.join(DIST, 'scenari', slug, 'index.html'), 'utf8');
  const htmlEn = await readFile(path.join(DIST, 'en', 'scenari', slug, 'index.html'), 'utf8');

  for (const [lang, html, percorso] of [
    ['it', htmlIt, `/scenari/${slug}/`],
    ['en', htmlEn, `/en/scenari/${slug}/`],
  ]) {
    const etichette =
      lang === 'it'
        ? { breve: 'In breve', come: 'Come lo abbiamo calcolato', data: '23 dicembre 2026', eco: 'ecosistema NOTTRA', nav: 'Percorso', calc: 'calcolatori' }
        : { breve: 'At a glance', come: 'How we calculated it', data: 'December 23, 2026', eco: 'NOTTRA ecosystem', nav: 'Breadcrumb', calc: 'calcolatori' };

    if (!new RegExp(`<h1[\\s>]`).test(html)) problemi.push(`${percorso}: h1 mancante`);
    if ([...html.matchAll(/<h1[\s>]/g)].length !== 1) problemi.push(`${percorso}: h1 non unico`);
    if (!html.includes(`>${etichette.breve}<`)) problemi.push(`${percorso}: manca ${etichette.breve}`);
    if (!html.includes(`>${etichette.come}<`)) problemi.push(`${percorso}: manca ${etichette.come}`);
    const breve = html.match(/<section[^>]*aria-labelledby="in-breve"[\s\S]*?<\/section>/)?.[0] ?? '';
    if (!/€/.test(pulisci(breve))) problemi.push(`${percorso}: In breve senza importo in euro`);
    const tabella = html.match(/<tbody>([\s\S]*?)<\/tbody>/)?.[1] ?? '';
    if (!/<tr>/.test(tabella)) problemi.push(`${percorso}: tabella risultato vuota`);
    if (!/<table>/.test(html)) problemi.push(`${percorso}: tabella mancante`);
    if (!html.includes(etichette.data)) problemi.push(`${percorso}: data di calcolo mancante`);
    const sezioneFonti = html.match(/<section[^>]*aria-labelledby="fonti"[\s\S]*?<\/section>/)?.[0] ?? '';
    if (!/href="https:\/\//.test(sezioneFonti)) problemi.push(`${percorso}: fonte ufficiale mancante`);
    const sezioneFaq = html.match(/<section[^>]*aria-labelledby="faq"[\s\S]*?<\/section>/)?.[0] ?? '';
    const domandeFaq = [...sezioneFaq.matchAll(/<h3[\s>]/g)].length;
    if (domandeFaq < 3 || domandeFaq > 4) problemi.push(`${percorso}: ${domandeFaq} FAQ (attese 3-4)`);
    if (!html.includes('contact@nottra.is-a.dev')) problemi.push(`${percorso}: email NOTTRA mancante`);
    if (!html.includes(etichette.eco)) problemi.push(`${percorso}: riga ecosistema NOTTRA mancante`);
    if (!html.includes(`aria-label="${etichette.nav}"`)) problemi.push(`${percorso}: breadcrumb visibile mancante`);
    if (!html.includes('"@type":"BreadcrumbList"')) problemi.push(`${percorso}: BreadcrumbList JSON-LD mancante`);

    const attesoIt = `${SITE}/scenari/${slug}/`;
    const attesoEn = `${SITE}/en/scenari/${slug}/`;
    const hreflang = Object.fromEntries(
      [...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)].map((m) => [m[1], m[2]]),
    );
    if (hreflang.it !== attesoIt) problemi.push(`${percorso}: hreflang it errato`);
    if (hreflang.en !== attesoEn) problemi.push(`${percorso}: hreflang en errato`);
    if (hreflang['x-default'] !== attesoIt) problemi.push(`${percorso}: hreflang x-default errato`);
    if (!html.includes(`<link rel="canonical" href="${lang === 'it' ? attesoIt : attesoEn}"`)) problemi.push(`${percorso}: canonical errato`);

    const linkCalcolatore = html.match(/class="bottone-primario" href="([^"]+)"/)?.[1]?.replace(/&#38;|&amp;/g, '&');
    if (!linkCalcolatore) problemi.push(`${percorso}: link al calcolatore mancante`);
    else {
      const pulito = linkCalcolatore.split('?')[0].split('#')[0];
      const file = path.join(DIST, pulito.replace(/^\//, ''), 'index.html');
      if (!(await esiste(file))) problemi.push(`${percorso}: link calcolatore rotto ${linkCalcolatore}`);
    }

    const sezioneLink = html.match(/<section[^>]*aria-labelledby="link-titolo"[\s\S]*?<\/section>/)?.[0] ?? '';
    const linkUtili = [...sezioneLink.matchAll(/<a href="([^"]+)"/g)].map((m) => m[1].replace(/&#38;|&amp;/g, '&'));
    if (linkUtili.length < 3 || linkUtili.length > 4) problemi.push(`${percorso}: ${linkUtili.length} link incrociati (attesi 3-4)`);
    for (const link of linkUtili) {
      if (link.startsWith('http')) continue;
      const pulito = link.split('#')[0].split('?')[0];
      const file = path.join(DIST, pulito.replace(/^\//, ''), 'index.html');
      if (!(await esiste(file))) problemi.push(`${percorso}: link incrociato rotto ${link}`);
    }
  }

  const tabIt = valoriTabella(htmlIt, 'it');
  const tabEn = valoriTabella(htmlEn, 'en');
  if (tabIt.length !== tabEn.length) problemi.push(`${slug}: righe tabella IT ${tabIt.length} vs EN ${tabEn.length}`);
  for (let i = 0; i < Math.min(tabIt.length, tabEn.length); i += 1) {
    if (JSON.stringify(tabIt[i]) !== JSON.stringify(tabEn[i])) {
      problemi.push(`${slug}: riga ${i + 1} IT/EN diversa (${tabIt[i].join('|')} vs ${tabEn[i].join('|')})`);
    }
  }
  const sezioneFaqIt = htmlIt.match(/<section[^>]*aria-labelledby="faq"[\s\S]*?<\/section>/)?.[0] ?? '';
  const sezioneFaqEn = htmlEn.match(/<section[^>]*aria-labelledby="faq"[\s\S]*?<\/section>/)?.[0] ?? '';
  if ([...sezioneFaqIt.matchAll(/<h3[\s>]/g)].length !== [...sezioneFaqEn.matchAll(/<h3[\s>]/g)].length) {
    problemi.push(`${slug}: numero FAQ IT/EN diverso`);
  }
  const sezioneLinkIt = htmlIt.match(/<section[^>]*aria-labelledby="link-titolo"[\s\S]*?<\/section>/)?.[0] ?? '';
  const sezioneLinkEn = htmlEn.match(/<section[^>]*aria-labelledby="link-titolo"[\s\S]*?<\/section>/)?.[0] ?? '';
  if ([...sezioneLinkIt.matchAll(/<a href=/g)].length !== [...sezioneLinkEn.matchAll(/<a href=/g)].length) {
    problemi.push(`${slug}: numero link incrociati IT/EN diverso`);
  }
}

// Overflow a 360, 768 e 1280 px su tutte le 50 pagine scenario. Screenshot a 390 px su 3 pagine.
const server = spawn('node_modules/.bin/astro', ['preview', '--host', '127.0.0.1', '--port', '4876'], { stdio: 'ignore', detached: true });
const attendi = async () => {
  for (let i = 0; i < 60; i += 1) {
    try {
      const r = await fetch(BASE, { signal: AbortSignal.timeout(1000) });
      if (r.ok) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error('Server di anteprima non raggiungibile');
};

let browser;
try {
  await attendi();
  browser = await chromium.launch({ args: ['--no-sandbox', '--disable-dev-shm-usage', '--disable-gpu'] });
  const pagina = await browser.newPage();
  const tutte = [...scenari.map((s) => `/scenari/${s}/`), ...en.map((s) => `/en/scenari/${s}/`)];
  for (const larghezza of [360, 768, 1280]) {
    await pagina.setViewportSize({ width: larghezza, height: 900 });
    for (const percorso of tutte) {
      await pagina.goto(BASE + percorso, { waitUntil: 'load' });
      const overflow = await pagina.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      if (overflow > 0) problemi.push(`overflow ${percorso} a ${larghezza}px: ${overflow}px`);
    }
  }
  // Ogni link con parametri deve riprodurre nel calcolatore il risultato mostrato nello scenario.
  const numeriScenario = (html, lang) => {
    const breve = html.match(/aria-labelledby="in-breve"[\s\S]*?<\/section>/)?.[0] ?? '';
    const tabella = [...html.matchAll(/<td class="num">([\s\S]*?)<\/td>/g)].map((m) => pulisci(m[1])).join(' ');
    const testo = pulisci(breve) + ' ' + tabella;
    return lang === 'it' ? numeriIt(testo) : numeriEn(testo.replace(/-?\s*€/g, '-'));
  };
  for (const lang of ['it', 'en']) {
    for (const slug of scenari) {
      const file = lang === 'it' ? `dist/scenari/${slug}/index.html` : `dist/en/scenari/${slug}/index.html`;
      const html = await readFile(file, 'utf8');
      const link = html.match(/class="bottone-primario" href="([^"]+)"/)?.[1]?.replace(/&#38;|&amp;/g, '&');
      if (!link || !link.includes('?')) continue;
      await pagina.goto(BASE + link, { waitUntil: 'load' });
      await pagina.waitForTimeout(200);
      const testoRisultato = pulisci(await pagina.locator('.risultato').first().innerText());
      if (!testoRisultato || testoRisultato.startsWith('—')) {
        problemi.push(`${lang}/${slug}: il calcolatore non calcola con i parametri del link`);
        continue;
      }
      const numeriCalc = lang === 'it' ? numeriIt(testoRisultato) : numeriEn(testoRisultato.replace(/-?\s*€/g, '-'));
      const attesi = numeriScenario(html, lang);
      if (!attesi.includes(numeriCalc[0])) {
        problemi.push(`${lang}/${slug}: il calcolatore dà ${numeriCalc[0]}, atteso uno tra ${attesi.slice(0, 6).join(', ')}`);
      }
    }
  }
  await mkdir('screenshots', { recursive: true });
  await pagina.setViewportSize({ width: 390, height: 844 });
  const daFotografare = [
    ['/scenari/stipendio-netto-30000/', 'scenario-stipendio-30000-390.png'],
    ['/scenari/mutuo-200000-30-anni/', 'scenario-mutuo-200000-390.png'],
    ['/en/scenari/bolletta-gas-1200-smc/', 'scenario-gas-en-390.png'],
  ];
  for (const [percorso, nome] of daFotografare) {
    await pagina.goto(BASE + percorso, { waitUntil: 'load' });
    const rifiuta = pagina.getByRole('button', { name: /Rifiuta|Decline/i }).first();
    if (await rifiuta.isVisible().catch(() => false)) await rifiuta.click();
    await pagina.evaluate(() => document.fonts.ready);
    await pagina.screenshot({ path: path.join('screenshots', nome), fullPage: true });
  }
  console.log(`Screenshot salvati: ${daFotografare.map(([, n]) => `screenshots/${n}`).join(', ')}`);
} finally {
  if (browser) await browser.close();
  try { process.kill(-server.pid); } catch {}
}

console.log(`Pagine scenario controllate: ${scenari.length * 2}`);
if (problemi.length) {
  console.log('Problemi trovati:');
  for (const problema of problemi) console.log(' - ' + problema);
  process.exit(1);
}
console.log('Scenari a posto: 25 IT + 25 EN, numeri coerenti, fonti, FAQ, breadcrumb, hreflang, link e nessun overflow a 360/768/1280.');
