# Soldi Chiari

Indicizzazione: dopo il deploy lancia `INDEXNOW_KEY=86f93e436a400972934d0784b8c8e97d npm run indexnow` per inviare la sitemap a IndexNow (Bing e altri motori).

## Pubblicità (Google AdSense)

L'integrazione è pronta ma spenta. Per attivarla:

1. Crea un account Google AdSense e ottieni il codice cliente (formato `ca-pub-XXXXXXXXXXXXXXXX`).
2. Imposta la variabile d'ambiente `PUBLIC_ADSENSE_CLIENT` con quel valore (su Cloudflare Pages: Settings → Environment variables).
3. Fai il deploy. Lo script AdSense viene inserito automaticamente nell'`<head>` di tutte le pagine e viene generato `/ads.txt` con la riga `google.com, pub-XXXXXXXXXXXXXXXX, DIRECT, f08c47fec0942fa0`.
4. Senza la variabile non viene caricato nulla e non ci sono errori in console.

Componente riutilizzabile: `src/components/AdSense.astro` (prop `slot`, spento se la variabile non è impostata).
