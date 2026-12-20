import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT = resolve(process.cwd());
const DIST = join(ROOT, 'dist');
const OUT = join(tmpdir(), 'soldi-chiari-intents-test');
mkdirSync(OUT, { recursive: true });

execFileSync('npx', ['tsc', 'src/server/intents.ts', 'src/server/intents-types.ts', 'src/server/intents-part1.ts', 'src/server/intents-part2.ts', 'src/server/intents-part3.ts', 'src/server/intents-part4.ts', '--module', 'commonjs', '--target', 'es2022', '--skipLibCheck', '--outDir', OUT], { stdio: 'inherit', cwd: ROOT });

const mod = await import(pathToFileURL(join(OUT, 'intents.js')).href);
const { INTENTS, matchIntent } = mod;

const forbidden = [
  'non posso aiutarti',
  'non ho capito',
  'sono solo un',
  "i cannot help",
  "i don't understand",
  "i am just a",
  "i'm just a",
];

let failures = 0;
const fail = (msg) => { console.log('FAIL:', msg); failures++; };

// 1. Every intent, both languages
for (const intent of INTENTS) {
  for (const lang of ['it', 'en']) {
    const reply = intent.reply[lang];
    const links = intent.links[lang];
    const steps = (reply.match(/^\d+\./gm) || []).length;
    if (steps < 3) fail(`${intent.id} [${lang}]: only ${steps} numbered steps (need >=3)`);
    if (links.length < 2) fail(`${intent.id} [${lang}]: only ${links.length} links (need >=2)`);
    for (const l of links) {
      if (!l.href.startsWith('/')) fail(`${intent.id} [${lang}]: link not internal: ${l.href}`);
      const file = l.href.endsWith('/') ? join(DIST, l.href, 'index.html') : join(DIST, l.href);
      if (!existsSync(file)) fail(`${intent.id} [${lang}]: link does not resolve to 200: ${l.href}`);
    }
    const lower = reply.toLowerCase();
    for (const f of forbidden) {
      if (lower.includes(f)) fail(`${intent.id} [${lang}]: contains forbidden phrase "${f}"`);
    }
    if (!new RegExp('https://soldi-chiari\\.pages\\.dev').test(reply)) fail(`${intent.id} [${lang}]: missing full https URL`);
    if (!/verificat|verified/i.test(reply)) fail(`${intent.id} [${lang}]: missing verification date`);
    if (!/\d/.test(reply)) fail(`${intent.id} [${lang}]: no numbers`);
  }
}

// 2. Typo cases
const typoCases = ['bolleta', 'abonamenti', 'stipendio netto', 'come abbasso la bolletta', 'mutuo rata', 'isee bonus', 'tfr', 'spesa supermercato', 'fondo emergenza', '50 30 20', 'risparmio automatico', 'straordinari', 'trucchi sito', 'autolettura', 'bonus sociale', 'conguaglio', 'spese detraibili', 'trasporti', 'certificazione unica', 'conto deposito', 'bioraria o monoraria', 'cambio fornitore', 'bolletta gas', 'bolletta luce', 'elettrodomestici', 'rateizzare multa', 'disdetta', 'lettura bolletta'];
for (const q of typoCases) {
  const r = matchIntent(q, 'it');
  if (!r) fail(`typo/case query returned null: "${q}"`);
}

// 3. English cases
const enCases = ['how do I lower my electricity bill', 'gas bill', 'switch supplier', 'two-rate or single-rate', 'forgotten subscriptions', 'groceries', 'TFR severance', 'ISEE', 'mortgage', 'deposit account', 'emergency fund', '50 30 20 rule', 'automatic saving', 'net salary', 'overtime', 'site tricks', 'meter reading', 'social bonus', 'settlement', 'deductible expenses', 'transport', 'tax certificate', 'how to read a bill', 'appliance consumption', 'fine instalments', 'cancellation'];
for (const q of enCases) {
  const r = matchIntent(q, 'en');
  if (!r) fail(`english query returned null: "${q}"`);
}

// 4. Count
console.log(`Intents: ${INTENTS.length}`);
console.log(`Failures: ${failures}`);
if (failures > 0) process.exit(1);
console.log('ASSISTANT TEST: OK');
