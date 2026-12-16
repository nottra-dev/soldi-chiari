import type { Spiegazione } from './tipi';

export const spiegazioniExtra: Record<string, Spiegazione> = {
  'volantini-e-marca-supermercato': {
    dueRighe:
      'Per risparmiare al supermercato confronta il prezzo al chilo o al litro. Poi controlla se lo sconto del volantino è vero e leggi gli ingredienti.',
    paroleSemplici: [
      'Il prezzo grande sulla confezione non basta. Una confezione da 2 kg può costare più di due da 1 kg.',
      'Guarda il prezzo per kg o per litro. È scritto sullo scaffale e ti fa confrontare prodotti diversi.',
      'Un volantino può dire “sconto 30%”. Lo sconto deve partire dal prezzo più basso degli ultimi 30 giorni. Se il prezzo era già basso, lo sconto è piccolo o finto.',
      'La marca del supermercato può uscire dallo stesso stabilimento di una marca famosa. Non è detto che sia uguale: la ricetta può cambiare.',
      'Esempio: pasta da 1 kg a 1,50 € costa 1,50 € al kg. Pasta da 2 kg a 2,60 € costa 1,30 € al kg. Risparmi 0,20 € per ogni chilo.',
    ],
    glossario: [
      { termine: 'Prezzo unitario', spiegazione: 'Il prezzo di 1 kg, 1 litro o 1 metro. Serve per confrontare confezioni di peso diverso.' },
      { termine: 'Volantino', spiegazione: 'Il foglio o la pagina con le offerte del supermercato.' },
      { termine: 'Stabilimento', spiegazione: 'Il luogo dove il prodotto è stato lavorato. Sull’etichetta trovi un codice o il nome.' },
      { termine: 'Ingredienti', spiegazione: 'Quello che c’è dentro il prodotto. Sono scritti in ordine, dal più al meno.' },
    ],
    passi: [
      {
        titolo: 'Confronta il prezzo al chilo o al litro',
        testo: 'Guarda il numero piccolo sullo scaffale. Se non c’è, dividi il prezzo per i grammi o i litri della confezione.',
      },
      {
        titolo: 'Controlla il prezzo di prima',
        testo: 'Prima di credere a uno sconto, guarda quanto costava il prodotto nei 30 giorni prima. Il prezzo più basso è il punto di partenza.',
      },
      {
        titolo: 'Confronta ingredienti e stabilimento',
        testo: 'Metti vicini la marca del supermercato e la marca nota. Leggi ingredienti e peso. Lo stesso stabilimento non garantisce la stessa ricetta.',
      },
      {
        titolo: 'Verifica lo scontrino',
        testo: 'Alla cassa guarda il prezzo pagato. Se è diverso dal cartellino, chiedi subito di controllare.',
      },
    ],
    controlli: [
      'Ho guardato il prezzo al chilo o al litro.',
      'Ho controllato il prezzo del volantino con quello dei 30 giorni prima.',
      'Ho letto gli ingredienti prima di scegliere la marca del supermercato.',
      'Ho controllato lo scontrino.',
    ],
    quantoCiVuole: [
      'Confrontare due confezioni richiede pochi secondi.',
      'Leggere un volantino richiede cinque minuti.',
      'Su una spesa di 60 € a settimana, il 10% di risparmio sono 6 € a settimana, cioè circa 24 € al mese.',
    ],
    quandoNo: [
      'Il prezzo per kg non è scritto e non hai il peso esatto della confezione.',
      'Lo sconto è su un prodotto che non usi: risparmiare non serve se compri una cosa in più.',
      'La confezione grande si rovina prima di finirla.',
    ],
    seSbagli: [
      { titolo: 'Guardi solo il prezzo grande', testo: 'Confronti confezioni di peso diverso. Rifai il conto con il prezzo al chilo.' },
      { titolo: 'Credi a ogni sconto del volantino', testo: 'Guarda il prezzo più basso dei 30 giorni prima. Se era già basso, lo sconto è finto.' },
    ],
    faq: [
      {
        domanda: 'La marca del supermercato è uguale alla marca famosa?',
        risposta: 'Può uscire dallo stesso stabilimento, ma la ricetta e la qualità possono essere diverse. Guarda gli ingredienti e il prezzo al chilo.',
      },
    ],
  },
  'abbonamenti-dimenticati': {
    dueRighe:
      'Gli abbonamenti si rinnovano da soli. Controlla l’estratto conto, segna le date di rinnovo e disdici prima della scadenza con una conferma scritta.',
    paroleSemplici: [
      'Ogni mese dal conto escono soldi per abbonamenti che magari non usi più: streaming, palestra, cloud, riviste.',
      'Un controllo di dieci minuti può trovare addebiti dimenticati e farti risparmiare centinaia di euro all’anno.',
      'Prima di disdire, guarda il contratto: data di rinnovo e giorni di preavviso sono scritti lì.',
      'Per i contratti fatti online o fuori dal negozio, di norma hai 14 giorni per recedere. Controlla come si comunica il recesso.',
      'Esempio: streaming 12,99 € + palestra 39 € + cloud 2,99 € = 54,97 € al mese, cioè 659,64 € all’anno. Se togli la palestra risparmi 468 € all’anno.',
    ],
    glossario: [
      { termine: 'Estratto conto', spiegazione: 'Il documento della banca con entrate e uscite.' },
      { termine: 'Preavviso', spiegazione: 'Quanto tempo prima devi avvisare per non pagare un altro periodo.' },
      { termine: 'Rinnovo automatico', spiegazione: 'Il contratto che continua da solo senza una nuova firma.' },
      { termine: 'Recesso', spiegazione: 'Il diritto di sciogliere un contratto entro un certo tempo.' },
    ],
    passi: [
      { titolo: 'Cerca gli addebiti ripetuti', testo: 'Apri l’estratto conto degli ultimi tre mesi. Segna ogni pagamento che torna con lo stesso importo.' },
      { titolo: 'Segna data e preavviso', testo: 'Per ogni abbonamento trova quando si rinnova e quanti giorni prima devi disdire.' },
      { titolo: 'Manda la disdetta scritta', testo: 'Usa l’area clienti, l’email o la raccomandata indicata nel contratto. Conserva la conferma.' },
      { titolo: 'Controlla il mese dopo', testo: 'Guarda se l’addebito è sparito. Se torna, scrivi al fornitore con la prova della disdetta.' },
    ],
    controlli: [
      'Ho elencato gli addebiti ripetuti degli ultimi tre mesi.',
      'Ho trovato data di rinnovo e preavviso di ogni abbonamento.',
      'Ho conservato la conferma scritta della disdetta.',
      'Ho controllato l’estratto conto del mese dopo.',
    ],
    quantoCiVuole: [
      'Leggere l’estratto conto richiede dieci minuti.',
      'Un abbonamento dimenticato costa da 5 € a 15 € al mese, cioè da 60 € a 180 € all’anno.',
      'La disdetta richiede di solito una email o un modulo nell’area clienti.',
    ],
    quandoNo: [
      'Il contratto ha un periodo minimo ancora in corso.',
      'L’abbonamento è intestato a un’altra persona del nucleo.',
      'La disdetta richiede un preavviso che è già passato.',
    ],
    seSbagli: [
      { titolo: 'Disdici a voce', testo: 'Senza conferma scritta è difficile dimostrare la disdetta. Manda sempre un’email o un messaggio nell’area clienti.' },
      { titolo: 'Non controlli il mese dopo', testo: 'Un addebito può arrivare ancora per errore. Controlla l’estratto conto successivo.' },
    ],
    faq: [
      {
        domanda: 'Ho diritto di recedere da un abbonamento online?',
        risposta: 'Per i contratti a distanza o conclusi fuori dal negozio hai di norma 14 giorni per recedere. Il termine sale a 30 giorni per visite non richieste a casa o escursioni organizzate.',
      },
    ],
  },
  'trasporti-abbonamenti-e-spese': {
    dueRighe:
      'Confronta mensile e annuale sui giorni reali di viaggio. Poi porta l’abbonamento in detrazione: il 19% fino a 250 €, cioè al massimo 47,50 €.',
    paroleSemplici: [
      'Prima di scegliere un abbonamento, conta quanti giorni usi davvero bus, treno o metropolitana.',
      'Se viaggi cinque giorni a settimana, sono circa 20 giorni al mese. Moltiplica il mensile per 12 e confrontalo con l’annuale.',
      'Per la dichiarazione dei redditi, l’abbonamento del trasporto pubblico dà una detrazione del 19% fino a 250 €.',
      'Esempio: abbonamento annuale 300 €. La detrazione si calcola solo su 250 €: 19% di 250 € fa 47,50 € in meno di tasse.',
    ],
    glossario: [
      { termine: 'Detrazione', spiegazione: 'Una riduzione delle tasse. Non è un rimborso: serve se hai abbastanza imposta da pagare.' },
      { termine: 'Abbonamento annuale', spiegazione: 'Un titolo di viaggio che vale 12 mesi. Di solito costa meno di 12 mensili.' },
      { termine: 'IRPEF', spiegazione: 'L’imposta sul reddito delle persone fisiche, cioè la tassa principale sui guadagni.' },
    ],
    passi: [
      { titolo: 'Conta i giorni di viaggio', testo: 'Scrivi quanti giorni a settimana usi i mezzi. Moltiplica per quattro per avere i giorni al mese.' },
      { titolo: 'Confronta mensile e annuale', testo: 'Fai mensile × 12 e confrontalo con l’annuale. Se l’annuale costa meno, conviene se usi i mezzi tutto l’anno.' },
      { titolo: 'Conserva la fattura', testo: 'Per la detrazione serve un pagamento tracciabile e un documento con il tuo nome.' },
      { titolo: 'Inserisci la spesa nel 730', testo: 'Aggiungi la voce se non è già nella precompilata. Il tetto è 250 € e la detrazione è del 19%.' },
    ],
    controlli: [
      'Ho contato i giorni reali di viaggio.',
      'Ho confrontato mensile × 12 con l’annuale.',
      'Ho conservato fattura o ricevuta dell’abbonamento.',
      'Ho inserito la spesa nel 730.',
    ],
    quantoCiVuole: [
      'Fare il conto richiede due minuti.',
      'Conservare le ricevute richiede una cartella o una foto sul telefono.',
      'La detrazione massima è 47,50 € all’anno per persona.',
    ],
    quandoNo: [
      'Usi i mezzi solo in pochi mesi: l’annuale può costare più di due mensili.',
      'Viaggi sempre a piedi o in bici: non hai una spesa da detrarre.',
      'Hai comprato i biglietti singoli in contanti senza ricevuta.',
    ],
    seSbagli: [
      { titolo: 'Compri l’annuale per abitudine', testo: 'Se usi i mezzi poco, parti dal mensile e confronta i costi.' },
      { titolo: 'Perdi la ricevuta', testo: 'Senza documento di pagamento non puoi mettere la spesa in detrazione.' },
    ],
    faq: [
      {
        domanda: 'Quanto posso recuperare con l’abbonamento?',
        risposta: 'La detrazione è del 19% su un massimo di 250 € di spesa. Il massimo è 47,50 € all’anno.',
      },
    ],
  },
  'casa-spese-da-controllare': {
    dueRighe:
      'Il costo della casa non è solo l’affitto. Somma bollette, condominio, internet e TARI. Poi controlla chi firma i contratti e leggi le clausole.',
    paroleSemplici: [
      'Un affitto da 700 € può diventare 900 € al mese quando aggiungi bollette, condominio e internet.',
      'Prima di firmare, chiedi chi paga ogni spesa e a nome di chi sono luce e gas.',
      'Sulla bolletta cerca il POD per la luce e il PDR per il gas. Servono per cambiare fornitore o chiudere il contratto.',
      'La TARI è la tassa sui rifiuti. Di solito si paga in più rate durante l’anno: dividila per 12 per capire quanto pesa al mese.',
      'Esempio: affitto 700 € + luce e gas 90 € + condominio 50 € + internet 25 € = 865 € al mese. La TARI si aggiunge a parte.',
    ],
    glossario: [
      { termine: 'POD', spiegazione: 'Il codice del contatore della luce. Resta uguale anche se cambi fornitore.' },
      { termine: 'PDR', spiegazione: 'Il codice del contatore del gas. Resta uguale anche se cambi fornitore.' },
      { termine: 'TARI', spiegazione: 'La tassa comunale sui rifiuti.' },
      { termine: 'Deposito cauzionale', spiegazione: 'Una somma che il proprietario tiene come garanzia. Deve essere scritta nel contratto.' },
    ],
    passi: [
      { titolo: 'Fai il conto mensile completo', testo: 'Somma affitto, bollette, condominio, internet e TARI divisa per 12. Quello è il costo vero di ogni mese.' },
      { titolo: 'Chiedi chi è l’intestatario', testo: 'Controlla se luce e gas sono a nome tuo o del proprietario. Ti serve per cambiare fornitore.' },
      { titolo: 'Trova POD e PDR', testo: 'Cerca i codici sulle bollette. Servono per qualsiasi pratica sulla fornitura.' },
      { titolo: 'Leggi le clausole prima di firmare', testo: 'Controlla durata, preavviso, deposito e spese a carico di chi. Chiedi una copia del contratto prima di firmare.' },
    ],
    controlli: [
      'Ho sommato tutte le spese mensili, TARI compresa.',
      'So chi è l’intestatario di luce e gas.',
      'Ho trovato POD e PDR.',
      'Ho letto le clausole prima di firmare.',
    ],
    quantoCiVuole: [
      'Fare il conto completo richiede cinque minuti.',
      'Leggere il contratto richiede dieci minuti.',
      'Sapere chi paga le bollette evita discussioni e sorprese dopo il trasloco.',
    ],
    quandoNo: [
      'La bolletta è intestata al proprietario e non vuoi cambiare fornitore.',
      'Le spese condominiali sono ancora da approvare e non hai un importo certo.',
      'Il contratto è già firmato: puoi controllare le clausole, ma cambiare può richiedere un accordo.',
    ],
    seSbagli: [
      { titolo: 'Guardi solo l’affitto', testo: 'Aggiungi bollette, condominio, internet e TARI. Il costo vero può essere molto più alto.' },
      { titolo: 'Firmi senza leggere', testo: 'Chiedi sempre una copia e controlla durata, preavviso e deposito prima di firmare.' },
    ],
  },
};
