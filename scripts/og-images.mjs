import { access, mkdir, mkdtemp, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const RADICE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(RADICE, 'dist');
const CARTELLA_OG = path.join(DIST, 'og');
const FONT_OG = path.join(RADICE, 'scripts', 'fonts');
const require = createRequire(import.meta.url);

const xml = (valore) =>
  valore.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const entita = {
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: "'",
  nbsp: ' ',
  hellip: '…',
  mdash: '—',
  ndash: '–',
  lsquo: '‘',
  rsquo: '’',
  ldquo: '“',
  rdquo: '”',
  euro: '€',
};

const decodifica = (testo) =>
  testo
    .replace(/&#x([0-9a-f]+);/gi, (_, esadecimale) => String.fromCodePoint(parseInt(esadecimale, 16)))
    .replace(/&#(\d+);/g, (_, decimale) => String.fromCodePoint(Number(decimale)))
    .replace(/&([a-z]+);/gi, (intero, nome) => entita[nome.toLowerCase()] ?? intero);

const temporanea = await mkdtemp(path.join(os.tmpdir(), 'soldi-chiari-og-'));
const cartellaFontTemporanea = path.join(temporanea, 'fonts');
await mkdir(cartellaFontTemporanea, { recursive: true });
const cacheFont = path.join(temporanea, 'cache');
await mkdir(cacheFont, { recursive: true });

// Il font del sito è diviso in parti base64: qui viene ricomposto in un TTF temporaneo.
const partiFont = (await readdir(FONT_OG)).filter((nome) => nome.endsWith('.b64')).sort();
if (partiFont.length === 0) throw new Error('Font og mancante in scripts/fonts');
const base64Font = (
  await Promise.all(partiFont.map((nome) => readFile(path.join(FONT_OG, nome), 'utf8')))
)
  .join('')
  .replace(/\s+/g, '');
const fileFont = path.join(cartellaFontTemporanea, 'InstrumentSerif-Subset.ttf');
await writeFile(fileFont, Buffer.from(base64Font, 'base64'));

// Fontconfig: aggiunge il font locale del sito alle cartelle già configurate.
const cartelleFont = new Set([
  cartellaFontTemporanea,
  '/usr/share/fonts',
  '/usr/local/share/fonts',
  path.join(os.homedir(), '.fonts'),
  path.join(os.homedir(), '.local', 'share', 'fonts'),
]);

if (process.env.FONTCONFIG_FILE) {
  try {
    const conf = await readFile(process.env.FONTCONFIG_FILE, 'utf8');
    for (const trovato of conf.matchAll(/<dir[^>]*>([^<]+)<\/dir>/g)) cartelleFont.add(trovato[1].trim());
  } catch {
    // il file indicato non esiste: restano le cartelle standard
  }
}

const cartelleEsistenti = [];
for (const cartella of cartelleFont) {
  try {
    await access(cartella);
    cartelleEsistenti.push(cartella);
  } catch {
    // cartella non presente su questa macchina
  }
}

const confFont = path.join(temporanea, 'fonts.conf');
await writeFile(
  confFont,
  `<?xml version="1.0"?>
<!DOCTYPE fontconfig SYSTEM "urn:fontconfig:fonts.dtd">
<fontconfig>
${cartelleEsistenti.map((cartella) => `  <dir>${xml(cartella)}</dir>`).join('\n')}
  <cachedir>${xml(cacheFont)}</cachedir>
</fontconfig>
`
);
process.env.FONTCONFIG_FILE = confFont;

const sharp = (await import('sharp')).default;

const elencoHtml = async (cartella) => {
  const risultati = [];
  for (const voce of await readdir(cartella, { withFileTypes: true })) {
    const completo = path.join(cartella, voce.name);
    if (voce.isDirectory()) risultati.push(...(await elencoHtml(completo)));
    else if (voce.name.endsWith('.html')) risultati.push(completo);
  }
  return risultati.sort();
};

const percorsoFile = (file) => {
  const relativo = path.relative(DIST, file).split(path.sep).join('/');
  if (relativo === 'index.html') return 'home';
  return relativo
    .replace(/\/index\.html$/, '')
    .replace(/\.html$/, '')
    .replace(/^\/+|\/+$/g, '')
    .replace(/\//g, '-');
};

const fascia = (testo, dimensione) => {
  let em = 0;
  for (const carattere of testo) {
    if (carattere === ' ') em += 0.26;
    else if (/[A-ZÀ-ÖØ-Þ]/.test(carattere)) em += 0.64;
    else if (/[a-zà-öø-ÿ]/.test(carattere)) em += /[mw]/.test(carattere) ? 0.78 : /[iljtfr]/.test(carattere) ? 0.34 : 0.47;
    else if (/[0-9]/.test(carattere)) em += 0.5;
    else if (/[.,:;!|'’]/.test(carattere)) em += 0.24;
    else if (/[—–]/.test(carattere)) em += 0.9;
    else if (/[«»“”()]/.test(carattere)) em += 0.34;
    else if (carattere === '€') em += 0.62;
    else em += 0.5;
  }
  return em * dimensione;
};

const LARGHEZZA_TITOLO = 1010;

const vaiA = (parole, dimensione) => {
  const righe = [];
  let riga = '';
  for (const parola of parole) {
    const prova = riga ? `${riga} ${parola}` : parola;
    if (riga && fascia(prova, dimensione) > LARGHEZZA_TITOLO) {
      righe.push(riga);
      riga = parola;
    } else {
      riga = prova;
    }
  }
  if (riga) righe.push(riga);
  return righe;
};

const impagina = (titolo) => {
  const parole = titolo.split(/\s+/).filter(Boolean);
  for (const dimensione of [88, 80, 72, 64, 56, 50, 44]) {
    const righe = vaiA(parole, dimensione);
    const interlinea = Math.round(dimensione * 1.08);
    if (righe.length <= 4 && righe.every((riga) => fascia(riga, dimensione) <= LARGHEZZA_TITOLO + 12) && righe.length * interlinea <= 310) {
      return { dimensione, righe, interlinea };
    }
  }
  const dimensione = 44;
  const righe = vaiA(parole, dimensione);
  return { dimensione, righe, interlinea: Math.round(dimensione * 1.08) };
};

const immagineSvg = (titolo, inInglese = false) => {
  const { dimensione, righe, interlinea } = impagina(titolo);
  const altezzaBlocco = righe.length * interlinea;
  const alto = 220 + Math.max(0, (305 - altezzaBlocco) / 2);
  const primaBase = Math.round(alto + dimensione * 0.78);
  const titoloSvg = righe
    .map(
      (riga, indice) =>
        `<text x="72" y="${primaBase + indice * interlinea}" font-family="Instrument Serif" font-size="${dimensione}" fill="#fbf9f4">${xml(riga)}</text>`
    )
    .join('\n  ');

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#0e1116"/>
  <circle cx="1210" cy="40" r="300" fill="#0e7c5a" opacity="0.30"/>
  <circle cx="1210" cy="40" r="210" fill="none" stroke="#e8a33d" stroke-width="2" opacity="0.5"/>
  <text x="72" y="96" font-family="DejaVu Sans, Liberation Sans, sans-serif" font-size="20" font-weight="700" letter-spacing="4" fill="#e8a33d">NOTTRA</text>
  <text x="72" y="152" font-family="Instrument Serif" font-size="46" fill="#fbf9f4">Soldi <tspan fill="#4fc39b">Chiari</tspan></text>
  <text x="1128" y="150" text-anchor="end" font-family="DejaVu Sans, Liberation Sans, sans-serif" font-size="18" fill="#a9a79d">soldi-chiari.pages.dev</text>
  <rect x="72" y="188" width="1056" height="1" fill="#2b3038"/>
  ${titoloSvg}
  <rect x="72" y="578" width="10" height="10" fill="#e8a33d"/>
  <text x="98" y="590" font-family="DejaVu Sans, Liberation Sans, sans-serif" font-size="20" fill="#c9c7bd">${inInglese ? 'Bills, payslips, taxes and saving in plain words' : 'Bollette, busta paga, tasse e risparmio in parole semplici'}</text>
</svg>`;
};

try {
  const file = await elencoHtml(DIST);
  await rm(CARTELLA_OG, { recursive: true, force: true });
  await mkdir(CARTELLA_OG, { recursive: true });

  const usati = new Set();
  for (const percorso of file) {
    const html = await readFile(percorso, 'utf8');
    const titoloH1 = decodifica((html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i)?.[1] ?? '').replace(/<[^>]+>/g, ' '))
      .replace(/\s+/g, ' ')
      .trim();
    const titoloTag = decodifica((html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? '') || '')
      .replace(/\s+/g, ' ')
      .replace(/\s*\|\s*Soldi Chiari\s*$/i, '')
      .trim();
    const titolo = titoloH1 || titoloTag || 'Soldi Chiari';
    const slug = percorsoFile(percorso);
    if (usati.has(slug)) throw new Error(`Slug og duplicato: ${slug}`);
    usati.add(slug);

    const jpg = await sharp(Buffer.from(immagineSvg(titolo, slug === 'en' || slug.startsWith('en-'))))
      .jpeg({ quality: 86, mozjpeg: true, chromaSubsampling: '4:4:4' })
      .toBuffer();
    await writeFile(path.join(CARTELLA_OG, `${slug}.jpg`), jpg);
  }

  console.log(`Og image generate: ${file.length} file in dist/og.`);
} finally {
  await rm(temporanea, { recursive: true, force: true });
}
