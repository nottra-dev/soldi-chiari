import type { Trucco } from './tipi';

const consultato = '11 dicembre 2026';

export const trucchiTasse: Trucco[] = [
  {
    slug: 'spese-detraibili-dimenticate',
    gruppo: 'tasse',
    titolo: 'Spese detraibili che quasi tutti dimenticano',
    descrizione:
      'Abbonamento del bus, palestra dei figli, veterinario, assicurazione: le detrazioni del 19% con limiti e importi per la dichiarazione 2026. Guida',
    sommario:
      'Non servono grandi spese: bastano abbonamenti, ricevute e scontrini parlanti. Ecco le voci che restano fuori dalla dichiarazione per distrazione.',
    verificato: '11 dicembre 2026',
    cosa: [
      'Molte detrazioni del 19% non arrivano in precompilata: abbonamento del trasporto pubblico, palestra dei figli, veterinario, assicurazione.',
      'Contano più i limiti dell’aliquota: sopra il tetto la spesa non detrae nulla, e sotto la franchigia nemmeno.',
      'Dal 2025 le spese detraibili hanno un tetto complessivo per i redditi sopra 75.000 €, e si riducono ancora sopra 120.000 €.',
    ],
    regola:
      'La detrazione è del 19% sulla spesa, entro un limite fissato per ogni voce (art. 15 TUIR). Per le spese sanitarie la franchigia è di 129,11 €.',
    funziona: [
      'Le spese sanitarie detraggono il 19% sulla parte che supera 129,11 €, senza tetto generale. Il limite di 6.197,48 € riguarda solo le spese del familiare con patologia esente.',
      'Interessi del mutuo prima casa: 4.000 € di interessi, cioè 760 € di detrazione. Istruzione: 1.000 € per alunno dal 2025, prima 800 €. Spese funebri: 1.550 €. Veterinario: 550 € con franchigia di 129,11 €.',
      'Sport dei figli tra 5 e 18 anni: 210 €. Abbonamenti al trasporto pubblico: 250 €, cioè 47,50 € di detrazione. Assicurazione vita o infortuni: 530 €. Ristrutturazioni: 50% su 96.000 € per l’abitazione principale, 36% negli altri casi.',
      'Sopra 75.000 € di reddito c’è un tetto complessivo alle spese: da 7.000 a 14.000 € fino a 100.000 €, da 4.000 a 8.000 € oltre. Restano fuori le spese sanitarie e i mutui stipulati fino al 2024 (art. 16-ter TUIR).',
      'Sopra 120.000 € la detrazione si riduce in proporzione al reddito e si azzera a 240.000 € (art. 15, comma 3-bis, TUIR). Le spese sanitarie restano fuori da questa riduzione.',
    ],
    passi: [
      'Raccogli le ricevute: scontrini parlanti per farmaci e visite, fatture per palestra e abbonamenti.',
      'Segna ogni spesa con la voce giusta e il tetto: sanitarie, mutuo, istruzione, sport, trasporto, assicurazione.',
      'Controlla la precompilata: le spese sanitarie arrivano, molte altre no.',
      'Aggiungi nel quadro E le voci mancanti, con il codice corretto.',
      'Se il totale delle spese sanitarie supera 15.493,71 €, puoi rateizzare la detrazione in quattro quote.',
      'Se non sei sicuro della voce, chiedi a un CAF: un codice sbagliato blocca la detrazione.',
    ],
    quantoVale: {
      tipo: 'documentato',
      testo: [
        'Una famiglia che aggiunge trasporto pubblico, sport dei figli e veterinario recupera 167,37 € all’anno. Con il mutuo si arriva a 927,37 €.',
        'Sono esempi aritmetici sui massimali: la detrazione vera dipende dall’IRPEF che devi.',
      ],
      tabella: {
        titolo: 'Le voci che restano fuori dalla precompilata',
        colonne: ['Spesa', 'Limite 2026', 'Detrazione massima'],
        numeriDopoLaPrima: true,
        righe: [
          ['Spese sanitarie', '19% oltre 129,11 €, senza tetto generale', '19% della spesa'],
          ['Interessi mutuo prima casa', '4.000 €', '760 €'],
          ['Istruzione, per alunno', '1.000 €', '190 €'],
          ['Spese funebri', '1.550 €', '294,50 €'],
          ['Veterinario', '550 €, franchigia 129,11 €', '79,97 €'],
          ['Sport dei figli 5-18 anni', '210 €', '39,90 €'],
          ['Abbonamenti trasporto pubblico', '250 €', '47,50 €'],
          ['Assicurazione vita o infortuni', '530 €', '100,70 €'],
        ],
        nota:
          'Limiti per la dichiarazione 2026, redditi 2025. Agenzia delle Entrate, istruzioni 730/2026 e guide sulle agevolazioni.',
      },
    },
    limiti: [
      'Le detrazioni riducono l’imposta, non sono rimborsi: se l’IRPEF è zero, non recuperi nulla.',
      'Per molte voci serve un pagamento tracciabile: la ricevuta in contanti non basta.',
      'Sopra 75.000 € di reddito il tetto complessivo taglia le spese che superano il plafond.',
      'Sopra 120.000 € la detrazione si riduce in proporzione e si azzera a 240.000 €.',
      'I limiti cambiano con la legge di bilancio: controlla le istruzioni dell’anno prima di compilare.',
    ],
    link: [
      {
        href: '/busta-paga/detrazioni/',
        testo: 'Le detrazioni in busta paga',
        perche: 'Per capire quali detrazioni il datore applica già.',
      },
      {
        href: '/tasse/730-precompilato/',
        testo: 'Il 730 precompilato',
        perche: 'Per controllare e integrare i dati che arrivano già compilati.',
      },
    ],
    fonti: [
      {
        nome: 'Agenzia delle Entrate — istruzioni 730/2026',
        url: 'https://www.agenziaentrate.gov.it/portale/documents/d/guest/730_-istruzioni_2026',
        consultato,
      },
      {
        nome: 'Agenzia delle Entrate — guida alle spese sanitarie 2026',
        url: 'https://www.agenziaentrate.gov.it/portale/documents/20143/10186910/Spese_sanitarie.pdf/13188590-40b3-8e92-c766-bbc1f24e1ba7',
        consultato,
      },
      {
        nome: 'Agenzia delle Entrate — riordino delle detrazioni',
        url: 'https://infoprecompilata.agenziaentrate.gov.it/portale/riordino-detrazioni3',
        consultato,
      },
      {
        nome: 'Agenzia delle Entrate — interessi passivi per mutui, guida 2026',
        url: 'https://www.agenziaentrate.gov.it/portale/documents/20143/10186910/Interessi_passivi_per_mutui.pdf/b4f0b550-6579-9447-0c71-9db16ed05cc4',
        consultato,
      },
    ],
  },
  {
    slug: 'conguaglio-irpef-busta-paga',
    gruppo: 'tasse',
    titolo: 'Conguaglio IRPEF: come leggerlo in busta',
    descrizione:
      'A dicembre lo stipendio cambia: il datore chiude i conti dell’IRPEF. Come leggere credito e debito, e cosa fare se il calcolo non torna. Guida',
    sommario:
      'Il conguaglio non è un errore: è il datore che chiude l’anno fiscale. Se il numero non torna, si corregge con la dichiarazione.',
    verificato: '11 dicembre 2026',
    cosa: [
      'A dicembre il datore rifà il conto dell’IRPEF sull’intero anno e addebita o rimborsa la differenza (art. 23, DPR 600/1973).',
      'Il conguaglio tiene conto delle detrazioni e delle ritenute mese per mese: chi ha lavorato solo una parte dell’anno di solito ha un rimborso.',
      'Un debito in busta non è una multa: è imposta che non è stata trattenuta durante l’anno.',
    ],
    regola:
      'Il sostituto d’imposta conguaglia le ritenute dell’anno con l’imposta dovuta entro il 28 febbraio dell’anno successivo, o alla cessazione del rapporto (art. 23, DPR 600/1973).',
    funziona: [
      'In busta paga il conguaglio compare come «conguaglio IRPEF», con segno più (credito) o meno (debito). Con il 730 il rimborso o la trattenuta arrivano dalla prima retribuzione utile dopo la consegna, di solito da luglio.',
      'Nel prospetto di liquidazione del 730 il credito è nel rigo 161 e il debito nel rigo 163. Senza sostituto, il rimborso arriva dall’Agenzia e il debito si paga con F24.',
      'Gli importi fino a 12 € non si versano e non si rimborsano in busta.',
      'Se la retribuzione di dicembre non basta a coprire il debito, il resto si trattiene nei mesi successivi con l’interesse dello 0,50%.',
      'Se il datore non applica le detrazioni, il conguaglio di fine anno o di fine rapporto le recupera (art. 23, comma 3). Se non succede, si inseriscono nel quadro E della dichiarazione.',
    ],
    passi: [
      'Prendi la busta di dicembre e cerca la voce «conguaglio IRPEF» o «ritenuta a saldo».',
      'Guarda il segno: positivo è un rimborso, negativo un debito. Cerca la voce tra le competenze e tra le trattenute.',
      'Confronta con il totale delle retribuzioni dell’anno e con le detrazioni che ti spettano: lavoro dipendente, familiari, altre detrazioni.',
      'Se il debito ti sembra sbagliato, chiedi all’ufficio paghe il dettaglio del calcolo.',
      'Se manca una detrazione, presenta il 730 o il modello Redditi: il beneficio torna come credito o minor debito.',
      'Se il datore non ha versato le ritenute, conserva le buste paga e chiedi assistenza a un CAF o al sindacato.',
    ],
    quantoVale: {
      tipo: 'dipende',
      testo: [
        'L’importo dipende dal reddito e dalle detrazioni: può essere un rimborso di poche decine di euro o un debito di qualche centinaio.',
        'Un conguaglio a debito non significa che hai pagato troppo: significa che durante l’anno è stata trattenuta meno imposta del dovuto.',
      ],
      daCosa: [
        'Dal numero di mesi lavorati: chi inizia a metà anno di solito ha un rimborso.',
        'Dalle detrazioni non comunicate al datore.',
        'Dagli altri redditi, che alzano l’aliquota effettiva.',
        'Dal conguaglio delle addizionali regionali e comunali.',
      ],
    },
    limiti: [
      'Il conguaglio non corregge gli errori del datore: quelli si vedono nella dichiarazione.',
      'Se cambi lavoro durante l’anno, il nuovo datore non conosce i redditi precedenti: il conguaglio può essere a debito.',
      'Se il rapporto è cessato, il conguaglio di fine rapporto chiude i conti: dopo, gli errori si correggono solo con la dichiarazione.',
      'La dichiarazione ha termini precisi: oltre, resta la dichiarazione integrativa, con le sue regole.',
      'Non è consulenza: il calcolo del tuo caso va fatto sui tuoi dati.',
    ],
    link: [
      {
        href: '/busta-paga/conguaglio-irpef/',
        testo: 'Il conguaglio IRPEF, guida completa',
        perche: 'Per il quadro d’insieme su come funziona il conguaglio.',
      },
      {
        href: '/trucchi/spese-detraibili-dimenticate/',
        testo: 'Le spese detraibili dimenticate',
        perche: 'Per recuperare le detrazioni che al datore non sono arrivate.',
      },
    ],
    fonti: [
      {
        nome: 'DPR 600/1973 — conguaglio del sostituto, art. 23',
        url: 'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.del.presidente.della.repubblica:1973-09-29;600~art23',
        consultato,
      },
      {
        nome: 'Agenzia delle Entrate — istruzioni 730/2026, rimborsi e trattenute',
        url: 'https://www.agenziaentrate.gov.it/portale/documents/d/guest/730_-istruzioni_2026',
        consultato,
      },
      {
        nome: 'Agenzia delle Entrate — prospetto di liquidazione del 730',
        url: 'https://infoprecompilata.agenziaentrate.gov.it/portale/it/prospetto-di-liquidazione',
        consultato,
      },
    ],
  },
];
