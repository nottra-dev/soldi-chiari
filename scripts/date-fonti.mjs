import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST = path.join(__dirname, '..', 'dist');
const FONTI_FILE = path.join(__dirname, 'fonti-ufficiali.json');

const mesiIt = {
  gennaio: 0, febbraio: 1, marzo: 2, aprile: 3, maggio: 4, giugno: 5,
  luglio: 6, agosto: 7, settembre: 8, ottobre: 9, novembre: 10, dicembre: 11,
};
const mesiEn = {
  january: 0, february: 1, march: 2, april: 3, may: 4, june: 5,
  july: 6, august: 7, september: 8, october: 9, november: 10, december: 11,
};

const allow = JSON.parse(await readFile(FONTI_FILE, 'utf8'));

function stripTags(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<svg[\s\S]*?<\/svg>/gi, ' ')
    .replace(/<article class="scheda-guida"[\s\S]*?<\/article>/gi, ' ')
    .replace(/<p[^>]*data-teaser[^>]*>[\s\S]*?<\/p>/gi, ' ')
    .replace(/<nav[\s\S]*?<\/nav>/gi, ' ')
    .replace(/<h[1-4][\s\S]*?<\/h[1-4]>/gi, ' ')
    .replace(/<a [^>]*>[\s\S]*?<\/a>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&euro;/g, '€')
    .replace(/&[a-z]+;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

async function pagineHtml(dir) {
  const voci = await readdir(dir, { withFileTypes: true });
  const risultati = [];
  for (const voce of voci) {
    const completo = path.join(dir, voce.name);
    if (voce.isDirectory()) risultati.push(...(await pagineHtml(completo)));
    else if (voce.name.endsWith('.html')) risultati.push(completo);
  }
  return risultati.sort();
}

function isOfficial(hostname) {
  const h = hostname.toLowerCase();
  if (h.endsWith('.gov') || h.endsWith('.gov.uk') || h.endsWith('.europa.eu') || h.endsWith('.int')) return true;
  for (const dominio of allow) {
    const d = dominio.toLowerCase();
    if (h === d || h.endsWith('.' + d)) return true;
  }
  return false;
}

function hasNumbers(text) {
  if (/\d[\d.,]*\s*%/.test(text)) return true;
  if (/(?:€|£|\$|EUR|GBP|USD|CHF)\s*[\d][\d.,]*|[\d][\d.,]*\s*(?:€|£|\$|EUR|GBP|USD|CHF)/i.test(text)) return true;
  return false;
}

function parseDate(text, isEn) {
  const low = text.toLowerCase();
  if (!isEn) {
    const m = low.match(/verificato[^.]{0,80}?(\d{1,2})\s+(gennaio|febbraio|marzo|aprile|maggio|giugno|luglio|agosto|settembre|ottobre|novembre|dicembre)\s+(\d{4})/);
    if (m) {
      const day = parseInt(m[1], 10);
      const month = mesiIt[m[2]];
      const year = parseInt(m[3], 10);
      return new Date(year, month, day);
    }
    const m2 = low.match(/verificato[^.]{0,80}?(gennaio|febbraio|marzo|aprile|maggio|giugno|luglio|agosto|settembre|ottobre|novembre|dicembre)\s+(\d{1,2}),?\s+(\d{4})/);
    if (m2) {
      const month = mesiIt[m2[1]];
      const day = parseInt(m2[2], 10);
      const year = parseInt(m2[3], 10);
      return new Date(year, month, day);
    }
    return null;
  }
  const m = low.match(/verified[^.]{0,80}?(january|february|march|april|may|june|july|august|september|october|november|december)\s+(\d{1,2}),?\s+(\d{4})/);
  if (m) {
    const month = mesiEn[m[1]];
    const day = parseInt(m[2], 10);
    const year = parseInt(m[3], 10);
    return new Date(year, month, day);
  }
  const m2 = low.match(/verified[^.]{0,80}?(\d{1,2})\s+(january|february|march|april|may|june|july|august|september|october|november|december)\s+(\d{4})/);
  if (m2) {
    const day = parseInt(m2[1], 10);
    const month = mesiEn[m2[2]];
    const year = parseInt(m2[3], 10);
    return new Date(year, month, day);
  }
  return null;
}

const oggi = new Date();
const limite = new Date();
limite.setFullYear(limite.getFullYear() - 1);

const file = await pagineHtml(DIST);
const pagine = file.map((percorsoFile) => {
  const relativo = '/' + path.relative(DIST, percorsoFile).replace(/index\.html$/, '').replace(/\\/g, '/');
  return { percorso: relativo === '/' ? '/' : relativo, file: percorsoFile };
});

const fallimenti = [];
let controllate = 0;

for (const pagina of pagine) {
  const html = await readFile(pagina.file, 'utf8');
  const testo = stripTags(html);
  controllate += 1;
  const isEn = pagina.percorso.startsWith('/en/') || pagina.percorso === '/en';
  const salta = new Set([
    '/', '/en/', '/bollette/', '/en/bollette/', '/busta-paga/', '/en/busta-paga/',
    '/tasse/', '/en/tasse/', '/risparmio/', '/en/risparmio/', '/guide/', '/en/guide/',
    '/trucchi/', '/en/trucchi/', '/calcolatori/', '/en/calcolatori/', '/mondo/', '/en/world/',
    '/segreti/', '/en/secrets/', '/glossario/', '/en/glossario/', '/aggiornamenti/', '/en/aggiornamenti/',
    '/accessibilita/', '/en/accessibilita/', '/about/', '/en/about/', '/chi-siamo/', '/en/chi-siamo/',
    '/contatti/', '/en/contatti/', '/contact/', '/en/contact/', '/privacy/', '/en/privacy/',
    '/cookie/', '/en/cookie/', '/termini/', '/en/termini/', '/disclosure/', '/en/disclosure/',
    '/offline/', '/en/offline/', '/404.html', '/assistente/', '/en/assistente/',
    '/correzioni/', '/en/corrections/',
  ]);
  if (salta.has(pagina.percorso)) continue;
  if (!hasNumbers(testo)) continue;

  const motivi = [];
  const low = testo.toLowerCase();
  const hasVer = isEn ? low.includes('verified') : low.includes('verificato');
  const data = parseDate(testo, isEn);
  if (!hasVer || !data) motivi.push('data di verifica mancante o non riconosciuta');
  else {
    if (data > oggi) motivi.push('data di verifica nel futuro');
    if (data < limite) motivi.push('data di verifica piu vecchia di 12 mesi');
  }

  const anchors = [...html.matchAll(/<a\s[^>]*href=["']([^"']+)["'][^>]*>/gi)].map((m) => m[1]);
  const official = anchors.filter((href) => {
    try {
      const u = new URL(href);
      return isOfficial(u.hostname);
    } catch {
      return false;
    }
  });
  if (official.length === 0) motivi.push('nessun link cliccabile a fonte ufficiale');

  if (motivi.length) fallimenti.push({ pagina: pagina.percorso, motivi });
}

if (fallimenti.length) {
  console.log('Pagine non conformi (date/fonti):');
  for (const f of fallimenti) console.log(' - ' + f.pagina + ': ' + f.motivi.join('; '));
  process.exit(1);
}

console.log('Date e fonti a posto: ' + controllate + ' pagine controllate');
