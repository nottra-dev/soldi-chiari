import { readFile, readdir, access } from 'node:fs/promises';
import path from 'node:path';

const DIST = 'dist';
const attese = [
  'index.html',
  'bollette/index.html',
  'busta-paga/index.html',
  'tasse/index.html',
  'risparmio/index.html',
  'guide/index.html',
  'chi-siamo/index.html',
  'privacy/index.html',
  'cookie/index.html',
  'contatti/index.html',
  'accessibilita/index.html',
  'offline/index.html',
  'glossario/index.html',
  'aggiornamenti/index.html',
  'termini/index.html',
  'disclosure/index.html',
  'trucchi/index.html',
  'trucchi/indennizzo-automatico-bolletta/index.html',
  'trucchi/surroga-gratuita/index.html',
  'trucchi/verbale-oltre-90-giorni/index.html',
  'trucchi/canone-conto-corrente/index.html',
  'trucchi/prezzo-scaffale-e-cassa/index.html',
  'trucchi/scadenza-o-preferibilmente-entro/index.html',
  'trucchi/sconto-volantino-prezzo-gonfiato/index.html',
  'trucchi/marca-supermercato-stabilimento/index.html',
  'trucchi/spese-detraibili-dimenticate/index.html',
  'trucchi/conguaglio-irpef-busta-paga/index.html',
  'trucchi/multa-vecchio-indirizzo/index.html',
  'trucchi/rateizzare-multa/index.html',
  'calcolatori/index.html',
  'calcolatori/stipendio-netto/index.html',
  'calcolatori/rata-mutuo/index.html',
  '404.html',
  'bollette/come-leggere-bolletta-luce/index.html',
  'bollette/costo-al-kwh/index.html',
  'busta-paga/come-leggerla/index.html',
  'busta-paga/tfr/index.html',
  'tasse/come-si-calcola-irpef/index.html',
  'risparmio/bonus-sociale/index.html',
  'bollette/disdetta-recesso-luce-gas/index.html',
  'risparmio/truffe-e-costi-nascosti/index.html',
  'tasse/spese-detraibili-730/index.html',
  'risparmio/conti-e-carte-senza-costi/index.html',
  'risparmio/risparmiare-sulla-spesa/index.html',
  'busta-paga/fondo-pensione/index.html',
  'risparmio/errori-nei-contratti/index.html',
  'tasse/agevolazioni-prima-casa/index.html',
  'busta-paga/certificazione-unica/index.html',
  'busta-paga/estratto-conto-contributivo-inps/index.html',
  'calcolatori/bolletta/index.html',
  'calcolatori/gas/index.html',
  'calcolatori/bioraria-monoraria/index.html',
  'calcolatori/isee/index.html',
  'trucchi/autolettura-luce-gas/index.html',
  'en/index.html',
  'en/bollette/index.html',
  'en/busta-paga/index.html',
  'en/tasse/index.html',
  'en/risparmio/index.html',
  'en/guide/index.html',
  'en/trucchi/index.html',
  'en/trucchi/indennizzo-automatico-bolletta/index.html',
  'en/calcolatori/index.html',
  'en/calcolatori/stipendio-netto/index.html',
  'en/calcolatori/rata-mutuo/index.html',
  'en/calcolatori/bolletta/index.html',
  'en/calcolatori/gas/index.html',
  'en/calcolatori/bioraria-monoraria/index.html',
  'en/calcolatori/isee/index.html',
  'en/bollette/come-leggere-bolletta-luce/index.html',
  'en/busta-paga/tfr/index.html',
  'en/tasse/come-si-calcola-irpef/index.html',
  'en/risparmio/consumi-elettrodomestici/index.html',
  'en/glossario/index.html',
  'en/aggiornamenti/index.html',
  'en/privacy/index.html',
  'en/cookie/index.html',
  'en/termini/index.html',
  'en/disclosure/index.html',
  'en/chi-siamo/index.html',
  'en/contatti/index.html',
  'en/accessibilita/index.html',
  'en/offline/index.html',
  'assistente/index.html',
  'en/assistente/index.html',
];

async function htmlFiles(dir) {
  const voci = await readdir(dir, { withFileTypes: true });
  const risultati = [];
  for (const voce of voci) {
    const completo = path.join(dir, voce.name);
    if (voce.isDirectory()) risultati.push(...(await htmlFiles(completo)));
    else if (voce.name.endsWith('.html')) risultati.push(completo);
  }
  return risultati;
}

