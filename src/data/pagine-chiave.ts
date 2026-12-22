import type { PaginaChiave } from './tipi';
import { pagineChiaveParte2A } from './pagine-chiave-parte2-a';
import { pagineChiaveParte2B1 } from './pagine-chiave-parte2-b1';
import { pagineChiaveParte2B2 } from './pagine-chiave-parte2-b2';
import { pagineChiaveParte2C } from './pagine-chiave-parte2-c';

export const pagineChiave: Record<string, PaginaChiave> = {
  ...pagineChiaveParte2A,
  ...pagineChiaveParte2B1,
  ...pagineChiaveParte2B2,
  ...pagineChiaveParte2C,
  'come-leggere-bolletta-luce': {
    inBreve: {
      lead:
        'Per leggere la bolletta della luce bastano cinque dati. Così capisci subito perché paghi quella cifra.',
      punti: [
        'Controlla il POD (il codice del contatore): deve essere sempre lo stesso.',
        'Sottrai la lettura di partenza da quella di arrivo: ottieni i kWh (chilowattora) consumati.',
        'Dividi il totale per i kWh: trovi il costo reale di ogni kWh.',
      ],
    },
    aChiServe: [
      'A chi ha una bolletta della luce e vuole capire ogni voce.',
      'A chi vuole controllare se la lettura è reale o stimata.',
    ],
    aChiNo: [
      'A chi cerca un consiglio per cambiare fornitore: qui si legge solo la bolletta.',
      'A chi ha la bolletta di un’altra persona: prima controlla il POD (il codice del contatore).',
    ],
    esempio: {
      titolo: 'Esempio: 250 kWh a 0,15 €/kWh',
      righe: [
        'Lettura di arrivo 10.750 meno lettura di partenza 10.500: 250 kWh.',
        'Energia: 250 kWh × 0,15 € = 37,50 €.',
        'IVA (l’imposta sul valore aggiunto) al 10%: 3,75 €.',
        'Totale parziale: 41,25 €.',
      ],
      totale: 'La bolletta vera costa di più: si aggiungono trasporto, oneri e accise.',
      nota: 'Numeri di esempio, non un prezzo di mercato.',
    },
    dati: {
      titolo: 'I cinque dati della bolletta',
      colonne: ['Dato', 'Dove lo trovi', 'Esempio'],
      righe: [
        ['POD (codice del contatore)', 'In alto, vicino al numero cliente', 'Inizia con IT'],
        ['Periodo di fatturazione', 'In alto, accanto alla data di emissione', 'Un mese'],
        ['Consumo', 'Lettura di arrivo meno lettura di partenza', '250 kWh'],
        ['Prezzo della materia energia', 'Nelle condizioni economiche', '0,15 €/kWh (esempio)'],
        ['Totale da pagare', 'Ultima riga della bolletta', 'Comprende tutto'],
      ],
      nota: 'Esempio didattico. I prezzi reali cambiano con il contratto.',
      fonte: {
        nome: 'ARERA — Atlante per il consumatore, la bolletta elettrica',
        url: 'https://www.arera.it/atlante-per-il-consumatore/elettricita/la-bolletta/cosa-si-paga/cosa-e-la-voce-totale-imposte-e-iva',
        verificato: '10 dicembre 2026',
      },
    },
    faq: [
      {
        domanda: 'Dove trovo il POD sulla bolletta della luce?',
        risposta:
          'Di solito è in alto, vicino al numero cliente e al periodo. Inizia con IT e non cambia se cambi fornitore.',
      },
      {
        domanda: 'Come si calcolano i kWh consumati?',
        risposta:
          'Sottrai la lettura di partenza da quella di arrivo. La differenza è il consumo in kWh (chilowattora, l’unità dell’energia).',
      },
      {
        domanda: 'Quanto costa un kWh nella bolletta della luce?',
        risposta:
          'Dipende dal totale e dai consumi. Dividi il totale per i kWh: ottieni il costo reale di ogni kWh, imposte comprese.',
      },
      {
        domanda: 'Cosa vuol dire lettura stimata?',
        risposta:
          'Vuol dire che il fornitore non ha letto il contatore e ha calcolato il consumo. Puoi fare l’autolettura e chiedere una rettifica.',
      },
      {
        domanda: 'Perché il totale è più alto della sola energia?',
        risposta:
          'Perché in bolletta si aggiungono trasporto, oneri di sistema, accise e IVA (l’imposta sul valore aggiunto).',
      },
    ],
    strumento: {
      href: '/calcolatori/bolletta/',
      nome: 'Calcolatore bolletta',
      perche: 'Inserisci kWh e prezzo: vedi l’energia e l’IVA (l’imposta sul valore aggiunto) al 10%.',
    },
  },

  'come-leggere-bolletta-gas': {
    inBreve: {
      lead:
        'Per leggere la bolletta del gas parti da tre dati: PDR (il codice del contatore), Smc (metri cubi standard) consumati e conversione in kWh (chilowattora).',
      punti: [
        'Il PDR (il codice del punto di riconsegna) identifica il contatore e non cambia se cambi fornitore.',
        'Il consumo è in Smc. Il fornitore lo converte in kWh e scrive il valore in bolletta.',
        'Quote fisse, trasporto e oneri si pagano anche con consumi bassi.',
      ],
    },
    aChiServe: [
      'A chi ha una bolletta del gas e vuole capire Smc e kWh.',
      'A chi vuole separare le quote fisse dalla spesa per il consumo.',
    ],
    aChiNo: [
      'A chi cerca il prezzo del gas di oggi: non è pubblicato qui, controlla l’offerta e ARERA.',
      'A chi vuole confrontare direttamente Smc e kWh: sono unità diverse.',
    ],
    esempio: {
      titolo: 'Esempio: 100 Smc di gas',
      righe: [
        '100 Smc diventano circa 1.050 kWh. La conversione dipende dal potere calorifico del gas della tua zona.',
        'Materia prima gas: 100 Smc × 0,50 €/Smc = 50 €.',
        'Poi si aggiungono quote fisse, trasporto, oneri e imposte.',
      ],
      totale: 'Il totale della bolletta vera è più alto di 50 €.',
      nota: 'Esempio didattico, non un prezzo di mercato.',
    },
    dati: {
      titolo: 'I dati chiave della bolletta gas',
      colonne: ['Dato', 'Dove lo trovi', 'A cosa serve'],
      righe: [
        ['PDR (codice del punto di riconsegna)', 'In alto, vicino al numero cliente', 'Identifica il contatore del gas'],
        ['Consumo in Smc (metri cubi standard)', 'Lettura di arrivo meno lettura di partenza', 'Misura il gas che hai usato'],
        ['Conversione in kWh (chilowattora)', 'Nella voce del consumo', 'Serve per confrontare le offerte'],
        ['Quota fissa', 'Nelle condizioni economiche', 'Si paga anche con consumo zero'],
        ['Totale da pagare', 'Ultima riga della bolletta', 'Comprende tutto'],
      ],
      nota: 'Esempio didattico. La conversione in kWh cambia con il potere calorifico della zona.',
      fonte: {
        nome: 'ARERA — Atlante per il consumatore, la bolletta gas',
        url: 'https://www.arera.it/atlante-per-il-consumatore/gas/la-bolletta/cosa-si-paga/cosa-e-la-voce-totale-imposte-e-iva',
        verificato: '10 dicembre 2026',
      },
    },
    faq: [
      {
        domanda: 'Come si legge la bolletta del gas?',
        risposta:
          'Parti dal PDR (il codice del contatore). Poi guarda gli Smc (metri cubi standard) consumati, la conversione in kWh (chilowattora) e il totale.',
      },
      {
        domanda: 'Quanti kWh sono 100 Smc di gas?',
        risposta:
          'Circa 1.050 kWh. Il fornitore usa il potere calorifico della tua zona e lo scrive in bolletta.',
      },
      {
        domanda: 'Cos’è il PDR?',
        risposta: 'È il codice che identifica il tuo contatore del gas. Resta lo stesso anche se cambi fornitore.',
      },
      {
        domanda: 'Perché la bolletta del gas è alta d’estate?',
        risposta: 'Spesso sono le quote fisse. Si pagano anche quando consumi poco.',
      },
      {
        domanda: 'Smc e kWh sono la stessa cosa?',
        risposta:
          'No. Lo Smc (metro cubo standard) misura il volume del gas. Il kWh (chilowattora) misura l’energia.',
      },
    ],
    strumento: {
      href: '/calcolatori/gas/',
      nome: 'Calcolatore gas',
      perche: 'Converti Smc in euro e euro in Smc, con la formula ARERA (l’autorità dell’energia).',
    },
  },

  'costo-al-kwh': {
    inBreve: {
      lead:
        'Il costo reale di un kWh (chilowattora) è il totale della bolletta diviso i kWh consumati. Questo è il numero da confrontare.',
      punti: [
        'Il prezzo in €/kWh dell’offerta copre solo la materia energia.',
        'Trasporto, oneri di sistema e imposte si aggiungono sempre.',
        'Confronta due offerte sullo stesso consumo annuo e sul totale, non sullo sconto.',
      ],
    },
    aChiServe: [
      'A chi confronta due offerte di luce e gas.',
      'A chi vuole capire quanto pesa ogni voce della bolletta.',
    ],
    aChiNo: [
      'A chi ha solo il prezzo pubblicitario: serve una bolletta con totale e kWh.',
      'A chi cerca un prezzo unico nazionale: il costo cambia con l’offerta e con i consumi.',
    ],
    esempio: {
      titolo: 'Esempio: bolletta da 90 € per 300 kWh',
      righe: [
        'Costo reale: 90 € ÷ 300 kWh = 0,30 €/kWh.',
        'Materia energia: 300 kWh × 0,15 €/kWh = 45 €.',
        'Altre voci (trasporto, oneri, imposte): 90 € − 45 € = 45 €.',
      ],
      totale: 'Il prezzo dell’offerta è 0,15 €/kWh. Il costo vero è 0,30 €/kWh.',
      nota: 'Esempio didattico. Il prezzo dell’offerta non comprende trasporto, oneri e imposte.',
    },
    dati: {
      titolo: 'Il costo di un kWh, passo per passo',
      colonne: ['Voce', 'Calcolo', 'Risultato'],
      righe: [
        ['Costo reale', 'Totale bolletta ÷ kWh', '90 € ÷ 300 = 0,30 €/kWh'],
        ['Materia energia', 'kWh × prezzo offerta', '300 × 0,15 = 45 €'],
        ['Altre voci', 'Totale meno materia energia', '90 − 45 = 45 €'],
        ['IVA (imposta sul valore aggiunto)', '10% sull’energia domestica', 'Compresa nel totale'],
      ],
      nota: 'Esempio didattico. I numeri reali dipendono dalla tua bolletta.',
      fonte: {
        nome: 'ARERA — Atlante per il consumatore, cosa si paga in bolletta',
        url: 'https://www.arera.it/atlante-per-il-consumatore/elettricita/la-bolletta/cosa-si-paga/cosa-e-la-voce-totale-imposte-e-iva',
        verificato: '10 dicembre 2026',
      },
    },
    faq: [
      {
        domanda: 'Quanto costa 1 kWh nel 2026?',
        risposta:
          'Non c’è un prezzo unico: dipende dall’offerta e dai consumi. Il costo reale si trova dividendo il totale della bolletta per i kWh (chilowattora).',
      },
      {
        domanda: 'Come si calcola il costo al kWh?',
        risposta:
          'Prendi il totale della bolletta con imposte e dividi per i kWh del periodo. Ottieni il costo reale di un kWh.',
      },
      {
        domanda: 'Perché il prezzo dell’offerta non è il costo finale?',
        risposta:
          'Perché l’offerta indica solo la materia energia. Trasporto, oneri di sistema e imposte si aggiungono dopo.',
      },
      {
        domanda: 'L’IVA è compresa nel costo al kWh?',
        risposta:
          'Sì, se usi il totale della bolletta. L’IVA (l’imposta sul valore aggiunto) sull’energia domestica è al 10%.',
      },
      {
        domanda: 'Quanto pesa la materia energia?',
        risposta:
          'Nel nostro esempio è 45 € su 90 €, cioè metà del totale. Il resto non dipende dal fornitore.',
      },
    ],
    strumento: {
      href: '/calcolatori/bolletta/',
      nome: 'Calcolatore bolletta',
      perche: 'Inserisci i tuoi kWh e il prezzo: vedi l’energia con l’IVA (l’imposta sul valore aggiunto) al 10%.',
    },
  },

  'bolletta-troppo-alta': {
    inBreve: {
      lead:
        'Una bolletta alta di solito ha una causa scritta in bolletta. Cerca prima consumo, stime, conguagli, prezzo e servizi extra.',
      punti: [
        'Confronta la bolletta con lo stesso periodo dell’anno prima.',
        'Cerca le parole «stimata» e «conguaglio».',
        'Controlla prezzo, potenza impegnata e voci facoltative.',
      ],
    },
    aChiServe: [
      'A chi riceve una bolletta più alta del solito.',
      'A chi vuole capire se è un errore o un consumo reale.',
    ],
    aChiNo: [
      'A chi ha cambiato casa, famiglia o riscaldamento: il consumo può essere reale.',
      'A chi ha un contatore guasto: serve il distributore, non solo il fornitore.',
    ],
    esempio: {
      titolo: 'Esempio: bolletta da 90 € contro 66 € dell’anno prima',
      righe: [
        'Quest’anno: 300 kWh (chilowattora) a 0,30 €/kWh di costo reale = 90 €.',
        'L’anno prima: 220 kWh allo stesso costo = 66 €.',
        'Differenza: 80 kWh in più, cioè 24 € in più.',
      ],
      totale: 'Se i kWh fossero uguali, l’aumento verrebbe dal prezzo o dalle voci extra.',
      nota: 'Esempio didattico con costo reale di 0,30 €/kWh.',
    },
    dati: {
      titolo: 'Le cause più comuni, in ordine',
      colonne: ['Causa', 'Come la riconosci', 'Cosa fare'],
      righe: [
        ['Consumo più alto', 'kWh in aumento, periodo più lungo', 'Confronta con l’anno prima'],
        ['Lettura stimata', 'La bolletta dice «stimata»', 'Fai l’autolettura e chiedi rettifica'],
        ['Conguaglio', 'Ricalcolo su mesi passati', 'Chiedi il dettaglio del calcolo'],
        ['Servizi aggiuntivi', 'Voci facoltative in fattura', 'Chiedi la disattivazione'],
        ['Offerta scaduta', 'Prezzo diverso dal contratto', 'Controlla le condizioni economiche'],
      ],
      fonte: {
        nome: 'ARERA — Sportello per il consumatore, reclami e conciliazione',
        url: 'https://www.arera.it/consumatori',
        verificato: '10 dicembre 2026',
      },
    },
    faq: [
      {
        domanda: 'Perché la bolletta della luce è aumentata?',
        risposta:
          'Di solito per consumi più alti, una lettura stimata, un conguaglio o un prezzo cambiato. Confronta la bolletta con lo stesso periodo dell’anno prima.',
      },
      {
        domanda: 'Come capire se la bolletta è sbagliata?',
        risposta:
          'Guarda kWh (chilowattora), prezzo per kWh e giorni fatturati. Se i numeri non tornano, chiedi il dettaglio scritto al fornitore.',
      },
      {
        domanda: 'Cosa fare se la bolletta è troppo alta?',
        risposta:
          'Controlla stime, conguagli e servizi extra. Poi scrivi al fornitore e chiedi il calcolo voce per voce.',
      },
      {
        domanda: 'Cosa vuol dire conguaglio in bolletta?',
        risposta:
          'È la differenza tra le stime pagate prima e il consumo reale. Può essere a credito o a debito.',
      },
      {
        domanda: 'Posso contestare una bolletta?',
        risposta:
          'Sì. Chiedi una rettifica per iscritto e conserva la richiesta e la risposta. Non ignorare la scadenza del pagamento.',
      },
    ],
    strumento: {
      href: '/calcolatori/bolletta/',
      nome: 'Calcolatore bolletta',
      perche: 'Rifai il conto con i tuoi kWh (chilowattora) e il tuo prezzo.',
    },
  },

  'come-leggerla': {
    inBreve: {
      lead:
        'La busta paga si legge dal basso verso l’alto. Parti dal netto, poi controlla le trattenute e le competenze.',
      punti: [
        'Il netto è in fondo al cedolino: è quello che arriva in banca.',
        'I contributi sono di solito circa il 9,19% del lordo.',
        'Confronta la busta con il mese prima e con il contratto.',
      ],
    },
    aChiServe: [
      'A chi riceve una busta paga e vuole controllarla.',
      'A chi vuole trovare una voce sbagliata prima che si ripeta.',
    ],
    aChiNo: [
      'A chi cerca il netto esatto con contributi e addizionali: cambia per contratto, regione e comune.',
      'A chi ha una partita IVA (il numero per lavorare in proprio): la busta paga non c’entra.',
    ],
    esempio: {
      titolo: 'Esempio: da 1.500 € lordi a 1.200 € netti',
      righe: [
        'Lordo del mese: 1.500 €.',
        'Trattenute (contributi e imposte): 300 €.',
        'Netto in fondo al cedolino: 1.500 € − 300 € = 1.200 €.',
      ],
      totale: 'Se il netto è molto diverso, controlla le voci una per una.',
      nota: 'Esempio didattico. Le trattenute reali dipendono da contratto, regione e comune.',
    },
    dati: {
      titolo: 'Le parti del cedolino',
      colonne: ['Parte', 'Cosa contiene', 'Da controllare'],
      righe: [
        ['Dati del rapporto', 'Qualifica, livello, periodo, giorni', 'Corrispondono al contratto'],
        ['Competenze', 'Paga base, indennità, straordinari', 'Sono il tuo lordo'],
        ['Trattenute', 'Contributi, IRPEF (imposta sul reddito), addizionali', 'Hanno una spiegazione'],
        ['TFR (trattamento di fine rapporto)', 'Quota accantonata dall’azienda', 'Non è nel netto'],
        ['Netto', 'Lordo meno trattenute', 'È la cifra in banca'],
      ],
      nota: 'Esempio didattico. Gli importi cambiano con il contratto.',
      fonte: {
        nome: 'INPS — Contributi e busta paga',
        url: 'https://www.inps.it',
        verificato: '10 dicembre 2026',
      },
    },
    faq: [
      {
        domanda: 'Come si legge la busta paga?',
        risposta:
          'Parti dal netto in fondo. Poi risali alle trattenute e alle competenze del mese. Confronta i numeri con il contratto.',
      },
      {
        domanda: 'Quanto si toglie dallo stipendio lordo?',
        risposta:
          'Dipende da contributi e imposte. I contributi sono di solito circa il 9,19% del lordo. Il resto dipende da reddito, regione e comune.',
      },
      {
        domanda: 'Dove trovo il netto in busta paga?',
        risposta: 'Di solito in fondo al cedolino, alla voce netto da pagare.',
      },
      {
        domanda: 'Cosa sono le trattenute in busta paga?',
        risposta:
          'Sono le somme tolte dal lordo. Comprendono contributi, IRPEF (imposta sul reddito) e addizionali (imposte locali).',
      },
      {
        domanda: 'Perché il netto è diverso dal lordo?',
        risposta:
          'Perché il lordo è prima delle trattenute. Il netto è quello che arriva dopo contributi e imposte.',
      },
    ],
    strumento: {
      href: '/calcolatori/stipendio-netto/',
      nome: 'Calcolatore stipendio netto',
      perche: 'Parti dalla RAL (la retribuzione annua lorda) e vedi il netto voce per voce.',
    },
  },

  '730-precompilato': {
    inBreve: {
      lead:
        'Il 730 precompilato è una dichiarazione già compilata dall’Agenzia delle Entrate. Tu controlli i dati, aggiungi ciò che manca e invii.',
      punti: [
        'Al 22 dicembre 2026 il calendario 2027 non è ancora pubblicato: controlla la pagina ufficiale.',
        'Confronta i redditi con la Certificazione Unica e le spese con le ricevute.',
        'Conserva ricevuta d’invio e documenti delle spese.',
      ],
    },
    aChiServe: [
      'A chi lavora o è in pensione e ha spese da detrarre.',
      'A chi vuole controllare il modello senza ricopiare i dati già presenti.',
    ],
    aChiNo: [
      'A chi ha partita IVA: serve la dichiarazione completa.',
      'A chi ha redditi esteri o casi complessi: meglio un CAF (centro di assistenza fiscale) o un professionista.',
    ],
    esempio: {
      titolo: 'Esempio: una spesa scolastica da 1.000 €',
      righe: [
        'Il precompilato contiene già gli interessi del mutuo e le spese mediche comunicate.',
        'Aggiungi una spesa scolastica di 1.000 € che non compare.',
        'La detrazione è del 19%: 1.000 € × 19% = 190 €.',
      ],
      totale: 'La detrazione riduce l’imposta di 190 €, se hai abbastanza imposta da pagare.',
      nota: 'Esempio didattico. Verifica limiti e requisiti nella guida sulle spese detraibili.',
    },
    dati: {
      titolo: 'Il 730 precompilato 2027, in breve',
      colonne: ['Dato', 'Stato o valore', 'Fonte'],
      righe: [
        ['Calendario 2027', 'Non ancora pubblicato al 22 dicembre 2026', 'Agenzia delle Entrate'],
        ['Termine 2026 (anno precedente)', '30 settembre 2026', 'Agenzia delle Entrate'],
        ['Invio diretto online', 'Gratuito', 'Agenzia delle Entrate'],
        ['Costo al CAF (centro di assistenza fiscale)', 'Non pubblicato: lo decide il CAF', 'Chiedi prima al CAF'],
        ['Documenti da conservare', 'Ricevute e modello per 5 anni', 'Agenzia delle Entrate'],
      ],
      nota: 'Il calendario 2027 può cambiare: controlla sempre la pagina ufficiale.',
      fonte: {
        nome: 'Agenzia delle Entrate — La dichiarazione precompilata',
        url: 'https://www.agenziaentrate.gov.it/portale/la-dichiarazione-precompilata-20261',
        verificato: '22 dicembre 2026',
      },
    },
    faq: [
      {
        domanda: 'Quando esce il 730 precompilato 2027?',
        risposta:
          'Al 22 dicembre 2026 il calendario 2027 non è ancora pubblicato. Controlla la pagina ufficiale dell’Agenzia delle Entrate.',
      },
      {
        domanda: 'Come funziona il 730 precompilato?',
        risposta:
          'L’Agenzia delle Entrate prepara il modello con i dati che riceve. Tu controlli, aggiungi le spese mancanti e invii.',
      },
      {
        domanda: 'Cosa succede se modifico il 730 precompilato?',
        risposta:
          'I controlli si estendono anche ai dati modificati. Tieni le ricevute delle spese che aggiungi.',
      },
      {
        domanda: 'Quanto costa fare il 730 precompilato?',
        risposta:
          'L’invio diretto online è gratuito. Il costo di un CAF (centro di assistenza fiscale) non è fissato per legge: chiedi prima.',
      },
      {
        domanda: 'Devo conservare le ricevute del 730?',
        risposta:
          'Sì. Conserva ricevuta d’invio, modello e documenti delle spese per eventuali controlli.',
      },
    ],
    strumento: {
      href: '/assistente/',
      nome: 'Assistente Soldi Chiari',
      perche: 'Scrivi la spesa o il dubbio sul 730: ti indica la guida giusta.',
    },
  },

  'come-si-calcola-irpef': {
    inBreve: {
      lead:
        'L’IRPEF (l’imposta sul reddito delle persone fisiche) si calcola a scaglioni. Ogni fascia ha la sua aliquota, e non paghi l’aliquota più alta su tutto.',
      punti: [
        'Primi 28.000 €: 23%. Da 28.000 a 50.000 €: 33%. Oltre 50.000 €: 43%.',
        'Con 30.000 € di imponibile l’imposta lorda è 7.100 €.',
        'Togli la detrazione e aggiungi le addizionali (le imposte locali).',
      ],
    },
    aChiServe: [
      'A chi vuole controllare l’IRPEF (l’imposta sul reddito) trattenuta in busta paga.',
      'A chi vuole capire perché un aumento lordo non arriva tutto nel netto.',
    ],
    aChiNo: [
      'A chi cerca il calcolo esatto del netto: servono anche contributi, detrazioni e addizionali.',
      'A chi ha redditi da lavoro autonomo o più datori di lavoro: il conto può cambiare.',
    ],
    esempio: {
      titolo: 'Esempio: 30.000 € di reddito imponibile',
      righe: [
        'Primo scaglione: 28.000 € × 23% = 6.440 €.',
        'Secondo scaglione: 2.000 € × 33% = 660 €.',
        'IRPEF (imposta sul reddito) lorda: 6.440 € + 660 € = 7.100 €.',
        'Detrazione da lavoro (stima per questo reddito): circa 1.736 €.',
      ],
      totale: 'IRPEF netta: circa 5.364 €. Poi si aggiungono le addizionali locali.',
      nota: 'Esempio didattico con le aliquote 2026.',
    },
    dati: {
      titolo: 'Scaglioni IRPEF 2026',
      colonne: ['Scaglione di reddito', 'Aliquota', 'Imposta sul limite'],
      righe: [
        ['Fino a 28.000 €', '23%', '6.440 €'],
        ['Da 28.000 a 50.000 €', '33%', '13.700 € cumulati a 50.000 €'],
        ['Oltre 50.000 €', '43%', '13.700 € più il 43% sull’eccedenza'],
      ],
      nota:
        'Aliquote in vigore dal 1° gennaio 2026. La seconda aliquota è scesa dal 35% al 33% con la legge di bilancio 2026 (legge n. 199/2025). Per il 2027 controlla la legge di bilancio e la pagina ufficiale.',
      fonte: {
        nome: 'Agenzia delle Entrate — Aliquote e calcolo dell’IRPEF',
        url: 'https://www.agenziaentrate.gov.it/portale/it/imposta-sul-reddito-delle-persone-fisiche-irpef-/aliquote-e-calcolo-dell-irpef',
        verificato: '10 dicembre 2026',
      },
    },
    faq: [
      {
        domanda: 'Come si calcola l’IRPEF 2026?',
        risposta:
          'Dividi il reddito imponibile in scaglioni. Applica a ogni fascia la sua aliquota e somma i risultati. Poi togli le detrazioni.',
      },
      {
        domanda: 'Quanto si paga di IRPEF con 30.000 €?',
        risposta:
          'L’IRPEF (imposta sul reddito) lorda è 7.100 €: 6.440 € sui primi 28.000 € e 660 € sui 2.000 € in più. Con la detrazione da lavoro scende a circa 5.364 €.',
      },
      {
        domanda: 'Quali sono gli scaglioni IRPEF 2026?',
        risposta: '23% fino a 28.000 €, 33% da 28.000 a 50.000 €, 43% oltre 50.000 €.',
      },
      {
        domanda: 'Si paga l’aliquota più alta su tutto il reddito?',
        risposta: 'No. Ogni aliquota vale solo sulla parte di reddito che cade in quella fascia.',
      },
      {
        domanda: 'Le addizionali sono comprese nell’IRPEF?',
        risposta:
          'No. Le addizionali regionali e comunali si aggiungono all’IRPEF (imposta sul reddito). Le decide la Regione e il Comune.',
      },
    ],
    strumento: {
      href: '/calcolatori/stipendio-netto/',
      nome: 'Calcolatore stipendio netto',
      perche: 'Vedi l’IRPEF e il netto con i tuoi numeri.',
    },
  },

  'leggere-estratto-conto': {
    inBreve: {
      lead:
        'Un estratto conto si legge con quattro colonne. Parti dall’importo, controlla il saldo e cerca le operazioni che non riconosci.',
      punti: [
        'Data contabile e data valuta: sono due date diverse.',
        'Il saldo contabile somma le operazioni registrate.',
        'Il saldo disponibile tiene conto di ciò che è già impegnato.',
      ],
    },
    aChiServe: [
      'A chi vuole capire perché il saldo disponibile non coincide con quello contabile.',
      'A chi vuole trovare addebiti che non riconosce.',
    ],
    aChiNo: [
      'A chi ha un conto cointestato: alcune operazioni le ha fatte l’altra persona.',
      'A chi vuole contestare un addebito: qui si legge, non si apre una pratica.',
    ],
    esempio: {
      titolo: 'Esempio: saldo contabile e disponibile',
      righe: [
        'Saldo contabile: 1.000 €.',
        'Assegno in arrivo non ancora incassato: 200 €.',
        'Saldo disponibile: 1.000 € − 200 € = 800 €, finché l’assegno non viene incassato.',
      ],
      totale: 'Per i pagamenti guarda sempre il saldo disponibile.',
      nota: 'Esempio didattico. Le regole esatte sono nel contratto del tuo conto.',
    },
    dati: {
      titolo: 'Le colonne che contano',
      colonne: ['Colonna', 'Significato', 'A cosa serve'],
      righe: [
        ['Data operazione', 'Quando hai fatto l’operazione', 'Per collegarla alla memoria'],
        ['Data valuta', 'Da quando conta per gli interessi', 'Per calcolare interessi e bolli'],
        ['Descrizione', 'Tipo di operazione', 'Per riconoscere l’addebito'],
        ['Importo', 'Entrata o uscita', 'Per rifare i conti'],
        ['Saldo', 'Totale dopo l’operazione', 'Per verificare il progressivo'],
      ],
      nota: 'Esempio didattico. Il nome esatto delle colonne cambia da banca a banca.',
      fonte: {
        nome: 'Banca d’Italia — Estratto conto e trasparenza',
        url: 'https://www.bancaditalia.it',
        verificato: '10 dicembre 2026',
      },
    },
    faq: [
      {
        domanda: 'Come leggere un estratto conto?',
        risposta:
          'Segui le date, la descrizione, l’importo e il saldo. Controlla le voci che non riconosci, una per una.',
      },
      {
        domanda: 'Che differenza c’è tra saldo contabile e disponibile?',
        risposta:
          'Il contabile somma le operazioni registrate. Il disponibile tiene conto anche di ciò che è già impegnato.',
      },
      {
        domanda: 'Cos’è la data valuta?',
        risposta:
          'È la data da cui un’operazione produce interessi. Può essere diversa dalla data contabile.',
      },
      {
        domanda: 'Cosa fare se trovo un addebito che non riconosco?',
        risposta:
          'Contatta subito la banca e chiedi copia del documento che lo giustifica. Conserva l’estratto conto.',
      },
      {
        domanda: 'Ogni quanto arriva l’estratto conto?',
        risposta:
          'Dipende dal contratto. Puoi scegliere l’invio mensile, trimestrale o annuale e controllarlo online.',
      },
    ],
    strumento: {
      href: '/calcolatori/spese-mensili/',
      nome: 'Calcolatore spese mensili',
      perche: 'Metti le uscite fisse e vedi quanto resta ogni mese.',
    },
  },

  'ridurre-bolletta-luce': {
    inBreve: {
      lead:
        'Per ridurre la bolletta della luce puoi agire su due leve: consumare meno energia e pagare meno ogni kWh (chilowattora).',
      punti: [
        'Parti dal consumo annuo in kWh (chilowattora).',
        'Spegni gli standby e passa alle luci a LED (diodi a emissione luminosa).',
        'Confronta le offerte sul totale annuo, non sullo sconto.',
      ],
    },
    aChiServe: [
      'A chi vuole abbassare la bolletta senza spendere molto.',
      'A chi vuole capire se conviene cambiare offerta o abitudini.',
    ],
    aChiNo: [
      'A chi ha il riscaldamento elettrico: il consumo dipende da clima e isolamento.',
      'A chi sta in affitto e non può cambiare gli elettrodomestici.',
    ],
    esempio: {
      titolo: 'Esempio: 300 kWh in meno in un anno',
      righe: [
        'Consumo di partenza: 3.000 kWh all’anno.',
        'Risparmio del 10%: 300 kWh in meno.',
        'A 0,30 €/kWh di costo reale: 300 × 0,30 € = 90 € in meno.',
      ],
      totale: 'Il risparmio vero dipende dal tuo costo per kWh e da quanti kWh riduci.',
      nota: 'Esempio didattico.',
    },
    dati: {
      titolo: 'Dove si risparmia, in ordine di impatto',
      colonne: ['Intervento', 'Costo', 'Effetto'],
      righe: [
        ['Cambiare offerta o fornitore', 'Zero', 'Sul prezzo al kWh'],
        ['Ridurre la potenza impegnata', 'Zero o basso', 'Sulla quota fissa'],
        ['Sostituire le lampade con LED (diodi a emissione luminosa)', 'Basso', 'Sui consumi di illuminazione'],
        ['Spegnere gli standby', 'Zero', 'Sui consumi continui'],
        ['Elettrodomestici in classe alta', 'Alto', 'Sui consumi, nel tempo'],
      ],
      nota: 'L’effetto dipende dai tuoi consumi. Misura prima di comprare qualcosa.',
      fonte: {
        nome: 'ARERA — Atlante per il consumatore, fasce orarie e consumi',
        url: 'https://www.arera.it/atlante-per-il-consumatore/elettricita/la-bolletta',
        verificato: '10 dicembre 2026',
      },
    },
    faq: [
      {
        domanda: 'Come ridurre la bolletta della luce?',
        risposta:
          'Riduci i consumi e controlla il prezzo. Spegni gli standby, usa lampadine a LED (diodi a emissione luminosa) e confronta le offerte sul totale annuo.',
      },
      {
        domanda: 'Quanto si risparmia con le lampadine LED?',
        risposta:
          'Dipende da quante lampade cambi e da quante ore sono accese. Il risparmio vero si vede sull’anno.',
      },
      {
        domanda: 'Conviene cambiare fornitore per risparmiare?',
        risposta:
          'Può convenire, se confronti il costo totale annuo con il tuo consumo reale. Non guardare solo lo sconto del primo mese.',
      },
      {
        domanda: 'Le fasce orarie fanno risparmiare?',
        risposta:
          'Solo con una tariffa bioraria e se la differenza di prezzo è reale. Con il prezzo unico cambia poco.',
      },
      {
        domanda: 'Che cos’è lo standby?',
        risposta:
          'È il consumo degli apparecchi spenti ma ancora collegati alla presa. Su un anno può pesare.',
      },
    ],
    strumento: {
      href: '/calcolatori/confronto-offerte/',
      nome: 'Confronto offerte luce e gas',
      perche: 'Confronta due offerte sul costo totale annuo.',
    },
  },

  'stipendio-netto': {
    inBreve: {
      lead:
        'Lo stipendio netto è il lordo annuo meno contributi, IRPEF (l’imposta sul reddito) e addizionali (le imposte locali), più le detrazioni.',
      punti: [
        'La RAL (la retribuzione annua lorda) è il lordo scritto nel contratto.',
        'I contributi sono di solito circa il 9,19% della RAL.',
        'L’IRPEF (l’imposta sul reddito) è a scaglioni: 23%, 33% e 43%.',
      ],
    },
    aChiServe: [
      'A chi riceve un’offerta di lavoro con la RAL (la retribuzione annua lorda) e vuole capire quanto arriva in banca.',
      'A chi vuole confrontare due offerte di lavoro.',
    ],
    aChiNo: [
      'A chi cerca il numero esatto del cedolino: il calcolatore dà una stima.',
      'A chi ha una partita IVA (il numero per lavorare in proprio) o redditi da altre fonti.',
    ],
    esempio: {
      titolo: 'Esempio: 30.000 € di RAL (retribuzione annua lorda)',
      righe: [
        'RAL (retribuzione annua lorda): 30.000 €.',
        'Mensilità: 13.',
        'Regione: Lombardia.',
        'Netto annuo stimato: circa 23.426 €.',
      ],
      totale: 'Netto mensile stimato: circa 1.802 €.',
      nota: 'Stima del calcolatore, non una busta paga. Il risultato vero dipende da contratto, conguaglio e voci extra.',
    },
    dati: {
      titolo: 'I numeri del calcolo 2026',
      colonne: ['Voce', 'Valore 2026', 'Fonte'],
      righe: [
        ['Contributi a carico del lavoratore', '9,19% della RAL (retribuzione annua lorda)', 'INPS'],
        ['IRPEF (imposta sul reddito) – primo scaglione', '23% fino a 28.000 €', 'Agenzia delle Entrate'],
        ['IRPEF – secondo scaglione', '33% da 28.000 a 50.000 €', 'Agenzia delle Entrate'],
        ['IRPEF – terzo scaglione', '43% oltre 50.000 €', 'Agenzia delle Entrate'],
        ['Detrazione da lavoro', '1.955 € fino a 15.000 €, poi decresce', 'Agenzia delle Entrate'],
      ],
      nota:
        'Dati 2026. Le aliquote possono cambiare con la legge di bilancio: controlla la data di verifica.',
      fonte: {
        nome: 'Agenzia delle Entrate — Aliquote e calcolo dell’IRPEF',
        url: 'https://www.agenziaentrate.gov.it/portale/it/imposta-sul-reddito-delle-persone-fisiche-irpef-/aliquote-e-calcolo-dell-irpef',
        verificato: '11 dicembre 2026',
      },
    },
    faq: [
      {
        domanda: 'Come si calcola lo stipendio netto dalla RAL?',
        risposta:
          'Togli i contributi (circa il 9,19%), calcola l’IRPEF (l’imposta sul reddito) a scaglioni, togli le detrazioni e aggiungi le addizionali (le imposte locali).',
      },
      {
        domanda: 'Quanto è lo stipendio netto di 30.000 € lordi?',
        risposta:
          'Con 13 mensilità e residenza in Lombardia, la stima è circa 23.426 € all’anno, cioè 1.802 € al mese.',
      },
      {
        domanda: 'Quanto si toglie dallo stipendio lordo?',
        risposta:
          'Dipende da reddito e regione. In media tra contributi e imposte si toglie circa un quarto del lordo. Il calcolatore mostra il conto voce per voce.',
      },
      {
        domanda: 'Qual è la differenza tra RAL e stipendio netto?',
        risposta:
          'La RAL (la retribuzione annua lorda) è il lordo del contratto. Il netto è quello che arriva in banca dopo contributi e imposte.',
      },
      {
        domanda: 'Il netto del calcolatore è esatto?',
        risposta:
          'È una stima con le regole del 2026. Lo scarto tipico è dell’1–3%. La busta paga vera include anche conguagli e voci del contratto.',
      },
    ],
    strumento: {
      href: '/busta-paga/come-leggerla/',
      nome: 'Come leggere la busta paga',
      perche: 'Per controllare il cedolino vero, voce per voce.',
    },
  },
};
