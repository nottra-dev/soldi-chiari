import type { Calcolatore } from './calcolatori';

const consultato = '17 dicembre 2026';

export const calcolatoriExtra: Calcolatore[] = [
  {
    slug: 'gas',
    titolo: 'Bolletta gas: da Smc a euro e da euro a Smc',
    descrizione:
      'Converti il gas da Smc a euro e da euro a Smc con la formula ARERA: prezzo, kWh, IVA al 10% e un esempio di bolletta passo passo. Guida pratica',
    sommario:
      'Scrivi gli Smc o gli euro e il prezzo del gas: vedi il costo della materia gas in un senso e nell’altro. Con la formula ARERA e un esempio di bolletta.',
    verificato: consultato,
    faq: [
      {
        domanda: 'Il risultato è la mia bolletta del gas?',
        risposta:
          'No. È la spesa per il gas consumato, cioè la voce materia gas. In bolletta si aggiungono quote fisse, trasporto, oneri e imposte. Per questo il totale vero è più alto.',
      },
      {
        domanda: 'Come passo da Smc a kWh?',
        risposta:
          'Moltiplica gli Smc per 0,03852 e poi per 277,78. In pratica un Smc vale circa 10,7 kWh. Il valore 0,03852 è il potere calorifico convenzionale usato da ARERA nei contratti.',
      },
      {
        domanda: 'Perché il prezzo è in €/Smc e non in €/GJ?',
        risposta:
          'Le offerte usano gli €/Smc perché il contatore misura metri cubi. Se l’offerta è in €/GJ, ARERA converte così: prezzo in €/Smc = prezzo in €/GJ × 0,03852.',
      },
      {
        domanda: 'L’IVA sul gas è sempre al 10%?',
        risposta:
          'No. Per gli usi civili è al 10% sui primi 480 Smc dell’anno. Oltre quella soglia e sulle quote fisse l’aliquota sale al 22%.',
      },
    ],
    link: [
      {
        href: '/bollette/come-leggere-bolletta-gas/',
        testo: 'Come leggere la bolletta del gas',
        perche: 'Per trovare Smc, PDR e voci di spesa.',
      },
      {
        href: '/bollette/costo-al-kwh/',
        testo: 'Quanto costa davvero un kWh',
        perche: 'Per confrontare il prezzo del gas con quello della luce.',
      },
      {
        href: '/trucchi/autolettura-luce-gas/',
        testo: 'Autolettura di luce e gas',
        perche: 'Per far entrare in bolletta il consumo vero e non una stima.',
      },
      {
        href: '/trucchi/bioraria-o-monoraria/',
        testo: 'Bioraria o monoraria',
        perche: 'Per capire quando le fasce orarie convengono.',
      },
    ],
    fonti: [
      {
        nome: 'ARERA — Atlante per il consumatore: cosa è il potere calorifico superiore P indicato in bolletta (0,03852 GJ/Smc convenzionale)',
        url: 'https://www.arera.it/atlante-per-il-consumatore/gas/la-bolletta/letture-e-consumi/cosa-e-il-potere-calorifico-superiore-p-indicato-in-bolletta',
        consultato,
      },
      {
        nome: 'ARERA — Glossario: standard metro cubo (Smc) e coefficiente correttivo C',
        url: 'https://www.arera.it/bolletta/glossario-dei-termini/dettaglio/standard-metro-cubo',
        consultato,
      },
      {
        nome: 'ARERA — Glossario: coefficiente correttivo (C), esempio 110 mc × 1,027235',
        url: 'https://www.arera.it/bolletta/glossario-dei-termini/dettaglio/coefficiente-correttivo-c',
        consultato,
      },
      {
        nome: 'ARERA — TIVG, delibera 161/2026/R/gas, articolo 11.4: formula Tv = Te × P',
        url: 'https://www.arera.it/fileadmin/allegati/docs/26/161-2026-R-gas_Testo_integrato_100-23-AllegatoA-NuovoTIVG.pdf',
        consultato,
      },
      {
        nome: 'ARERA — Guida alla lettura delle voci di spesa gas (IVA 10% sui primi 480 mc/anno, 22% sul resto e sulle quote fisse)',
        url: 'https://www.arera.it/bolletta/guida-alla-lettura-delle-voci-di-spesa-gas',
        consultato,
      },
    ],
  },
  {
    slug: 'bioraria-monoraria',
    titolo: 'Bioraria o monoraria: calcolo convenienza',
    descrizione:
      'Scrivi i consumi in F1 e F2/F3 e i prezzi delle due offerte: vedi quale tariffa costa meno all’anno e quando conviene la bioraria. Guida pratica',
    sommario:
      'Inserisci i tuoi consumi in F1 e in F2/F3 e i prezzi della monoraria e della bioraria. Vedi subito quale costa meno e con quale quota di consumi conviene.',
    verificato: consultato,
    faq: [
      {
        domanda: 'Quale tariffa conviene?',
        risposta:
          'Dipende da quanta energia usi in F1 e dalla differenza fra i prezzi. Con l’esempio della pagina, 1.200 kWh in F1 su 3.000 conviene la bioraria. Se la quota in F1 supera il 66,7%, con quegli stessi prezzi conviene la monoraria.',
      },
      {
        domanda: 'Come trovo i consumi in F1 e in F2/F3?',
        risposta:
          'Sono scritti in bolletta, di solito in una tabella con i kWh per fascia. Se non li trovi, guarda nell’area clienti del fornitore o chiedili al servizio clienti.',
      },
      {
        domanda: 'La bioraria costa sempre meno di sera?',
        risposta:
          'No. La fascia F23 costa meno solo se l’offerta ha un prezzo più basso per quella fascia. Nel mercato libero il fornitore decide i prezzi, quindi controlla la scheda sintetica.',
      },
      {
        domanda: 'Devo cambiare fornitore per scegliere?',
        risposta:
          'No. Puoi chiedere il cambio di tariffa al tuo fornitore attuale. Prima confronta la scheda sintetica, che riporta prezzi, quota fissa e durata del contratto.',
      },
    ],
    link: [
      {
        href: '/trucchi/bioraria-o-monoraria/',
        testo: 'Bioraria o monoraria: il trucco delle fasce',
        perche: 'Le fasce orarie spiegate con esempi e la fonte ARERA.',
      },
      {
        href: '/calcolatori/bolletta/',
        testo: 'Il calcolatore della bolletta elettrica',
        perche: 'Per il totale della bolletta, con IVA e voci di spesa.',
      },
      {
        href: '/risparmio/consumi-elettrodomestici/',
        testo: 'Quanto consuma un elettrodomestico',
        perche: 'Per sapere quanti kWh sposti davvero in F2 e F3.',
      },
      {
        href: '/bollette/costo-al-kwh/',
        testo: 'Quanto costa davvero un kWh',
        perche: 'Per leggere il prezzo in €/kWh senza gergo.',
      },
    ],
    fonti: [
      {
        nome: 'ARERA — Cosa sono i prezzi per fasce',
        url: 'https://www.arera.it/atlante-per-il-consumatore/elettricita/il-mercato-dellenergia/le-offerte-commerciali/cosa-sono-i-prezzi-per-fasce',
        consultato,
      },
      {
        nome: 'ARERA — Glossario: fasce orarie (F1, F2, F3)',
        url: 'https://www.arera.it/bolletta/glossario-dei-termini/dettaglio/fasce-orarie',
        consultato,
      },
      {
        nome: 'ARERA — TIV, delibera 362/2023/R/eel, Tabella 6: fasce orarie (aggiornato 1 ottobre 2026)',
        url: 'https://www.arera.it/fileadmin/allegati/docs/23/Allegato_A_TIV_Aggiornato_1_ottobre.pdf',
        consultato,
      },
    ],
  },
];

