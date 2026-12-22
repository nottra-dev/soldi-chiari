import type { PaginaChiave } from './tipi';

// Voci della parte 2 delle pagine chiave, divise per dimensione del file.
export const pagineChiaveParte2B1: Record<string, PaginaChiave> = {
  'spese-detraibili-730': {
    inBreve: {
      lead:
        'Le spese detraibili riducono l’IRPEF (l’imposta sul reddito) e quasi sempre valgono il 19%. Ogni voce ha una franchigia o un tetto: conta solo la parte ammessa.',
      punti: [
        'La detrazione non è un rimborso: abbassa l’imposta che devi allo Stato.',
        'Per le spese sanitarie si detrae il 19% solo sulla parte oltre 129,11 €.',
        'Sopra 75.000 € di reddito alcune detrazioni hanno un tetto complessivo; sopra 120.000 € si riducono in proporzione.',
      ],
    },
    aChiServe: [
      'Chi presenta il modello 730 e vuole controllare le spese già inserite nel precompilato.',
      'Chi ha scontrini, fatture e pagamenti per spese sanitarie, mutuo, istruzione, sport o trasporti.',
    ],
    aChiNo: [
      'Chi non ha abbastanza IRPEF per usare la detrazione: la parte in più non diventa un rimborso.',
      'Chi vuole detrarre spese intestate a un familiare non a carico o pagate in un altro anno.',
    ],
    esempio: {
      titolo: 'Un esempio con numeri',
      righe: [
        'Spese sanitarie: 1.129,11 €, cioè 1.000 € oltre la franchigia di 129,11 €. Detrazione: 190 €.',
        'Interessi mutuo prima casa: 3.000 €. Detrazione: 570 €.',
        'Sport per un figlio di 10 anni: 210 €. Detrazione: 39,90 €.',
      ],
      totale: 'Detrazione totale: 799,90 €.',
      nota: 'Il 19% si calcola solo sulla parte ammessa. Se l’imposta è più bassa, la detrazione può non essere usata tutta.',
    },
    dati: {
      titolo: 'Limiti e importi principali nel 730/2026',
      colonne: ['Voce', 'Base di calcolo', 'Detrazione o limite'],
      righe: [
        ['Spese sanitarie', 'Importo oltre 129,11 €', '19%'],
        ['Interessi mutuo prima casa', 'Massimo 4.000 €', '19%, cioè fino a 760 €'],
        ['Istruzione scolastica', 'Massimo 1.000 € per studente', '19%, cioè fino a 190 €'],
        ['Sport per figli di 5-18 anni', 'Massimo 210 € per figlio', '19%, cioè fino a 39,90 €'],
        ['Trasporto pubblico', 'Massimo 250 €', '19%, cioè fino a 47,50 €'],
      ],
      nota: 'Importi dalle istruzioni del Modello 730/2026 (aggiornate al 28 maggio 2026) e dalle schede dell’Agenzia delle Entrate aggiornate al 24 giugno 2026.',
      fonte: {
        nome: 'Agenzia delle Entrate — Modello 730/2026, istruzioni',
        url: 'https://www.agenziaentrate.gov.it/portale/documents/d/guest/730_-istruzioni_2026',
        verificato: '16 dicembre 2026',
      },
    },
    faq: [
      {
        domanda: 'Qual è la differenza tra detrazione e deduzione?',
        risposta:
          'La detrazione riduce l’imposta già calcolata. La deduzione riduce il reddito su cui si calcola l’imposta. Per questo la deduzione conviene di più a chi ha un’aliquota più alta.',
      },
      {
        domanda: 'Le spese sanitarie si detraggono tutte?',
        risposta:
          'No. Si detrae il 19% solo sulla parte che supera 129,11 € all’anno. La franchigia si applica una volta, sul totale delle spese sanitarie.',
      },
      {
        domanda: 'Cosa cambia sopra 75.000 € di reddito?',
        risposta:
          'Sopra 75.000 € di reddito complessivo alcune detrazioni hanno un tetto complessivo. Il tetto dipende dal reddito e dai figli a carico. Sopra 120.000 € la detrazione si riduce in proporzione.',
      },
      {
        domanda: 'Devo conservare lo scontrino?',
        risposta:
          'Sì. Conserva scontrini, fatture e prova del pagamento. I documenti servono se l’Agenzia delle Entrate controlla la dichiarazione.',
      },
      {
        domanda: 'Posso detrarre le spese dei figli?',
        risposta:
          'Sì, se i figli sono a carico e le spese rispettano i limiti. Le spese sanitarie dei figli si sommano a quelle della famiglia e la franchigia si applica al totale.',
      },
    ],
    strumento: {
      href: '/calcolatori/rata-mutuo/',
      nome: 'Rata e costo del mutuo',
      perche: 'Per vedere gli interessi dell’anno su cui calcolare il 19%.',
    },
  },

  'agevolazioni-prima-casa': {
    inBreve: {
      lead:
        'Con i requisiti prima casa l’imposta di registro scende dal 9% al 2% del valore catastale. Chi compra da un’impresa con IVA paga il 4%.',
      punti: [
        'Servono residenza nel comune (o trasferimento entro 18 mesi) e nessun’altra casa comprata con gli stessi benefici.',
        'Le categorie ammesse vanno da A/2 ad A/7, più A/11, F/2 e F/3; escluse A/1, A/8 e A/9.',
        'Le agevolazioni under 36 non risultano attive per gli atti del 2026 nelle pagine aggiornate dell’Agenzia.',
      ],
    },
    aChiServe: [
      'Chi compra una casa da usare come abitazione principale e non ha altri immobili agevolati.',
      'Chi compra da un privato o da un’impresa e vuole sapere in anticipo le imposte da pagare.',
    ],
    aChiNo: [
      'Chi compra una casa A/1, A/8 o A/9: di norma non ha le agevolazioni.',
      'Chi non trasferisce la residenza entro 18 mesi o non vende la casa precedente nei termini previsti.',
    ],
    esempio: {
      titolo: 'Un esempio con numeri',
      righe: [
        'Casa da un privato, valore catastale 100.000 €: imposta di registro 2%, cioè 2.000 €.',
        'Imposta ipotecaria 50 € e imposta catastale 50 €.',
        'Da un’impresa con IVA, su un prezzo di 100.000 €: IVA 4% (4.000 €) più tre imposte fisse da 200 €.',
      ],
      totale: 'Totale da privato: 2.100 €. Totale da impresa con IVA: 4.600 €.',
      nota: 'Senza le spese del notaio e del mutuo. Con le imposte ordinarie, una casa da 150.000 € pagherebbe 13.500 € di registro contro 3.000 € con l’agevolazione: 10.500 € di risparmio.',
    },
    dati: {
      titolo: 'Prima casa: regole e numeri',
      colonne: ['Voce', 'Regola', 'Dettaglio'],
      righe: [
        ['Imposta di registro da privato', '2% del valore catastale', '2.000 € su 100.000 € di valore catastale'],
        ['Imposte fisse da privato', 'Ipotecaria 50 €, catastale 50 €', 'Totale 2.100 € su 100.000 €'],
        ['Acquisto da impresa con IVA', 'IVA 4% sul prezzo', '4.000 € di IVA su 100.000 €'],
        ['Imposte fisse da impresa con IVA', 'Registro, ipotecaria e catastale: 200 € ciascuna', 'Totale 4.600 € su 100.000 €'],
        ['Under 36', 'Non attive per gli atti del 2026 nelle pagine aggiornate dell’Agenzia', 'Verificare con il notaio'],
      ],
      nota: 'Esempi senza le spese del notaio e del mutuo. Fonti: Agenzia delle Entrate, pagine sull’agevolazione prima casa aggiornate al 29 maggio 2026 e guida L’acquisto della casa: le imposte e le agevolazioni fiscali (ottobre 2025).',
      fonte: {
        nome: 'Agenzia delle Entrate — Agevolazione acquisto prima casa: Che cos’è',
        url: 'https://www.agenziaentrate.gov.it/portale/schede/agevolazioni/scheda-acquisto-prima-casa/infogen-agevolazioni-acquisto-prima-casa-cittadini',
        verificato: '16 dicembre 2026',
      },
    },
    faq: [
      {
        domanda: 'Chi ha meno di 36 anni nel 2026 ha ancora le agevolazioni?',
        risposta:
          'Secondo le pagine dell’Agenzia aggiornate, le agevolazioni fiscali under 36 non risultano attive per gli atti del 2026. Prima di comprare, chiedi al notaio e controlla eventuali nuove norme.',
      },
      {
        domanda: 'Quanto pago di imposta di registro se compro da un privato?',
        risposta:
          'Paghi il 2% del valore catastale. Aggiungi 50 € di imposta ipotecaria e 50 € di imposta catastale. Sono escluse le spese del notaio.',
      },
      {
        domanda: 'La residenza è obbligatoria subito?',
        risposta:
          'No, se la casa è in un comune diverso da quello in cui sei residente. Devi trasferire la residenza entro 18 mesi dall’acquisto. La casa va bene anche se si trova nel comune in cui lavori.',
      },
      {
        domanda: 'Cosa succede se compro una seconda casa nello stesso comune?',
        risposta:
          'Se la casa vecchia non è stata comprata con le agevolazioni, la devi vendere prima di comprare nello stesso comune. Se l’avevi comprata con i benefici, hai 2 anni dal nuovo acquisto per venderla.',
      },
      {
        domanda: 'Le pertinenze hanno lo stesso sconto?',
        risposta:
          'Sì, per C/2, C/6 e C/7, una per categoria, si applicano le stesse imposte agevolate. Le pertinenze non ammesse seguono le imposte ordinarie.',
      },
    ],
    strumento: {
      href: '/calcolatori/rata-mutuo/',
      nome: 'Rata e costo del mutuo',
      perche: 'Per vedere rata e interessi del mutuo prima casa.',
    },
  },

  'addizionali': {
    inBreve: {
      lead:
        'Le addizionali sono due imposte locali che si aggiungono all’IRPEF (l’imposta sul reddito): una per la Regione, una per il Comune.',
      punti: [
        'L’addizionale regionale si paga nella regione di residenza fiscale; quella comunale nel Comune di residenza.',
        'Ogni Regione e ogni Comune decide l’aliquota, entro i limiti di legge.',
        'Di solito le due voci si pagano in busta paga in dieci o undici rate.',
      ],
    },
    aChiServe: [
      'Chi lavora dipendente o è pensionato: le addizionali compaiono in busta paga o sulla rata di pensione.',
      'Chi ha cambiato residenza durante l’anno e vuole capire perché la trattenuta è cambiata.',
    ],
    aChiNo: [
      'Chi pensa che con un solo datore di lavoro non si paghino: si pagano comunque, ma il calcolo lo fa il sostituto.',
      'Chi ha redditi esenti: non entrano nella base delle addizionali.',
    ],
    esempio: {
      titolo: 'Un esempio con numeri',
      righe: [
        'Reddito imponibile: 25.000 €.',
        'Addizionale regionale all’1,23%: 307,50 €.',
        'Addizionale comunale allo 0,8%: 200 €.',
      ],
      totale: 'Totale: circa 508 € l’anno.',
      nota: 'Con 30.000 € di reddito, in Lombardia l’addizionale regionale è circa 360 €; quella comunale all’8 per mille altri 240 €.',
    },
    dati: {
      titolo: 'Le due addizionali a confronto',
      colonne: ['Aspetto', 'Addizionale regionale', 'Addizionale comunale'],
      righe: [
        ['Chi decide', 'La Regione', 'Il Comune'],
        ['Base di calcolo', 'Reddito imponibile', 'Reddito imponibile'],
        ['Come si paga', 'Trattenuta in busta paga', 'Trattenuta o dichiarazione'],
        ['Dove controllare', 'Sito della Regione', 'Delibera del Comune'],
      ],
      fonte: {
        nome: 'Agenzia delle Entrate — Come si paga l’Irpef, addizionali regionali e comunali',
        url: 'https://www.agenziaentrate.gov.it/portale/come-si-paga-l-irpef15',
        verificato: '10 dicembre 2026',
      },
    },
    faq: [
      {
        domanda: 'Come si calcolano le addizionali regionali e comunali?',
        risposta:
          'Si moltiplica l’aliquota per il reddito imponibile. L’aliquota regionale la decide la Regione, quella comunale il Comune. Se il Comune prevede una soglia di esonero, si applica quella.',
      },
      {
        domanda: 'Chi paga le addizionali regionali e comunali?',
        risposta:
          'Le paga chi ha un reddito imponibile. Se hai redditi solo da pensione o da lavoro dipendente, le addizionali si pagano comunque, ma il calcolo lo fa il sostituto.',
      },
      {
        domanda: 'Quanto pesano le addizionali su 25.000 € di reddito?',
        risposta:
          'Nell’esempio: addizionale regionale all’1,23% pari a 307,50 € e comunale allo 0,8% pari a 200 €. In tutto circa 508 € l’anno.',
      },
      {
        domanda: 'Dove trovo l’aliquota dell’addizionale comunale?',
        risposta:
          'La trovi nella delibera del tuo Comune, di solito pubblicata online. Se il Comune ha deliberato una nuova aliquota, fino all’approvazione vale quella dell’anno prima.',
      },
      {
        domanda: 'Cosa succede se cambio residenza durante l’anno?',
        risposta:
          'Il conto si divide fra i due Comuni. Per la residenza fiscale conta la data del trasferimento: capita spesso di vedere importi diversi in busta paga.',
      },
    ],
    strumento: {
      href: '/calcolatori/stipendio-netto/',
      nome: 'Calcolatore stipendio netto',
      perche: 'Parti dal lordo annuo e vedi contributi, imposte e addizionali voce per voce.',
    },
  },

  'isee': {
    inBreve: {
      lead:
        'L’ISEE è un numero che dice quanto pesa la tua famiglia per le agevolazioni. Somma redditi e patrimonio, poi divide per la scala di equivalenza.',
      punti: [
        'Più persone in famiglia: l’ISEE scende, perché lo stesso denaro si divide per più persone.',
        'Il patrimonio conta per il 20%; la casa di proprietà in cui vivi non pesa sotto 52.500 €.',
        'I redditi che contano sono quelli di due anni prima; la stima non sostituisce la DSU.',
      ],
    },
    aChiServe: [
      'Chi chiede assegno unico, bonus asilo nido, mense, rette o agevolazioni su luce e gas.',
      'Chi vuole capire come cambia l’ISEE al variare di reddito, patrimonio e numero di persone.',
    ],
    aChiNo: [
      'Chi ha bisogno dell’attestazione ufficiale: solo la DSU elaborata dall’INPS dà l’ISEE valido.',
      'Chi ha redditi da lavoro autonomo, persone in struttura o figli in affido: qui la stima può sbagliare molto.',
    ],
    esempio: {
      titolo: 'Un esempio completo',
      righe: [
        'Reddito da lavoro: 28.000 €. Conti correnti: 8.000 €.',
        'Tre persone, in affitto a 7.200 € l’anno. Reddito netto: 28.000 − 3.000 − 7.000 = 18.000 €.',
        'Patrimonio netto: 8.000 − 10.000, quindi 0 €. ISE: 18.000 €. Scala: 2,04.',
      ],
      totale: 'ISEE stimato: 8.823,53 €.',
      nota: 'È una stima basata sul DPCM (il decreto che regola l’ISEE) 159/2013. Il valore ufficiale lo dà solo l’INPS quando elabora la DSU.',
    },
    dati: {
      titolo: 'Le regole del calcolo',
      colonne: ['Voce', 'Regola', 'Esempio o soglia'],
      righe: [
        ['Reddito da lavoro', 'Si toglie il 20% fino a 3.000 €', 'Franchigia massima 3.000 €'],
        ['Pensione', 'Si toglie il 20% fino a 1.000 €', 'Alternativa alla franchigia sul lavoro'],
        ['Affitto', 'Si toglie fino a 7.000 €, più 500 € per ogni figlio dopo il secondo', 'Esempio: 7.200 € dichiarati, si tolgono 7.000 €'],
        ['Patrimonio mobiliare', 'Franchigia 6.000 €, più 2.000 € per ogni componente dopo il primo fino a 10.000 €', 'Si tolgono anche 1.000 € per ogni figlio dopo il secondo'],
        ['Casa di proprietà', 'Non pesa sotto 52.500 €, più 2.500 € per ogni figlio dopo il secondo', 'Sopra la soglia conta per due terzi dell’eccedenza'],
      ],
      nota: 'Scala di equivalenza: 1 per una persona, 1,57 per due, 2,04 per tre, 2,46 per quattro, 2,85 per cinque. Sale di 0,35 per ogni persona dopo la quinta.',
      fonte: {
        nome: 'DPCM 5 dicembre 2013, n. 159 — regolamento ISEE (art. 4 e art. 5)',
        url: 'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.del.presidente.del.consiglio.dei.ministri:2013-12-05;159',
        verificato: '11 dicembre 2026',
      },
    },
    faq: [
      {
        domanda: 'Il numero che vedo è il mio ISEE vero?',
        risposta:
          'No, è una stima. L’ISEE ufficiale nasce solo dalla DSU elaborata dall’INPS, che controlla i dati con Agenzia delle Entrate e INPS e applica tutte le regole del caso tuo. Sui nuclei semplici lo scarto tipico è di qualche centinaio di euro. Può essere molto più grande se hai redditi da lavoro autonomo, persone in struttura o figli in affido.',
      },
      {
        domanda: 'Perché con più persone in famiglia l’ISEE scende?',
        risposta:
          'Perché il conto si divide per la scala di equivalenza. Vale 1 per una persona, 1,57 per due, 2,04 per tre, 2,46 per quattro e 2,85 per cinque. Sale di 0,35 per ogni persona dopo la quinta. Lo stesso reddito diviso per un numero più grande dà un valore più basso.',
      },
      {
        domanda: 'Quanto conta il conto in banca?',
        risposta:
          'Poco, ma conta. Il patrimonio pesa per il 20% nel conto e i primi 6.000 € sono franchi, con 2.000 € in più per ogni componente dopo il primo fino a 10.000 €. Cento euro in più sul conto alzano il conto di 20 €, che divisi per la scala valgono una decina di euro di ISEE: con tre persone, circa 10 €.',
      },
      {
        domanda: 'La casa di proprietà entra nel calcolo?',
        risposta:
          'Sì, ma con una soglia alta. Se ci vivi dentro, il valore ai fini IMU non pesa sotto i 52.500 €. La soglia sale di 2.500 € per ogni figlio dopo il secondo. Sopra la soglia conta solo per due terzi della parte che supera. Il mutuo residuo si toglie prima. Attenzione: dal 1° gennaio 2026 esiste un ISEE diverso per cinque prestazioni, con soglia della casa a 91.500 €, o 120.000 € nei comuni capoluogo delle città metropolitane. Questo calcolatore stima l’ISEE ordinario.',
      },
      {
        domanda: 'Quali redditi devo scrivere?',
        risposta:
          'Quelli di due anni prima rispetto alla data della DSU, al lordo delle imposte: stipendi e assimilati, pensioni, lavoro autonomo, affitti, assegni di mantenimento, altri redditi esenti. Qui puoi metterli in tre gruppi: lavoro dipendente, pensione, altri redditi.',
      },
    ],
    strumento: {
      href: '/calcolatori/isee/',
      nome: 'Calcolatore ISEE',
      perche: 'Per inserire redditi, patrimonio e numero di persone e vedere una stima.',
    },
  },

  'rata-mutuo': {
    inBreve: {
      lead:
        'La rata del mutuo dipende da tre numeri: quanto chiedi, per quanti anni e a che tasso. La durata cambia il costo più di quanto immagini.',
      punti: [
        'Ogni mese paghi capitale e interessi: all’inizio gli interessi pesano molto, alla fine quasi nulla.',
        'Spese, assicurazioni, imposte e notaio restano fuori: per confrontare due offerte guarda il TAEG.',
        'Gli interessi del mutuo prima casa si detraggono al 19%, su un massimo di 4.000 € all’anno.',
      ],
    },
    aChiServe: [
      'Chi sta valutando un mutuo e vuole capire quanto pesa la rata e quanto costano gli interessi.',
      'Chi vuole confrontare durate e tassi diversi o calcolare la rata netta con la detrazione del 19%.',
    ],
    aChiNo: [
      'Chi cerca un’offerta della banca: qui c’è una simulazione, non un preventivo.',
      'Chi ha un tasso variabile: il calcolatore tiene il tasso fermo per tutti gli anni.',
    ],
    esempio: {
      titolo: 'Un esempio con numeri',
      righe: [
        'Mutuo da 150.000 € in 30 anni al 3%.',
        'Tasso mensile 0,25%, 360 rate. Rata: 632,41 €.',
        'Interessi totali: 77.666 €. Costo totale: 227.666 €.',
      ],
      totale: 'Rata mensile: 632,41 €.',
      nota: 'Con 1.900 € netti al mese, 632 € sono circa un terzo dello stipendio. Restano fuori spese, assicurazioni, imposte e notaio.',
    },
    dati: {
      titolo: 'Il mutuo in numeri',
      colonne: ['Voce', 'Come si calcola', 'Risultato'],
      righe: [
        ['Importo del mutuo', 'La somma chiesta alla banca', '150.000 €'],
        ['Durata e tasso', '30 anni al 3% annuo', '360 rate, tasso mensile 0,25%'],
        ['Rata mensile', 'Ammortamento alla francese', '632,41 €'],
        ['Interessi totali', 'Rata × numero rate − importo', '77.666 €'],
        ['Costo totale del mutuo', 'Importo + interessi totali', '227.666 €'],
      ],
      nota: 'Spese di istruttoria, perizia, assicurazioni, imposta sostitutiva e notaio restano fuori dal calcolo.',
      fonte: {
        nome: 'Banca d’Italia — Il mutuo ipotecario in parole semplici',
        url: 'https://www.bancaditalia.it/pubblicazioni/guide-bi/guida-mutuo/Le-guide-della-Banca-d-Italia_Comprare-una-casa_Il-mutuo-ipotecario-in-parole-semplici.pdf',
        verificato: '11 dicembre 2026',
      },
    },
    faq: [
      {
        domanda: 'Che tipo di ammortamento usa il calcolatore?',
        risposta:
          'Usa l’ammortamento alla francese: rata costante, quota interessi che scende ogni mese e quota capitale che sale. È il metodo più diffuso nei mutui italiani a tasso fisso.',
      },
      {
        domanda: 'La simulazione a tasso variabile è affidabile?',
        risposta:
          'No, è una simulazione. Con il tasso variabile il calcolatore usa lo stesso tasso per tutti gli anni, come se restasse fermo. Un mutuo vero cambia con l’indice di riferimento: usa il calcolatore per vedere cosa succede se il tasso sale o scende di uno o due punti.',
      },
      {
        domanda: 'La rata comprende tutte le spese del mutuo?',
        risposta:
          'No. Restano fuori spese di istruttoria, perizia, assicurazioni, imposta sostitutiva e oneri del notaio. Per questo il costo reale del credito, cioè il TAEG, è più alto della sola somma delle rate.',
      },
      {
        domanda: 'Che cosa è la rata netta con la detrazione?',
        risposta:
          'È la rata meno il risparmio fiscale del primo anno. Gli interessi del mutuo prima casa si detraggono al 19%, su un massimo di 4.000 € di interessi all’anno: qui il beneficio è diviso per 12 e tolto dalla rata. Vale solo se hai diritto alla detrazione e se hai abbastanza IRPEF.',
      },
      {
        domanda: 'Quanto può pesare la rata sullo stipendio?',
        risposta:
          'Non c’è una norma che fissi una percentuale. Le banche valutano la sostenibilità del debito: una rata entro un terzo del netto è un riferimento comune nella pratica, non un obbligo di legge. Sopra quella soglia il margine per le spese impreviste si riduce.',
      },
    ],
    strumento: {
      href: '/calcolatori/rata-mutuo/',
      nome: 'Rata e costo del mutuo',
      perche: 'Per simulare rata, interessi totali e peso sullo stipendio.',
    },
  },
};
