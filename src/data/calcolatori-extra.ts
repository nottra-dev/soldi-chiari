import type { Calcolatore } from './calcolatori';

const consultato = '17 dicembre 2026';

export const calcolatoriExtra: Calcolatore[] = [
  {
    slug: 'gas',
    titolo: 'Bolletta gas: da Smc a euro e da euro a Smc',
    descrizione:
      'Converti il gas da Smc a euro e da euro a Smc con la formula ARERA: prezzo, kWh, IVA al 10% e un esempio di bolletta passo passo.',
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
];

export const calcolatoreExtraDi = (slug: string) => calcolatoriExtra.find((c) => c.slug === slug)!;

export const percorsoCalcolatoreExtra = (calcolatore: Calcolatore) => `/calcolatori/${calcolatore.slug}/`;

export const elencoCalcolatoriExtra = [
  {
    href: '/calcolatori/gas/',
    titolo: 'Bolletta gas: da Smc a euro e ritorno',
    descrizione: 'Smc, prezzo, kWh e IVA: la formula ARERA con un esempio di bolletta.',
    grande: true,
  },
];