const esiste = async (filePath) => {
  try {
    await access(filePath);
    return true;
  } catch {
    return false;
  }
};

const pagine = await htmlFiles(DIST);
const problemi = [];
const seo = [];

const percorsiHtml = new Set(pagine.map((pg) => '/' + path.relative(DIST, pg).replace(/index\.html$/, '').replace(/\\/g, '/')));

const idsPerPagina = new Map();
for (const pagina of pagine) {
  const html = await readFile(pagina, 'utf8');
  idsPerPagina.set(pagina, new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
}

for (const pagina of pagine) {
  const html = await readFile(pagina, 'utf8');
  const relativo = '/' + path.relative(DIST, pagina).replace(/index\.html$/, '').replace(/\\/g, '/');

  for (const match of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const href = match[1];
    if (
      href.startsWith('mailto:') ||
      href.startsWith('tel:') ||
      href.startsWith('http://') ||
      href.startsWith('https://') ||
      href.startsWith('data:')
    )
      continue;

    if (href.startsWith('#')) {
      const id = href.slice(1);
      if (id && !idsPerPagina.get(pagina).has(id)) problemi.push(`${relativo} ancora mancante ${href}`);
      continue;
    }

    const hrefPulito = href.replace(/&#38;|&amp;/g, '&');
    const [percorsoConQuery, ancora] = hrefPulito.split('#');
    const percorso = percorsoConQuery.split('?')[0];
    let fileDestinazione;
    if (percorso === '/') fileDestinazione = path.join(DIST, 'index.html');
    else if (percorso.startsWith('/')) {
      const pulito = percorso.replace(/^\//, '');
      const cartella = percorso.endsWith('/') || path.extname(percorso) === '';
      fileDestinazione = cartella ? path.join(DIST, pulito, 'index.html') : path.join(DIST, pulito);
    } else {
      fileDestinazione = path.resolve(path.dirname(pagina), percorso);
      if (percorso.endsWith('/')) fileDestinazione = path.join(fileDestinazione, 'index.html');
    }

    if (!(await esiste(fileDestinazione))) {
      problemi.push(`${relativo} link rotto ${href}`);
      continue;
    }

    if (ancora) {
      const chiave = [...idsPerPagina.keys()].find(
        (k) => k === fileDestinazione || k.replace(/index\.html$/, '') === fileDestinazione.replace(/index\.html$/, '')
      );
      if (chiave && !idsPerPagina.get(chiave).has(ancora)) problemi.push(`${relativo} ancora mancante ${href}`);
    }
  }

  // hreflang reciproci e cambio lingua su ogni pagina (tranne 404)
  if (!relativo.includes('404')) {
    const hreflang = Object.fromEntries(
      [...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)].map((m) => [m[1], m[2]])
    );
    const MAP_IT_EN = { segreti: 'secrets', mondo: 'world', correzioni: 'corrections' };
    const MAP_EN_IT = { secrets: 'segreti', world: 'mondo', corrections: 'correzioni' };
    const mappa = (p, mappa) => p.replace(/^\/([^/]+)(?=\/|$)/, (match, seg) => '/' + (mappa[seg] || seg));
    const attesoIt = relativo.startsWith('/en/') ? mappa(relativo.slice(3), MAP_EN_IT) : relativo;
    const attesoEn = relativo.startsWith('/en/') ? relativo : relativo === '/' ? '/en/' : '/en' + mappa(relativo, MAP_IT_EN);
    const urlIt = 'https://soldi-chiari.pages.dev' + attesoIt;
    const urlEn = 'https://soldi-chiari.pages.dev' + attesoEn;
    if (hreflang.it !== urlIt) problemi.push(`${relativo} hreflang it errato: ${hreflang.it ?? 'mancante'}`);
    if (hreflang.en !== urlEn) problemi.push(`${relativo} hreflang en errato: ${hreflang.en ?? 'mancante'}`);
    if (hreflang['x-default'] !== urlIt) problemi.push(`${relativo} hreflang x-default errato: ${hreflang['x-default'] ?? 'mancante'}`);
    if (!percorsiHtml.has(attesoIt) || !percorsiHtml.has(attesoEn)) problemi.push(`${relativo} manca la pagina gemella`);
    const linguaHeader = html.match(/<a class="lingua" href="([^"]+)"/)?.[1];
    const linguaFooter = html.match(/<a class="lingua-piede" href="([^"]+)"/)?.[1];
    const attesoLink = relativo.startsWith('/en/') ? attesoIt : attesoEn;
    if (linguaHeader !== attesoLink) problemi.push(`${relativo} cambio lingua header errato: ${linguaHeader ?? 'mancante'}`);
    if (linguaFooter !== attesoLink) problemi.push(`${relativo} cambio lingua footer errato: ${linguaFooter ?? 'mancante'}`);
  }
  const titolo = html.match(/<title>([^<]*)<\/title>/)?.[1] ?? '';
  const descrizione = html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? '';
  const h1 = [...html.matchAll(/<h1[\s>]/g)].length;

  if (!titolo) seo.push(`${relativo}: title mancante`);
  else if (titolo.length > 65) seo.push(`${relativo}: title di ${titolo.length} caratteri`);
  if (!descrizione) seo.push(`${relativo}: description mancante`);
  else if (descrizione.length < 110 || descrizione.length > 165)
    seo.push(`${relativo}: description di ${descrizione.length} caratteri`);
  if (h1 !== 1) seo.push(`${relativo}: ${h1} elementi h1`);
  if (!html.includes('rel="canonical"')) seo.push(`${relativo}: canonical mancante`);
  if (!html.includes('property="og:title"')) seo.push(`${relativo}: og:title mancante`);
  const ogImage = html.match(/<meta property="og:image" content="([^"]+)"/)?.[1] ?? '';
  const twitterImage = html.match(/<meta name="twitter:image" content="([^"]+)"/)?.[1] ?? '';
  if (!ogImage) seo.push(`${relativo}: og:image mancante`);
  else {
    const nomeOg = ogImage.split('/').pop() ?? '';
    if (!(await esiste(path.join(DIST, 'og', nomeOg)))) seo.push(`${relativo}: file og:image mancante ${nomeOg}`);
    if (twitterImage !== ogImage) seo.push(`${relativo}: twitter:image diversa da og:image`);
  }
  if (!html.includes('name="twitter:card" content="summary_large_image"'))
    seo.push(`${relativo}: twitter:card non grande`);
  if (!html.includes('application/ld+json')) seo.push(`${relativo}: JSON-LD mancante`);
  if (!html.includes('<main id="contenuto"')) seo.push(`${relativo}: main mancante`);
}

