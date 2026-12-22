import type { PaginaChiave } from './tipi';

// Voci della parte 2 delle pagine chiave, divise per dimensione del file.
export const pagineChiaveParte2C: Record<string, PaginaChiave> = {
  'risparmiare-sulla-spesa': {
    inBreve: {
      lead:
        'Per confrontare due formati dello stesso prodotto guarda il prezzo al chilo o al litro. Il prezzo della confezione, da solo, non dice quale costa meno.',
      punti: [
        'Sullo scaffale cerca il prezzo unitario: di solito è scritto in €/kg o €/litro.',
        'Se manca, dividi il prezzo della confezione per i kg o i litri.',
        'Uno sconto in percentuale non basta: confronta sempre il prezzo unitario.',
      ],
    },
    aChiServe: [
      'A chi confronta due formati diversi senza farsi ingannare dallo sconto.',
      'A chi vuole capire perché il prezzo dello scaffale e quello della confezione non bastano.',
    ],
    aChiNo: [
      'A chi compra sempre un solo formato e non lo confronta con altri.',
      'A chi cerca il prezzo più basso in assoluto: conta anche la qualità e quanto prodotto usi davvero.',
    ],
    esempio: {
      titolo: 'Confronto al chilo',
      righe: [
        'Confezione da 500 g a 1,20 €: 1,20 ÷ 0,50 = 2,40 €/kg.',
        'Confezione da 1 kg a 2,10 €: 2,10 €/kg.',
        'Confezione da 500 g in offerta a 0,99 €: 1,98 €/kg.',
      ],
      totale: 'Il formato da 1 kg costa meno al chilo del formato da 500 g a prezzo pieno.',
      nota: 'Esempio di calcolo. Se manca il prezzo unitario, dividi il prezzo per la quantità in chili o litri.',
    },
    dati: {
      titolo: 'Prezzo della confezione e prezzo al chilo',
      colonne: ['Confezione', 'Prezzo', 'Prezzo al chilo'],
      righe: [
        ['500 g', '1,20 €', '2,40 €/kg'],
        ['1 kg', '2,10 €', '2,10 €/kg'],
        ['500 g in offerta', '0,99 €', '1,98 €/kg'],
      ],
      nota: 'Esempio di calcolo. L’ISTAT a novembre 2026 ha rilevato prezzi al consumo in aumento del 5,4% in un anno; il carrello della spesa del 2,2%.',
      fonte: {
        nome: 'ISTAT — Prezzi al consumo, novembre 2026 (comunicato stampa del 16 dicembre 2026)',
        url: 'https://www.istat.it/comunicato-stampa/prezzi-al-consumo-novembre-2026/',
        verificato: '16 dicembre 2026',
      },
    },
    faq: [
      {
        domanda: 'Perché il prezzo al chilo è più utile del prezzo della confezione?',
        risposta:
          'Perché mette a confronto la stessa quantità di prodotto. Una confezione più grande può costare meno al chilo anche se il prezzo totale è più alto.',
      },
      {
        domanda: 'Come si calcola il prezzo al chilo?',
        risposta:
          'Dividi il prezzo della confezione per la quantità in chilogrammi. Una confezione da 500 g costa 1,20 €: 1,20 diviso 0,50 fa 2,40 €/kg.',
      },
      {
        domanda: 'Lo sconto in volantino è sempre conveniente?',
        risposta:
          'No. Uno sconto può essere calcolato su un prezzo già gonfiato. Confronta il prezzo unitario con quello di un prodotto simile e con il prezzo dei giorni prima.',
      },
      {
        domanda: 'Il formato grande conviene sempre?',
        risposta:
          'No. Conviene solo se consumi tutto il prodotto prima della scadenza e se hai spazio. Il risparmio al chilo è inutile se butti metà confezione.',
      },
      {
        domanda: 'Cosa fare se alla cassa il prezzo è diverso?',
        risposta:
          'Conserva lo scontrino e chiedi subito il rimborso della differenza. Controlla anche che gli sconti siano calcolati sul prezzo giusto.',
      },
    ],
    strumento: {
      href: '/assistente/',
      nome: 'Assistente Soldi Chiari',
      perche: 'Scrivi la tua domanda sulla spesa e ti indica la guida o il calcolo giusto.',
    },
  },

  'bonus-sociale': {
    inBreve: {
      lead:
        'Il bonus sociale è uno sconto in bolletta per le famiglie con reddito basso. Non si chiede con un modulo: serve un ISEE valido e una fornitura intestata a una persona del nucleo.',
      punti: [
        'Dal 1° gennaio 2026 la soglia ISEE è 9.796 € con massimo tre figli a carico, 20.000 € con almeno quattro.',
        'Il contratto deve essere intestato a una persona del nucleo e la fornitura deve essere attiva e domestica.',
        'Lo sconto si attiva con la DSU presentata all’INPS: in bolletta arriva di solito dopo alcuni mesi.',
      ],
    },
    aChiServe: [
      'Famiglie con ISEE sotto la soglia che ricevono bollette di luce, gas o acqua.',
      'Chi ha un ISEE basso ma non vede lo sconto in bolletta e vuole capire perché.',
    ],
    aChiNo: [
      'Chi ha la bolletta intestata al proprietario di casa: il bonus non arriva.',
      'Chi cerca il bonus per disagio fisico: lì serve una domanda separata.',
    ],
    esempio: {
      titolo: 'Bonus elettrico 2026: quanto vale',
      righe: [
        'Nucleo di 1 o 2 persone: 146,00 € all’anno, 12,00 € al mese.',
        'Nucleo di 3 o 4 persone: 186,15 € all’anno, 15,30 € al mese.',
        'Oltre 4 persone: 204,40 € all’anno, 16,80 € al mese.',
      ],
      totale: 'Lo sconto è lo stesso ogni mese e si somma a gas e acqua, se spettano.',
      nota: 'Valori ARERA in vigore dal primo trimestre 2026 fino al 31 dicembre 2026.',
    },
    dati: {
      titolo: 'Bonus sociale elettrico 2026, importi annui',
      colonne: ['Componenti del nucleo', 'Bonus annuo', 'Bonus mensile'],
      righe: [
        ['1 o 2 componenti', '146,00 €', '12,00 €'],
        ['3 o 4 componenti', '186,15 €', '15,30 €'],
        ['Oltre 4 componenti', '204,40 €', '16,80 €'],
      ],
      nota: 'Soglie ISEE 2026: 9.796 € con massimo tre figli a carico, 20.000 € con almeno quattro. Valori ARERA validi fino al 31 dicembre 2026.',
      fonte: {
        nome: 'ARERA — Bonus sociale per disagio economico: quali sono i requisiti',
        url: 'https://www.arera.it/consumatori/bonus-sociale/bonus-sociale-per-disagio-economico/quali-sono-i-requisiti',
        verificato: '10 dicembre 2026',
      },
    },
    faq: [
      {
        domanda: 'Come si ottiene il bonus sociale?',
        risposta:
          'Non c’è una domanda separata per il disagio economico. Presenta la DSU all’INPS per ottenere l’ISEE. Se la fornitura è intestata a una persona del nucleo ed è attiva e domestica, lo sconto si attiva in automatico.',
      },
      {
        domanda: 'Qual è la soglia ISEE per il bonus sociale 2026?',
        risposta:
          'Dal 1° gennaio 2026: 9.796 € per i nuclei con massimo tre figli a carico e 20.000 € per le famiglie con almeno quattro figli a carico. ARERA aggiorna il valore ogni tre anni.',
      },
      {
        domanda: 'Quanto vale il bonus sociale luce nel 2026?',
        risposta:
          '146,00 € all’anno per 1 o 2 componenti, 186,15 € per 3 o 4 componenti, 204,40 € oltre 4 componenti. È lo stesso ogni mese, fino al 31 dicembre 2026.',
      },
      {
        domanda: 'Perché il bonus non arriva anche con un ISEE basso?',
        risposta:
          'Controlla l’intestatario della bolletta e l’uso della fornitura. Se il contratto è intestato a una persona fuori dal nucleo, o la fornitura non è domestica o non è attiva, il bonus non spetta.',
      },
      {
        domanda: 'Il bonus sociale è uguale per luce, gas e acqua?',
        risposta:
          'No. Gli importi cambiano per settore. Lo sconto dell’elettrico si somma a quello del gas e dell’acqua, se spettano. Gli importi aggiornati sono nella pagina ARERA.',
      },
    ],
    strumento: {
      href: '/calcolatori/isee/',
      nome: 'Calcolatore ISEE',
      perche: 'Fai una stima dell’ISEE per capire se puoi rientrare nella soglia.',
    },
  },

  'costi-conto-corrente': {
    inBreve: {
      lead:
        'Un conto corrente costa per canone, bolli e commissioni. La somma di queste voci è il suo prezzo vero.',
      punti: [
        'Il canone è la cifra fissa che la banca addebita ogni mese o ogni anno.',
        'Il bollo è 34,20 € all’anno, se la giacenza media supera 5.000 €.',
        'Per confrontare due conti, somma le voci che usi davvero su dodici mesi.',
      ],
    },
    aChiServe: [
      'A chi vuole calcolare il costo annuo reale del conto, non solo il canone.',
      'A chi vuole capire quale documento contiene tutte le voci di spesa.',
    ],
    aChiNo: [
      'A chi guarda solo il canone: un conto a canone zero può costare più di uno con canone.',
      'A chi non usa il conto: senza operazioni, il costo vero è quasi solo il bollo.',
    ],
    esempio: {
      titolo: 'Esempio: due conti, stesso uso',
      righe: [
        'Conto A: canone 0 €, prelievi e bonifici compresi.',
        'Conto B: canone 72 € all’anno, 24 prelievi a 1 € e 12 bonifici a 1,50 €.',
        'Totale senza bollo: Conto A 0 €, Conto B 114 €.',
      ],
      totale: 'Differenza in un anno: 114 €.',
      nota: 'Esempio didattico con costi ipotetici. Le condizioni reali sono nel documento di sintesi della tua banca.',
    },
    dati: {
      titolo: 'Le voci del costo',
      colonne: ['Voce', 'Come funziona', 'Chi la decide'],
      righe: [
        ['Canone', 'Cifra fissa mensile o annuale', 'La banca'],
        ['Bollo', '34,20 € all’anno se la giacenza media supera 5.000 €', 'Lo Stato'],
        ['Prelievi', 'Costo per ogni prelievo, se previsto', 'La banca'],
        ['Bonifici', 'Costo per ogni bonifico, se previsto', 'La banca'],
        ['Carta', 'Canone annuo o costo per uso', 'La banca'],
      ],
      nota: 'Per il confronto usa il documento di sintesi e un estratto conto di tre mesi.',
      fonte: {
        nome: 'Banca d’Italia — Il conto corrente in parole semplici',
        url: 'https://www.bancaditalia.it/pubblicazioni/guide-bi/guida-conto-corrente/Le_guide_della_Banca_d_Italia_Il_conto_corrente_in_parole_semplici.pdf',
        verificato: '10 dicembre 2026',
      },
    },
    faq: [
      {
        domanda: 'Quanto costa un conto corrente all’anno?',
        risposta:
          'Dipende da canone, bollo e commissioni. Prendi le voci che usi davvero e sommale su dodici mesi. Il canone da solo non dice il costo vero.',
      },
      {
        domanda: 'Quanto è il bollo del conto corrente?',
        risposta:
          'È 34,20 € all’anno per le persone fisiche, se la giacenza media supera 5.000 €. Sotto quella soglia non si paga.',
      },
      {
        domanda: 'Dove trovo tutte le voci di costo?',
        risposta:
          'Nel documento di sintesi che la banca deve consegnarti. Elenca canone, bolli, prelievi, bonifici, carta e altri servizi, con le voci che dipendono dal tuo uso.',
      },
      {
        domanda: 'Un conto a canone zero è sempre conveniente?',
        risposta:
          'Non sempre. Se paghi ogni prelievo o ogni bonifico, il conto può costare più di uno con canone ma operazioni incluse. Conta le operazioni che fai davvero.',
      },
      {
        domanda: 'Come confronto due conti?',
        risposta:
          'Prendi un estratto conto di tre mesi, conta prelievi, bonifici e pagamenti, e applica le condizioni dei due conti. Poi confronta il totale annuo, bollo compreso.',
      },
    ],
    strumento: {
      href: '/calcolatori/spese-mensili/',
      nome: 'Calcolatore spese mensili',
      perche: 'Metti le spese fisse e vedi quanto pesano ogni mese.',
    },
  },

  'abbonamenti-dimenticati': {
    inBreve: {
      lead:
        'Gli abbonamenti si rinnovano da soli. Un controllo di dieci minuti sull’estratto conto può farti risparmiare centinaia di euro all’anno.',
      punti: [
        'Apri l’estratto conto degli ultimi tre mesi e cerca i pagamenti che si ripetono con lo stesso importo.',
        'Per ogni abbonamento controlla la data di rinnovo e quanto preavviso serve per disdire.',
        'Disdici con il canale indicato dal fornitore e chiedi una conferma scritta.',
      ],
    },
    aChiServe: [
      'A chi non ricorda tutti gli abbonamenti attivi e vede addebiti strani sul conto.',
      'A chi vuole disdire prima del rinnovo automatico e conservare la prova.',
    ],
    aChiNo: [
      'A chi non ha ancora guardato l’estratto conto: senza elenco non si disdice nulla.',
      'A chi cerca un rimborso automatico: la disdetta vale dal rinnovo successivo, salvo recesso nei 14 giorni.',
    ],
    esempio: {
      titolo: 'Esempio: tre abbonamenti da 10 € al mese',
      righe: [
        'Tre abbonamenti da 10 € al mese: 30 € al mese.',
        'In un anno: 30 € × 12 = 360 €.',
        'Se disdici quello che non usi, risparmi 120 € all’anno.',
      ],
      totale: 'Un controllo di dieci minuti può valere 120 €.',
      nota: 'Esempio didattico con importi ipotetici. Conta gli abbonamenti che hai davvero.',
    },
    dati: {
      titolo: 'Cosa controllare prima di disdire',
      colonne: ['Cosa', 'Dove lo trovi', 'Perché conta'],
      righe: [
        ['Addebiti ricorrenti', 'Estratto conto degli ultimi tre mesi', 'Fanno emergere gli abbonamenti dimenticati'],
        ['Data di rinnovo', 'Contratto o area clienti', 'Dopo il rinnovo paghi un altro periodo'],
        ['Preavviso richiesto', 'Contratto o condizioni', 'Prima della scadenza la disdetta è più facile'],
        ['Canale di disdetta', 'Contratto o area clienti', 'Un canale sbagliato non vale come disdetta'],
        ['Conferma scritta', 'Email o area clienti', 'Serve come prova se l’addebito torna'],
      ],
      nota: 'Se il contratto è stato firmato online o fuori dal negozio, di norma hai 14 giorni per recedere.',
      fonte: {
        nome: 'MIMIT — Diritto di recesso, domande frequenti',
        url: 'https://www.mimit.gov.it/it/assistenza/domande-frequenti/diritto-di-recesso-domande-frequenti-faq',
        verificato: '16 dicembre 2026',
      },
    },
    faq: [
      {
        domanda: 'Come trovare gli abbonamenti dimenticati?',
        risposta:
          'Apri l’estratto conto degli ultimi tre mesi e segna ogni pagamento che si ripete con lo stesso importo. Quello è un abbonamento. Per ognuno cerca data di rinnovo e preavviso.',
      },
      {
        domanda: 'Quanto preavviso serve per disdire un abbonamento?',
        risposta:
          'Dipende dal contratto. La data di rinnovo e il preavviso sono scritti nel contratto o nell’area clienti. Controllali prima di disdire.',
      },
      {
        domanda: 'Ho 14 giorni per recedere dopo aver firmato online?',
        risposta:
          'Se il contratto è stato firmato online o fuori dal negozio, di norma hai 14 giorni per recedere. Il termine e le modalità sono nel contratto.',
      },
      {
        domanda: 'Come disdire un abbonamento?',
        risposta:
          'Usa il canale indicato dal fornitore, per esempio l’area clienti, una email o una raccomandata, e chiedi una conferma scritta. Conserva la prova di invio.',
      },
      {
        domanda: 'Cosa fare se l’addebito arriva ancora dopo la disdetta?',
        risposta:
          'Controlla l’estratto conto del mese dopo. Se l’addebito arriva ancora, scrivi al fornitore con la prova della disdetta e chiedi il rimborso.',
      },
    ],
    strumento: {
      href: '/calcolatori/risparmio-annuale/',
      nome: 'Calcolatore risparmio annuale',
      perche: 'Metti gli abbonamenti che disdici e vedi quanto risparmi in un anno.',
    },
  },

  'conti-e-carte-senza-costi': {
    inBreve: {
      lead:
        'Un conto senza canone non è sempre gratis. Una carta gratuita può costare cara se la usi spesso.',
      punti: [
        'Il conto di base è gratuito, e senza bollo, con ISEE sotto 11.600 €.',
        'Per i pensionati con pensione annua lorda fino a 18.000 € il canone è gratuito, ma il bollo di 34,20 € si paga.',
        'La portabilità del conto è gratuita e si fa in 12 giorni lavorativi.',
      ],
    },
    aChiServe: [
      'A chi vuole capire quando il conto di base è davvero gratuito.',
      'A chi deve scegliere tra carta di debito, carta a saldo e carta revolving.',
    ],
    aChiNo: [
      'A chi ha già un conto di pagamento in Italia: il conto di base gratuito richiede di essere senza altri conti.',
      'A chi cerca una carta revolving per rateizzare: gli interessi possono pesare molto.',
    ],
    esempio: {
      titolo: 'Esempio: conto ordinario e conto di base',
      righe: [
        'Conto ordinario: 6 € al mese, cioè 72 € all’anno.',
        'Giacenza media sopra 5.000 €: bollo di 34,20 € all’anno.',
        'Totale: 106,20 € all’anno. Con lo stesso uso, il conto di base gratuito costa 0 €.',
      ],
      totale: 'Risparmio: 106,20 € all’anno.',
      nota: 'Esempio didattico. I requisiti per il conto di base gratuito sono ISEE sotto 11.600 € e nessun altro conto di pagamento in Italia.',
    },
    dati: {
      titolo: 'Conto e carta: quando convengono',
      colonne: ['Strumento', 'Quando è gratuito o conviene', 'Cosa controllare'],
      righe: [
        ['Conto di base gratuito', 'ISEE inferiore a 11.600 €: niente canone e niente bollo', 'Operazioni incluse e certificazione ISEE'],
        ['Conto di base per pensionati', 'Pensione annua lorda fino a 18.000 €: canone gratuito', 'Bollo di 34,20 € all’anno'],
        ['Conto ordinario', 'Canone e bollo dipendono dalle condizioni', 'Totale annuo di canone, bollo e operazioni'],
        ['Carta revolving', 'Rateizza il debito, ma con interessi', 'TAEG, rata minima e quota capitale'],
      ],
      nota: 'Fonti: Banca d’Italia, Il conto di base; guida Il conto corrente in parole semplici (agosto 2026).',
      fonte: {
        nome: 'Banca d’Italia — L’economia per tutti: Il conto di base',
        url: 'https://economiapertutti.bancaditalia.it/aree-tematiche/conto-corrente/il-conto-di-base/index.html',
        verificato: '16 dicembre 2026',
      },
    },
    faq: [
      {
        domanda: 'Il conto di base è sempre gratuito?',
        risposta:
          'No. È gratuito, e senza bollo, con ISEE inferiore a 11.600 € e nessun altro conto di pagamento in Italia. Per i pensionati con pensione annua lorda fino a 18.000 € il canone è gratuito, ma il bollo si paga.',
      },
      {
        domanda: 'Cos’è il conto di base?',
        risposta:
          'È un conto essenziale che le banche devono offrire a chiunque. Include operazioni fondamentali, come accredito di stipendio o pensione, bonifici e carta di debito.',
      },
      {
        domanda: 'Che differenza c’è tra carta di debito, carta a saldo e revolving?',
        risposta:
          'La carta di debito preleva dal conto. La carta di credito a saldo rimborsa a fine mese l’intero importo. La revolving rateizza il debito e di solito ha tassi più alti.',
      },
      {
        domanda: 'Quanto costa cambiare conto?',
        risposta:
          'La portabilità è gratuita e la nuova banca trasferisce stipendio, pensioni e addebiti entro 12 giorni lavorativi. Le spese per il trasferimento sono vietate.',
      },
      {
        domanda: 'Quando si paga il bollo sul conto?',
        risposta:
          'Il bollo di 34,20 € all’anno si paga se la giacenza media supera 5.000 €. Il conto di base con ISEE sotto 11.600 € è esente.',
      },
    ],
    strumento: {
      href: '/calcolatori/conto-deposito/',
      nome: 'Calcolatore conto deposito',
      perche: 'Confronta quanto rende un deposito e quanto ti costa il conto.',
    },
  },
  'ricorso-multa': {
    inBreve: {
      lead:
        'Contro una multa hai due strade: il ricorso al Prefetto, che è gratis, o il Giudice di Pace, che costa 43 €. Non puoi fare entrambe.',
      punti: [
        'Prefetto: 60 giorni dalla notifica e nessun contributo da pagare.',
        'Giudice di Pace: 30 giorni (60 se vivi all’estero) e 43 € di contributo unificato fino a 1.100 € di valore.',
        'Se hai già pagato in misura ridotta, il ricorso non si può più fare.',
      ],
    },
    aChiServe: [
      'A chi ha ricevuto un verbale da meno di 60 giorni e vuole capire dove conviene ricorrere.',
      'A chi vuole contestare la multa senza spendere, o sapere quanto costa farla decidere da un giudice.',
    ],
    aChiNo: [
      'A chi ha già pagato la multa in misura ridotta: il pagamento chiude la strada al ricorso.',
      'A chi ha già scelto una delle due strade: la seconda diventa inammissibile.',
    ],
    esempio: {
      titolo: 'Multa da 100 € con un motivo di ricorso',
      righe: [
        'Multa: 100 €.',
        'Ricorso al Prefetto: nessun contributo unificato.',
        'Opposizione al Giudice di Pace: 43 € di contributo unificato (fino a 1.100 € di valore).',
      ],
      totale: 'Scegli una strada sola: Prefetto o Giudice di Pace.',
      nota: 'Il contributo del Giudice di Pace cambia col valore: 43 € fino a 1.100 €, 98 € da 1.100 a 5.200 €, 237 € oltre. Al Prefetto non si paga nulla.',
    },
    dati: {
      titolo: 'Le due strade a confronto',
      colonne: ['Voce', 'Prefetto', 'Giudice di Pace'],
      righe: [
        ['Termine', '60 giorni', '30 giorni (60 se all’estero)'],
        ['Costo', 'Nessuno', 'Contributo unificato da 43 €'],
        ['Chi decide', 'Il Prefetto', 'Un giudice'],
        ['Se i tempi passano', 'Ricorso accolto', 'Il giudice decide comunque'],
        ['Sospensione', 'Non sospende le sanzioni accessorie', 'Solo se richiesta e motivata'],
      ],
      nota: 'Artt. 203, 204 e 204-bis del Codice della Strada; art. 7 D.Lgs. 150/2011; art. 13 D.P.R. 115/2002 per il contributo unificato.',
      fonte: {
        nome: 'Codice della Strada, art. 203 (ACI)',
        url: 'https://aci.gov.it/codice-della-strada/art-203',
        verificato: '10 dicembre 2026',
      },
    },
    faq: [
      {
        domanda: 'Quanto tempo ho per fare ricorso a una multa?',
        risposta:
          '60 giorni dalla notifica per il Prefetto, 30 giorni per il Giudice di Pace. Chi vive all’estero ha 60 giorni per il Giudice di Pace.',
      },
      {
        domanda: 'Quanto costa fare ricorso al Prefetto?',
        risposta:
          'Niente: il ricorso al Prefetto non ha contributo unificato. Si invia all’organo accertatore, per raccomandata o PEC (la posta elettronica certificata, che ha valore legale), entro 60 giorni dalla notifica.',
      },
      {
        domanda: 'Quanto costa il ricorso al Giudice di Pace?',
        risposta:
          '43 € di contributo unificato (la tassa per aprire il procedimento) per controversie fino a 1.100 € di valore. Sono 98 € da 1.100 a 5.200 € e 237 € oltre. Se opponi più verbali, i valori si sommano.',
      },
      {
        domanda: 'Posso fare ricorso al Prefetto e al Giudice di Pace insieme?',
        risposta:
          'No. Le due strade sono alternative: se scegli una, l’altra diventa inammissibile.',
      },
      {
        domanda: 'Cosa succede se il Prefetto non risponde?',
        risposta:
          'L’organo accertatore trasmette gli atti entro 60 giorni e il Prefetto decide entro 120 giorni. Se i termini si sommano e scadono senza ordinanza, il ricorso si intende accolto (art. 204, comma 1-bis).',
      },
    ],
    strumento: {
      href: '/assistente/',
      nome: 'Assistente Soldi Chiari',
      perche: 'Scrivi il tuo caso e ti indica guide e strumenti da aprire, senza inventare numeri.',
    },
  },

  'verbale-oltre-90-giorni': {
    inBreve: {
      lead:
        'La multa deve arrivare entro 90 giorni. Se arriva dopo, puoi chiedere che venga annullata.',
      punti: [
        'Articolo 201, comma 1, Codice della Strada: notifica entro 90 giorni dall’accertamento.',
        'Per gli obbligati in solido il termine è 100 giorni, se la violazione è stata contestata subito al conducente.',
        'Per chi risiede all’estero il termine è di 360 giorni.',
      ],
    },
    aChiServe: [
      'A chi ha ricevuto un verbale e vuole capire se è arrivato in ritardo.',
      'A chi ha conservato la busta o l’avviso di ricevimento con la data di notifica.',
    ],
    aChiNo: [
      'A chi è stato fermato e ha ricevuto il verbale a mano al momento dell’accertamento.',
      'A chi vive all’estero: il termine è di 360 giorni, quindi 90 giorni non bastano per contestare.',
    ],
    esempio: {
      titolo: 'Infrazione il 1° marzo, verbale notificato il 10 giugno',
      righe: [
        'Data dell’accertamento: 1° marzo.',
        'Data di notifica: 10 giugno.',
        'Giorni passati: più di 90.',
      ],
      totale: 'Conserva busta e verbale e chiedi l’annullamento per tardività.',
      nota: 'Se il termine è scaduto non c’è una cifra fissa da recuperare: è la sanzione che non si paga.',
    },
    dati: {
      titolo: 'I tre termini di notifica',
      colonne: ['Situazione', 'Termine', 'Dove sta scritto'],
      righe: [
        ['Trasgressore, quando la violazione non è contestata subito', '90 giorni', 'Art. 201, comma 1'],
        ['Obbligato in solido, se la violazione è stata contestata subito al conducente', '100 giorni', 'Art. 201, comma 1'],
        ['Chi risiede all’estero', '360 giorni', 'Art. 201, comma 1'],
        ['Verbale consegnato a mano al momento dell’accertamento', 'Il termine dei 90 giorni non si applica allo stesso modo', 'Art. 201, comma 1'],
      ],
      nota: 'Articolo 201, comma 5: l’obbligo di pagare si estingue se la notificazione non è stata effettuata nel termine prescritto.',
      fonte: {
        nome: 'Codice della Strada, art. 201 — notificazione del verbale (ACI)',
        url: 'https://aci.gov.it/codice-della-strada/art-201',
        verificato: '10 dicembre 2026',
      },
    },
    faq: [
      {
        domanda: 'Cosa succede se il verbale arriva dopo 90 giorni?',
        risposta:
          'L’obbligo di pagare si estingue (art. 201, comma 5, Codice della Strada). L’importo non è più dovuto, ma il termine si fa valere con un ricorso.',
      },
      {
        domanda: 'Quanti giorni ha la polizia per notificare una multa?',
        risposta:
          '90 giorni dall’accertamento. Se la violazione è stata contestata subito al conducente, il verbale va notificato agli obbligati in solido entro 100 giorni. Per chi risiede all’estero il termine è di 360 giorni.',
      },
      {
        domanda: 'Vale anche se mi hanno dato il verbale a mano?',
        risposta:
          'No. Se la violazione è stata contestata subito, il verbale è già consegnato e il termine dei 90 giorni non si applica allo stesso modo.',
      },
      {
        domanda: 'Come si contano i 90 giorni?',
        risposta:
          'Dal giorno dell’accertamento, che trovi sul verbale. La data di notifica sta sulla relata o sull’avviso di ricevimento della raccomandata: conserva la busta.',
      },
      {
        domanda: 'Devo pagare la multa se il verbale è arrivato in ritardo?',
        risposta:
          'No: se il termine è scaduto, l’intera somma non è dovuta. Non pagare in misura ridotta e prepara il ricorso al Prefetto entro 60 giorni dalla notifica, citando l’articolo 201, comma 5.',
      },
    ],
    strumento: {
      href: '/assistente/',
      nome: 'Assistente Soldi Chiari',
      perche: 'Scrivi il tuo caso e ti indica guide e strumenti da aprire, senza inventare numeri.',
    },
  },

  'rateizzare-multa': {
    inBreve: {
      lead:
        'Rateizzare una multa non è una trattativa. La legge prevede soglie di reddito e un importo minimo per ogni rata.',
      punti: [
        'Serve un reddito imponibile fino a 10.628,16 €, più 1.032,91 € per ogni familiare convivente.',
        'La sanzione deve essere sopra 200 €: sotto quella cifra la rateizzazione non si applica.',
        'Chiedere la rateizzazione vuol dire rinunciare al ricorso al Prefetto e al Giudice di Pace.',
      ],
    },
    aChiServe: [
      'A chi ha una multa sopra 200 € e un reddito basso, con ISEE e ultima dichiarazione dei redditi a portata di mano.',
      'A chi non può pagare tutto in una volta e preferisce rate mensili.',
    ],
    aChiNo: [
      'A chi ha una multa sotto 200 €: la rateizzazione dell’art. 202-bis non si applica.',
      'A chi pensa di fare ricorso: la domanda di rateizzazione fa perdere il diritto al ricorso.',
    ],
    esempio: {
      titolo: 'Multa da 300 €',
      righe: [
        'Multa: 300 € (sopra i 200 € richiesti dalla norma).',
        'Reddito imponibile: fino a 10.628,16 €, più 1.032,91 € per ogni familiare convivente.',
        'Rata minima: 100 €.',
      ],
      totale: 'Con la rata minima, 300 € si pagano in 3 rate.',
      nota: 'Sulle somme rateizzate si applicano interessi al 4,5% annuo. L’autorità risponde entro 90 giorni; senza risposta la domanda si considera respinta.',
    },
    dati: {
      titolo: 'Requisiti della rateizzazione',
      colonne: ['Requisito', 'Valore', 'Nota'],
      righe: [
        ['Reddito imponibile massimo', '10.628,16 €', 'Più 1.032,91 € per ogni familiare convivente'],
        ['Sanzione minima', 'Oltre 200 €', 'Sotto la soglia non si applica'],
        ['Rata minima', '100 €', 'Il numero massimo di rate lo indica l’ufficio'],
        ['Interessi', '4,5% annuo', 'Sulle somme rateizzate'],
        ['Risposta dell’autorità', '90 giorni', 'Senza risposta la domanda si considera respinta'],
      ],
      nota: 'Art. 202-bis del Codice della Strada. I valori di reddito sono aggiornati dalla norma: controlla la fonte prima di presentare la domanda.',
      fonte: {
        nome: 'Codice della Strada, art. 202-bis — pagamento rateale (ACI)',
        url: 'https://aci.gov.it/codice-della-strada/art-202-bis',
        verificato: '11 dicembre 2026',
      },
    },
    faq: [
      {
        domanda: 'Come si rateizza una multa?',
        risposta:
          'Presenta domanda all’autorità che ha emesso il verbale, allegando ISEE e ultima dichiarazione dei redditi. Deve esserci un reddito imponibile entro la soglia di legge e una sanzione sopra 200 €.',
      },
      {
        domanda: 'Qual è la soglia di reddito per rateizzare una multa?',
        risposta:
          'Reddito imponibile fino a 10.628,16 €, più 1.032,91 € per ogni familiare convivente. La sanzione deve essere sopra 200 €.',
      },
      {
        domanda: 'Si può rateizzare una multa sotto 200 €?',
        risposta:
          'No. La rateizzazione prevista dall’art. 202-bis del Codice della Strada si applica alle sanzioni sopra 200 €.',
      },
      {
        domanda: 'Se chiedo la rateizzazione posso ancora fare ricorso?',
        risposta:
          'No. La domanda di rateizzazione fa perdere il diritto al ricorso al Prefetto e al Giudice di Pace. Scegli una strada sola.',
      },
      {
        domanda: 'Quanto si paga di interessi sulla rateizzazione?',
        risposta:
          'Sulle somme rateizzate si applicano interessi al 4,5% annuo. L’autorità risponde entro 90 giorni; senza risposta la domanda si considera respinta.',
      },
    ],
    strumento: {
      href: '/assistente/',
      nome: 'Assistente Soldi Chiari',
      perche: 'Scrivi il tuo caso e ti indica guide e strumenti da aprire, senza inventare numeri.',
    },
  },

  'autovelox-omologazione': {
    inBreve: {
      lead:
        'Per la Cassazione non basta che l’autovelox sia approvato: deve anche essere omologato. Molti verbali sono stati annullati per questo.',
      punti: [
        'Articolo 45, comma 6, Codice della Strada: i dispositivi devono essere approvati e omologati.',
        'Cassazione, ordinanza 18 aprile 2024, n. 10505: l’approvazione da sola non basta.',
        'Il decreto del Ministero delle Infrastrutture dell’8 giugno 2026 disciplina omologazione, taratura e verifica.',
      ],
    },
    aChiServe: [
      'A chi ha ricevuto una multa da autovelox e vuole controllare il verbale.',
      'A chi deve decidere se fare ricorso e cerca un motivo tecnico.',
    ],
    aChiNo: [
      'A chi non ha il verbale: senza il documento non si controlla nulla.',
      'A chi pensa che ogni autovelox sia irregolare: serve un motivo concreto, da valutare nel ricorso.',
    ],
    esempio: {
      titolo: 'Controlla cosa dice il verbale',
      righe: [
        'Ricevi una multa da un autovelox.',
        'Cerca nel verbale la parola «approvato» e la parola «omologato».',
        'Se c’è solo «approvato», il punto si può far valere nel ricorso.',
      ],
      totale: 'Il motivo va valutato con i documenti: non basta una supposizione.',
      nota: 'Esempio didattico. Le regole e le decisioni dei giudici possono cambiare: controlla le fonti.',
    },
    dati: {
      titolo: 'Approvazione e omologazione',
      colonne: ['Aspetto', 'Cosa dice la regola', 'Fonte'],
      righe: [
        ['Approvazione', 'Il dispositivo è approvato per l’uso', 'Art. 45, comma 6, Codice della Strada'],
        ['Omologazione', 'Il dispositivo è omologato: non basta l’approvazione', 'Cassazione, ord. 18 aprile 2024, n. 10505'],
        ['Nuovo decreto', 'Disciplina omologazione, taratura e verifica', 'Decreto MIT 8 giugno 2026 (GU 11 luglio 2026)'],
        ['Ricorso', 'Il punto si fa valere con un motivo concreto', 'Valuta con un professionista'],
      ],
      nota: 'Le decisioni dei giudici valgono per il singolo caso. Controlla sempre il verbale e la fonte ufficiale.',
      fonte: {
        nome: 'Codice della Strada, art. 45, comma 6 — approvazione e omologazione dei dispositivi (ACI)',
        url: 'https://aci.gov.it/codice-della-strada/art-45',
        verificato: '10 dicembre 2026',
      },
    },
    faq: [
      {
        domanda: 'Autovelox approvato ma non omologato: la multa è valida?',
        risposta:
          'Per la Cassazione (ordinanza 18 aprile 2024, n. 10505) l’approvazione non basta: il dispositivo deve essere anche omologato. Il motivo si fa valere nel ricorso e va valutato sul caso concreto.',
      },
      {
        domanda: 'Cosa dice l’articolo 45 del Codice della Strada?',
        risposta:
          'Al comma 6 prevede che i dispositivi di rilevamento siano approvati e omologati. Serve rispettare le condizioni di uso e di taratura.',
      },
      {
        domanda: 'Come verifico se l’autovelox è omologato?',
        risposta:
          'Controlla il verbale: cerca la parola «omologato» oltre a «approvato». Puoi chiedere all’ente che ha emesso il verbale la documentazione sul dispositivo.',
      },
      {
        domanda: 'Cosa cambia con il decreto del 2026?',
        risposta:
          'Il decreto del Ministero delle Infrastrutture dell’8 giugno 2026, pubblicato in Gazzetta Ufficiale l’11 luglio 2026, disciplina omologazione, taratura e verifica degli autovelox. Controlla il testo ufficiale per i dettagli.',
      },
      {
        domanda: 'Devo pagare la multa se faccio ricorso?',
        risposta:
          'Dipende dalla strada che scegli. Il ricorso al Prefetto è gratuito, quello al Giudice di Pace ha un contributo unificato. Se paghi in misura ridotta, il ricorso non si può più fare.',
      },
    ],
    strumento: {
      href: '/trucchi/ricorso-multa/',
      nome: 'Ricorso alla multa: le due strade',
      perche: 'Per scegliere tra Prefetto e Giudice di Pace e conoscere termini e costi.',
    },
  },

  'comprare-casa-portogallo': {
    inBreve: {
      lead:
        'Dal 25 maggio 2026 i non residenti pagano in Portogallo un’IMT (imposta di trasferimento) del 7,5% fisso. L’IMI annuale è 0,3-0,45% sul valore catastale.',
      punti: [
        'Su una casa da 300.000 €: IMT 22.500 € più stamp duty 0,8%, cioè 2.400 €.',
        'L’IMI annuale è 0,3-0,45% del valore catastale (VPT): su 300.000 € sono 900-1.350 € all’anno.',
        'I mutui per stranieri richiedono il NIF (codice fiscale portoghese) e un conto locale.',
      ],
    },
    aChiServe: [
      'Italiani che comprano una casa in Portogallo e vogliono calcolare le imposte.',
      'Chi vuole capire IMT, IMI e requisiti per il mutuo prima di fare un’offerta.',
    ],
    aChiNo: [
      'Chi compra da residente fiscale in Portogallo: le aliquote IMT sono diverse.',
      'Chi cerca una consulenza fiscale sul proprio caso: questa è informazione generale.',
    ],
    esempio: {
      titolo: 'Casa da 300.000 €: imposte per un non residente',
      righe: [
        'IMT 7,5% fisso: 300.000 × 7,5% = 22.500 €.',
        'Stamp duty 0,8%: 2.400 €.',
        'Totale imposte di acquisto: 24.900 €.',
      ],
      totale: 'Più l’IMI ogni anno: 900-1.350 € su un VPT di 300.000 €.',
      nota: 'Esempio didattico. I residenti pagano meno: circa 10.542 € di IMT su 300.000 €.',
    },
    dati: {
      titolo: 'Le imposte sulla casa in Portogallo',
      colonne: ['Voce', 'Aliquota o regola', 'Esempio su 300.000 €'],
      righe: [
        ['IMT non residenti (dal 25 maggio 2026)', '7,5% fisso', '22.500 €'],
        ['Stamp duty', '0,8%', '2.400 €'],
        ['IMI annuale', '0,3-0,45% sul VPT', '900-1.350 € all’anno'],
        ['Mutuo per stranieri', 'LTV tipico 70-80%, NIF e conto locale', 'Dipende dalla banca'],
        ['Eccezioni al 7,5%', 'Residenza fiscale entro 2 anni o affitto a ≤2.300 €/mese per 36 mesi', 'Puoi chiedere il rimborso della differenza'],
      ],
      nota: 'Fonti: AT Portugal, IMT rates 2026; Decreto-Legge 97/2026 per i non residenti. I valori possono cambiare: controlla le fonti ufficiali.',
      fonte: {
        nome: 'AT Portugal — IMT rates 2026',
        url: 'https://info.portaldasfinancas.gov.pt/pt/apoio_contribuinte/Folhetos_informativos/Documents/SFP-Taxas-2026.pdf',
        verificato: '19 dicembre 2026',
      },
    },
    faq: [
      {
        domanda: 'Quanto paga un italiano che compra casa in Portogallo?',
        risposta:
          'Dal 25 maggio 2026 i non residenti pagano un’IMT del 7,5% fisso sul valore tassabile, più stamp duty dello 0,8%. Su 300.000 € sono 22.500 € di IMT e 2.400 € di stamp duty.',
      },
      {
        domanda: 'Quanto è l’IMI in Portogallo?',
        risposta:
          'L’IMI è dello 0,3-0,45% sul valore catastale (VPT). Su un VPT di 300.000 € sono 900-1.350 € all’anno. Si paga in una o più rate secondo l’importo.',
      },
      {
        domanda: 'Ci sono eccezioni all’IMT del 7,5% per i non residenti?',
        risposta:
          'Sì, in tre casi. Se diventi residente fiscale entro 2 anni. Se affitti la casa a non più di 2.300 € al mese per almeno 36 mesi nei primi 5 anni. Oppure se eri già residente. In questi casi puoi chiedere il rimborso della differenza.',
      },
      {
        domanda: 'Un italiano può ottenere un mutuo in Portogallo?',
        risposta:
          'Sì, le banche portoghesi concedono mutui a stranieri. Di solito il finanziamento copre il 70-80% del valore (LTV). Servono il NIF (codice fiscale portoghese) e un conto bancario locale.',
      },
      {
        domanda: 'Come si paga l’IMI?',
        risposta:
          'Si paga in una rata a maggio se l’importo è fino a 100 €. In due rate a maggio e novembre da 100 a 500 €. In tre rate a maggio, agosto e novembre sopra 500 €.',
      },
    ],
    strumento: {
      href: '/assistente/',
      nome: 'Assistente Soldi Chiari',
      perche: 'Scrivi la tua domanda sulla casa all’estero e ti indica le guide da aprire.',
    },
  },
};
