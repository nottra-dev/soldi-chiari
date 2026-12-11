import { readFile } from 'node:fs/promises';
import path from 'node:path';

const DIST = 'dist';

const pagine = [
  { percorso: '/', nome: 'Home' },
  { percorso: '/bollette/', nome: 'Hub bollette' },
  { percorso: '/busta-paga/', nome: 'Hub busta paga' },
  { percorso: '/tasse/', nome: 'Hub tasse' },
  { percorso: '/risparmio/', nome: 'Hub risparmio' },
  { percorso: '/bollette/come-leggere-bolletta-luce/', nome: 'Bolletta luce' },
  { percorso: '/bollette/come-leggere-bolletta-gas/', nome: 'Bolletta gas' },
  { percorso: '/bollette/costo-al-kwh/', nome: 'Costo al kWh' },
  { percorso: '/bollette/bolletta-stimata-o-effettiva/', nome: 'Stimata o effettiva' },
  { percorso: '/bollette/cambiare-fornitore/', nome: 'Cambiare fornitore' },
  { percorso: '/bollette/bolletta-troppo-alta/', nome: 'Bolletta alta' },
  { percorso: '/bollette/mercato-libero-e-tutelato/', nome: 'Mercato libero' },
  { percorso: '/busta-paga/come-leggerla/', nome: 'Leggere la busta' },
  { percorso: '/busta-paga/voci-della-busta-paga/', nome: 'Voci della busta' },
  { percorso: '/busta-paga/conguaglio-irpef/', nome: 'Conguaglio IRPEF' },
  { percorso: '/busta-paga/detrazioni/', nome: 'Detrazioni' },
  { percorso: '/busta-paga/tfr/', nome: 'TFR' },
  { percorso: '/busta-paga/stipendio-giusto-checklist/', nome: 'Stipendio giusto' },
  { percorso: '/tasse/come-si-calcola-irpef/', nome: 'IRPEF' },
  { percorso: '/tasse/addizionali/', nome: 'Addizionali' },
  { percorso: '/tasse/chi-deve-dichiarare/', nome: 'Chi dichiara' },
  { percorso: '/tasse/730-precompilato/', nome: '730 precompilato' },
  { percorso: '/risparmio/ridurre-bolletta-luce/', nome: 'Ridurre la bolletta' },
  { percorso: '/risparmio/consumi-elettrodomestici/', nome: 'Elettrodomestici' },
  { percorso: '/risparmio/bonus-sociale/', nome: 'Bonus sociale' },
  { percorso: '/risparmio/costi-conto-corrente/', nome: 'Conto corrente' },
  { percorso: '/risparmio/leggere-estratto-conto/', nome: 'Estratto conto' },
];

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
  const file = path.join(DIST, pagina.percorso.replace(/^\//, ''), 'index.html');
  const html = await readFile(file, 'utf8');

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
    return !/cioè|significa|vuol dire|\(/.test(intorno);
  });

  risultati.push({
    nome: pagina.nome,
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
  if (nonSpiegate.length) problemi.push(`${pagina.percorso}: sigle non spiegate nel glossario: ${nonSpiegate.join(', ')}.`);
}

console.log('Pagina                          periodi  media  massimo  sigle  non spiegate');
for (const r of risultati) {
  const nome = r.nome.padEnd(31).slice(0, 31);
  console.log(
    `${nome} ${String(r.periodi).padStart(7)} ${r.media.toFixed(1).padStart(6)} ${String(r.piuLungo).padStart(8)} ${String(r.sigle).padStart(6)} ${String(r.nonSpiegate.length).padStart(13)}`
  );
}

const mediaGenerale = risultati.reduce((a, r) => a + r.media, 0) / risultati.length;
const periodiTotali = risultati.reduce((a, r) => a + r.periodi, 0);
const paroleTotali = risultati.reduce((a, r) => a + r.parole, 0);

console.log(
  `\nTotale: ${risultati.length} pagine, ${periodiTotali} periodi, ${paroleTotali} parole, media generale ${mediaGenerale.toFixed(1)} parole.`
);

if (problemi.length) {
  console.log('\nProblemi di leggibilità:');
  for (const problema of problemi) console.log(' - ' + problema);
  process.exit(1);
}

console.log('Leggibilità a posto: nessun periodo oltre 30 parole, media sotto 20, sigle spiegate.');
