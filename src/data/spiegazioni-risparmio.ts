import type { Spiegazione } from './tipi';

export const spiegazioniRisparmio: Record<string, Spiegazione> = {
  'ridurre-bolletta-luce': {
    dueRighe:
      'Per spendere meno in bolletta devi agire su due leve: consumare meno energia e pagare meno ogni chilowattora.',
    paroleSemplici: [
      'La prima leva è il consumo. Un frigorifero vecchio può costare 80 € all’anno in più di uno nuovo.',
      'La seconda è il prezzo. Puoi cambiare fornitore o scegliere un’offerta con prezzo fisso, senza toccare il contatore.',
      'Esempio: una casa che consuma 2.700 kWh all’anno paga circa 900 €. Con 300 kWh in meno risparmi un centinaio di euro.',
      'Le luci a LED costano poco e durano anni. Sostituire cinque lampadine si ripaga in pochi mesi.',
      'Le fasce orarie contano solo con la tariffa bioraria. Con il prezzo unico cambia poco consumare di sera.',
    ],
    glossario: [
      {
        termine: 'LED',
        spiegazione:
          'Le lampadine a diodi, che consumano molto meno delle vecchie a incandescenza e durano più a lungo.',
      },
      {
        termine: 'kWh',
        spiegazione: 'Il chilowattora, l’unità che misura l’energia consumata e fatturata.',
      },
      {
        termine: 'Fascia oraria',
        spiegazione:
          'Le tre parti della giornata in cui il prezzo può cambiare: F1 è il giorno feriale, F2 e F3 sono sera e notte.',
      },
      {
        termine: 'Standby',
        spiegazione:
          'Il consumo di un apparecchio spento ma ancora collegato alla presa. Può valere decine di euro all’anno.',
      },
      {
        termine: 'Classe energetica',
        spiegazione:
          'L’etichetta che dice quanto consuma un elettrodomestico. Le classi alte costano meno in bolletta.',
      },
      {
        termine: 'Timer',
        spiegazione: 'Un orologio che accende e spegne un apparecchio a un’ora precisa, senza intervento tuo.',
      },
    ],
    passi: [
      {
        titolo: 'Prendi il consumo degli ultimi dodici mesi',
        testo:
          'Somma i kWh delle ultime bollette. Quel numero è il tuo punto di partenza, non una media nazionale.',
      },
      {
        titolo: 'Trova i tre apparecchi che pesano di più',
        testo:
          'Frigorifero, riscaldamento e lavatrice di solito sono in cima. Misurarli serve più che cambiare tutte le lampadine.',
      },
      {
        titolo: 'Sostituisci le luci e stacca lo standby',
        testo:
          'Metti lampadine a LED nelle stanze più usate. Collega televisione e computer a una ciabatta con interruttore.',
      },
      {
        titolo: 'Confronta due offerte con la somma annua',
        testo:
          'Usa il tuo consumo annuo e confronta il costo totale, non lo sconto del primo mese.',
      },
    ],
    controlli: [
      'Conosci il tuo consumo annuo in kWh.',
      'Hai sostituito le lampadine più usate.',
      'Hai tolto lo standby dalle prese principali.',
      'Hai confrontato due offerte sul totale annuo.',
    ],
    quantoCiVuole: [
      'Leggere il consumo annuo richiede dieci minuti.',
      'Cambiare cinque lampadine richiede mezz’ora e costa da 15 € a 30 €.',
      'Un risparmio realistico sta fra il 10% e il 20% della bolletta, in un anno.',
    ],
    quandoNo: [
      'Il riscaldamento è elettrico: il consumo dipende dal clima e dall’isolamento, non dalle abitudini.',
      'La casa è in affitto e non puoi cambiare gli elettrodomestici.',
      'Hai una tariffa a prezzo fisso ancora in corso: cambiare fornitore può costare un’uscita anticipata.',
      'Consumi già poco: sotto i 1.500 kWh annui, il margine è di poche decine di euro.',
    ],
    seSbagli: [
      {
        titolo: 'Cambi solo le lampadine',
        testo:
          'Il risparmio è di pochi euro. Parti dagli apparecchi che consumano di più, non dai più facili.',
      },
      {
        titolo: 'Scegli l’offerta dallo sconto',
        testo:
          'Lo sconto del primo mese vale poco. Guarda prezzo per kWh e quota fissa su dodici mesi.',
      },
      {
        titolo: 'Dimentichi le fasce orarie',
        testo:
          'Con la tariffa bioraria, lavare di giorno costa più che di sera. Sposta i consumi grandi nelle ore giuste.',
      },
    ],
  },

  'consumi-elettrodomestici': {
    dueRighe:
      'Per sapere quanto costa un elettrodomestico, moltiplica i watt per le ore di uso e per il prezzo dell’energia.',
    paroleSemplici: [
      'Ogni apparecchio ha una potenza scritta in watt, per esempio 2.000 W per un forno.',
      'Se lo usi un’ora, consuma 2 kWh: duemila watt per un’ora fanno due chilowattora.',
      'Esempio: 2 kWh a 0,30 € per kWh costano 0,60 €. Un forno acceso un’ora al giorno, per un mese, costa circa 18 €.',
      'Gli apparecchi che scaldano consumano molto: forno, ferro da stiro, phon. Quelli che raffreddano, come il frigorifero, consumano piano ma sempre.',
      'L’etichetta energetica ti dà già il consumo annuo. Per il frigorifero è il numero più utile.',
    ],
    glossario: [
      {
        termine: 'Watt',
        spiegazione: 'L’unità di misura della potenza. Dice quanta energia un apparecchio usa in un istante.',
      },
      {
        termine: 'kWh',
        spiegazione: 'Il chilowattora: l’energia consumata in un’ora da un apparecchio da 1.000 watt.',
      },
      {
        termine: 'Potenza',
        spiegazione: 'La velocità con cui un apparecchio consuma energia. Si misura in watt o chilowatt.',
      },
      {
        termine: 'Classe energetica',
        spiegazione: 'L’etichetta con le lettere dalla A alla G. Le classi alte consumano meno.',
      },
      {
        termine: 'Consumo annuo',
        spiegazione: 'L’energia che un apparecchio usa in un anno, indicata sull’etichetta in kWh.',
      },
    ],
    passi: [
      {
        titolo: 'Trova la potenza',
        testo:
          'Cerca l’etichetta dietro o sotto l’apparecchio. La potenza è scritta in watt, a volte in chilowatt.',
      },
      {
        titolo: 'Stima le ore di uso',
        testo:
          'Conta quanto lo usi davvero in un giorno. Per il forno, un’ora. Per il frigorifero, ventiquattro ore ma con un consumo medio molto più basso.',
      },
      {
        titolo: 'Calcola i kWh',
        testo:
          'Moltiplica i watt per le ore e dividi per mille. Ottieni i kWh del giorno. Poi moltiplica per il prezzo.',
      },
      {
        titolo: 'Confronta con l’etichetta',
        testo:
          'Per gli apparecchi sempre accesi, usa il consumo annuo dell’etichetta. È più preciso del calcolo a mano.',
      },
    ],
    controlli: [
      'La potenza è quella dell’etichetta, non del manuale.',
      'Le ore sono realistiche, non ideali.',
      'Hai usato il prezzo per kWh della tua bolletta.',
      'Per il frigorifero hai guardato il consumo annuo.',
    ],
    quantoCiVuole: [
      'Il calcolo richiede due minuti con la calcolatrice.',
      'Misurare i consumi reali con un misuratore da presa richiede un giorno di osservazione.',
      'Un misuratore costa da 15 € a 30 € e si usa per tutti gli apparecchi.',
    ],
    quandoNo: [
      'La potenza indicata è il massimo, non il consumo medio: forno e lavatrice lavorano a cicli.',
      'Il frigorifero consuma in modo continuo: il calcolo a ore non funziona bene.',
      'Il prezzo dell’energia cambia con la fascia oraria: un unico prezzo dà solo una stima.',
      'Gli apparecchi vecchi consumano più di quanto dichiarato da nuovi.',
    ],
    seSbagli: [
      {
        titolo: 'Usi la potenza massima come media',
        testo:
          'Sovrastimi il consumo. Per gli apparecchi a ciclo, usa il consumo per lavaggio indicato nel manuale.',
      },
      {
        titolo: 'Dimentichi il prezzo al kWh',
        testo:
          'I watt da soli non dicono nulla. Senza il prezzo non sai quanto spendi.',
      },
      {
        titolo: 'Confondi watt e chilowatt',
        testo:
          'Duemila watt sono due chilowatt, non duemila. Un errore di mille volte cambia tutto il conto.',
      },
    ],
  },

  'bonus-sociale': {
    dueRighe:
      'Il bonus sociale è uno sconto in bolletta per le famiglie con reddito basso. Si ottiene con la dichiarazione sostitutiva.',
    paroleSemplici: [
      'Lo Stato paga una parte della tua bolletta di luce, gas e acqua. Non devi chiedere nulla al fornitore.',
      'Il diritto dipende dal reddito della famiglia, misurato con l’indicatore che si chiama ISEE.',
      'Esempio: una famiglia con ISEE sotto 9.530 € ha diritto al bonus elettrico. L’importo dipende da quante persone vivono in casa.',
      'Per ottenere il bonus devi presentare la dichiarazione sostitutiva unica, cioè il documento che calcola l’ISEE.',
      'Lo sconto compare in bolletta in automatico, dopo che l’istituto ha ricevuto la dichiarazione.',
    ],
    glossario: [
      {
        termine: 'ISEE',
        spiegazione:
          'L’indicatore della situazione economica equivalente. Misura il reddito e il patrimonio della famiglia.',
      },
      {
        termine: 'DSU',
        spiegazione:
          'La dichiarazione sostitutiva unica: il modulo con cui si calcola l’ISEE. Si presenta online o al centro di assistenza.',
      },
      {
        termine: 'INPS',
        spiegazione: 'L’istituto che gestisce il bonus sociale e riceve la dichiarazione.',
      },
      {
        termine: 'ARERA',
        spiegazione: 'L’autorità che regola luce, gas e acqua, e che stabilisce le regole del bonus.',
      },
      {
        termine: 'Nucleo familiare',
        spiegazione: 'Le persone che vivono con te e contano nel calcolo dell’ISEE.',
      },
      {
        termine: 'Autocertificazione',
        spiegazione: 'Una dichiarazione che firmi tu, senza allegare documenti, e di cui rispondi.',
      },
    ],
    passi: [
      {
        titolo: 'Calcola l’ISEE',
        testo:
          'Compila la dichiarazione sostitutiva unica con redditi e patrimonio della famiglia. Serve la giacenza media del conto.',
      },
      {
        titolo: 'Controlla la soglia',
        testo:
          'Confronta l’ISEE con la soglia del bonus elettrico. Se sei sotto, hai diritto allo sconto.',
      },
      {
        titolo: 'Verifica il codice del contatore',
        testo:
          'Controlla che i dati della fornitura siano corretti. Un codice sbagliato blocca lo sconto.',
      },
      {
        titolo: 'Aspetta la bolletta successiva',
        testo:
          'Lo sconto compare in automatico, di solito entro due bollette. Non serve chiamare il fornitore.',
      },
    ],
    controlli: [
      'L’ISEE è aggiornato all’anno in corso.',
      'La soglia è rispettata.',
      'Il codice del contatore è corretto.',
      'Lo sconto compare in bolletta.',
    ],
    quantoCiVuole: [
      'La dichiarazione richiede da trenta a sessanta minuti, con i documenti pronti.',
      'L’ISEE dura un anno: va rifatto ogni anno, di solito entro gennaio.',
      'Il bonus elettrico vale da circa 130 € a oltre 200 € all’anno, secondo la famiglia.',
    ],
    quandoNo: [
      'L’ISEE supera la soglia: il bonus non spetta.',
      'La fornitura è intestata a un’altra persona: serve la sua dichiarazione.',
      'La casa è una seconda abitazione: il bonus non si applica.',
      'Hai forniture non domestiche, come un negozio: le regole sono diverse.',
    ],
    seSbagli: [
      {
        titolo: 'Non rinnovi l’ISEE',
        testo:
          'Alla scadenza il bonus si ferma. Rifai la dichiarazione ogni anno, anche se la situazione non è cambiata.',
      },
      {
        titolo: 'Dichiari dati non veri',
        testo:
          'L’INPS controlla e chiede indietro gli importi. Puoi pagare anche una sanzione.',
      },
      {
        titolo: 'Chiami il fornitore invece dell’INPS',
        testo:
          'Il fornitore non decide il bonus. La pratica si segue sul sito dell’INPS.',
      },
    ],
  },

  'costi-conto-corrente': {
    dueRighe:
      'Un conto corrente costa per canone, bolli e commissioni. La somma di queste voci è il suo prezzo vero.',
    paroleSemplici: [
      'Il canone è la cifra fissa che la banca ti addebita ogni mese. Può essere zero o arrivare a dieci euro.',
      'Il bollo è un’imposta di 34,20 € all’anno, se il saldo medio supera 5.000 €. Sotto quella soglia non si paga.',
      'Esempio: canone 3 € al mese più bollo fanno circa 70 € all’anno, prima delle commissioni.',
      'Ogni prelievo allo sportello o ogni bonifico può avere un costo. Le operazioni online di solito costano zero.',
      'Per confrontare due conti, prendi le voci che usi davvero e sommale su dodici mesi.',
    ],
    glossario: [
      {
        termine: 'Canone',
        spiegazione: 'Il costo fisso del conto, addebitato ogni mese o ogni anno.',
      },
      {
        termine: 'Bollo',
        spiegazione:
          'L’imposta di 34,20 € all’anno sul conto. Si paga solo se il saldo medio supera 5.000 €.',
      },
      {
        termine: 'Commissione',
        spiegazione: 'Il costo di una singola operazione, come un bonifico o un prelievo.',
      },
      {
        termine: 'Tasso di interesse',
        spiegazione: 'La percentuale che la banca paga sulla giacenza o chiede su un affidamento.',
      },
      {
        termine: 'Estratto conto',
        spiegazione: 'Il documento che elenca tutte le operazioni del periodo, con date e importi.',
      },
    ],
    passi: [
      {
        titolo: 'Raccogli gli ultimi dodici mesi',
        testo:
          'Scarica gli estratti conto. Serve l’anno intero, perché alcune voci arrivano una volta sola.',
      },
      {
        titolo: 'Somma le voci fisse',
        testo:
          'Canone, bollo e costi di tenuta conto. Sono la parte che paghi anche se non fai nulla.',
      },
      {
        titolo: 'Conta le operazioni a pagamento',
        testo:
          'Guarda bonifici, prelievi e pagamenti. Molti conti online li hanno gratuiti.',
      },
      {
        titolo: 'Confronta il totale annuo',
        testo:
          'Rifai la stessa somma per un conto alternativo. Solo il totale annuo dice quale costa meno.',
      },
    ],
    controlli: [
      'Hai sommato canone e bollo su dodici mesi.',
      'Hai contato le commissioni che paghi davvero.',
      'Hai verificato le condizioni del conto alternativo.',
      'Hai controllato se il bollo si applica al tuo saldo.',
    ],
    quantoCiVuole: [
      'Il confronto richiede circa mezz’ora, con due fogli di condizioni.',
      'Cambiare conto richiede da una a due ore, per trasferire addebiti e stipendio.',
      'La differenza fra un conto caro e uno leggero sta fra 50 € e 150 € all’anno.',
    ],
    quandoNo: [
      'Hai un mutuo o un finanziamento legato al conto: chiudere può avere conseguenze.',
      'Sei sotto i 5.000 € di saldo medio: il bollo non si paga, e il confronto cambia.',
      'Usi molto lo sportello: i conti online non lo offrono.',
      'Hai un conto cointestato: la chiusura richiede entrambe le firme.',
    ],
    seSbagli: [
      {
        titolo: 'Guardi solo il canone',
        testo:
          'Le commissioni possono costare più del canone. Controlla le operazioni che fai ogni mese.',
      },
      {
        titolo: 'Dimentichi il bollo',
        testo:
          'Sono 34,20 € all’anno che compaiono in un mese solo. Se non li cerchi, non li vedi.',
      },
      {
        titolo: 'Chiudi il conto senza spostare gli addebiti',
        testo:
          'Bollette e stipendio restano appesi. Sposta prima gli addebiti, poi chiudi.',
      },
    ],
  },

  'leggere-estratto-conto': {
    dueRighe:
      'L’estratto conto elenca le operazioni del periodo. Per leggerlo bastano quattro colonne e due saldi.',
    paroleSemplici: [
      'Ogni riga ha una data, una descrizione, un importo e un segno: meno se escono soldi, più se entrano.',
      'Il saldo contabile è il risultato delle operazioni registrate. Il saldo disponibile tiene conto anche di ciò che è in corso.',
      'Esempio: hai 1.000 € contabili e un assegno in arrivo di 200 €. Il disponibile può essere 800 € fino all’incasso.',
      'La colonna valuta indica da quando l’operazione produce interessi. Non coincide sempre con la data.',
      'Se un addebito non lo riconosci, chiedi subito copia del documento che lo giustifica.',
    ],
    glossario: [
      {
        termine: 'Saldo contabile',
        spiegazione: 'La somma delle operazioni già registrate dalla banca, in ordine di data.',
      },
      {
        termine: 'Saldo disponibile',
        spiegazione:
          'I soldi che puoi usare davvero, tenendo conto delle operazioni in corso o non ancora incassate.',
      },
      {
        termine: 'Valuta',
        spiegazione:
          'La data da cui un’operazione produce interessi o viene conteggiata. Può essere diversa dalla data di registrazione.',
      },
      {
        termine: 'Addebito',
        spiegazione: 'Un’uscita di denaro dal conto, per esempio una bolletta o un prelievo.',
      },
      {
        termine: 'Accredito',
        spiegazione: 'Un’entrata di denaro sul conto, per esempio lo stipendio o un rimborso.',
      },
      {
        termine: 'Estratto conto',
        spiegazione: 'Il riepilogo periodico di tutte le operazioni del conto.',
      },
    ],
    passi: [
      {
        titolo: 'Leggi il periodo',
        testo:
          'Controlla l’intervallo di date. Un estratto trimestrale contiene molte più operazioni di uno mensile.',
      },
      {
        titolo: 'Guarda i due saldi',
        testo:
          'Confronta saldo contabile e disponibile. Se sono diversi, c’è un’operazione in corso.',
      },
      {
        titolo: 'Scorri le operazioni una per una',
        testo:
          'Parti dalle voci più grandi. Un addebito che non riconosci va contestato subito, non a fine anno.',
      },
      {
        titolo: 'Controlla le spese ricorrenti',
        testo:
          'Abbonamenti e commissioni si ripetono ogni mese. Sono la parte più facile da tagliare.',
      },
    ],
    controlli: [
      'Il periodo copre tutti i mesi che ti aspetti.',
      'I due saldi tornano con i movimenti.',
      'Non ci sono addebiti che non riconosci.',
      'Le spese ricorrenti sono ancora utili.',
    ],
    quantoCiVuole: [
      'La lettura richiede da dieci a venti minuti per un estratto mensile.',
      'Una contestazione si fa in pochi minuti ed è gratuita. La banca deve rispondere entro tempi precisi.',
      'Un abbonamento dimenticato costa da 5 € a 15 € al mese.',
    ],
    quandoNo: [
      'L’estratto è di un conto cointestato: alcune operazioni le ha fatte l’altra persona.',
      'Ci sono operazioni in valuta estera: il cambio può cambiare l’importo.',
      'La banca applica una data valuta diversa: il saldo può sembrare sbagliato senza esserlo.',
      'Hai un conto di appoggio per un finanziamento: le voci seguono regole diverse.',
    ],
    seSbagli: [
      {
        titolo: 'Non contesti un addebito',
        testo:
          'Il termine per contestare è di solito di tredici mesi. Dopo, recuperare i soldi diventa difficile.',
      },
      {
        titolo: 'Guardi solo il saldo',
        testo:
          'Le spese piccole si sommano. Un caffè al giorno con commissione costa più di quanto pensi.',
      },
      {
        titolo: 'Confondi i due saldi',
        testo:
          'Pensi di avere soldi che non puoi usare. Guarda sempre il disponibile prima di un pagamento.',
      },
    ],
  },
};
