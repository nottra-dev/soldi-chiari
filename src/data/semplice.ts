export type TestoSemplice = {
  sommario: string;
  esempio: string;
};

export const sempliciGuide: Record<string, TestoSemplice> = {
  'come-leggere-bolletta-luce': {
    sommario: 'In una bolletta della luce trovi sempre cinque dati. Se li cerchi in ordine, capisci perché paghi quella cifra.',
    esempio:
      'Il contatore va da 10.500 a 10.750. Hai usato 250 kWh. A 0,15 € per kWh l’energia costa 37,50 €. Con l’IVA (l’imposta sul valore aggiunto) al 10% sono 41,25 €. La bolletta vera aggiunge trasporto e imposte.',
  },
  'come-leggere-bolletta-gas': {
    sommario: 'Il gas si legge in metri cubi, ma in bolletta diventa energia. Ecco i numeri da controllare.',
    esempio:
      'Usi 100 Smc di gas. Diventano circa 1.050 kWh. Con il gas a 0,50 € per Smc, la materia prima costa 50 €. Poi si aggiungono quote fisse, trasporto e imposte.',
  },
  'costo-al-kwh': {
    sommario: 'Il prezzo scritto nell’offerta non è il costo finale. Per saperlo, dividi il totale della bolletta per i kWh usati.',
    esempio:
      'La bolletta è di 90 € e hai usato 300 kWh. 90 diviso 300 fa 0,30 €. Ogni kWh ti è costato 0,30 €, comprese tutte le voci.',
  },
  'bolletta-stimata-o-effettiva': {
    sommario: 'Se manca la lettura, il fornitore stima i consumi. Il conguaglio corregge il conto dopo.',
    esempio:
      'Il fornitore stima 300 kWh, ma il contatore segna 220 kWh. La stima è 80 kWh troppo alta: circa 13 € in più con l’IVA (l’imposta sul valore aggiunto). Il conguaglio restituisce la differenza.',
  },
  'cambiare-fornitore': {
    sommario: 'Cambiare fornitore di luce o gas non cambia il contatore. Cambia solo chi ti manda la bolletta e a che prezzo.',
    esempio:
      'Hai una bolletta da 90 € con il vecchio fornitore. Ne trovi una da 80 € con il nuovo. Il POD resta lo stesso e la luce non si interrompe.',
  },
  'bolletta-troppo-alta': {
    sommario: 'Prima di chiamare il fornitore, controlla i consumi, la lettura e le voci extra. Spesso la risposta è già in bolletta.',
    esempio:
      'La bolletta è di 90 € e segna 300 kWh (chilowattora). Nello stesso mese dell’anno scorso ne avevi usati 220. La differenza è di 80 kWh, circa 13 € in più.',
  },
  'mercato-libero-e-tutelato': {
    sommario: 'Nel mercato libero scegli tu il fornitore. Se non scegli, puoi finire in un servizio temporaneo con una data di scadenza.',
    esempio:
      'Non hai mai scelto un’offerta. Il fornitore ti scrive che il servizio a tutele graduali finirà. Da quel giorno devi avere un’offerta del mercato libero.',
  },
  'come-leggerla': {
    sommario: 'La busta paga si legge dal basso: prima il netto, poi le trattenute, poi le voci che le hanno create.',
    esempio:
      'Sul contratto hai 1.500 € lordi. In busta paga trovi 300 € di trattenute e 1.200 € di netto. Se il netto è molto diverso, controlla le voci una per una.',
  },
  'voci-della-busta-paga': {
    sommario: 'Ogni riga della busta paga ha un nome. Se lo capisci, il numero finale non è più un mistero.',
    esempio:
      'Lordo 1.500 €. Contributi 138 €. IRPEF (l’imposta sul reddito) 90 €. Altre trattenute 72 €. Netto: 1.200 €. Ogni voce spiega una parte dei 300 € che mancano.',
  },
  'conguaglio-irpef': {
    sommario: 'Durante l’anno il datore trattiene una stima di imposta. A fine anno fa il conto vero e corregge la differenza.',
    esempio:
      'Hai pagato 100 € al mese, cioè 1.200 €. L’imposta vera è 1.100 €. In busta paga arriva un rimborso di 100 €. Se l’imposta vera fosse 1.300 €, pagheresti 100 € in più.',
  },
  detrazioni: {
    sommario: 'Una detrazione riduce le tasse che devi, non lo stipendio. Serve solo se hai abbastanza imposta da pagare.',
    esempio:
      'Paghi 1.000 € per la scuola di tuo figlio. La detrazione è del 19%: 190 € in meno di tasse. Se la tua IRPEF è zero, non recuperi nulla.',
  },
  tfr: {
    sommario: 'Il TFR sono soldi messi da parte dal datore di lavoro. Li vedi alla fine del rapporto di lavoro.',
    esempio:
      'Con 1.500 € di stipendio lordo metti da parte circa 110 € di TFR al mese. Dopo 5 anni sono circa 6.600 €, più gli interessi.',
  },
  'stipendio-giusto-checklist': {
    sommario: 'Per capire se lo stipendio è giusto non serve un commercialista. Servono cinque controlli fatti sempre allo stesso modo.',
    esempio:
      'Il contratto dice 1.500 € lordi. La busta paga dice 1.380 € lordi. Manca una voce da 120 €: controlla le ore, le trattenute e la voce “competenze”.',
  },
  'come-si-calcola-irpef': {
    sommario: 'L’IRPEF non ha una sola aliquota. Il reddito si divide in tre pezzi e ogni pezzo paga una percentuale diversa.',
    esempio:
      'Con 30.000 € di reddito: i primi 28.000 € pagano il 23%, cioè 6.440 €. Gli ultimi 2.000 € pagano il 33%, cioè 660 €. IRPEF lorda: 7.100 €.',
  },
  addizionali: {
    sommario: 'Oltre all’IRPEF ci sono l’addizionale regionale e quella comunale. Ogni regione e ogni comune decide le sue aliquote.',
    esempio:
      'Reddito imponibile 25.000 €. Addizionale regionale all’1,23%: 307,50 €. Addizionale comunale allo 0,8%: 200 €. In tutto circa 508 € l’anno.',
  },
  'chi-deve-dichiarare': {
    sommario: 'Con un solo datore di lavoro e nessun altro reddito spesso non devi dichiarare. Con due redditi il dovere può esserci.',
    esempio:
      'Lavori tutto l’anno con un solo datore e non hai altri redditi: di solito basta la busta paga. Se aggiungi un secondo lavoro da 2.000 €, controlla se devi fare il 730.',
  },
  '730-precompilato': {
    sommario: 'Aggiornato per il 2027. L’Agenzia delle Entrate prepara la dichiarazione con i dati che ha già. Tu devi controllare e aggiungere ciò che manca.',
    esempio:
      'Nella precompilata ci sono le spese del medico, ma manca la scuola da 1.000 €. Aggiungi la spesa e la detrazione del 19% ti fa recuperare 190 €.',
  },
  'ridurre-bolletta-luce': {
    sommario: 'Una parte della bolletta non dipende da te. L’altra dipende da tre o quattro abitudini che puoi cambiare.',
    esempio:
      'Usi 3.000 kWh all’anno. Se ne risparmi il 10%, sono 300 kWh in meno. A 0,15 € per kWh sono 45 €, cioè 49,50 € con l’IVA.',
  },
  'consumi-elettrodomestici': {
    sommario: 'I watt non sono il consumo. Il consumo è la potenza moltiplicata per il tempo, e si paga in kWh.',
    esempio:
      'Un forno da 2.000 W acceso 1 ora al giorno, per 30 giorni, usa 60 kWh. A 0,15 € per kWh costa 9 € al mese.',
  },
  'bonus-sociale': {
    sommario: 'Non si chiede con un modulo. Serve un ISEE valido e una fornitura intestata a una persona del tuo nucleo.',
    esempio:
      'Hai un ISEE di 9.000 € e la bolletta della luce è intestata a te. Se sei sotto la soglia, lo sconto compare in bolletta senza domanda.',
  },
  'costi-conto-corrente': {
    sommario: 'Un conto costa poco solo se conosci il prezzo di ogni operazione. Il canone è solo una parte della spesa.',
    esempio:
      'Canone 6 € al mese: 72 € all’anno. Più 20 bonifici a 1 €: 20 €. Totale 92 €. Un conto “gratis” con prelievi a 2 € può costare di più.',
  },
  'leggere-estratto-conto': {
    sommario: 'Due saldi, due date e tante righe. Se segui l’ordine delle colonne, l’estratto conto si legge in due minuti.',
    esempio:
      'Saldo di partenza 1.000 €. Entra lo stipendio di 1.200 €, escono 900 € di spese. Il saldo finale è 1.300 €. Se non torna, cerca la riga che manca.',
  },
  'disdetta-recesso-luce-gas': {
    sommario: 'Cambiare fornitore e chiudere la fornitura sono cose diverse. Per chiudere serve una comunicazione scritta.',
    esempio:
      'Lasci la casa e vuoi chiudere la luce. Scrivi al fornitore con il POD, la lettura del contatore e la data di uscita. Conserva la conferma e l’ultima bolletta.',
  },
  'truffe-e-costi-nascosti': {
    sommario: 'Una truffa non chiede sempre soldi. A volte chiede solo un “sì” al telefono e poi arriva un contratto non voluto.',
    esempio:
      'Al telefono ti offrono uno sconto del 30%. In bolletta scopri un canone di 8 € al mese, cioè 96 € all’anno. Lo sconto vero si misura sulla spesa annua.',
  },
  'spese-detraibili-730': {
    sommario: 'Una spesa detraibile non è un rimborso: riduce le tasse. Per molte voci è il 19% con un tetto massimo.',
    esempio:
      'L’abbonamento del bus costa 300 €. La detrazione vale solo su 250 €: 19% di 250 € fa 47,50 €. La palestra di tuo figlio, 210 €, dà 39,90 €.',
  },
  'conti-e-carte-senza-costi': {
    sommario: 'Un conto senza canone non è sempre gratis. Una carta gratuita può costare cara se la usi spesso.',
    esempio:
      'Carta con canone 0 €, ma prelievi a 2 €. Se prelevi 4 volte al mese, paghi 8 € al mese, cioè 96 € all’anno. Leggi sempre il foglio informativo.',
  },
  'risparmiare-sulla-spesa': {
    sommario: 'Due confezioni non si confrontano dal prezzo totale. Si confrontano dal prezzo al chilo o al litro.',
    esempio:
      'Pasta da 1 kg a 1,50 € costa 1,50 € al kg. Pasta da 2 kg a 2,60 € costa 1,30 € al kg. Risparmi 0,20 € per ogni kg. Su una spesa di 60 € a settimana, 4 € sono circa il 7%.',
  },
  'fondo-pensione': {
    sommario: 'Il fondo pensione è un risparmio per il futuro che si può togliere dal reddito. Nel 2026 il tetto annuo è 5.300 €.',
    esempio:
      'Guadagni 30.000 € lordi e versi 3.000 € nel fondo. Quei 3.000 € non pagano subito le tasse. Controlla sempre costi e rendimento del fondo.',
  },
  'errori-nei-contratti': {
    sommario: 'Un contratto si firma in due minuti e dura anni. Prima di firmare, leggi prezzo totale, durata e clausole strane.',
    esempio:
      'Offerta telefono: 20 € al mese per 24 mesi, più 30 € di attivazione. Il prezzo vero è 20 × 24 + 30 = 510 €. Confrontalo con un contratto senza vincolo.',
  },
  'agevolazioni-prima-casa': {
    sommario: 'Con i requisiti prima casa, l’imposta di registro scende dal 9% al 2%. Servono residenza e assenza di altre case agevolate.',
    esempio:
      'Casa da 150.000 €. Imposta al 9%: 13.500 €. Imposta prima casa al 2%: 3.000 €. Risparmi 10.500 €, se hai i requisiti.',
  },
  'certificazione-unica': {
    sommario: 'La Certificazione Unica riassume quello che il datore ha pagato e trattenuto. Serve per controllare la busta paga e fare il 730.',
    esempio:
      'La CU dice 18.000 € di lordo e 2.500 € di trattenute. Somma gli lordi delle buste paga: devono dare 18.000 €. Se non torna, chiedi spiegazioni.',
  },
  'estratto-conto-contributivo-inps': {
    sommario: 'L’estratto conto INPS elenca i contributi accreditati. Controllarlo serve a trovare periodi mancanti prima della pensione.',
    esempio:
      'Hai lavorato 10 anni, ma nell’estratto ne risultano 9. Manca un anno intero. Raccogli le buste paga o le CU e chiedi la correzione.',
  },
};