for (const file of ['sitemap-index.xml', 'robots.txt', 'rss.xml', 'favicon.svg', 'ricerca.json']) {
  if (!(await esiste(path.join(DIST, file)))) problemi.push(`file mancante: ${file}`);
}

try {
  const sitemap = await readFile(path.join(DIST, 'sitemap-0.xml'), 'utf8');
  for (const percorso of ['/calcolatori/gas/', '/calcolatori/bioraria-monoraria/', '/accessibilita/', '/glossario/', '/aggiornamenti/', '/en/', '/en/calcolatori/gas/', '/en/glossario/', '/en/aggiornamenti/', '/en/privacy/', '/en/trucchi/surroga-gratuita/']) {
    if (!sitemap.includes(`https://soldi-chiari.pages.dev${percorso}`)) {
      problemi.push(`sitemap senza ${percorso}`);
    }
  }
  for (const percorso of percorsiHtml) {
    if (percorso.includes('404')) continue;
    if (!sitemap.includes(`https://soldi-chiari.pages.dev${percorso}`)) {
      problemi.push(`sitemap senza ${percorso}`);
    }
  }
} catch {
  problemi.push('sitemap-0.xml mancante');
}

for (const atteso of attese) {
  if (!(await esiste(path.join(DIST, atteso)))) problemi.push(`pagina mancante: ${atteso}`);
}

console.log(`Pagine HTML controllate: ${pagine.length}`);

if (seo.length) {
  console.log('\nProblemi SEO:');
  for (const errore of seo) console.log(' - ' + errore);
}

if (problemi.length) {
  console.log('\nLink e file:');
  for (const problema of problemi) console.log(' - ' + problema);
  console.log('\nControllo fallito.');
  process.exit(1);
}

if (seo.length) {
  console.log('\nControllo SEO fallito.');
  process.exit(1);
}

console.log('Nessun link interno rotto. SEO on-page a posto.');
