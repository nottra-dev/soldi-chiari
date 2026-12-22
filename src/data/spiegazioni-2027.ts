import type { Spiegazione } from './tipi';

export const spiegazioni2027: Record<string, Spiegazione> = {
  'isee-2027-dsu': {
    dueRighe:
      'L’ISEE (l’indicatore che misura la situazione economica della famiglia) 2026 scade il 31 dicembre 2026. Dal 1° gennaio 2027 si presenta una DSU nuova per avere l’ISEE 2027.',
    paroleSemplici: [
      'La DSU (dichiarazione sostitutiva unica) è il modulo con cui dichiari redditi, patrimoni e composizione del nucleo familiare.',
      'L’ISEE è il numero che nasce dalla DSU. Serve per chiedere sconti, bonus e agevolazioni.',
      'La DSU vale dal giorno in cui la presenti fino al 31 dicembre dello stesso anno. Quindi un ISEE fatto nel 2026 scade il 31 dicembre 2026.',
      'Per l’ISEE 2027 contano i redditi del 2025 e il patrimonio al 31 dicembre 2025. Non contano i redditi del 2026.',
      'Esempio: Marco presenta la DSU il 15 gennaio 2027. Il suo ISEE 2027 vale fino al 31 dicembre 2027.',
      'L’Assegno unico segue lo stesso calendario. Senza ISEE 2027 valido da marzo 2027, l’INPS paga l’importo minimo.',
    ],
    glossario: [
      {
        termine: 'ISEE',
        spiegazione:
          'Indicatore della situazione economica equivalente. È un numero che misura redditi e patrimoni della famiglia.',
      },
      {
        termine: 'DSU',
        spiegazione:
          'Dichiarazione sostitutiva unica. È il modulo con i dati della famiglia da cui nasce l’ISEE.',
      },
      {
        termine: 'INPS',
        spiegazione: 'Istituto nazionale della previdenza sociale. È l’ente che calcola l’ISEE e paga l’Assegno unico.',
      },
      {
        termine: 'CAF',
        spiegazione:
          'Centro di assistenza fiscale. È un ufficio che aiuta a compilare la DSU e a inviarla.',
      },
      {
        termine: 'SPID',
        spiegazione: 'Sistema pubblico di identità digitale. È una delle credenziali per entrare nei siti della pubblica amministrazione.',
      },
      {
        termine: 'CIE',
        spiegazione: 'Carta d’identità elettronica. Si può usare come identità digitale per entrare nei servizi pubblici.',
      },
      {
        termine: 'CNS',
        spiegazione: 'Carta nazionale dei servizi. È una tessera con un chip che funziona come identità digitale.',
      },
    ],
    passi: [
      {
        titolo: 'Controlla quando scade il tuo ISEE',
        testo: 'Guarda la data dell’attestazione. Se l’hai ottenuta nel 2026, scade il 31 dicembre 2026.',
      },
      {
        titolo: 'Metti insieme i documenti del 2025',
        testo:
          'Servono 730 o Redditi del 2025, Certificazione Unica, saldi e giacenze medie dei conti al 31 dicembre 2025.',
      },
      {
        titolo: 'Compila la DSU online o al CAF',
        testo:
          'Sul Portale unico ISEE (il sito dell’INPS per l’ISEE) entri con SPID (identità digitale), CIE (carta d’identità elettronica) o CNS (carta nazionale dei servizi). Altrimenti vai al CAF (centro di assistenza fiscale) o al Comune.',
      },
      {
        titolo: 'Controlla l’attestazione e conservala',
        testo:
          'Dopo l’invio scarica l’attestazione ISEE. Serve per l’Assegno unico, il bonus sociale e altre agevolazioni.',
      },
    ],
    controlli: [
      'Hai controllato la data dell’ISEE che usi oggi.',
      'Hai preparato i redditi del 2025.',
      'Hai chiesto il consenso agli adulti del nucleo per la precompilata.',
      'Hai salvato l’attestazione ISEE 2027.',
    ],
    quantoCiVuole: [
      'Compilare la DSU online richiede da 15 a 30 minuti, se hai già i documenti.',
      'Al CAF serve un appuntamento. Chiedi prima se c’è un contributo.',
      'L’attestazione arriva di solito in pochi giorni lavorativi.',
    ],
    quandoNo: [
      'Se nel 2026 ti è cambiato molto il reddito, l’ISEE ordinario può non bastare. Esiste l’ISEE corrente, con regole sue.',
      'Se un adulto del nucleo non dà il consenso, non puoi usare la DSU precompilata.',
      'Se cambi nucleo familiare durante l’anno, l’ISEE può non essere più corretto.',
      'Se aspetti dopo il 30 giugno 2027, per l’Assegno unico non recuperi gli arretrati da marzo.',
    ],
    seSbagli: [
      {
        titolo: 'Presenti la DSU il 30 dicembre e pensi al 2027',
        testo: 'Quella DSU vale solo fino al 31 dicembre dell’anno in cui la presenti.',
      },
      {
        titolo: 'Dichiari un dato sbagliato',
        testo: 'L’INPS può rettificare l’ISEE. Puoi correggere la DSU, ma i dati falsi hanno conseguenze.',
      },
      {
        titolo: 'Dimentichi il rinnovo per l’Assegno unico',
        testo: 'Da marzo 2027 prendi l’importo minimo. Con la DSU entro il 30 giugno 2027 recuperi gli arretrati.',
      },
    ],
  },

  'legge-di-bilancio-2027': {
    dueRighe:
      'La legge di bilancio 2027 contiene sgravi e bonus per famiglie e lavoratori. Al 22 dicembre 2026 il testo non è ancora in Gazzetta Ufficiale, quindi le misure non sono legge definitiva.',
    paroleSemplici: [
      'La legge di bilancio decide le entrate e le spese dello Stato per l’anno successivo. Contiene anche tasse e bonus.',
      'Al 22 dicembre 2026 il testo è approvato in Parlamento ma non è ancora pubblicato in Gazzetta Ufficiale. Fino alla pubblicazione può cambiare.',
      'L’IRPEF (l’imposta sul reddito delle persone fisiche) 2027 ha il secondo scaglione al 33% fino a 55.000 €. È una misura solo per il 2027.',
      'Esempio: chi guadagna 55.000 € risparmia fino a 500 € l’anno, rispetto alla regola precedente. Il 33% si applica ai 5.000 € in più tra 50.000 € e 55.000 €.',
      'Il bonus mamme da 100 € al mese viene confermato e reso strutturale. Vale fino a 40.000 € di reddito di lavoro.',
      'I bonus edilizi restano al 50% sulla prima casa e al 36% sugli altri immobili. Il tetto di spesa è 96.000 €.',
    ],
    glossario: [
      {
        termine: 'IRPEF',
        spiegazione: 'Imposta sul reddito delle persone fisiche. Si calcola a scaglioni sul reddito.',
      },
      {
        termine: 'Scaglione',
        spiegazione: 'Una fascia di reddito con la sua aliquota. Ogni fascia si tassa solo per la parte che ci cade dentro.',
      },
      {
        termine: 'Aliquota',
        spiegazione: 'La percentuale di imposta che si applica a una fascia di reddito.',
      },
      {
        termine: 'Cedolare secca',
        spiegazione: 'Un’imposta sostitutiva che si paga sugli affitti, con una percentuale fissa.',
      },
      {
        termine: 'Gazzetta Ufficiale',
        spiegazione: 'Il giornale ufficiale dello Stato. Una legge esiste quando viene pubblicata lì.',
      },
      {
        termine: 'Bonus edilizi',
        spiegazione: 'Detrazioni fiscali per lavori di ristrutturazione, efficienza energetica e riduzione del rischio sismico.',
      },
    ],
    passi: [
      {
        titolo: 'Controlla lo stato della legge',
        testo:
          'Cerca il testo in Gazzetta Ufficiale. Se non c’è, le misure sono ancora in discussione e possono cambiare.',
      },
      {
        titolo: 'Calcola l’IRPEF con i nuovi scaglioni',
        testo:
          'Per il 2027: 23% fino a 28.000 €, 33% da 28.000 € a 55.000 €, 43% oltre 55.000 €. L’aliquota si applica solo alla parte di reddito in quella fascia.',
      },
      {
        titolo: 'Verifica se hai i requisiti per i bonus',
        testo:
          'Bonus mamme: due o più figli e reddito di lavoro fino a 40.000 €. Bonus casa: tetto di spesa di 96.000 € e aliquota del 50% sull’abitazione principale.',
      },
      {
        titolo: 'Rileggi la legge pubblicata prima di usarla',
        testo:
          'Quando il testo è in Gazzetta Ufficiale, controlla importi, limiti e date. Le misure valide sono solo quelle scritte nella legge.',
      },
    ],
    controlli: [
      'Hai controllato se la legge è in Gazzetta Ufficiale.',
      'Sai che il secondo scaglione al 33% vale solo per il 2027.',
      'Hai verificato il limite di reddito per il bonus mamme.',
      'Per i bonus casa hai controllato il tetto di 96.000 €.',
    ],
    quantoCiVuole: [
      'Leggere le misure per le famiglie richiede 10 minuti.',
      'Il calcolo dell’IRPEF richiede 5 minuti, con la calcolatrice o con il calcolatore del sito.',
      'La pubblicazione in Gazzetta Ufficiale può arrivare dopo il voto finale in Parlamento.',
    ],
    quandoNo: [
      'Se il reddito supera 55.000 €, il taglio del secondo scaglione non ti riguarda.',
      'Se non hai figli a carico, il bonus mamme non spetta.',
      'Se hai redditi da partita IVA, le regole sono diverse e servono altre verifiche.',
      'Se il testo cambia in Senato, gli importi letti oggi possono non essere quelli finali.',
    ],
    seSbagli: [
      {
        titolo: 'Conti un bonus prima della pubblicazione',
        testo: 'Il testo può cambiare fino alla Gazzetta Ufficiale. Aspetta la legge prima di spendere.',
      },
      {
        titolo: 'Applichi il 33% a tutto il reddito',
        testo: 'L’IRPEF si calcola per scaglioni. Ogni aliquota vale solo per la fascia a cui si riferisce.',
      },
      {
        titolo: 'Dimentichi che il taglio è solo per il 2027',
        testo: 'Dal 2028 si torna alla regola generale. Non fare piani di spesa basati sul taglio per sempre.',
      },
    ],
  },

  'bollette-gennaio-2027': {
    dueRighe:
      'La prima bolletta di luce e gas del 2027 si legge come quelle del 2026. La differenza è la data: ad aprile cambia il servizio a tutele graduali.',
    paroleSemplici: [
      'Ogni bolletta dice quanta energia hai usato, in kWh (chilowattora) per la luce o in Smc (metri cubi standard) per il gas.',
      'Il totale da pagare comprende energia, quota fissa, trasporto, oneri e imposte. Non è uguale al prezzo dell’offerta.',
      'Per sapere il costo vero, dividi il totale per il consumo. Esempio: 85 € per 260 kWh fanno circa 0,33 € per kWh.',
      'Se l’offerta scrive 0,15 € per kWh, la differenza sono le altre voci. Per questo due offerte si confrontano sul costo annuo.',
      'ARERA (l’autorità dell’energia) aggiorna il prezzo della luce per i vulnerabili ogni trimestre. Per il primo trimestre 2027 lo pubblica a fine dicembre.',
      'Il servizio a tutele graduali finisce il 31 marzo 2027. Dal 1° aprile chi è vulnerabile passa alla maggior tutela. Gli altri vanno nel mercato libero.',
    ],
    glossario: [
      {
        termine: 'kWh',
        spiegazione: 'Chilowattora. È l’unità con cui si misura la luce usata.',
      },
      {
        termine: 'Smc',
        spiegazione: 'Metro cubo standard. È l’unità con cui si misura il gas usato in bolletta.',
      },
      {
        termine: 'ARERA',
        spiegazione: 'Autorità di regolazione per energia, reti e ambiente. Decide le regole di luce, gas e acqua.',
      },
      {
        termine: 'Quota fissa',
        spiegazione: 'Una somma che si paga ogni anno o ogni mese, anche se non consumi.',
      },
      {
        termine: 'Tutele graduali',
        spiegazione: 'Un servizio temporaneo per chi non ha scelto un fornitore nel mercato libero. Finisce il 31 marzo 2027.',
      },
      {
        termine: 'RAI',
        spiegazione: 'La società della televisione pubblica. Il canone RAI è la tassa sulla TV.',
      },
      {
        termine: 'TV',
        spiegazione: 'Televisore. Il canone RAI si paga se in casa c’è un televisore.',
      },
    ],
    passi: [
      {
        titolo: 'Trova il consumo e il totale',
        testo:
          'Cerca i kWh o gli Smc nel periodo. Poi guarda il totale da pagare in fondo alla bolletta.',
      },
      {
        titolo: 'Dividi il totale per il consumo',
        testo:
          'Esempio: 85 € diviso 260 kWh fa circa 0,33 € per kWh. Questo è il costo vero, con tutte le voci.',
      },
      {
        titolo: 'Confronta le offerte con lo stesso consumo annuo',
        testo:
          'Prendi il consumo di 12 mesi dalla bolletta. Poi calcola la spesa annua di ogni offerta, con quota fissa e prezzo a consumo.',
      },
      {
        titolo: 'Decidi prima del 31 marzo 2027',
        testo:
          'Se sei nel servizio a tutele graduali, scegli un’offerta del mercato libero. Se sei vulnerabile, controlla il passaggio alla maggior tutela.',
      },
    ],
    controlli: [
      'Hai trovato consumo e totale della bolletta.',
      'Hai diviso il totale per il consumo.',
      'Hai confrontato le offerte con lo stesso consumo annuo.',
      'Hai controllato la voce del canone RAI.',
    ],
    quantoCiVuole: [
      'Leggere una bolletta richiede 5 minuti.',
      'Confrontare tre offerte richiede 15 minuti, con il consumo annuo alla mano.',
      'Un cambio fornitore richiede di solito alcune settimane.',
    ],
    quandoNo: [
      'Se non hai una lettura recente, il consumo in bolletta può essere stimato.',
      'Se sei nel mercato libero, il prezzo dell’ARERA non vale per la tua offerta.',
      'Se la bolletta è intestata a un’altra persona, il canone RAI segue l’intestatario dell’utenza.',
      'Se hai un contatore non letto da mesi, il consumo vero può essere diverso.',
    ],
    seSbagli: [
      {
        titolo: 'Confronti solo il prezzo al kWh dell’offerta',
        testo: 'La quota fissa e le spese possono cambiare il totale. Confronta sempre la spesa annua.',
      },
      {
        titolo: 'Aspetti aprile per scegliere il fornitore',
        testo: 'Dal 1° aprile 2027 chi è nelle tutele graduali passa a nuove condizioni. Scegli prima.',
      },
      {
        titolo: 'Non fai l’autolettura',
        testo: 'Senza lettura il fornitore stima i consumi. Il conguaglio arriva dopo.',
      },
    ],
  },

  'canone-rai-2027': {
    dueRighe:
      'Il canone RAI (la tassa sulla TV) costa 90 € l’anno. Nel 2027 si paga in 10 rate da 9 € nella bolletta della luce, da gennaio a ottobre.',
    paroleSemplici: [
      'Il canone si paga una volta per famiglia. È addebitato a chi ha un’utenza elettrica domestica residenziale.',
      'L’importo ordinario è 90 € l’anno. Si divide in 10 rate da 9 €, da gennaio a ottobre.',
      'Se non hai nessun televisore in casa, presenti la dichiarazione di non detenzione. Si chiama Quadro A e va rinnovata ogni anno.',
      'Per tutto il 2027 la dichiarazione di non detenzione va inviata entro il 31 gennaio 2027. Se arriva tra il 1° febbraio e il 30 giugno, vale solo da luglio a dicembre.',
      'Gli over 75 con reddito proprio e del coniuge fino a 8.000 € l’anno sono esenti. Servono il modello dedicato e nessun convivente con reddito, salvo colf e badanti.',
      'Al 22 dicembre 2026 nessuna norma pubblicata cambia i 90 € per il 2027. Una riduzione a 70 € è solo una proposta: controlla le fonti ufficiali.',
    ],
    glossario: [
      {
        termine: 'RAI',
        spiegazione: 'Radiotelevisione italiana. È la società della TV pubblica.',
      },
      {
        termine: 'TV',
        spiegazione: 'Televisore. Il canone RAI si deve se in casa c’è un televisore.',
      },
      {
        termine: 'Quadro A',
        spiegazione: 'La parte della dichiarazione sostitutiva con cui dichiari di non avere televisori.',
      },
      {
        termine: 'Dichiarazione di non detenzione',
        spiegazione: 'Il modulo con cui dichiari di non avere alcun televisore. Si presenta ogni anno.',
      },
      {
        termine: 'Over 75',
        spiegazione: 'Le persone che hanno compiuto almeno 75 anni.',
      },
      {
        termine: 'Esenzione',
        spiegazione: 'Quando una legge dice che non devi pagare una tassa.',
      },
    ],
    passi: [
      {
        titolo: 'Guarda la bolletta della luce di gennaio',
        testo:
          'Cerca la voce canone RAI. Da gennaio a ottobre trovi un addebito di 9 € al mese.',
      },
      {
        titolo: 'Se non hai la TV, invia il Quadro A',
        testo:
          'Compila il modello sul sito dell’Agenzia delle Entrate. Fai presto: per tutto il 2027 il termine è il 31 gennaio 2027.',
      },
      {
        titolo: 'Se hai 75 anni, controlla il reddito',
        testo:
          'Somma il tuo reddito e quello del coniuge. Se non superi 8.000 € e vivi senza altri conviventi con reddito, puoi chiedere l’esenzione.',
      },
      {
        titolo: 'Conserva la ricevuta',
        testo:
          'Tieni la conferma della dichiarazione e le bollette. Servono se il canone viene addebitato per errore.',
      },
    ],
    controlli: [
      'Hai trovato la voce canone RAI in bolletta.',
      'Hai controllato se la data del 31 gennaio 2027 ti riguarda.',
      'Se hai 75 anni, hai verificato il limite di 8.000 €.',
      'Hai conservato la ricevuta della dichiarazione.',
    ],
    quantoCiVuole: [
      'Compilare il Quadro A richiede 10 minuti.',
      'La dichiarazione online richiede SPID (identità digitale), CIE (carta d’identità elettronica) o CNS (carta nazionale dei servizi).',
      'L’esenzione non arriva in bolletta in pochi giorni: considera i tempi di lavorazione.',
    ],
    quandoNo: [
      'Se la TV è in una seconda casa dove non hai la residenza, l’esenzione over 75 non vale.',
      'Se in casa vive un altro parente con reddito, l’esenzione over 75 di solito non spetta.',
      'Se acquisti una TV dopo la dichiarazione di non detenzione, devi comunicare la variazione.',
      'Se una dichiarazione è falsa, ci sono conseguenze anche penali.',
    ],
    seSbagli: [
      {
        titolo: 'Pensi che 70 € sia già l’importo del 2027',
        testo: 'Al 22 dicembre 2026 la legge in vigore prevede 90 €. Controlla le fonti ufficiali prima di calcolare.',
      },
      {
        titolo: 'Invii il Quadro A a febbraio',
        testo: 'Perdi il primo semestre. La dichiarazione vale solo da luglio a dicembre.',
      },
      {
        titolo: 'Paghi il canone senza TV',
        testo: 'Puoi chiedere il rimborso delle rate pagate per errore, con la documentazione.',
      },
    ],
  },

  'mutui-tassi-2027': {
    dueRighe:
      'La BCE (la banca centrale europea) ha alzato i tassi il 17 dicembre 2026. Chi ha un mutuo variabile può pagare di più. Chi firma ora deve guardare il TAEG.',
    paroleSemplici: [
      'La BCE fissa i tassi di riferimento dell’euro. Dal 23 dicembre 2026 il tasso sui depositi è al 2,75%.',
      'La BCE ha alzato i tassi di 0,25 punti il 17 dicembre 2026. È il terzo rialzo del 2026.',
      'Il TAEG (il tasso che comprende interessi e spese) medio sui nuovi mutui per la casa era al 4,16% a ottobre 2026. A settembre era al 4,05%.',
      'Il TAN (il tasso nominale) è solo la parte degli interessi. Per confrontare due offerte si guarda il TAEG.',
      'Con il mutuo a tasso fisso la rata non cambia. Con il variabile la rata segue l’Euribor (il tasso di riferimento del mercato) più lo spread (il margine della banca).',
      'Esempio: un mutuo da 120.000 € a 25 anni con tasso nominale al 3% ha una rata di circa 569 €. Al 3,25% sale a circa 585 €, cioè 16 € in più al mese.',
    ],
    glossario: [
      {
        termine: 'BCE',
        spiegazione: 'Banca centrale europea. Decide i tassi di riferimento per l’euro.',
      },
      {
        termine: 'TAEG',
        spiegazione: 'Tasso annuo effettivo globale. Comprende gli interessi e le spese accessorie del finanziamento.',
      },
      {
        termine: 'TAN',
        spiegazione: 'Tasso annuo nominale. È il tasso degli interessi senza le spese accessorie.',
      },
      {
        termine: 'Euribor',
        spiegazione: 'Il tasso a cui le banche europee si prestano denaro tra loro. Molti mutui variabili lo usano come base.',
      },
      {
        termine: 'Spread',
        spiegazione: 'La percentuale che la banca aggiunge al tasso di riferimento. Resta fissa nel contratto.',
      },
      {
        termine: 'Surroga',
        spiegazione: 'Il passaggio di un mutuo a un’altra banca, senza cambiare la durata residua.',
      },
    ],
    passi: [
      {
        titolo: 'Guarda il contratto del tuo mutuo',
        testo:
          'Cerca se è a tasso fisso o variabile. Se è variabile, segna l’indice, lo spread e ogni quanto si aggiorna la rata.',
      },
      {
        titolo: 'Chiedi il TAEG a più banche',
        testo:
          'Il TAEG comprende interessi e spese accessorie. Confrontalo con lo stesso importo e la stessa durata.',
      },
      {
        titolo: 'Simula la rata con un tasso più alto',
        testo:
          'Prova con un tasso più alto di un punto. Se la rata resta sostenibile, il piano regge anche se i tassi salgono ancora.',
      },
      {
        titolo: 'Valuta surroga o rinegoziazione',
        testo:
          'Se hai un mutuo vecchio a tasso alto, chiedi alla tua banca di rinegoziarlo o cerca una surroga. Confronta sempre il TAEG.',
      },
    ],
    controlli: [
      'Sai se il tuo mutuo è fisso o variabile.',
      'Confronti le offerte usando il TAEG.',
      'Hai simulato la rata con un tasso più alto.',
      'Hai controllato le spese accessorie oltre agli interessi.',
    ],
    quantoCiVuole: [
      'Controllare il contratto richiede 5 minuti.',
      'Chiedere un preventivo a una banca richiede da pochi giorni a una settimana.',
      'La surroga richiede di solito alcune settimane e ha costi limitati per legge.',
    ],
    quandoNo: [
      'Se il tuo mutuo è a tasso fisso, un rialzo della BCE non cambia la rata.',
      'Se il variabile si aggiorna ogni sei mesi, l’aumento può arrivare con ritardo.',
      'Se la banca applica un TAEG diverso da quello indicizzato, non vale il confronto con l’Euribor.',
      'Se cambi lavoro o hai un reddito instabile, la banca può chiedere garanzie in più.',
    ],
    seSbagli: [
      {
        titolo: 'Scegli solo in base alla rata più bassa',
        testo: 'Una rata più bassa può nascondere spese più alte o una durata più lunga. Guarda il TAEG e il costo totale.',
      },
      {
        titolo: 'Pensi che il variabile resti fermo',
        testo: 'La rata varia con l’Euribor. Se i tassi salgono, la rata può salire.',
      },
      {
        titolo: 'Non leggi le spese accessorie',
        testo: 'Perizia, istruttoria e assicurazioni cambiano il costo. Chiedile prima di firmare.',
      },
    ],
  },

  'iniziare-2027-risparmiando': {
    dueRighe:
      'Un piano di risparmio funziona se metti da parte una somma fissa il giorno dello stipendio. Non serve guadagnare molto: serve decidere prima dove va ogni euro.',
    paroleSemplici: [
      'Risparmiare non vuol dire togliere tutto. Vuol dire scegliere una somma da mettere da parte ogni mese.',
      'Prima di tutto scrivi le spese fisse: casa, bollette, spesa, trasporti. Quella cifra è il minimo che ti serve ogni mese.',
      'Poi decidi una somma fissa da risparmiare. Anche 50 € al mese fanno 600 € in un anno.',
      'Il modo più semplice è il trasferimento automatico su un conto separato il giorno in cui arriva lo stipendio.',
      'Serve un fondo per gli imprevisti. L’obiettivo di riferimento è da 3 a 6 mesi di spese fisse.',
      'Esempio: stipendio netto 1.600 €. Spese fisse 950 €, risparmio 150 €, spese variabili 500 €. La somma fa esattamente 1.600 €.',
    ],
    glossario: [
      {
        termine: 'Spese fisse',
        spiegazione: 'Le spese che paghi ogni mese quasi sempre uguali: casa, bollette, spesa, trasporti.',
      },
      {
        termine: 'Spese variabili',
        spiegazione: 'Le spese che cambiano di mese in mese: svago, vestiti, regali.',
      },
      {
        termine: 'Fondo per gli imprevisti',
        spiegazione: 'I soldi messi da parte per una spesa inattesa o un mese senza stipendio.',
      },
      {
        termine: 'Conto separato',
        spiegazione: 'Un secondo conto, usato solo per il risparmio. Rende più difficile spenderlo per caso.',
      },
      {
        termine: 'Trasferimento automatico',
        spiegazione: 'Un bonifico o un giroconto che la banca fa da solo, in una data fissa di ogni mese.',
      },
    ],
    passi: [
      {
        titolo: 'Fai la lista delle spese fisse',
        testo:
          'Prendi 3 mesi di estratti conto. Segna affitto o mutuo, bollette, spesa, trasporti e abbonamenti. Somma tutto.',
      },
      {
        titolo: 'Scegli una somma da risparmiare',
        testo:
          'Parti da una cifra che riesci a tenere per 3 mesi. Anche 50 € al mese sono un buon inizio.',
      },
      {
        titolo: 'Attiva il trasferimento automatico',
        testo:
          'Apri un conto separato e programma un trasferimento il giorno dello stipendio. Così il risparmio esce prima delle spese.',
      },
      {
        titolo: 'Controlla dopo 3 mesi e correggi',
        testo:
          'Guarda se il piano ha funzionato. Se no, abbassa la somma. Se sì, aumenta un poco.',
      },
      {
        titolo: 'Una volta l’anno controlla bollette e conto',
        testo:
          'Confronta le offerte di luce e gas e i costi del conto corrente. Piccole spese fisse pesano ogni anno.',
      },
    ],
    controlli: [
      'Hai scritto le spese fisse di un mese.',
      'Hai scelto una somma fissa da risparmiare.',
      'Hai programmato il trasferimento automatico.',
      'Hai un conto separato per il risparmio.',
    ],
    quantoCiVuole: [
      'Elencare le spese richiede 20 minuti, con gli estratti conto a portata di mano.',
      'Aprire un conto separato richiede di solito pochi giorni.',
      'Il controllo dopo 3 mesi richiede 10 minuti.',
    ],
    quandoNo: [
      'Se hai debiti con interessi alti, prima conviene guardare quelli: il costo degli interessi può superare il rendimento del risparmio.',
      'Se lo stipendio cambia molto da mese a mese, fissa una percentuale invece di una cifra uguale.',
      'Se in casa le spese sono in comune, il piano va fatto insieme a chi divide i conti.',
      'Se il risparmio serve tra pochi mesi, non usarlo per investimenti che possono perdere valore.',
    ],
    seSbagli: [
      {
        titolo: 'Risparmi quello che avanza a fine mese',
        testo: 'Spesso non avanza niente. Metti da parte la somma subito, il giorno dello stipendio.',
      },
      {
        titolo: 'Tieni il risparmio sul conto di tutti i giorni',
        testo: 'Finisce per pagare spese quotidiane. Usa un conto separato.',
      },
      {
        titolo: 'Parti con una cifra troppo alta',
        testo: 'Dopo due mesi abbandoni il piano. Meglio una somma piccola ma costante.',
      },
    ],
  },
};
