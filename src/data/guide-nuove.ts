import type { Articolo } from './tipi';

const consultato = '16 dicembre 2026';

export const guideNuove: Articolo[] = [
  {
    slug: 'disdetta-recesso-luce-gas',
    sezione: 'bollette',
    titolo: 'Disdire luce e gas: recesso e chiusura',
    descrizione:
      'Come disdire o recedere da un contratto di luce e gas: cambio fornitore, cessazione della fornitura, costi, preavviso e diritto di ripensamento.',
    sommario:
      'Cambiare fornitore e chiudere la fornitura sono due cose diverse. Il recesso è gratuito, ma per cessare la fornitura serve una comunicazione scritta.',
    minuti: 3,
    verificato: '16 dicembre 2026',
    aCosaServe: [
      'Serve a capire se per cambiare fornitore devi mandare una disdetta o se ci pensa il nuovo fornitore.',
      'Serve anche a chiudere la fornitura senza penali e senza sorprese sull’ultima bolletta.',
    ],
    passi: [
      {
        titolo: 'Decidi se cambi fornitore o cessi la fornitura',
        testo:
          'Se vuoi solo un altro fornitore, firmi il nuovo contratto e dai al nuovo venditore il mandato per recedere dal vecchio. Se invece vuoi interrompere la fornitura, scrivi tu al venditore.',
      },
      {
        titolo: 'Controlla il contratto per l’eventuale onere di recesso',
        testo:
          'Per la luce, un contratto a prezzo fisso e durata determinata può prevedere un onere per il recesso anticipato. Deve essere scritto nel contratto, indicato nella scheda sintetica e firmato a parte.',
      },
      {
        titolo: 'Manda la comunicazione scritta e conservala',
        testo:
          'Per cessare la fornitura, invia una comunicazione scritta con i dati della fornitura e la lettura del contatore. Per il cambio fornitore, chiedi al nuovo venditore la conferma della data di passaggio.',
      },
    ],
    errori: [
      {
        titolo: 'Mandare la disdetta al vecchio fornitore quando cambi gestore',
        testo:
          'Con il cambio fornitore, il recesso lo invia il nuovo venditore per tuo conto. Mandare due comunicazioni può creare confusione.',
      },
      {
        titolo: 'Pensare che la fornitura si chiuda da sola',
        testo:
          'Senza un nuovo fornitore e senza comunicazione scritta, il contratto continua. Per cessare la fornitura devi scrivere tu.',
      },
      {
        titolo: 'Non controllare la firma separata',
        testo:
          'L’onere di recesso anticipato vale solo se è specificamente approvato e sottoscritto. Una firma unica in fondo al contratto non basta.',
      },
    ],
    controllo: [
      'Hai capito se vuoi cambiare fornitore o cessare la fornitura.',
      'Hai letto il riquadro “Modalità e oneri per il recesso” della scheda sintetica.',
      'Per la cessazione, la comunicazione è scritta e contiene POD o PDR e lettura del contatore.',
      'Conserva la conferma di invio e l’ultima bolletta di chiusura.',
    ],
    link: [
      {
        href: '/bollette/cambiare-fornitore/',
        testo: 'Cambiare fornitore di luce e gas',
        perche: 'Per capire come funziona il passaggio, giorno per giorno.',
      },
      {
        href: '/bollette/bolletta-troppo-alta/',
        testo: 'Bolletta troppo alta: cosa controllare',
        perche: 'Per verificare l’ultima bolletta prima di chiudere il contratto.',
      },
      {
        href: '/bollette/costo-al-kwh/',
        testo: 'Quanto costa davvero un kWh',
        perche: 'Per confrontare il vecchio prezzo con una nuova offerta.',
      },
      {
        href: '/bollette/come-leggere-bolletta-luce/',
        testo: 'Come leggere la bolletta della luce',
        perche: 'Per trovare il POD e la lettura da indicare nella comunicazione.',
      },
      {
        href: '/risparmio/truffe-e-costi-nascosti/',
        testo: 'Truffe e costi nascosti',
        perche: 'Per riconoscere un contratto che non hai chiesto.',
      },
    ],
    fonti: [
      {
        nome: 'ARERA — Atlante per il consumatore: Cosa è il recesso?',
        url: 'https://www.arera.it/atlante-per-il-consumatore/elettricita/il-contratto/recesso/cosa-e-il-recesso',
        consultato,
      },
      {
        nome: 'ARERA — Il recesso ha un costo?',
        url: 'https://www.arera.it/atlante-per-il-consumatore/elettricita/il-contratto/recesso/il-recesso-ha-un-costo',
        consultato,
      },
      {
        nome: 'ARERA — Come avviene il recesso per cambiare venditore?',
        url: 'https://www.arera.it/atlante-per-il-consumatore/elettricita/il-contratto/recesso/come-avviene-il-recesso-per-cambiare-venditore',
        consultato,
      },
      {
        nome: 'ARERA — Come si comunica il recesso per cessare la fornitura?',
        url: 'https://www.arera.it/atlante-per-il-consumatore/elettricita/il-contratto/recesso/come-si-comunica-il-recesso-per-cessare-la-fornitura',
        consultato,
      },
      {
        nome: 'ARERA — Il venditore può esercitare il diritto di recesso?',
        url: 'https://www.arera.it/atlante-per-il-consumatore/elettricita/il-contratto/recesso/il-venditore-puo-esercitare-il-diritto-di-recesso',
        consultato,
      },
      {
        nome: 'ARERA — Atlante per il consumatore, sezione Gas: recesso',
        url: 'https://www.arera.it/atlante-per-il-consumatore/gas/il-contratto/recesso',
        consultato,
      },
      {
        nome: 'MIMIT — Diritto di recesso. Domande frequenti (aggiornata all’11 dicembre 2026)',
        url: 'https://www.mimit.gov.it/it/assistenza/domande-frequenti/diritto-di-recesso-domande-frequenti-faq',
        consultato,
      },
    ],
  },
  {
    slug: 'truffe-e-costi-nascosti',
    sezione: 'risparmio',
    titolo: 'Truffe e costi nascosti: come riconoscerli',
    descrizione:
      'Come riconoscere chiamate e offerte truffa, attivazioni non richieste e costi nascosti in bolletta o nel contratto, e cosa fare subito. Con esempi in euro e.',
    sommario:
      'Una truffa non chiede sempre soldi: a volte chiede solo un “sì” al telefono. Il resto è un contratto che non hai firmato e una bolletta più alta.',
    minuti: 3,
    verificato: '16 dicembre 2026',
    aCosaServe: [
      'Serve a riconoscere le offerte telefoniche sospette prima di dire sì o condividere dati.',
      'Serve anche a reagire quando scopri un contratto non richiesto o una voce che non riconosci in bolletta.',
    ],
    passi: [
      {
        titolo: 'Non dare consensi al telefono',
        testo:
          'La Polizia Postale segnala truffatori che registrano un semplice “sì” per usarlo come consenso a un contratto. Non fornire dati personali, codici o coordinate bancarie al telefono.',
      },
      {
        titolo: 'Chiedi l’offerta per iscritto e verifica l’interlocutore',
        testo:
          'Fatti inviare le condizioni scritte e confronta prezzo, durata e costi accessori. Poi contatta direttamente la compagnia sui canali ufficiali per verificare che l’operatore esista.',
      },
      {
        titolo: 'Controlla bollette e contratti',
        testo:
          'Scorri le voci della bolletta e cerca servizi facoltativi che non hai chiesto. Se trovi un contratto nuovo o una voce estranea, chiedi subito il dettaglio per iscritto e la disattivazione.',
      },
      {
        titolo: 'Segnala e chiedi il recesso',
        testo:
          'Per un’attivazione non richiesta, la Polizia Postale consiglia di esercitare il recesso entro 14 giorni e segnalare all’AGCOM o alle associazioni dei consumatori. Conserva tutto.',
      },
    ],
    errori: [
      {
        titolo: 'Dire “sì” per chiudere la chiamata',
        testo:
          'Una registrazione brevissima può essere usata come prova del consenso. Chiudi la chiamata senza rispondere alle domande.',
      },
      {
        titolo: 'Dare codici o documenti al telefono',
        testo:
          'Nessun fornitore serio ha bisogno di un codice ricevuto via messaggio o di una copia del documento durante una telefonata a sorpresa.',
      },
      {
        titolo: 'Accettare un’offerta senza testo scritto',
        testo:
          'Prezzo, durata, recesso e costi accessori devono essere scritti. Senza il documento non puoi confrontare nulla.',
      },
      {
        titolo: 'Pensare a un errore di bolletta',
        testo:
          'Una voce nuova o un contratto mai richiesto può essere un’attivazione non richiesta. Chiedi subito il dettaglio e non pagare senza aver capito.',
      },
    ],
    controllo: [
      'Non hai dato dati, codici o coordinate bancarie al telefono.',
      'Hai chiesto l’offerta per iscritto e hai verificato l’identità dell’interlocutore.',
      'Hai controllato in bolletta le voci facoltative e i servizi che non riconosci.',
      'Per un’attivazione non richiesta, hai conservato prove, richiesta di recesso e segnalazione.',
    ],
    link: [
      {
        href: '/risparmio/errori-nei-contratti/',
        testo: 'Errori nei contratti',
        perche: 'Per leggere clausole, firme e costi accessori prima di firmare.',
      },
      {
        href: '/bollette/disdetta-recesso-luce-gas/',
        testo: 'Disdire luce e gas: recesso e chiusura',
        perche: 'Per capire come si comunica il recesso e la cessazione.',
      },
      {
        href: '/bollette/bolletta-troppo-alta/',
        testo: 'Bolletta troppo alta: cosa controllare',
        perche: 'Per trovare la causa di un aumento in bolletta.',
      },
      {
        href: '/bollette/cambiare-fornitore/',
        testo: 'Cambiare fornitore di luce e gas',
        perche: 'Per conoscere la procedura corretta e i dati da dare.',
      },
      {
        href: '/risparmio/leggere-estratto-conto/',
        testo: 'Leggere l’estratto conto',
        perche: 'Per controllare addebiti e addebiti ricorrenti.',
      },
    ],
    fonti: [
      {
        nome: 'MIMIT — 9 consigli per difendersi dalle truffe (ultima modifica 17 giugno 2025)',
        url: 'https://www.mimit.gov.it/it/mercato-e-consumatori/tutela-del-consumatore/truffe',
        consultato,
      },
      {
        nome: 'Polizia Postale — Attenzione alle false offerte telefoniche (30 ottobre 2025)',
        url: 'https://www.commissariatodips.it/notizie/articolo/attenzione-alle-false-offerte-telefoniche/index.html',
        consultato,
      },
      {
        nome: 'Gazzetta Ufficiale — Legge 10 aprile 2026, n. 49, conversione del decreto-legge 20 febbraio 2026, n. 21 (pubblicata il 18 aprile 2026)',
        url: 'https://www.gazzettaufficiale.it/eli/id/2026/04/18/26G00066/sg',
        consultato,
      },
      {
        nome: 'ARERA — Atlante per il consumatore: il contratto e i servizi',
        url: 'https://www.arera.it/atlante-per-il-consumatore/elettricita/il-contratto',
        consultato,
      },
    ],
  },
  {
    slug: 'spese-detraibili-730',
    sezione: 'tasse',
    titolo: 'Spese detraibili nel 730: limiti e importi',
    descrizione:
      'Spese detraibili nel 730/2026: sanitarie, mutuo, istruzione, sport, trasporti e assicurazioni. Limiti, importi e come controllare la CU. Con esempi in euro e.',
    sommario:
      'Una spesa detraibile non si rimborsa: riduce l’imposta. Per molte voci si detrae il 19% e c’è un tetto da rispettare.',
    minuti: 3,
    verificato: '16 dicembre 2026',
    aCosaServe: [
      'Serve a sapere quali spese riducono l’IRPEF e fino a quale importo.',
      'Serve anche a controllare il Modello 730/2026 prima di accettarlo o inviarlo.',
    ],
    passi: [
      {
        titolo: 'Distingui detrazione e deduzione',
        testo:
          'La detrazione riduce l’imposta già calcolata. La deduzione riduce il reddito su cui si calcola l’imposta. La maggior parte delle spese qui sotto si detrae al 19%.',
      },
      {
        titolo: 'Applica la franchigia e il limite della voce',
        testo:
          'Per le spese sanitarie si parte dalla parte che supera 129,11 €. Per il mutuo prima casa si calcola il 19% su un massimo di 4.000 € di interessi. Per lo sport il tetto è 210 € per figlio di età fra 5 e 18 anni.',
      },
      {
        titolo: 'Controlla le spese nel precompilato',
        testo:
          'Apri il 730 precompilato e confronta le voci con scontrini, fatture e Certificazione Unica. Le spese non presenti vanno aggiunte con il codice corretto e i documenti conservati.',
      },
    ],
    errori: [
      {
        titolo: 'Sommare spese senza limite',
        testo:
          'Ogni voce ha un tetto proprio. Lo sport non si somma alle spese sanitarie e il mutuo ha un massimo di 4.000 € di interessi.',
      },
      {
        titolo: 'Dimenticare la franchigia sanitaria',
        testo:
          'La detrazione del 19% si applica solo sulla parte che supera 129,11 €. Non si calcola sull’intera spesa.',
      },
      {
        titolo: 'Non controllare il reddito complessivo',
        testo:
          'Sopra 75.000 € di reddito complessivo alcune detrazioni hanno un tetto complessivo. Sopra 120.000 € la detrazione si riduce ancora.',
      },
      {
        titolo: 'Conservare solo lo scontrino',
        testo:
          'Alcune spese richiedono documenti con il codice fiscale del familiare e pagamenti tracciabili. Conserva fattura, ricevuta e prova del pagamento.',
      },
    ],
    controllo: [
      'Hai preso la Certificazione Unica e il 730 precompilato.',
      'Per ogni spesa hai trovato il limite e la franchigia.',
      'Hai verificato che la spesa sia intestata a te o a un familiare a carico.',
      'Hai conservato scontrini, fatture e prova del pagamento fino a quando la dichiarazione può essere controllata.',
    ],
    link: [
      {
        href: '/tasse/730-precompilato/',
        testo: 'Il 730 precompilato, senza sorprese',
        perche: 'Per capire cosa controllare prima di accettare il modello.',
      },
      {
        href: '/busta-paga/detrazioni/',
        testo: 'Le detrazioni: quanto valgono davvero',
        perche: 'Per distinguere detrazioni e deduzioni con un esempio.',
      },
      {
        href: '/calcolatori/rata-mutuo/',
        testo: 'Rata e costo del mutuo',
        perche: 'Per vedere gli interessi dell’anno su cui calcolare il 19%.',
      },
      {
        href: '/trucchi/spese-detraibili-dimenticate/',
        testo: 'Spese detraibili che quasi tutti dimenticano',
        perche: 'Per non lasciare fuori le voci che il precompilato non vede.',
      },
      {
        href: '/busta-paga/certificazione-unica/',
        testo: 'Certificazione Unica: come leggerla e usarla',
        perche: 'Per trovare redditi, ritenute e oneri già comunicati.',
      },
      {
        href: '/tasse/agevolazioni-prima-casa/',
        testo: 'Agevolazioni prima casa: requisiti e costi',
        perche: 'Per le imposte ridotte al momento dell’acquisto.',
      },
    ],
    fonti: [
      {
        nome: 'Agenzia delle Entrate — Modello 730/2026, istruzioni (aggiornate al 28 maggio 2026)',
        url: 'https://www.agenziaentrate.gov.it/portale/documents/d/guest/730_-istruzioni_2026',
        consultato,
      },
      {
        nome: 'Agenzia delle Entrate — Interessi passivi per mutui, tutte le agevolazioni della dichiarazione 2026 (aggiornata al 24 giugno 2026)',
        url: 'https://www.agenziaentrate.gov.it/portale/documents/20143/10186910/Interessi_passivi_per_mutui.pdf/b4f0b550-6579-9447-0c71-9db16ed05cc4',
        consultato,
      },
      {
        nome: 'Agenzia delle Entrate — Premi di assicurazione, tutte le agevolazioni della dichiarazione 2026 (aggiornata al 24 giugno 2026)',
        url: 'https://www.agenziaentrate.gov.it/portale/documents/20143/10186910/Premi_di_assicurazione.pdf/2479e407-3f4e-8c51-c7b9-1a3701d60d7f',
        consultato,
      },
      {
        nome: 'Agenzia delle Entrate — Spese per l’istruzione, tutte le agevolazioni della dichiarazione 2026 (aggiornata al 24 giugno 2026)',
        url: 'https://www.agenziaentrate.gov.it/portale/documents/20143/10186910/Spese_istruzione.pdf/651954f7-f35e-762d-fe51-a747467bbdb5',
        consultato,
      },
    ],
  },
  {
    slug: 'conti-e-carte-senza-costi',
    sezione: 'risparmio',
    titolo: 'Conti e carte senza costi: quando sono gratis',
    descrizione:
      'Conto di base gratuito, bollo, carta di debito e carta di credito: quando non paghi nulla, quando conviene e come cambiare conto in 12 giorni.',
    sommario:
      'Un conto senza canone non è sempre gratis, e una carta gratuita può costare cara. La differenza sta nelle condizioni e in come la usi.',
    minuti: 3,
    verificato: '16 dicembre 2026',
    aCosaServe: [
      'Serve a capire quando il conto di base è gratuito e quando paghi solo il bollo.',
      'Serve anche a distinguere carta di debito, carta di credito a saldo e carta revolving.',
    ],
    passi: [
      {
        titolo: 'Controlla se hai diritto al conto di base gratuito',
        testo:
          'Il conto di base è gratuito, e senza imposta di bollo, se l’ISEE è inferiore a 11.600 €. È gratuito per i pensionati con pensione annua lorda fino a 18.000 €, ma in questo caso il bollo di 34,20 € si paga.',
      },
      {
        titolo: 'Somma canone e bollo su dodici mesi',
        testo:
          'Se hai un conto ordinario, prendi il canone annuo e aggiungi il bollo di 34,20 € quando la giacenza media supera 5.000 €. Poi confronta lo stesso totale con un conto di base o un conto leggero.',
      },
      {
        titolo: 'Scegli la carta in base al saldo',
        testo:
          'La carta di debito preleva dal conto. La carta di credito a saldo rimborsa a fine mese l’intero importo, senza interessi se paghi in tempo. La carta revolving rataizza il debito e può avere tassi più alti.',
      },
      {
        titolo: 'Se cambi conto, chiedi la portabilità',
        testo:
          'La banca trasferisce i servizi di pagamento entro 12 giorni lavorativi, gratis. La chiusura del vecchio conto non è automatica: chiedila espressamente. La banca può chiudere il conto senza spese di chiusura.',
      },
    ],
    errori: [
      {
        titolo: 'Guardare solo il canone',
        testo:
          'Un conto a canone zero può costare molto se paghi bonifici, prelievi o operazioni extra. Confronta il totale dell’anno.',
      },
      {
        titolo: 'Dimenticare il bollo',
        testo:
          'Il bollo di 34,20 € si paga se la giacenza media supera 5.000 €. Nel conto di base gratuito per ISEE basso non si paga.',
      },
      {
        titolo: 'Usare la carta revolving come una carta normale',
        testo:
          'Con la rata minima il debito resta a lungo e gli interessi crescono. Guarda il TAEG e la quota capitale di ogni rata.',
      },
      {
        titolo: 'Chiudere il conto senza spostare addebiti',
        testo:
          'Stipendio, bollette e abbonamenti possono restare appesi. Usa la portabilità e controlla che gli addebiti siano passati.',
      },
    ],
    controllo: [
      'Hai controllato se l’ISEE è sotto 11.600 € o se la pensione è sotto 18.000 € lordi.',
      'Hai sommato canone, bollo e operazioni su un anno.',
      'Hai letto il TAEG e le condizioni della carta di credito.',
      'Per il cambio conto, hai chiesto la portabilità e la chiusura del vecchio conto.',
    ],
    link: [
      {
        href: '/risparmio/costi-conto-corrente/',
        testo: 'Quanto costa un conto corrente',
        perche: 'Per trovare tutte le voci di costo nel documento di sintesi.',
      },
      {
        href: '/risparmio/leggere-estratto-conto/',
        testo: 'Leggere l’estratto conto senza sbagliare',
        perche: 'Per controllare canoni, commissioni e addebiti.',
      },
      {
        href: '/risparmio/bonus-sociale/',
        testo: 'Il bonus sociale per luce, gas e acqua',
        perche: 'Per capire come funziona l’ISEE e la soglia di accesso.',
      },
      {
        href: '/trucchi/canone-conto-corrente/',
        testo: 'Canone del conto: cosa è obbligatorio e cosa no',
        perche: 'Per distinguere costi della banca e imposte.',
      },
      {
        href: '/risparmio/errori-nei-contratti/',
        testo: 'Errori nei contratti',
        perche: 'Per leggere condizioni, firma separata e costi accessori.',
      },
    ],
    fonti: [
      {
        nome: 'Banca d’Italia — L’economia per tutti: Il conto di base',
        url: 'https://economiapertutti.bancaditalia.it/aree-tematiche/conto-corrente/il-conto-di-base/index.html',
        consultato,
      },
      {
        nome: 'Banca d’Italia — L’economia per tutti: Il conto di base, a chi è rivolto e quando può essere gratuito (24 settembre 2026)',
        url: 'https://economiapertutti.bancaditalia.it/notizie-e-rubriche/notizie/il-conto-di-base-a-chi-rivolto-e-quando-pu-essere-gratuito',
        consultato,
      },
      {
        nome: 'Banca d’Italia — Il conto corrente in parole semplici (agosto 2026)',
        url: 'https://www.bancaditalia.it/pubblicazioni/guide-bi/guida-conto-corrente/Le_guide_della_Banca_d_Italia_Il_conto_corrente_in_parole_semplici.pdf',
        consultato,
      },
      {
        nome: 'Banca d’Italia — Il credito ai consumatori in parole semplici',
        url: 'https://www.bancaditalia.it/pubblicazioni/guide-bi/guida-credito-consumatori/Le-guide-della-Banca-d-Italia_Il-credito-ai-consumatori-in-parole-semplici.pdF',
        consultato,
      },
      {
        nome: 'Banca d’Italia — L’economia per tutti: Carta di credito',
        url: 'https://economiapertutti.bancaditalia.it/aree-tematiche/pagamenti/carta-di-credito/index.html',
        consultato,
      },
      {
        nome: 'Banca d’Italia — L’economia per tutti: Credito revolving',
        url: 'https://economiapertutti.bancaditalia.it/aree-tematiche/prestiti/credito-revolving/index.html',
        consultato,
      },
    ],
  },
  {
    slug: 'risparmiare-sulla-spesa',
    sezione: 'risparmio',
    titolo: 'Risparmiare sulla spesa con il prezzo unitario',
    descrizione:
      'Come risparmiare sulla spesa leggendo il prezzo unitario, confrontando formati e controllando lo scontrino. Con esempi su pasta, detersivi e offerte.',
    sommario:
      'Due confezioni con lo stesso prodotto non hanno lo stesso prezzo. Il numero che le mette a confronto è il prezzo al chilo o al litro.',
    minuti: 3,
    verificato: '16 dicembre 2026',
    aCosaServe: [
      'Serve a confrontare due prodotti di formati diversi senza farsi ingannare dallo sconto.',
      'Serve anche a capire perché il prezzo dello scaffale e quello della confezione non bastano.',
    ],
    passi: [
      {
        titolo: 'Cerca il prezzo al chilo o al litro',
        testo:
          'Cartello e confezione riportano il prezzo per unità di misura: di solito €/kg per il peso, €/litro per i liquidi. Confronta quel numero, non il prezzo della confezione.',
      },
      {
        titolo: 'Calcola il prezzo unitario quando manca',
        testo:
          'Dividi il prezzo della confezione per la quantità in kg o litri. Una confezione da 500 g costa 1,20 €: 0,50 kg, quindi 1,20 diviso 0,50 fa 2,40 €/kg.',
      },
      {
        titolo: 'Guarda la data e la scorta',
        testo:
          'Un formato grande conviene solo se lo consumi prima della scadenza e se hai spazio. Il risparmio per chilo è inutile se butti metà prodotto.',
      },
      {
        titolo: 'Controlla lo scontrino e il prezzo esposto',
        testo:
          'Alla cassa il prezzo può essere diverso da quello dello scaffale. Conserva lo scontrino e chiedi subito il rimborso della differenza. Verifica anche che gli sconti siano calcolati sul prezzo giusto.',
      },
    ],
    errori: [
      {
        titolo: 'Confrontare il prezzo della confezione',
        testo:
          'Un formato da 1 kg a 2,10 € sembra più caro di uno da 500 g a 1,20 €. Al chilo costa 2,10 € contro 2,40 €: conviene il formato grande.',
      },
      {
        titolo: 'Guardare solo la percentuale di sconto',
        testo:
          'Uno sconto del 30% su un prezzo gonfiato può non essere un affare. Confronta il prezzo unitario con quello di un prodotto simile.',
      },
      {
        titolo: 'Comprare grandi scorte senza consumedo',
        testo:
          'La spesa più cara è quella che si butta. Prendi il formato grande solo se lo usi entro la data di scadenza.',
      },
      {
        titolo: 'Non controllare lo scontrino',
        testo:
          'Sconti, promozioni e prezzo unitario possono essere sbagliati alla cassa. Un controllo di trenta secondi evita di pagare più del dovuto.',
      },
    ],
    controllo: [
      'Hai trovato il prezzo al chilo o al litro sullo scaffale o sulla confezione.',
      'Hai confrontato due formati con lo stesso prezzo unitario.',
      'Hai controllato la data di scadenza e la quantità che consumi davvero.',
      'Hai letto lo scontrino e verificato il prezzo applicato.',
    ],
    link: [
      {
        href: '/trucchi/prezzo-scaffale-e-cassa/',
        testo: 'Prezzo di scaffale diverso dalla cassa',
        perche: 'Per sapere cosa fare quando il prezzo non coincide.',
      },
      {
        href: '/trucchi/sconto-volantino-prezzo-gonfiato/',
        testo: 'Il prezzo “prima” gonfiato nei volantini',
        perche: 'Per controllare se lo sconto è vero.',
      },
      {
        href: '/trucchi/marca-supermercato-stabilimento/',
        testo: 'Marca del supermercato e marca nota',
        perche: 'Per capire chi produce il prodotto a marchio del supermercato.',
      },
      {
        href: '/risparmio/leggere-estratto-conto/',
        testo: 'Leggere l’estratto conto senza sbagliare',
        perche: 'Per vedere dove finiscono i soldi ogni mese.',
      },
      {
        href: '/risparmio/bonus-sociale/',
        testo: 'Il bonus sociale per luce, gas e acqua',
        perche: 'Per controllare se hai diritto a uno sconto in bolletta.',
      },
      {
        href: '/calcolatori/stipendio-netto/',
        testo: 'Stipendio netto dalla RAL',
        perche: 'Per sapere quanto netto entra ogni mese.',
      },
    ],
    fonti: [
      {
        nome: 'ISTAT — Prezzi al consumo, novembre 2026 (comunicato stampa del 16 dicembre 2026)',
        url: 'https://www.istat.it/comunicato-stampa/prezzi-al-consumo-novembre-2026/',
        consultato,
      },
      {
        nome: 'Parlamento italiano — Decreto legislativo 25 febbraio 2000, n. 84, indicazione dei prezzi offerti ai consumatori',
        url: 'https://www.parlamento.it/parlam/leggi/deleghe/00084dl.htm',
        consultato,
      },
      {
        nome: 'Normattiva — Codice del consumo, articolo 14 (obbligo di indicare il prezzo di vendita e il prezzo per unità di misura)',
        url: 'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2005-09-06;206~art14',
        consultato,
      },
    ],
  },
  {
    slug: 'fondo-pensione',
    sezione: 'busta-paga',
    titolo: 'Fondo pensione: contributi e tasse nel 2026',
    descrizione:
      'Fondo pensione nel 2026: contributi deducibili fino a 5.300 €, tassazione dal 15% al 9%, rendimenti al 20% e TFR. Con un esempio concreto. Con esempi in euro e.',
    sommario:
      'Il fondo pensione è un risparmio per la pensione che si può dedurre dal reddito. Nel 2026 il tetto annuo è salito a 5.300 €.',
    minuti: 3,
    verificato: '16 dicembre 2026',
    aCosaServe: [
      'Serve a capire quanto puoi versare e quanto risparmi di imposte.',
      'Serve anche a sapere come vengono tassati rendimenti, TFR e prestazione finale.',
    ],
    passi: [
      {
        titolo: 'Controlla il tetto dei contributi deducibili',
        testo:
          'Dal 2026 puoi dedurre contributi versati al fondo pensione fino a 5.300 € all’anno. Nel limite entrano anche i contributi del datore di lavoro. La quota di TFR versata resta fuori.',
      },
      {
        titolo: 'Scegli quanto versare anche con il datore',
        testo:
          'Se il tuo contratto prevede un contributo aziendale, versare la tua quota può attivare anche quello del datore. Chiedi all’ufficio del personale l’importo e le condizioni.',
      },
      {
        titolo: 'Controlla la busta paga e la Certificazione Unica',
        testo:
          'I contributi deducibili compaiono nella Certificazione Unica e nel 730. Controlla che il fondo abbia ricevuto i versamenti e che il TFR sia destinato come hai scelto.',
      },
      {
        titolo: 'Guarda il costo e il comparto',
        testo:
          'Il fondo investe in un comparto scelto da te, più o meno rischioso. I costi di gestione riducono il capitale finale: confrontali con l’Indice Sintetico dei Costi.',
      },
    ],
    errori: [
      {
        titolo: 'Pensare che il TFR entri nel tetto di 5.300 €',
        testo:
          'Il TFR versato al fondo non si deduce e non consuma il tetto dei 5.300 €. Viene tassato quando ricevi la prestazione.',
      },
      {
        titolo: 'Dimenticare i contributi del datore di lavoro',
        testo:
          'Il tetto di 5.300 € comprende anche i contributi versati dal datore. Se il datore versa molto, la tua parte deducibile disponibile si riduce.',
      },
      {
        titolo: 'Scegliere solo in base al rendimento passato',
        testo:
          'I rendimenti passati non garantiscono quelli futuri. Guarda costi, rischio del comparto e orizzonte fino alla pensione.',
      },
      {
        titolo: 'Non controllare l’estratto conto del fondo',
        testo:
          'Versamenti mancanti o TFR non accreditato si scoprono controllando almeno una volta all’anno l’estratto della posizione.',
      },
    ],
    controllo: [
      'Conosci il tetto di 5.300 € e la tua quota annua di contributi.',
      'Hai verificato se il contratto prevede un contributo del datore di lavoro.',
      'Hai controllato sulla Certificazione Unica i contributi versati.',
      'Hai letto i costi e il comparto del fondo sul documento annuale.',
    ],
    link: [
      {
        href: '/busta-paga/tfr/',
        testo: 'Il TFR: quanto maturi e dove finisce',
        perche: 'Per capire la quota di TFR che puoi destinare al fondo.',
      },
      {
        href: '/tasse/come-si-calcola-irpef/',
        testo: 'Come si calcola l’IRPEF a scaglioni',
        perche: 'Per capire quanto vale la deduzione sulla tua imposta.',
      },
      {
        href: '/busta-paga/detrazioni/',
        testo: 'Le detrazioni: quanto valgono davvero',
        perche: 'Per distinguere deduzioni e detrazioni.',
      },
      {
        href: '/calcolatori/stipendio-netto/',
        testo: 'Stipendio netto dalla RAL',
        perche: 'Per vedere quanto netto arriva ogni mese.',
      },
      {
        href: '/busta-paga/certificazione-unica/',
        testo: 'Certificazione Unica: come leggerla e usarla',
        perche: 'Per trovare i contributi versati nel documento del datore.',
      },
    ],
    fonti: [
      {
        nome: 'Gazzetta Ufficiale — Legge 30 dicembre 2025, n. 199, articolo 1, comma 201 (limite di deducibilità a 5.300 € dal 2026)',
        url: 'https://www.gazzettaufficiale.it/atto/serie_generale/caricaArticolo?art.codiceRedazionale=25G00212&art.dataPubblicazioneGazzetta=2025-12-30&art.flagTipoArticolo=0&art.idArticolo=1&art.idGruppo=1&art.idSottoArticolo=1&art.idSottoArticolo1=10&art.progressivo=3&art.versione=1',
        consultato,
      },
      {
        nome: 'Ministero del Lavoro — Portale previdenza complementare: FAQ (contributi, TFR, tassazione, nuove prestazioni)',
        url: 'https://lavoro.gov.it/previdenza-complementare/glossario-e-faq/faq',
        consultato,
      },
      {
        nome: 'Ministero del Lavoro — Portale previdenza complementare: Come funziona e quanto costa?',
        url: 'https://lavoro.gov.it/previdenza-complementare/educazione-previdenziale/come-funziona-e-quanto-costa',
        consultato,
      },
    ],
  },
  {
    slug: 'errori-nei-contratti',
    sezione: 'risparmio',
    titolo: 'Errori nei contratti: clausole e costi nascosti',
    descrizione:
      'Come leggere un contratto prima di firmare: clausole vessatorie, firma separata, costi nascosti, recesso di 14 giorni e cosa fare se il testo non torna.',
    sommario:
      'Un contratto si firma in due minuti e si subisce per anni. Prima di firmare, cerca tre cose: prezzo totale, durata e clausole che cambiano le regole.',
    minuti: 3,
    verificato: '16 dicembre 2026',
    aCosaServe: [
      'Serve a riconoscere clausole sbilanciate e costi che non compaiono nel prezzo pubblicizzato.',
      'Serve anche a sapere quando puoi recedere e cosa fare se il contratto contiene una clausola nulla.',
    ],
    passi: [
      {
        titolo: 'Somma il prezzo vero',
        testo:
          'Prendi canone, quota di attivazione, spese di istruttoria, assicurazioni e interessi. Se il contratto è un finanziamento, guarda il TAEG, che comprende tutti i costi. Il TAN indica solo il tasso nominale.',
      },
      {
        titolo: 'Cerca le clausole che spostano il rischio su di te',
        testo:
          'Clausole che permettono al professionista di modificare il contratto o di recedere da solo, o che limitano la sua responsabilità, sono presunte vessatorie. Quelle della lista nera sono nulle anche se firmate.',
      },
      {
        titolo: 'Controlla la firma separata',
        testo:
          'Le clausole onerose, come quelle che limitano la responsabilità o permettono di recedere, vanno approvate per iscritto con una firma apposita. Una firma unica in fondo al contratto non basta.',
      },
      {
        titolo: 'Verifica il recesso e i tempi',
        testo:
          'Per i contratti a distanza o conclusi fuori dai negozi hai di norma 14 giorni per recedere. Il termine sale a 30 giorni per visite non richieste a casa o escursioni organizzate.',
      },
      {
        titolo: 'Se la clausola è nulla, chiedi la correzione',
        testo:
          'La nullità di una clausola vessatoria è parziale: colpisce la clausola, non tutto il contratto. Puoi chiedere al professionista di eliminarla o rivolgerti a un’associazione dei consumatori.',
      },
    ],
    errori: [
      {
        titolo: 'Firmare senza leggere le clausole piccole',
        testo:
          'Le clausole su rinnovo, penali e modifiche unilaterali sono quelle che costano di più. Leggile prima della firma, non dopo.',
      },
      {
        titolo: 'Credere che il prezzo pubblicizzato sia il totale',
        testo:
          'Canone, attivazione, assicurazione e interessi si aggiungono. Per un finanziamento il numero da confrontare è il TAEG.',
      },
      {
        titolo: 'Pensare che la firma in fondo valga per tutto',
        testo:
          'Per le clausole onerose serve una specifica approvazione scritta. Senza quella firma, la clausola può non essere opponibile.',
      },
      {
        titolo: 'Aspettare troppo per recedere',
        testo:
          'Il diritto di ripensamento ha termini stretti, di norma 14 o 30 giorni. Se scadono, restano le altre tutele, ma il recesso semplice non c’è più.',
      },
    ],
    controllo: [
      'Hai letto prezzo totale, durata, rinnovo e penali.',
      'Hai cercato modifiche unilaterali, limiti di responsabilità e foro competente.',
      'Hai verificato che le clausole onerose abbiano una firma separata.',
      'Hai segnato la scadenza per l’eventuale recesso e conservi una copia del contratto.',
    ],
    link: [
      {
        href: '/risparmio/truffe-e-costi-nascosti/',
        testo: 'Truffe e costi nascosti',
        perche: 'Per riconoscere offerte telefoniche e attivazioni non richieste.',
      },
      {
        href: '/bollette/disdetta-recesso-luce-gas/',
        testo: 'Disdire luce e gas: recesso e chiusura',
        perche: 'Per applicare le regole del recesso a luce e gas.',
      },
      {
        href: '/risparmio/costi-conto-corrente/',
        testo: 'Quanto costa un conto corrente',
        perche: 'Per leggere il documento di sintesi del conto.',
      },
      {
        href: '/bollette/cambiare-fornitore/',
        testo: 'Cambiare fornitore di luce e gas',
        perche: 'Per sapere come funziona il passaggio a un nuovo contratto.',
      },
      {
        href: '/calcolatori/rata-mutuo/',
        testo: 'Rata e costo del mutuo',
        perche: 'Per confrontare rata e interessi di un finanziamento.',
      },
      {
        href: '/trucchi/canone-conto-corrente/',
        testo: 'Canone del conto: cosa è obbligatorio e cosa no',
        perche: 'Per distinguere i costi della banca dalle imposte.',
      },
    ],
    fonti: [
      {
        nome: 'MIMIT — Clausole vessatorie nei contratti tra professionista e consumatore. Domande frequenti (ultima modifica 13 novembre 2023)',
        url: 'https://www.mimit.gov.it/it/assistenza/domande-frequenti/le-clausole-vessatorie-nei-contratti-tra-professionista-e-consumatore-domande-frequenti-faq',
        consultato,
      },
      {
        nome: 'MIMIT — Diritto di recesso. Domande frequenti (ultima modifica 11 dicembre 2026)',
        url: 'https://www.mimit.gov.it/it/assistenza/domande-frequenti/diritto-di-recesso-domande-frequenti-faq',
        consultato,
      },
      {
        nome: 'Normattiva — Codice civile, articolo 1341 (condizioni generali di contratto e approvazione specifica delle clausole onerose)',
        url: 'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:codice.civile:1942-03-16;262~art1341',
        consultato,
      },
      {
        nome: 'Banca d’Italia — Il credito ai consumatori in parole semplici (TAN, TAEG e carta revolving)',
        url: 'https://www.bancaditalia.it/pubblicazioni/guide-bi/guida-credito-consumatori/Le-guide-della-Banca-d-Italia_Il-credito-ai-consumatori-in-parole-semplici.pdF',
        consultato,
      },
    ],
  },
  {
    slug: 'agevolazioni-prima-casa',
    sezione: 'tasse',
    titolo: 'Agevolazioni prima casa: requisiti e costi 2026',
    descrizione:
      'Acquisto prima casa nel 2026: imposte ridotte, requisiti, pertinenze, under 36 e cosa controllare. Con esempi di costo e fonti ufficiali. Con esempi in euro e.',
    sommario:
      'Con i requisiti prima casa, l’imposta di registro scende dal 9% al 2%. Ma serve la residenza nel comune giusto e non devi avere altre case con gli stessi benefici.',
    minuti: 3,
    verificato: '16 dicembre 2026',
    aCosaServe: [
      'Serve a calcolare le imposte dell’acquisto e a capire se hai i requisiti.',
      'Serve anche a distinguere le agevolazioni ordinarie dal bonus under 36, che non risulta attivo per gli atti del 2026.',
    ],
    passi: [
      {
        titolo: 'Verifica i requisiti sulla casa e sul comune',
        testo:
          'La casa deve essere nel comune in cui hai la residenza o dove la trasferirai entro 18 mesi dall’acquisto. Va bene anche il comune in cui lavori. Non devi possedere un’altra casa nello stesso comune, né un’altra casa comprata con gli stessi benefici.',
      },
      {
        titolo: 'Controlla la categoria catastale e le pertinenze',
        testo:
          'Sono ammesse le categorie da A/2 ad A/7, A/11, F/2 e F/3. Le pertinenze ammesse sono C/2, C/6 e C/7, una per categoria. Sono escluse le abitazioni A/1, A/8 e A/9.',
      },
      {
        titolo: 'Calcola le imposte agevolate',
        testo:
          'Se compri da un privato, paghi il 2% di imposta di registro sul valore catastale, più 50 € di ipotecaria e 50 € di catastale. Se compri da un’impresa con IVA, paghi il 4% di IVA e 200 € per ciascuna delle tre imposte fisse.',
      },
      {
        titolo: 'Ricorda la vendita della casa precedente',
        testo:
          'Se possiedi un’altra casa comprata con gli stessi benefici, la devi vendere entro 2 anni dal nuovo acquisto. Per una casa acquistata senza agevolazioni nello stesso comune, invece, devi prima venderla.',
      },
      {
        titolo: 'Controlla il bonus under 36 prima di contarci',
        testo:
          'Le agevolazioni fiscali under 36 valevano per gli atti fino al 31 dicembre 2023, o fino al 31 dicembre 2024 se il preliminare era registrato entro il 2023. Secondo le pagine dell’Agenzia aggiornate, per gli atti del 2026 non risultano attive: verifica eventuali nuove norme.',
      },
    ],
    errori: [
      {
        titolo: 'Calcolare l’imposta sul prezzo invece che sul valore catastale',
        testo:
          'Tra privati l’imposta di registro si calcola sul valore catastale dell’immobile. Il prezzo di vendita serve per altri controlli e per il mutuo.',
      },
      {
        titolo: 'Dimenticare le imposte fisse',
        testo:
          'Oltre al 2% o al 4% si pagano 50 € o 200 € per ciascuna imposta fissa. Non dimenticarle nel totale.',
      },
      {
        titolo: 'Non trasferire la residenza entro 18 mesi',
        testo:
          'Se la casa è in un altro comune, devi trasferire la residenza entro 18 mesi. Se non lo fai, perdi le agevolazioni e l’Agenzia può recuperare le imposte.',
      },
      {
        titolo: 'Contare sul bonus under 36 senza verificare',
        testo:
          'Le pagine ufficiali aggiornate indicano quel bonus chiuso agli atti del 2026. Non inserirlo nel calcolo senza una nuova norma o una conferma dell’Agenzia.',
      },
    ],
    controllo: [
      'Hai verificato residenza o luogo di lavoro e i 18 mesi per il trasferimento.',
      'Hai controllato la categoria catastale e le pertinenze.',
      'Hai letto se possiedi un’altra casa comprata con gli stessi benefici.',
      'Hai chiesto al notaio il calcolo delle imposte e l’elenco dei documenti.',
    ],
    link: [
      {
        href: '/calcolatori/rata-mutuo/',
        testo: 'Rata e costo del mutuo',
        perche: 'Per vedere rata e interessi del mutuo prima casa.',
      },
      {
        href: '/tasse/730-precompilato/',
        testo: 'Il 730 precompilato, senza sorprese',
        perche: 'Per capire come usare gli interessi del mutuo nella dichiarazione.',
      },
      {
        href: '/busta-paga/detrazioni/',
        testo: 'Le detrazioni: quanto valgono davvero',
        perche: 'Per capire come la detrazione riduce l’imposta.',
      },
      {
        href: '/trucchi/interessi-mutuo-detrazione/',
        testo: 'Il 19% degli interessi del mutuo',
        perche: 'Per i limiti della detrazione sugli interessi.',
      },
      {
        href: '/tasse/spese-detraibili-730/',
        testo: 'Spese detraibili nel 730: limiti e importi',
        perche: 'Per vedere il tetto di 4.000 € degli interessi sul mutuo.',
      },
    ],
    fonti: [
      {
        nome: 'Agenzia delle Entrate — Agevolazione acquisto prima casa: Che cos’è (aggiornata al 29 maggio 2026)',
        url: 'https://www.agenziaentrate.gov.it/portale/schede/agevolazioni/scheda-acquisto-prima-casa/infogen-agevolazioni-acquisto-prima-casa-cittadini',
        consultato,
      },
      {
        nome: 'Agenzia delle Entrate — Acquisto prima casa: A chi interessa (aggiornata al 29 maggio 2026)',
        url: 'https://www.agenziaentrate.gov.it/portale/schede/agevolazioni/scheda-acquisto-prima-casa/acquisto-prima-casa-a-chi-interessa-cittadini',
        consultato,
      },
      {
        nome: 'Agenzia delle Entrate — Acquisto prima casa: Immobili ammessi all’agevolazione',
        url: 'https://www.agenziaentrate.gov.it/portale/schede/agevolazioni/scheda-acquisto-prima-casa/acquisto-prima-casa-immobili-ammessi-cittadini',
        consultato,
      },
      {
        nome: 'Agenzia delle Entrate — Le agevolazioni prima casa under 36',
        url: 'https://www.agenziaentrate.gov.it/portale/le-agevolazioni-prima-casa-under-36',
        consultato,
      },
      {
        nome: 'Agenzia delle Entrate — L’acquisto con i benefici “prima casa”',
        url: 'https://www.agenziaentrate.gov.it/portale/l-acquisto-con-i-benefici-prima-casa',
        consultato,
      },
      {
        nome: 'Agenzia delle Entrate — L’acquisto della casa: le imposte e le agevolazioni fiscali (ottobre 2025)',
        url: 'https://www.agenziaentrate.gov.it/portale/l-acquisto-della-casa-le-imposte-e-le-agevolazioni-fiscali',
        consultato,
      },
    ],
  },
  {
    slug: 'certificazione-unica',
    sezione: 'busta-paga',
    titolo: 'Certificazione Unica: come leggerla e usarla',
    descrizione:
      'Certificazione Unica 2026: cosa contiene, come leggere redditi, ritenute e detrazioni, a cosa serve per il 730 e come correggere i dati sbagliati.',
    sommario:
      'La Certificazione Unica è il riepilogo di quello che il datore ha pagato e trattenuto. Serve per controllare la busta paga e per compilare il 730.',
    minuti: 3,
    verificato: '16 dicembre 2026',
    aCosaServe: [
      'Serve a capire se i redditi e le ritenute scritti nella CU coincidono con la busta paga.',
      'Serve anche a compilare il 730 e a controllare il conguaglio IRPEF.',
    ],
    passi: [
      {
        titolo: 'Trova la CU dell’anno giusto',
        testo:
          'La Certificazione Unica 2026 si riferisce ai redditi del 2025. La ricevi dal sostituto d’imposta, per esempio il datore di lavoro o l’ente pensionistico. Il termine di consegna era il 16 marzo 2026.',
      },
      {
        titolo: 'Leggi reddito, contributi e ritenute',
        testo:
          'Nella sezione del lavoro dipendente trovi il reddito, i contributi e le ritenute IRPEF. Nella parte degli oneri detraibili trovi le spese che il sostituto ha comunicato all’Agenzia.',
      },
      {
        titolo: 'Confronta la CU con la busta paga',
        testo:
          'Controlla che il reddito e le ritenute corrispondano alla somma dei cedolini. Se i numeri non tornano, chiedi il dettaglio all’ufficio del personale prima di presentare il 730.',
      },
      {
        titolo: 'Usa la CU per il 730 precompilato',
        testo:
          'I dati della CU alimentano il 730 precompilato. Se hai più Certificazioni Uniche, controlla che siano tutte presenti e che il sostituto indicato per il rimborso sia quello giusto.',
      },
      {
        titolo: 'Chiedi la correzione se c’è un errore',
        testo:
          'Se trovi un reddito o una ritenuta sbagliata, chiedi al sostituto d’imposta la correzione per iscritto. Conserva la richiesta e la nuova Certificazione Unica.',
      },
    ],
    errori: [
      {
        titolo: 'Confondere CU sintetica e ordinaria',
        testo:
          'La CU sintetica contiene solo i dati che servono per la dichiarazione. L’ordinaria contiene tutti i punti ed è quella inviata all’Agenzia.',
      },
      {
        titolo: 'Usare la CU dell’anno precedente',
        testo:
          'La CU 2026 riguarda i redditi del 2025. Per il 730/2026 serve quella, non quella ricevuta l’anno prima.',
      },
      {
        titolo: 'Non controllare le spese detraibili',
        testo:
          'La CU riporta le spese che il sostituto ha comunicato. Se manca qualcosa, puoi aggiungerlo nel 730 solo con documenti e codici corretti.',
      },
      {
        titolo: 'Dimenticare i redditi da più datori',
        testo:
          'Con più contratti nell’anno puoi avere più Certificazioni Uniche. Ogni datore ha tassato solo la sua parte: il conguaglio può cambiare.',
      },
    ],
    controllo: [
      'Hai la CU 2026 relativa ai redditi del 2025.',
      'Hai trovato reddito, contributi e ritenute IRPEF.',
      'Hai confrontato i numeri con la somma dei cedolini o della busta paga.',
      'Hai verificato le spese detraibili e il sostituto indicato per il rimborso.',
    ],
    link: [
      {
        href: '/busta-paga/come-leggerla/',
        testo: 'Come leggere la busta paga',
        perche: 'Per confrontare il cedolino con la CU.',
      },
      {
        href: '/busta-paga/conguaglio-irpef/',
        testo: 'Conguaglio IRPEF: perché cambia il netto',
        perche: 'Per capire perché la CU cambia il conto di fine anno.',
      },
      {
        href: '/tasse/730-precompilato/',
        testo: 'Il 730 precompilato, senza sorprese',
        perche: 'Per vedere dove finiscono i dati della CU.',
      },
      {
        href: '/tasse/chi-deve-dichiarare/',
        testo: 'Chi deve presentare la dichiarazione dei redditi',
        perche: 'Per capire quando la CU obbliga o esonera dalla dichiarazione.',
      },
      {
        href: '/tasse/spese-detraibili-730/',
        testo: 'Spese detraibili nel 730: limiti e importi',
        perche: 'Per controllare le spese già presenti nella CU.',
      },
    ],
    fonti: [
      {
        nome: 'Agenzia delle Entrate — Certificazione Unica 2026: modello e istruzioni (aggiornato al 24 febbraio 2026)',
        url: 'https://www.agenziaentrate.gov.it/portale/certificazione-unica-2026/modello-e-istruzioni',
        consultato,
      },
      {
        nome: 'Agenzia delle Entrate — Certificazione Unica 2026, istruzioni per la compilazione (aggiornate al 24 febbraio 2026)',
        url: 'https://www.agenziaentrate.gov.it/portale/documents/20143/9602395/CU_istr_2026_agg+24+02.pdf/4184818b-05a3-acce-5956-70811c7d2233',
        consultato,
      },
      {
        nome: 'Agenzia delle Entrate — Certificazione Unica 2026: Che cos’è',
        url: 'https://www.agenziaentrate.gov.it/portale/certificazione-unica-2026/che-cos-',
        consultato,
      },
    ],
  },
  {
    slug: 'estratto-conto-contributivo-inps',
    sezione: 'busta-paga',
    titolo: 'Estratto conto INPS: controllare i contributi',
    descrizione:
      'Come consultare l’estratto conto contributivo INPS, cosa contiene, come segnalare periodi mancanti o errori e perché serve prima della pensione.',
    sommario:
      'L’estratto conto contributivo elenca i contributi accreditati. Controllarlo prima della pensione serve a correggere periodi mancanti o errori.',
    minuti: 3,
    verificato: '16 dicembre 2026',
    aCosaServe: [
      'Serve a verificare che ogni periodo di lavoro sia registrato con il datore e i contributi giusti.',
      'Serve anche a chiedere la rettifica prima che un errore riduca la futura pensione.',
    ],
    passi: [
      {
        titolo: 'Accedi all’estratto conto contributivo',
        testo:
          'Puoi consultarlo online sul sito INPS con le credenziali digitali. In alternativa puoi chiedere aiuto a patronati e intermediari dell’Istituto o al contact center.',
      },
      {
        titolo: 'Leggi periodo, tipo di contributi e datore',
        testo:
          'Per ogni riga controlla il periodo di riferimento, il tipo di contributi, i giorni, le settimane o i mesi accreditati, la retribuzione e il datore di lavoro.',
      },
      {
        titolo: 'Confronta con buste paga e Certificazione Unica',
        testo:
          'Confronta i periodi con i contratti e i cedolini. I contributi da lavoro dipendente sono quelli del datore; il reddito sulla Certificazione Unica ti aiuta a capire se l’importo è plausibile.',
      },
      {
        titolo: 'Segnala periodi mancanti o errori',
        testo:
          'Se trovi un periodo mancante o un’anomalia, usa il servizio di segnalazione contributiva: consulti la posizione, invii la richiesta all’INPS e segui lo stato della lavorazione.',
      },
      {
        titolo: 'Ricorda il valore dell’estratto conto',
        testo:
          'L’estratto conto online serve per il controllo. Chi è vicino alla pensione può chiedere l’Estratto conto certificativo, che attesta la posizione con valore legale.',
      },
    ],
    errori: [
      {
        titolo: 'Non controllare i periodi più vecchi',
        testo:
          'Un periodo mancante di dieci anni fa è difficile da dimostrare. Controlla l’estratto conto ogni pochi anni, non a ridosso della pensione.',
      },
      {
        titolo: 'Scambiare il reddito per i contributi',
        testo:
          'La retribuzione è la base di calcolo; i contributi sono le somme accantonate. Controlla che entrambe siano presenti e coerenti.',
      },
      {
        titolo: 'Fare una segnalazione senza documenti',
        testo:
          'La richiesta va accompagnata da contratti, buste paga e Certificazione Unica. Senza documenti, l’INPS non può verificare il periodo.',
      },
      {
        titolo: 'Aspettare senza seguire la lavorazione',
        testo:
          'Dopo la segnalazione controlla lo stato della pratica. Il termine ordinario per il provvedimento è di 30 giorni, salvo termini diversi previsti dalla legge.',
      },
    ],
    controllo: [
      'Hai accesso all’estratto conto contributivo online.',
      'Hai controllato periodo, tipo di contributi, retribuzione e datore.',
      'Hai confrontato i dati con buste paga e Certificazione Unica.',
      'Hai conservato domanda, allegati e ricevuta della segnalazione.',
    ],
    link: [
      {
        href: '/busta-paga/come-leggerla/',
        testo: 'Come leggere la busta paga',
        perche: 'Per trovare i contributi e il periodo nei cedolini.',
      },
      {
        href: '/busta-paga/stipendio-giusto-checklist/',
        testo: 'Lo stipendio è giusto? La checklist',
        perche: 'Per controllare le voci del cedolino prima di confrontarle con l’INPS.',
      },
      {
        href: '/busta-paga/tfr/',
        testo: 'Il TFR: quanto maturi e dove finisce',
        perche: 'Per capire un’altra voce che matura durante il lavoro.',
      },
      {
        href: '/busta-paga/conguaglio-irpef/',
        testo: 'Conguaglio IRPEF: perché cambia il netto',
        perche: 'Per confrontare le ritenute con la Certificazione Unica.',
      },
      {
        href: '/busta-paga/fondo-pensione/',
        testo: 'Fondo pensione: contributi e tasse nel 2026',
        perche: 'Per capire contributi e TFR versati al fondo.',
      },
    ],
    fonti: [
      {
        nome: 'INPS — Consultazione Estratto conto contributivo/previdenziale (ultimo aggiornamento 4 giugno 2025)',
        url: 'https://www.inps.it/it/it/dettaglio-scheda.it.schede-servizio-strumento.schede-servizi.consultazione-estratto-conto-contributivo-previdenziale-50119.consultazione-estratto-conto-contributivo-previdenziale.html',
        consultato,
      },
      {
        nome: 'INPS — Richiedere la rettifica del proprio estratto conto contributivo (segnalazione contributiva) (ultimo aggiornamento 2 novembre 2026)',
        url: 'https://www.inps.it/it/it/dettaglio-scheda.it.schede-servizio-strumento.schede-servizi.richiedere-la-rettifica-del-proprio-estratto-conto-contributivo-segnalazione-contributiva--50582.richiedere-la-rettifica-del-proprio-estratto-conto-contributivo-segnalazione-contributiva-.html',
        consultato,
      },
      {
        nome: 'INPS — Estratto Conto Certificativo (ECOCERT)',
        url: 'https://www.inps.it/it/it/dettaglio-scheda.it.schede-servizio-strumento.schede-servizi.55775.estratto-conto-certificativo-ecocert-ed-ecomar-.html',
        consultato,
      },
    ],
  },
];
