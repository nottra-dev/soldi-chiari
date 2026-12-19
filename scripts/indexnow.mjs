import fs from 'node:fs';
import path from 'node:path';

const dist = path.resolve(process.cwd(), 'dist');
const key = process.env.INDEXNOW_KEY;

if (!key) {
  console.error('INDEXNOW_KEY mancante. Esempio: INDEXNOW_KEY=... npm run indexnow');
  process.exit(1);
}

if (!fs.existsSync(dist)) {
  console.error('Cartella dist non trovata. Esegui prima: npm run build');
  process.exit(1);
}

// Legge la sitemap index e raccoglie gli URL di tutte le sitemap figlie.
const urls = [];
const indexFile = path.join(dist, 'sitemap-index.xml');
if (fs.existsSync(indexFile)) {
  const indexXml = fs.readFileSync(indexFile, 'utf8');
  const sitemapLocs = [...indexXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  for (const loc of sitemapLocs) {
    const name = loc.split('/').pop();
    const file = path.join(dist, name);
    if (!fs.existsSync(file)) continue;
    const xml = fs.readFileSync(file, 'utf8');
    for (const m of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) urls.push(m[1]);
  }
}

// Fallback: se l'index non ha dato nulla, leggi i file sitemap-*.xml presenti.
if (urls.length === 0) {
  for (const f of fs.readdirSync(dist)) {
    if (f === 'sitemap-index.xml' || !/^sitemap-.*\.xml$/.test(f)) continue;
    const xml = fs.readFileSync(path.join(dist, f), 'utf8');
    for (const m of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) urls.push(m[1]);
  }
}

if (urls.length === 0) {
  console.error('Nessun URL trovato nella sitemap.');
  process.exit(1);
}

const host = new URL(urls[0]).host;
const keyLocation = `https://${host}/${key}.txt`;
const endpoint = 'https://api.indexnow.org/indexnow';
const BATCH = 10000;

console.log(`URL trovati: ${urls.length}. Host: ${host}. Invio in blocchi da ${BATCH}.`);

for (let i = 0; i < urls.length; i += BATCH) {
  const batch = urls.slice(i, i + BATCH);
  const body = { host, key, keyLocation, urlList: batch };
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(body),
  });
  const text = await res.text();
  console.log(`Blocco ${i / BATCH + 1}: ${batch.length} URL -> HTTP ${res.status} ${res.statusText}`);
  if (!res.ok) {
    console.error(text);
    process.exit(1);
  }
}

console.log(`Totale inviato: ${urls.length} URL.`);
console.log(`keyLocation: ${keyLocation}`);