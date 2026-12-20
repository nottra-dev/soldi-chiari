import { registerHooks } from 'node:module';

registerHooks({
  resolve(specifier, context, nextResolve) {
    if ((specifier.startsWith('.') || specifier.startsWith('/')) && !/\.[a-z]+$/i.test(specifier)) {
      try {
        return nextResolve(`${specifier}.ts`, context);
      } catch {
        // fall through
      }
    }
    return nextResolve(specifier, context);
  },
});

const { SCADENZE, CATEGORIE, DATA_CONTROLLO_IT, GIORNI_SCADENZA } = await import('../src/data/scadenze.ts');

const oltre = SCADENZE.filter((voce) => voce.oltre90).sort((a, b) => {
  const perData = (a.dataIso ?? '').localeCompare(b.dataIso ?? '');
  if (perData !== 0) return perData;
  return a.url.localeCompare(b.url);
});

console.log(`Soldi Chiari — Pagine da ricontrollare`);
console.log(`Controllo al ${DATA_CONTROLLO_IT} · soglia ${GIORNI_SCADENZA} giorni`);
console.log('');

for (const categoria of CATEGORIE) {
  const pagine = SCADENZE.filter((voce) => voce.categoria === categoria.id);
  const scadute = oltre.filter((voce) => voce.categoria === categoria.id);
  const senza = pagine.filter((voce) => voce.dataIso === null);

  console.log(`${categoria.it}: ${pagine.length} pagine lette, ${scadute.length} oltre i ${GIORNI_SCADENZA} giorni, ${senza.length} senza data`);
  for (const voce of scadute) {
    console.log(`  ${voce.url} — ${voce.data} — ${voce.giorni} giorni`);
  }
  for (const voce of senza) {
    console.log(`  ${voce.url} — senza data`);
  }
  if (scadute.length === 0) console.log(`  Nessuna pagina oltre i ${GIORNI_SCADENZA} giorni`);
  console.log('');
}

const senzaTotale = SCADENZE.filter((voce) => voce.dataIso === null).length;
console.log(`Totale: ${SCADENZE.length} pagine lette, ${oltre.length} oltre i ${GIORNI_SCADENZA} giorni, ${senzaTotale} senza data`);
console.log('');
console.log(oltre.length === 0 ? 'Nessuna pagina oltre i 90 giorni' : `${oltre.length} pagine oltre i 90 giorni`);