export const calcolatoreExtraDi = (slug: string) => calcolatoriExtra.find((c) => c.slug === slug)!;

export const percorsoCalcolatoreExtra = (calcolatore: Calcolatore) => `/calcolatori/${calcolatore.slug}/`;

export const elencoCalcolatoriExtra = [
  {
    href: '/calcolatori/gas/',
    titolo: 'Bolletta gas: da Smc a euro e ritorno',
    descrizione: 'Smc, prezzo, kWh e IVA: la formula ARERA con un esempio di bolletta. Passi pratici, controlli e fonti ufficiali inclusi. Guida pratica con esempi',
    grande: true,
  },
  {
    href: '/calcolatori/bioraria-monoraria/',
    titolo: 'Bioraria o monoraria: quale costa meno',
    descrizione: 'Inserisci consumi F1 e F2/F3 e prezzi: vedi la tariffa più conveniente e la soglia. Passi pratici, controlli e fonti ufficiali inclusi. Guida',
    grande: true,
  },
  {
    href: '/calcolatori/spese-mensili/',
    titolo: 'Spese mensili: dove vanno i soldi',
    descrizione: 'Categorie, totale, percentuali e confronto con la regola 50/30/20. Passi pratici, controlli e fonti ufficiali inclusi. Guida pratica con esempi',
    grande: true,
  },
  {
    href: '/calcolatori/risparmio-annuale/',
    titolo: 'Risparmio annuale',
    descrizione: 'Quanto metti da parte in 12 mesi da un importo settimanale o mensile, con interesse semplice. Passi pratici, controlli e fonti ufficiali inclusi.',
    grande: true,
  },
  {
    href: '/calcolatori/conto-deposito/',
    titolo: 'Interessi del conto deposito',
    descrizione: 'Capitale, tasso lordo, durata, tassazione e bollo: netto finale e interessi netti. Passi pratici, controlli e fonti ufficiali inclusi. Guida',
    grande: true,
  },
  {
    href: '/calcolatori/aumento-stipendio/',
    titolo: 'Simulatore aumento dello stipendio',
    descrizione: 'RAL attuale e nuova RAL: netto mensile e differenza annua, con IRPEF 2026 e INPS. Passi pratici, controlli e fonti ufficiali inclusi. Guida pratica',
    grande: true,
  },
  {
    href: '/calcolatori/confronto-offerte/',
    titolo: 'Confronto offerte luce e gas',
    descrizione: 'Due offerte con prezzi e consumi: la più conveniente e la differenza annua. Passi pratici, controlli e fonti ufficiali inclusi. Guida pratica',
    grande: true,
  },
  {
    href: '/calcolatori/costo-finanziamento/',
    titolo: 'Costo reale di un finanziamento',
    descrizione: 'Importo, TAEG e rate: rata, totale pagato e costo del credito. Passi pratici, controlli e fonti ufficiali inclusi. Guida pratica con esempi reali,',
    grande: true,
  },
];
