import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';

const DIST = 'dist';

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

const file = await pagineHtml(DIST);
const pagine = file.map((percorsoFile) => {
  const relativo = '/' + path.relative(DIST, percorsoFile).replace(/index\.html$/, '').replace(/\\/g, '/');
  return { percorso: relativo === '/' ? '/' : relativo, file: percorsoFile };
});

// Parole di due o più maiuscole: sigle e unità di misura da spiegare.
const SIGLA = /\b(?:[A-Z][A-Z0-9]{1,5}|kWh|Smc)\b/g;

const senzaHtml = (html) =>
  html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<svg[\s\S]*?<\/svg>/gi, ' ')
    // Titoli, navigazione, schede di altri articoli e calcolatori non sono prosa:
    // si misurano solo i testi scritti per questa pagina.
    .replace(/<h[1-4][\s\S]*?<\/h[1-4]>/gi, ' ')
    .replace(/<nav[\s\S]*?<\/nav>/gi, ' ')
    .replace(/<article class="scheda-guida"[\s\S]*?<\/article>/gi, ' ')
    // I riassunti delle schede negli indici descrivono altre pagine: non sono prosa dell’indice.
    .replace(/<p[^>]*data-teaser[^>]*>[\s\S]*?<\/p>/gi, ' ')
    // I titoli dei link sono etichette di navigazione, non frasi dell’articolo.
    .replace(/<a [\s\S]*?<\/a>/gi, ' ')
    .replace(/<section class="calcolatore"[\s\S]*?<\/section>/gi, ' ')
    .replace(/<section class="blocco" aria-labelledby="fonti">[\s\S]*?<\/section>/gi, ' ')
    .replace(/<section class="blocco" aria-labelledby="link-titolo">[\s\S]*?<\/section>/gi, ' ')
    // Ogni voce di elenco e ogni paragrafo sono periodi separati.
    .replace(/<\/p>/gi, '. ')
    .replace(/<\/li>/gi, '. ')
    .replace(/<\/dd>/gi, '. ')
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

const periodiDi = (testo) =>
  testo
    .split(/(?<=[.!?])\s+(?=[A-ZÀ-ÖØ-Þ«"(0-9])/)
    .map((p) => p.trim())
    .filter((p) => p.length > 0);

const paroleDi = (testo) => testo.split(/\s+/).filter((p) => p.length > 0).length;

const risultati = [];
const problemi = [];

for (const pagina of pagine) {
  const html = await readFile(pagina.file, 'utf8');

  const principale = html.match(/<main id="contenuto">([\s\S]*?)<\/main>/)?.[1] ?? html;
  const glossarioHtml = principale.match(/<section[^>]*data-glossario[^>]*>([\s\S]*?)<\/section>/)?.[1] ?? '';
  const glossario = senzaHtml(glossarioHtml).toLowerCase();

  // Le celle di tabella non sono periodi: si misurano solo i testi in prosa.
  const corpo = principale
    .replace(/<section[^>]*data-glossario[^>]*>[\s\S]*?<\/section>/g, ' ')
    .replace(/<table[\s\S]*?<\/table>/gi, ' ');
  const testo = senzaHtml(corpo);

  const periodi = periodiDi(testo);
  const lunghezze = periodi.map(paroleDi);
  const parole = lunghezze.reduce((a, b) => a + b, 0);
  const media = periodi.length ? parole / periodi.length : 0;
  const piuLungo = periodi.reduce((max, p) => (paroleDi(p) > paroleDi(max) ? p : max), '');

  // Una sigla è spiegata se sta nel glossario, oppure se la sua prima apparizione
  // ha accanto una spiegazione: fra parentesi, con "cioè" o con "significa".
  const sigle = new Set(testo.match(SIGLA) ?? []);
  const nonSpiegate = [...sigle].filter((sigla) => {
    if (glossario.includes(sigla.toLowerCase())) return false;
    const primo = testo.indexOf(sigla);
    const intorno = testo.slice(Math.max(0, primo - 90), primo + sigla.length + 90);
    return !/cioè|significa|vuol dire|means|that is|\(/.test(intorno);
  });

  risultati.push({
    percorso: pagina.percorso,
    periodi: periodi.length,
    parole,
    media,
    piuLungo: paroleDi(piuLungo),
    sigle: sigle.size,
    nonSpiegate,
  });

  if (media > 20) problemi.push(`${pagina.percorso}: media di ${media.toFixed(1)} parole per periodo (limite 20).`);
  const lunghi = periodi.filter((p) => paroleDi(p) > 30);
  if (lunghi.length) {
    problemi.push(
      `${pagina.percorso}: ${lunghi.length} periodi oltre 30 parole, il più lungo ${paroleDi(piuLungo)}: "${piuLungo.slice(0, 90)}…"`
    );
  }
  if (nonSpiegate.length) problemi.push(`${pagina.percorso}: sigle non spiegate: ${nonSpiegate.join(', ')}.`);
}

// Gruppi di pagine, per la media.
const statiche = [
  '/chi-siamo/',
  '/contatti/',
  '/privacy/',
  '/cookie/',
  '/termini/',
  '/disclosure/',
  '/accessibilita/',
  '/404.html',
];

const gruppo = (percorso) => {
  if (percorso.startsWith('/trucchi/')) return 'trucchi';
  if (percorso.startsWith('/calcolatori/')) return 'calcolatori';
  if (percorso === '/' || ['/bollette/', '/busta-paga/', '/tasse/', '/risparmio/', '/guide/'].includes(percorso)) return 'indici';
  if (statiche.includes(percorso)) return 'statiche';
  return 'guide';
};

const gruppi = new Map();
for (const r of risultati) {
  const nome = gruppo(r.percorso);
  const voce = gruppi.get(nome) ?? { pagine: 0, parole: 0, periodi: 0, max: 0 };
  voce.pagine += 1;
  voce.parole += r.parole;
  voce.periodi += r.periodi;
  voce.max = Math.max(voce.max, r.piuLungo);
  gruppi.set(nome, voce);
}

console.log(`Pagine misurate: ${risultati.length}`);
console.log('Gruppo          pagine  parole  periodi  media  periodo più lungo');
for (const [nome, v] of [...gruppi.entries()].sort()) {
  const media = v.periodi ? v.parole / v.periodi : 0;
  console.log(
    `${nome.padEnd(14)} ${String(v.pagine).padStart(6)} ${String(v.parole).padStart(7)} ${String(v.periodi).padStart(8)} ${media.toFixed(1).padStart(6)} ${String(v.max).padStart(18)}`
  );
}

const mediaTotale =
  risultati.reduce((a, r) => a + r.parole, 0) / risultati.reduce((a, r) => a + r.periodi, 0);
console.log(`\nTotale: ${risultati.length} pagine, media ${mediaTotale.toFixed(1)} parole per periodo.`);

for (const r of [...risultati].sort((a, b) => b.media - a.media).slice(0, 5)) {
  console.log(` - più densa: ${r.percorso} (${r.media.toFixed(1)} parole, massimo ${r.piuLungo})`);
}

if (problemi.length) {
  console.log('\nProblemi di leggibilità:');
  for (const problema of problemi) console.log(' - ' + problema);
  process.exit(1);
}

console.log('Leggibilità a posto: nessun periodo oltre 30 parole, media sotto 20, sigle spiegate.');