export const sempliciTrucchi: Record<string, TestoSemplice> = {
  'indennizzo-automatico-bolletta': {
    sommario: 'Se il fornitore ritarda oltre i tempi previsti, l’indennizzo arriva in bolletta senza domanda.',
    esempio:
      'Aspetti una risposta a un reclamo e il fornitore supera i tempi di qualità. Controlla la bolletta successiva: l’indennizzo deve comparire come voce di storno.',
  },
  'bolletta-stimata-rettifica': {
    sommario: 'La stima è un’ipotesi scritta in bolletta. Con la lettura vera puoi chiedere il ricalcolo.',
    esempio:
      'La bolletta stima 300 kWh, ma il contatore segna 220 kWh. Chiedi la rettifica con la lettura: 80 kWh in meno valgono circa 13 € con l’IVA (l’imposta sul valore aggiunto).',
  },
  'bioraria-o-monoraria': {
    sommario: 'La bioraria conviene solo se sposti davvero i consumi nelle ore in cui costa meno.',
    esempio:
      'Sposti 200 kWh al mese nella fascia serale. Se lì il kWh costa 0,02 € in meno, risparmi 4 € al mese. Se consumi di giorno, non cambia quasi nulla.',
  },
  'standby-consumi-nascosti': {
    sommario: 'La lucina rossa consuma anche di notte. Tre apparecchi in standby possono costare una decina di euro all’anno.',
    esempio:
      'Tre apparecchi a 2 W per 24 ore al giorno usano circa 53 kWh all’anno. A 0,15 € per kWh sono circa 8 € all’anno. Staccali con una ciabatta.',
  },
  'bonus-sociale-automatico': {
    sommario: 'Non esiste un modulo per il bonus sociale. Basta un ISEE valido sotto soglia: ci pensano INPS e il fornitore.',
    esempio:
      'Fai la DSU e ottieni un ISEE di 8.500 €. Se la fornitura è intestata a una persona del tuo nucleo, lo sconto arriva in bolletta senza domanda.',
  },
  'contatore-starato': {
    sommario: 'Il contatore si può far controllare. Se è guasto la prova è gratis; se funziona la paghi tu.',
    esempio:
      'La bolletta raddoppia senza motivo. Chiedi la verifica del contatore. Se la prova dice che è guasto non paghi nulla; se è regolare paghi la spesa fissata.',
  },
  'prezzo-scaffale-e-cassa': {
    sommario: 'Il cartellino è un’offerta. Se alla cassa paghi un prezzo diverso, puoi chiedere la differenza.',
    esempio:
      'Sullo scaffale il detersivo costa 1,99 €. Alla cassa paghi 2,49 €. Chiedi subito la verifica: la differenza è di 0,50 €. Conserva lo scontrino se te ne accorgi dopo.',
  },
  'scadenza-o-preferibilmente-entro': {
    sommario: '“Da consumarsi entro” dice quando il cibo non è più sicuro. “Preferibilmente entro” dice quando perde qualità.',
    esempio:
      'Lo yogurt dice “preferibilmente entro il 20 dicembre”. Se è stato conservato in frigo, puoi mangiarlo anche dopo. Se dice “da consumarsi entro”, dopo quella data non mangiarlo.',
  },
  'sconto-volantino-prezzo-gonfiato': {
    sommario: 'Lo sconto si confronta con il prezzo più basso degli ultimi 30 giorni. Non con il prezzo di listino vecchio.',
    esempio:
      'Il prodotto costava 10 € per tutto il mese. Oggi il volantino dice “da 15 € a 10,50 €, sconto 30%”. Lo sconto è finto: nei 30 giorni prima il prezzo più basso era 10 €.',
  },
  'marca-supermercato-stabilimento': {
    sommario: 'Due prodotti possono uscire dalla stessa fabbrica ma avere ricette diverse. Guarda gli ingredienti, non solo il codice.',
    esempio:
      'Due succhi hanno lo stesso codice di stabilimento. Uno costa 1,50 €, l’altro 0,99 €. Leggi l’etichetta: il primo può avere più frutta e il secondo più acqua e zucchero.',
  },
  'spese-detraibili-dimenticate': {
    sommario: 'Abbonamenti, sport dei figli e veterinario spesso non arrivano nella precompilata. Puoi aggiungerli e recuperare il 19%.',
    esempio:
      'Bus 300 €: detrazione su 250 €, cioè 47,50 €. Palestra del figlio 210 €: 39,90 €. Veterinario 400 €: franchigia 129,11 €, detrazione su 270,89 €, cioè 51,47 €.',
  },
  'conguaglio-irpef-busta-paga': {
    sommario: 'Il conguaglio non è un errore. È il conto finale delle tasse che il datore fa a fine anno.',
    esempio:
      'Nell’anno hai pagato 1.200 € di IRPEF (l’imposta sul reddito). Il conto vero dice 1.100 €. Nel cedolino di dicembre trovi 100 € in più. Se il numero non torna, si corregge con il 730.',
  },
  'surroga-gratuita': {
    sommario: 'La surroga del mutuo è gratuita per legge. Non servono penali né motivazioni.',
    esempio:
      'Hai un mutuo da 150.000 € al 4%. Trovi una banca al 3%. Chiedi la surroga: il mutuo passa alla nuova banca senza spese di surroga. Confronta sempre rata e TAEG (il costo totale del credito).',
  },
  'estinzione-anticipata': {
    sommario: 'Sui mutui per la casa la penale per estinzione anticipata non c’è. Puoi chiedere due documenti.',
    esempio:
      'Hai un mutuo prima casa e vuoi chiuderlo con un’eredità. La banca non può chiederti una penale. Chiedi il conteggio di estinzione e il documento per cancellare l’ipoteca.',
  },
  'sospendere-rate-mutuo': {
    sommario: 'Se perdi il lavoro o lavori meno ore, puoi chiedere di fermare le rate. Il Fondo Gasparrini è fatto per questo.',
    esempio:
      'Perdi il lavoro e la rata è di 600 € al mese. Chiedi la sospensione al Fondo Gasparrini: per il periodo accordato non paghi la rata. Gli interessi e la durata si spostano avanti.',
  },
  'rinegoziare-mutuo': {
    sommario: 'Rinegoziare il mutuo con la tua banca costa poco. Ma la banca deve essere d’accordo.',
    esempio:
      'Ti restano 120.000 € e 20 anni al 4%. Chiedi alla tua banca di portarli al 3%. Se accetta, paghi meno interessi senza andare dal notaio. Se rifiuta, puoi sentire un’altra banca per la surroga.',
  },
  'interessi-mutuo-detrazione': {
    sommario: 'Gli interessi del mutuo prima casa danno una detrazione del 19%. Il massimo è 760 € all’anno.',
    esempio:
      'Nel 2025 hai pagato 3.000 € di interessi. Il 19% è 570 € in meno di tasse. Se paghi 4.000 € di interessi, la detrazione massima è 760 €.',
  },
  'verbale-oltre-90-giorni': {
    sommario: 'La multa deve arrivare entro 90 giorni. Se arriva dopo, puoi chiedere che venga annullata.',
    esempio:
      'Infrazione il 1° marzo, verbale notificato il 10 giugno. Sono passati più di 90 giorni. Conserva la busta e chiedi l’annullamento per tardività.',
  },
  'ricorso-multa': {
    sommario: 'Puoi fare ricorso al Prefetto, che è gratis, oppure al Giudice di Pace, che costa 43 €. Non puoi fare entrambi.',
    esempio:
      'Multa da 100 € senza autovelox valido. Al Prefetto il ricorso è gratis. Al Giudice di Pace paghi 43 €, ma decide un giudice. Scegli una strada sola.',
  },
  'autovelox-omologazione': {
    sommario: 'Per la Cassazione non basta che l’autovelox sia approvato: deve anche essere omologato.',
    esempio:
      'Ricevi una multa da un autovelox. Controlla il verbale: cita solo “approvato” o anche “omologato”? Se manca l’omologazione, puoi far valere il motivo nel ricorso.',
  },
  'sconto-30-per-cento': {
    sommario: 'Hai cinque giorni per pagare il 30% in meno. Dopo sessanta giorni la multa diventa più cara.',
    esempio:
      'Multa da 100 €. Entro 5 giorni paghi 70 €. Dopo 60 giorni il verbale diventa esecutivo per metà del massimo: può costare 200 €.',
  },
  'multa-vecchio-indirizzo': {
    sommario: 'La multa arriva all’indirizzo che risulta nei registri. Se hai cambiato casa senza aggiornare la residenza, il verbale resta valido.',
    esempio:
      'Cambi la residenza a settembre ma non aggiorni il Comune. A novembre arriva una multa al vecchio indirizzo. Se il registro era vecchio, verifica la notifica e aggiorna subito la residenza.',
  },
  'rateizzare-multa': {
    sommario: 'Rateizzare una multa non è una trattativa. La legge prevede un numero massimo di rate e soglie di reddito.',
    esempio:
      'Multa da 300 €. Chiedi la rateizzazione entro il termine di pagamento. Porta la documentazione del reddito: le rate cambiano in base a quello che dichiari.',
  },
  'sconti-bolletta-veri-o-finti': {
    sommario: 'Uno sconto vero si misura sulla spesa annua. La percentuale scritta in grande può valere solo su una parte della bolletta.',
    esempio:
      'Bolletta 90 €: 45 € sono materia energia, 45 € sono altre voci. Uno sconto del 20% sulla sola energia vale 9 €, non 18 €.',
  },
  'canone-conto-corrente': {
    sommario: 'L’unico costo imposto per legge è il bollo. Il canone e le altre voci sono prezzi della banca.',
    esempio:
      'Canone 6 € al mese: 72 € all’anno. Se un altro conto costa 3 € al mese, risparmi 36 € all’anno. Confronta anche bonifici, prelievi e carta.',
  },
  'isee-2027-dsu': {
    sommario: 'L’ISEE 2026 scade il 31 dicembre 2026. Dal 1° gennaio 2027 si fa una DSU nuova, con i redditi del 2025.',
    esempio:
      'Marco presenta la DSU il 15 gennaio 2027. L’ISEE vale fino al 31 dicembre 2027. Se presenta la DSU entro il 30 giugno 2027, per l’Assegno unico recupera gli arretrati da marzo.',
  },
  'legge-di-bilancio-2027': {
    sommario: 'Le misure 2027 non sono ancora in Gazzetta Ufficiale. Il testo può cambiare fino alla pubblicazione.',
    esempio:
      'Reddito 55.000 €. Con il secondo scaglione al 33% fino a 55.000 €, il risparmio massimo è 500 € l’anno. Vale solo per il 2027.',
  },
  'bollette-gennaio-2027': {
    sommario: 'Bolletta di gennaio: guarda consumo e totale, poi confronta le offerte sullo stesso consumo annuo.',
    esempio:
      'Bolletta luce: 85 € per 260 kWh. 85 diviso 260 fa circa 0,33 € per kWh. Se l’offerta scrive 0,15 € per kWh, la differenza sono le altre voci.',
  },
  'canone-rai-2027': {
    sommario: 'Il canone resta a 90 € l’anno, in 10 rate da 9 €. Chi non ha la TV deve inviare il Quadro A entro il 31 gennaio 2027.',
    esempio:
      'Canone 90 € in 10 rate: 9 € al mese da gennaio a ottobre. Se non hai la TV e invii il Quadro A il 20 gennaio 2027, non paghi nulla per tutto l’anno.',
  },
  'mutui-tassi-2027': {
    sommario: 'La BCE ha alzato i tassi il 17 dicembre 2026. Guarda il TAEG e simula la rata con un tasso più alto.',
    esempio:
      'Mutuo 120.000 € a 25 anni. Con tasso nominale al 3% la rata è circa 569 €. Al 3,25% sale a circa 585 €, cioè 16 € in più al mese.',
  },
  'iniziare-2027-risparmiando': {
    sommario: 'Metti da parte una somma fissa il giorno dello stipendio. Anche 50 € al mese fanno 600 € in un anno.',
    esempio:
      'Stipendio netto 1.600 €. Spese fisse 950 €, risparmio automatico 150 €, spese variabili 500 €. Totale 1.600 €.',
  },
};
