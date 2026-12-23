export type LinkBlocco = {
  href: string;
  testo: string;
};

export type CasoBlocco = {
  titolo: string;
  azioni: string[];
  link: LinkBlocco[];
};

export type BloccoCalcolatore = {
  prima: {
    righe: string[];
    tempo: string;
  };
  dopo: {
    casi: CasoBlocco[];
    nota?: string;
  };
};

export const blocchiCalcolatoriIt: Record<string, BloccoCalcolatore> = {
  'stipendio-netto': {
    prima: {
      righe: [
        'Avere a portata di mano: la RAL del contratto o della Certificazione Unica, le mensilità (12, 13 o 14), la regione di residenza fiscale e l’aliquota comunale (di norma 0,8%). Se puoi, indica anche i giorni lavorati e il tipo di contratto.',
      ],
      tempo: '2 minuti',
    },
    dopo: {
      casi: [
        {
          titolo: 'RAL fino a 28.000 €',
          azioni: [
            'Confronta la stima con il cedolino vero: lo scarto tipico è dell’1-3%.',
            'Controlla la detrazione da lavoro: 1.955 € fino a 15.000 € di reddito, poi diminuisce.',
          ],
          link: [
            { href: '/busta-paga/come-leggerla/', testo: 'Come leggere la busta paga' },
            { href: '/tasse/come-si-calcola-irpef/', testo: 'Come si calcola l’IRPEF' },
          ],
        },
        {
          titolo: 'RAL da 28.000 a 50.000 €',
          azioni: [
            'Ricorda che solo la parte sopra 28.000 € paga il 33%; la prima parte resta al 23%.',
            'Con 30.000 € di RAL in Lombardia e 13 mensilità, l’esempio dà circa 23.426 € netti all’anno, cioè 1.802 € al mese.',
            'Vedi come cambia il netto con un aumento usando il simulatore.',
          ],
          link: [
            { href: '/calcolatori/aumento-stipendio/', testo: 'Simulatore aumento stipendio' },
            { href: '/tasse/come-si-calcola-irpef/', testo: 'Come si calcola l’IRPEF' },
          ],
        },
        {
          titolo: 'RAL oltre 50.000 €',
          azioni: [
            'La parte sopra 50.000 € paga il 43%.',
            'Controlla l’addizionale della tua regione e del tuo Comune e confronta due offerte di lavoro.',
          ],
          link: [
            { href: '/tasse/addizionali/', testo: 'Addizionali regionali e comunali' },
            { href: '/calcolatori/aumento-stipendio/', testo: 'Simulatore aumento stipendio' },
          ],
        },
      ],
      nota: 'Informazione, non consulenza: il risultato è una stima e la busta paga vera dipende dal contratto e dal conguaglio.',
    },
  },

  'rata-mutuo': {
    prima: {
      righe: [
        'Avere a portata di mano: l’importo del mutuo, la durata in anni, il TAN del preventivo e il tipo di tasso. Se vuoi vedere il peso sulla busta, indica anche il tuo stipendio netto mensile.',
      ],
      tempo: '2 minuti',
    },
    dopo: {
      casi: [
        {
          titolo: 'Rata entro un terzo del netto',
          azioni: [
            'Confronta almeno due preventivi sul TAEG, non solo sulla rata.',
            'Se è prima casa, controlla la detrazione del 19% sugli interessi, fino a 4.000 € all’anno.',
          ],
          link: [
            { href: '/trucchi/rinegoziare-mutuo/', testo: 'Rinegoziare il mutuo' },
            { href: '/trucchi/interessi-mutuo-detrazione/', testo: 'Detrazione interessi mutuo' },
          ],
        },
        {
          titolo: 'Rata intorno a un terzo del netto',
          azioni: [
            'Con 1.900 € netti al mese, un terzo è circa 633 €: la rata di esempio (632,41 € su 150.000 € in 30 anni al 3%) sta qui.',
            'Prova nel calcolatore la stessa cifra in 20 anni: la rata sale e gli interessi totali scendono.',
          ],
          link: [
            { href: '/trucchi/surroga-gratuita/', testo: 'Surroga gratuita' },
            { href: '/trucchi/estinzione-anticipata/', testo: 'Estinzione anticipata' },
          ],
        },
        {
          titolo: 'Rata oltre un terzo del netto',
          azioni: [
            'Chiedi il TAEG e il preventivo europeo standardizzato alla banca.',
            'Valuta la surroga, gratuita per legge, o la rinegoziazione prima di allungare il mutuo.',
          ],
          link: [
            { href: '/trucchi/surroga-gratuita/', testo: 'Surroga gratuita' },
            { href: '/trucchi/rinegoziare-mutuo/', testo: 'Rinegoziare il mutuo' },
          ],
        },
      ],
      nota: 'Informazione, non consulenza: la simulazione non è un’offerta e non conosce il tuo merito di credito.',
    },
  },

  isee: {
    prima: {
      righe: [
        'Avere a portata di mano: i redditi di due anni prima, il saldo di conti e risparmi al 31 dicembre dell’anno prima, il valore IMU della casa, il mutuo residuo, l’affitto annuo e il numero di persone del nucleo.',
      ],
      tempo: '3 minuti',
    },
    dopo: {
      casi: [
        {
          titolo: 'Sotto 9.796 € (o 20.000 € con almeno 4 figli a carico)',
          azioni: [
            'Controlla il bonus sociale luce, gas e acqua: con questo ISEE si attiva in automatico se la fornitura è intestata a una persona del nucleo.',
            'Se l’ISEE resta sotto 11.600 €, chiedi il conto di base gratuito e senza bollo.',
          ],
          link: [
            { href: '/risparmio/bonus-sociale/', testo: 'Il bonus sociale luce, gas e acqua' },
            { href: '/trucchi/bonus-sociale-automatico/', testo: 'Bonus sociale automatico' },
            { href: '/risparmio/conti-e-carte-senza-costi/', testo: 'Conti e carte senza costi' },
          ],
        },
        {
          titolo: 'Tra 9.796 € e 30.000 €',
          azioni: [
            'Se l’ISEE è sotto 11.600 €, verifica il conto di base gratuito.',
            'Con un ISEE fino a 30.000 € controlla la sospensione delle rate del mutuo prima casa.',
            'Presenta la DSU se ti serve per assegno unico, mense, rette o altre agevolazioni.',
          ],
          link: [
            { href: '/risparmio/conti-e-carte-senza-costi/', testo: 'Conti e carte senza costi' },
            { href: '/trucchi/sospendere-rate-mutuo/', testo: 'Sospendere le rate del mutuo' },
            { href: '/tasse/isee-2027-dsu/', testo: 'ISEE 2027 e DSU' },
          ],
        },
        {
          titolo: 'Oltre 30.000 €',
          azioni: [
            'Il bonus sociale e la sospensione delle rate del mutuo non sono disponibili a queste soglie.',
            'Fai comunque la DSU se ti serve per altre agevolazioni: il valore ufficiale lo dà solo l’INPS.',
          ],
          link: [
            { href: '/tasse/isee-2027-dsu/', testo: 'ISEE 2027 e DSU' },
            { href: '/risparmio/bonus-sociale/', testo: 'Il bonus sociale luce, gas e acqua' },
          ],
        },
      ],
      nota: 'Informazione, non consulenza: il calcolatore stima l’ISEE ordinario. L’attestazione ufficiale arriva solo dalla DSU elaborata dall’INPS.',
    },
  },

  bolletta: {
    prima: {
      righe: [
        'Avere a portata di mano: l’ultima bolletta della luce con i kWh del periodo e il prezzo della materia energia in €/kWh. Scegli se l’uso è casa (IVA 10%) o altri usi (IVA 22%).',
      ],
      tempo: '2 minuti',
    },
    dopo: {
      casi: [
        {
          titolo: 'Meno di 41,25 €',
          azioni: [
            'Controlla il costo medio per kWh dividendo il totale della bolletta per i kWh.',
            'Confronta il prezzo al kWh con il mese prima: se sale, è cambiato il prezzo, non solo il consumo.',
          ],
          link: [
            { href: '/bollette/costo-al-kwh/', testo: 'Quanto costa davvero un kWh' },
            { href: '/bollette/come-leggere-bolletta-luce/', testo: 'Come leggere la bolletta della luce' },
          ],
        },
        {
          titolo: 'Circa 41,25 € (esempio: 250 kWh a 0,15 €/kWh)',
          azioni: [
            'Il totale comprende solo materia energia e IVA: in bolletta si aggiungono trasporto, oneri e imposte.',
            'Se sposti lavatrice e lavastoviglie la sera, prova il confronto tra bioraria e monoraria.',
          ],
          link: [
            { href: '/calcolatori/bioraria-monoraria/', testo: 'Bioraria o monoraria' },
            { href: '/calcolatori/confronto-offerte/', testo: 'Confronto offerte luce e gas' },
          ],
        },
        {
          titolo: 'Più di 41,25 €',
          azioni: [
            'Controlla che i kWh siano letti e non stimati; se serve, fai l’autolettura.',
            'Usa il confronto offerte con i tuoi consumi annui e il Portale Offerte di ARERA.',
          ],
          link: [
            { href: '/trucchi/autolettura-luce-gas/', testo: 'Autolettura di luce e gas' },
            { href: '/bollette/bolletta-troppo-alta/', testo: 'Bolletta troppo alta' },
            { href: '/calcolatori/confronto-offerte/', testo: 'Confronto offerte luce e gas' },
          ],
        },
      ],
      nota: 'Informazione, non consulenza: il conto è solo materia energia e IVA, non l’importo totale della bolletta.',
    },
  },

  gas: {
    prima: {
      righe: [
        'Avere a portata di mano: l’ultima bolletta del gas con il consumo in Smc (o la spesa in euro) e il prezzo della materia gas in €/Smc. Un Smc vale circa 10,7 kWh.',
      ],
      tempo: '2 minuti',
    },
    dopo: {
      casi: [
        {
          titolo: 'Meno di 66 € (esempio: 120 Smc a 0,50 €/Smc)',
          azioni: [
            'Controlla gli Smc in bolletta e se il consumo è letto o stimato.',
            'Confronta il prezzo in €/Smc con quello della tua offerta attuale.',
          ],
          link: [
            { href: '/bollette/come-leggere-bolletta-gas/', testo: 'Come leggere la bolletta del gas' },
            { href: '/trucchi/autolettura-luce-gas/', testo: 'Autolettura di luce e gas' },
          ],
        },
        {
          titolo: 'Circa 66 €',
          azioni: [
            'Il conto è la sola materia gas più IVA al 10%: quote fisse, trasporto, oneri e accisa restano fuori.',
            'Per confrontare con la luce, 120 Smc valgono circa 1.284 kWh.',
          ],
          link: [
            { href: '/bollette/costo-al-kwh/', testo: 'Quanto costa davvero un kWh' },
            { href: '/calcolatori/bolletta/', testo: 'Costo di una bolletta' },
          ],
        },
        {
          titolo: 'Più di 66 €',
          azioni: [
            'Ricorda che l’IVA è al 10% sui primi 480 Smc dell’anno e al 22% sul resto: il calcolatore non divide le due aliquote.',
            'Usa il confronto offerte luce e gas con i tuoi consumi annui.',
          ],
          link: [
            { href: '/calcolatori/confronto-offerte/', testo: 'Confronto offerte luce e gas' },
            { href: '/trucchi/autolettura-luce-gas/', testo: 'Autolettura di luce e gas' },
          ],
        },
      ],
      nota: 'Informazione, non consulenza: il conto non sostituisce la bolletta e i prezzi cambiano con il contratto.',
    },
  },

  'bioraria-monoraria': {
    prima: {
      righe: [
        'Avere a portata di mano: l’ultima bolletta con i kWh divisi per fascia (F1, F2, F3) e i prezzi di monoraria e bioraria dalla scheda sintetica.',
      ],
      tempo: '2 minuti',
    },
    dopo: {
      casi: [
        {
          titolo: 'F1 sotto il 66,7% dei consumi',
          azioni: [
            'Con i prezzi dell’esempio (F1 0,22 €, F23 0,16 €, monoraria 0,20 €) la bioraria costa 552 € contro 600 €: 48 € in meno all’anno su 3.000 kWh.',
            'Chiedi il cambio tariffa al tuo fornitore: non serve cambiare fornitore.',
            'Sposta lavatrice, lavastoviglie e ricariche in F2 e F3.',
          ],
          link: [
            { href: '/trucchi/bioraria-o-monoraria/', testo: 'Bioraria o monoraria: il trucco delle fasce' },
            { href: '/risparmio/consumi-elettrodomestici/', testo: 'Consumo di un elettrodomestico' },
          ],
        },
        {
          titolo: 'F1 intorno al 66,7%',
          azioni: [
            'Con i prezzi dell’esempio le due tariffe costano quasi uguale: la soglia è il 66,7% di consumi in F1.',
            'Controlla la quota fissa e la durata nella scheda sintetica prima di scegliere.',
          ],
          link: [
            { href: '/bollette/costo-al-kwh/', testo: 'Quanto costa davvero un kWh' },
            { href: '/calcolatori/confronto-offerte/', testo: 'Confronto offerte luce e gas' },
          ],
        },
        {
          titolo: 'F1 sopra il 66,7%',
          azioni: [
            'Con i prezzi dell’esempio conviene la monoraria: sopra il 66,7% di consumi in F1 la bioraria costa di più.',
            'Se non puoi spostare i consumi, resta sulla monoraria e confronta le offerte.',
          ],
          link: [
            { href: '/trucchi/bioraria-o-monoraria/', testo: 'Bioraria o monoraria: il trucco delle fasce' },
            { href: '/calcolatori/confronto-offerte/', testo: 'Confronto offerte luce e gas' },
          ],
        },
      ],
      nota: 'Informazione, non consulenza: il confronto usa prezzi di esempio e non è il totale della bolletta.',
    },
  },

  'confronto-offerte': {
    prima: {
      righe: [
        'Avere a portata di mano: due offerte o schede sintetiche con prezzo energia €/kWh, prezzo gas €/Smc e quota fissa annua; più i consumi annui in kWh e Smc dalla bolletta.',
      ],
      tempo: '3 minuti',
    },
    dopo: {
      casi: [
        {
          titolo: 'Offerta A costa meno',
          azioni: [
            'Controlla nella scheda sintetica durata, quota fissa e condizioni, non solo il prezzo.',
            'Se la differenza è di pochi euro (come i 4 € dell’esempio), valuta se il cambio vale la pena.',
          ],
          link: [
            { href: '/bollette/come-leggere-bolletta-luce/', testo: 'Come leggere la bolletta della luce' },
            { href: '/calcolatori/bolletta/', testo: 'Costo di una bolletta' },
          ],
        },
        {
          titolo: 'Le due offerte costano uguale',
          azioni: [
            'Guarda quota fissa e durata: a parità di costo annuo pesano di più.',
            'Chiedi la scheda sintetica e confronta anche i servizi extra.',
          ],
          link: [
            { href: '/bollette/costo-al-kwh/', testo: 'Quanto costa davvero un kWh' },
            { href: '/trucchi/autolettura-luce-gas/', testo: 'Autolettura di luce e gas' },
          ],
        },
        {
          titolo: 'Offerta B costa meno',
          azioni: [
            'Nell’esempio B costa 1.736 € e A 1.740 €: 4 € in meno all’anno.',
            'Prima del cambio verifica la scheda sintetica e usa il Portale Offerte di ARERA per il confronto ufficiale.',
          ],
          link: [
            { href: '/calcolatori/bolletta/', testo: 'Costo di una bolletta' },
            { href: '/calcolatori/bioraria-monoraria/', testo: 'Bioraria o monoraria' },
          ],
        },
      ],
      nota: 'Informazione, non consulenza: il confronto non include oneri di sistema, imposte e canone RAI.',
    },
  },

  'conto-deposito': {
    prima: {
      righe: [
        'Avere a portata di mano: il capitale che vuoi depositare, il tasso annuo lordo, la durata in mesi e l’indicazione se paghi il bollo dello 0,20%.',
      ],
      tempo: '2 minuti',
    },
    dopo: {
      casi: [
        {
          titolo: 'Guadagno netto positivo (come 202 € nell’esempio)',
          azioni: [
            'Con 10.000 € al 3% per 12 mesi gli interessi lordi sono 300 €, la ritenuta del 26% è 78 €, il bollo 20 € e il netto finale 10.202 €.',
            'Confronta il tasso netto con un’altra offerta e controlla vincolo e scadenza.',
          ],
          link: [
            { href: '/calcolatori/risparmio-annuale/', testo: 'Risparmio annuale' },
            { href: '/risparmio/conti-e-carte-senza-costi/', testo: 'Conti e carte senza costi' },
          ],
        },
        {
          titolo: 'In pari (guadagno netto 0 €)',
          azioni: [
            'Se il bollo annulla gli interessi, valuta un conto senza bollo o lascia i soldi liquidi.',
            'Tieni il fondo imprevisti separato dal conto di tutti i giorni.',
          ],
          link: [
            { href: '/risparmio/conti-e-carte-senza-costi/', testo: 'Conti e carte senza costi' },
            { href: '/risparmio/iniziare-2027-risparmiando/', testo: 'Iniziare il 2027 risparmiando' },
          ],
        },
        {
          titolo: 'In perdita (bollo più alto degli interessi)',
          azioni: [
            'Con un rendimento netto negativo, cerca un tasso più alto o una durata diversa.',
            'Usa il calcolatore del risparmio annuale per capire quanto accumuli in 12 mesi.',
          ],
          link: [
            { href: '/calcolatori/risparmio-annuale/', testo: 'Risparmio annuale' },
            { href: '/risparmio/conti-e-carte-senza-costi/', testo: 'Conti e carte senza costi' },
          ],
        },
      ],
      nota: 'Informazione, non consulenza: il risultato dipende dal tasso e dalle condizioni della banca.',
    },
  },

  'aumento-stipendio': {
    prima: {
      righe: [
        'Avere a portata di mano: la RAL attuale, la nuova RAL e il numero di mensilità (12, 13 o 14).',
      ],
      tempo: '1 minuto',
    },
    dopo: {
      casi: [
        {
          titolo: 'Differenza netta positiva',
          azioni: [
            'Con un aumento da 30.000 a 35.000 € di RAL, l’esempio dà circa 3.200 € netti in più all’anno, cioè circa 267 € al mese su 12 mensilità.',
            'Controlla il nuovo netto voce per voce con il calcolatore dello stipendio netto.',
          ],
          link: [
            { href: '/calcolatori/stipendio-netto/', testo: 'Stipendio netto dalla RAL' },
            { href: '/calcolatori/spese-mensili/', testo: 'Spese mensili' },
          ],
        },
        {
          titolo: 'Differenza netta vicina a zero',
          azioni: [
            'Controlla nel contratto o nella busta se l’aumento è solo lordo o se cambiano mensilità o giorni lavorati.',
            'Rifai il conto con la nuova RAL e le mensilità giuste.',
          ],
          link: [
            { href: '/calcolatori/stipendio-netto/', testo: 'Stipendio netto dalla RAL' },
            { href: '/busta-paga/come-leggerla/', testo: 'Come leggere la busta paga' },
          ],
        },
        {
          titolo: 'Differenza netta negativa',
          azioni: [
            'Verifica che la nuova RAL sia più bassa e chiedi all’ufficio paghe il dettaglio delle trattenute.',
            'Confronta le due offerte con il calcolatore dello stipendio netto, regione e giorni compresi.',
          ],
          link: [
            { href: '/busta-paga/come-leggerla/', testo: 'Come leggere la busta paga' },
            { href: '/calcolatori/stipendio-netto/', testo: 'Stipendio netto dalla RAL' },
          ],
        },
      ],
      nota: 'Informazione, non consulenza: la stima non sostituisce il cedolino.',
    },
  },

  'costo-finanziamento': {
    prima: {
      righe: [
        'Avere a portata di mano: l’importo finanziato, il TAEG annuo, il numero di rate e le spese iniziali. Se puoi, anche il prezzo in contanti.',
      ],
      tempo: '2 minuti',
    },
    dopo: {
      casi: [
        {
          titolo: 'Costo del credito sotto 407 € (esempio: 5.000 € in 24 rate)',
          azioni: [
            'Confronta il TAEG con almeno un’altra offerta prima di firmare.',
            'Chiedi se puoi estinguere in anticipo senza penale.',
          ],
          link: [
            { href: '/calcolatori/rata-mutuo/', testo: 'Rata e costo del mutuo' },
            { href: '/calcolatori/spese-mensili/', testo: 'Spese mensili' },
          ],
        },
        {
          titolo: 'Costo del credito intorno a 407 €',
          azioni: [
            'Con l’esempio, 5.000 € in 24 rate danno 225,30 € al mese, 5.407 € in totale e 407 € di costo del credito.',
            'Inserisci il prezzo in contanti, se c’è, per vedere quanto costa davvero pagare a rate.',
          ],
          link: [
            { href: '/calcolatori/spese-mensili/', testo: 'Spese mensili' },
            { href: '/calcolatori/rata-mutuo/', testo: 'Rata e costo del mutuo' },
          ],
        },
        {
          titolo: 'Costo del credito sopra 407 €',
          azioni: [
            'Prova una durata diversa o un TAEG più basso nel calcolatore.',
            'Metti la rata nel bilancio mensile prima di firmare.',
          ],
          link: [
            { href: '/calcolatori/spese-mensili/', testo: 'Spese mensili' },
            { href: '/calcolatori/rata-mutuo/', testo: 'Rata e costo del mutuo' },
          ],
        },
      ],
      nota: 'Informazione, non consulenza: confronta sempre il TAEG del preventivo.',
    },
  },

  'risparmio-annuale': {
    prima: {
      righe: [
        'Avere a portata di mano: quanto metti da parte a settimana o al mese e, se lo sai, il tasso annuo lordo.',
      ],
      tempo: '1 minuto',
    },
    dopo: {
      casi: [
        {
          titolo: 'Avanzato: totale annuo positivo',
          azioni: [
            'Nell’esempio, 50 € a settimana fanno 2.600 € in 12 mesi; al 2% lordo aggiungi 52 € di interessi, totale 2.652 €.',
            'Separa il risparmio dal conto di tutti i giorni e punta a un fondo imprevisti da 3 a 6 mesi di spese fisse.',
          ],
          link: [
            { href: '/calcolatori/spese-mensili/', testo: 'Spese mensili' },
            { href: '/risparmio/iniziare-2027-risparmiando/', testo: 'Iniziare il 2027 risparmiando' },
          ],
        },
        {
          titolo: 'In pari: totale annuo a zero',
          azioni: [
            'Parti da 50 € a settimana: in 12 mesi sono 2.600 €.',
            'Fissa l’importo il giorno dello stipendio, prima di spendere.',
          ],
          link: [
            { href: '/risparmio/iniziare-2027-risparmiando/', testo: 'Iniziare il 2027 risparmiando' },
            { href: '/calcolatori/conto-deposito/', testo: 'Conto deposito' },
          ],
        },
        {
          titolo: 'In disavanzo: spendi più di quanto riesci a mettere da parte',
          azioni: [
            'Prima guarda dove vanno i soldi con il calcolatore delle spese mensili.',
            'Taglia una spesa ricorrente questa settimana e poi rifai il conto.',
          ],
          link: [
            { href: '/calcolatori/spese-mensili/', testo: 'Spese mensili' },
            { href: '/risparmio/risparmiare-sulla-spesa/', testo: 'Risparmiare sulla spesa' },
          ],
        },
      ],
      nota: 'Informazione, non consulenza: il risultato dipende da quanto metti da parte davvero.',
    },
  },

  'spese-mensili': {
    prima: {
      righe: [
        'Avere a portata di mano: gli ultimi estratti conto o gli scontrini per le sette voci: casa, bollette, cibo e spesa, trasporti, svago, debiti e altro.',
      ],
      tempo: '3 minuti',
    },
    dopo: {
      casi: [
        {
          titolo: 'Avanzato: i bisogni restano entro il 50% del totale',
          azioni: [
            'Metti da parte il 20% del totale: su 1.820 € al mese sono 364 €.',
            'Usa il calcolatore del risparmio annuale per vedere quanto diventano in 12 mesi.',
          ],
          link: [
            { href: '/calcolatori/risparmio-annuale/', testo: 'Risparmio annuale' },
            { href: '/calcolatori/conto-deposito/', testo: 'Conto deposito' },
          ],
        },
        {
          titolo: 'In pari: i bisogni sono al 50% del totale',
          azioni: [
            'Controlla la voce debiti: le rate pesano sul bilancio.',
            'Confronta due situazioni con lo strumento affiancato.',
          ],
          link: [
            { href: '/confronto-situazioni/', testo: 'Confronto tra situazioni economiche' },
            { href: '/calcolatori/risparmio-annuale/', testo: 'Risparmio annuale' },
          ],
        },
        {
          titolo: 'In disavanzo: i bisogni superano il 50% del totale',
          azioni: [
            'Nell’esempio i bisogni sono 1.470 € su 1.820 €, cioè 560 € oltre il 50%: guarda prima casa, bollette, cibo e trasporti.',
            'Scegli una voce da ridurre questa settimana e rifai il conto.',
          ],
          link: [
            { href: '/risparmio/risparmiare-sulla-spesa/', testo: 'Risparmiare sulla spesa' },
            { href: '/risparmio/ridurre-bolletta-luce/', testo: 'Ridurre la bolletta della luce' },
          ],
        },
      ],
      nota: 'Informazione, non consulenza: la regola 50/30/20 è un riferimento, non una regola di legge.',
    },
  },

  'come-si-calcola-irpef': {
    prima: {
      righe: [
        'Avere a portata di mano: la Certificazione Unica o l’ultima busta paga con il reddito annuo lordo e il tipo di reddito.',
      ],
      tempo: '1 minuto',
    },
    dopo: {
      casi: [
        {
          titolo: 'Reddito fino a 28.000 €',
          azioni: [
            'Controlla la detrazione da lavoro: 1.955 € fino a 15.000 € di reddito, poi diminuisce.',
            'Confronta l’imposta con l’IRPEF trattenuta nella Certificazione Unica.',
          ],
          link: [
            { href: '/busta-paga/detrazioni/', testo: 'Le detrazioni' },
            { href: '/busta-paga/come-leggerla/', testo: 'Come leggere la busta paga' },
          ],
        },
        {
          titolo: 'Reddito da 28.000 a 50.000 €',
          azioni: [
            'Solo la parte sopra 28.000 € paga il 33%; la prima parte resta al 23%.',
            'Con 30.000 € l’esempio dà 6.363,64 € di imposta e un’aliquota media del 21,2%.',
            'Per il netto in busta usa il calcolatore dello stipendio netto.',
          ],
          link: [
            { href: '/calcolatori/stipendio-netto/', testo: 'Stipendio netto dalla RAL' },
            { href: '/tasse/addizionali/', testo: 'Addizionali regionali e comunali' },
          ],
        },
        {
          titolo: 'Reddito oltre 50.000 €',
          azioni: [
            'La parte sopra 50.000 € paga il 43%.',
            'Controlla addizionali regionali e comunali e le detrazioni che ti spettano.',
          ],
          link: [
            { href: '/tasse/addizionali/', testo: 'Addizionali regionali e comunali' },
            { href: '/busta-paga/detrazioni/', testo: 'Le detrazioni' },
          ],
        },
      ],
      nota: 'Informazione, non consulenza: il conto non include contributi, addizionali e altre detrazioni.',
    },
  },

  'consumi-elettrodomestici': {
    prima: {
      righe: [
        'Avere a portata di mano: l’etichetta o il libretto dell’apparecchio con la potenza in watt, le ore di uso al giorno, il prezzo in €/kWh della bolletta e i giorni di uso al mese.',
      ],
      tempo: '1 minuto',
    },
    dopo: {
      casi: [
        {
          titolo: 'Meno di 0,30 € al giorno',
          azioni: [
            'Controlla lo standby: un apparecchio spento ma collegato consuma per 8.760 ore all’anno.',
            'Se hai la bioraria, sposta l’uso in F2 e F3.',
          ],
          link: [
            { href: '/calcolatori/bioraria-monoraria/', testo: 'Bioraria o monoraria' },
            { href: '/risparmio/ridurre-bolletta-luce/', testo: 'Ridurre la bolletta della luce' },
          ],
        },
        {
          titolo: 'Circa 0,30 € al giorno (esempio: forno 2.000 W per 1 ora a 0,15 €/kWh)',
          azioni: [
            'Nell’esempio il forno costa 2,40 € al mese (1 ora, 8 volte al mese).',
            'Usa lavatrice e lavastoviglie a pieno carico ed evita i mezzi carichi.',
          ],
          link: [
            { href: '/bollette/costo-al-kwh/', testo: 'Quanto costa davvero un kWh' },
            { href: '/calcolatori/bolletta/', testo: 'Costo di una bolletta' },
          ],
        },
        {
          titolo: 'Più di 0,30 € al giorno',
          azioni: [
            'Usa le ore reali di funzionamento, non quelle in cui l’apparecchio è attaccato.',
            'Confronta il costo mensile con il peso della bolletta e decidi cosa ridurre.',
          ],
          link: [
            { href: '/risparmio/ridurre-bolletta-luce/', testo: 'Ridurre la bolletta della luce' },
            { href: '/calcolatori/bolletta/', testo: 'Costo di una bolletta' },
          ],
        },
      ],
      nota: 'Informazione, non consulenza: il costo dipende dal prezzo al kWh della tua offerta.',
    },
  },
};

export const blocchiCalcolatoriEn: Record<string, BloccoCalcolatore> = {
  'stipendio-netto': {
    prima: {
      righe: [
        'Have at hand: the RAL (gross annual salary) from your contract or Certificazione Unica (annual tax certificate), the number of monthly payments (12, 13 or 14), your region of tax residence and the municipal surtax rate (usually 0.8%). If you can, also enter the days worked and the contract type.',
      ],
      tempo: '2 minutes',
    },
    dopo: {
      casi: [
        {
          titolo: 'RAL up to €28,000',
          azioni: [
            'Compare the estimate with your real payslip: the typical gap is 1-3%.',
            'Check the work deduction: €1,955 up to €15,000 of income, then it falls.',
          ],
          link: [
            { href: '/en/busta-paga/come-leggerla/', testo: 'How to read your payslip' },
            { href: '/en/tasse/come-si-calcola-irpef/', testo: 'How IRPEF (income tax) is worked out' },
          ],
        },
        {
          titolo: 'RAL from €28,000 to €50,000',
          azioni: [
            'Only the part above €28,000 pays 33%; the first part stays at 23%.',
            'With €30,000 of RAL in Lombardy and 13 monthly payments, the example gives about €23,426 net a year, or €1,802 a month.',
            'See how net pay changes with a raise using the simulator.',
          ],
          link: [
            { href: '/en/calcolatori/aumento-stipendio/', testo: 'Salary increase simulator' },
            { href: '/en/tasse/come-si-calcola-irpef/', testo: 'How IRPEF (income tax) is worked out' },
          ],
        },
        {
          titolo: 'RAL above €50,000',
          azioni: [
            'The part above €50,000 pays 43%.',
            'Check your regional and municipal surtax and compare two job offers.',
          ],
          link: [
            { href: '/en/tasse/addizionali/', testo: 'Regional and municipal surtaxes' },
            { href: '/en/calcolatori/aumento-stipendio/', testo: 'Salary increase simulator' },
          ],
        },
      ],
      nota: 'Information, not advice: the result is an estimate and your real payslip depends on your contract and year-end adjustment.',
    },
  },

  'rata-mutuo': {
    prima: {
      righe: [
        'Have at hand: the mortgage amount, the term in years, the TAN (nominal annual rate) from the quote and the rate type. If you want to see the share of your pay, also enter your monthly net pay.',
      ],
      tempo: '2 minutes',
    },
    dopo: {
      casi: [
        {
          titolo: 'Payment within a third of net pay',
          azioni: [
            'Compare at least two quotes on the APR (TAEG), not only on the monthly payment.',
            'For a first home, check the 19% tax relief on interest, up to €4,000 a year.',
          ],
          link: [
            { href: '/en/trucchi/rinegoziare-mutuo/', testo: 'Renegotiating your mortgage' },
            { href: '/en/trucchi/interessi-mutuo-detrazione/', testo: 'Mortgage interest tax relief' },
          ],
        },
        {
          titolo: 'Payment around a third of net pay',
          azioni: [
            'On €1,900 net a month, a third is about €633: the example payment (€632.41 on €150,000 over 30 years at 3%) sits here.',
            'Try the same amount over 20 years in the calculator: the payment rises and total interest falls.',
          ],
          link: [
            { href: '/en/trucchi/surroga-gratuita/', testo: 'Free mortgage switch (surroga)' },
            { href: '/en/trucchi/estinzione-anticipata/', testo: 'Early repayment' },
          ],
        },
        {
          titolo: 'Payment above a third of net pay',
          azioni: [
            'Ask the bank for the APR (TAEG) and the standard European quote.',
            'Consider a surroga (free mortgage switch, free by law) or renegotiation before making the mortgage longer.',
          ],
          link: [
            { href: '/en/trucchi/surroga-gratuita/', testo: 'Free mortgage switch (surroga)' },
            { href: '/en/trucchi/rinegoziare-mutuo/', testo: 'Renegotiating your mortgage' },
          ],
        },
      ],
      nota: 'Information, not advice: the simulation is not an offer and does not know your creditworthiness.',
    },
  },

  isee: {
    prima: {
      righe: [
        'Have at hand: income from two years earlier, the balance of accounts and savings at 31 December of the previous year, the IMU value of your home, the outstanding mortgage, annual rent and the number of people in your household.',
      ],
      tempo: '3 minutes',
    },
    dopo: {
      casi: [
        {
          titolo: 'Under €9,796 (or €20,000 with at least 4 dependent children)',
          azioni: [
            'Check the electricity, gas and water social bonus: with this ISEE (means-tested income indicator) it switches on automatically if the supply is in the name of someone in your household.',
            'If your ISEE stays under €11,600, ask for the free basic account with no stamp duty.',
          ],
          link: [
            { href: '/en/risparmio/bonus-sociale/', testo: 'The electricity, gas and water social bonus' },
            { href: '/en/trucchi/bonus-sociale-automatico/', testo: 'Automatic social bonus' },
            { href: '/en/risparmio/conti-e-carte-senza-costi/', testo: 'Accounts and cards with no fees' },
          ],
        },
        {
          titolo: 'Between €9,796 and €30,000',
          azioni: [
            'If your ISEE is under €11,600, check the free basic account.',
            'With an ISEE up to €30,000, check the suspension of first-home mortgage payments.',
            'File the DSU (single self-declaration for ISEE) if you need it for the single child allowance, school meals, fees or other benefits.',
          ],
          link: [
            { href: '/en/risparmio/conti-e-carte-senza-costi/', testo: 'Accounts and cards with no fees' },
            { href: '/en/trucchi/sospendere-rate-mutuo/', testo: 'Suspending mortgage payments' },
            { href: '/en/tasse/isee-2027-dsu/', testo: 'ISEE 2027 and DSU' },
          ],
        },
        {
          titolo: 'Above €30,000',
          azioni: [
            'The social bonus and the suspension of mortgage payments are not available at these thresholds.',
            'Still file the DSU if you need it for other benefits: only INPS (Italian social security institute) gives the official value.',
          ],
          link: [
            { href: '/en/tasse/isee-2027-dsu/', testo: 'ISEE 2027 and DSU' },
            { href: '/en/risparmio/bonus-sociale/', testo: 'The electricity, gas and water social bonus' },
          ],
        },
      ],
      nota: 'Information, not advice: the calculator estimates the standard ISEE (means-tested income indicator). Only the DSU processed by INPS (Italian social security institute) gives the official certificate.',
    },
  },

  bolletta: {
    prima: {
      righe: [
        'Have at hand: your latest electricity bill with the kWh for the period and the energy supply price in €/kWh. Choose whether the use is household (10% VAT) or other uses (22% VAT).',
      ],
      tempo: '2 minutes',
    },
    dopo: {
      casi: [
        {
          titolo: 'Less than €41.25',
          azioni: [
            'Check the average cost per kWh by dividing the bill total by the kWh.',
            'Compare the price per kWh with the previous month: if it rose, the price changed, not only consumption.',
          ],
          link: [
            { href: '/en/bollette/costo-al-kwh/', testo: 'How much is a kWh really worth' },
            { href: '/en/bollette/come-leggere-bolletta-luce/', testo: 'How to read your electricity bill' },
          ],
        },
        {
          titolo: 'About €41.25 (example: 250 kWh at €0.15/kWh)',
          azioni: [
            'The total covers only energy supply charges and VAT: the bill also adds transport, system charges and taxes.',
            'If you move the washing machine and dishwasher to the evening, try the two-rate or single-rate comparison.',
          ],
          link: [
            { href: '/en/calcolatori/bioraria-monoraria/', testo: 'Two-rate or single-rate' },
            { href: '/en/calcolatori/confronto-offerte/', testo: 'Compare electricity and gas offers' },
          ],
        },
        {
          titolo: 'More than €41.25',
          azioni: [
            'Check that the kWh are read and not estimated; if needed, send your own meter reading.',
            'Use the offer comparison with your yearly consumption and the ARERA (Italian energy regulator) Offers Portal.',
          ],
          link: [
            { href: '/en/trucchi/autolettura-luce-gas/', testo: 'Electricity and gas meter readings' },
            { href: '/en/bollette/bolletta-troppo-alta/', testo: 'Bill too high' },
            { href: '/en/calcolatori/confronto-offerte/', testo: 'Compare electricity and gas offers' },
          ],
        },
      ],
      nota: 'Information, not advice: the sum is only energy supply charges and VAT, not the full bill.',
    },
  },

  gas: {
    prima: {
      righe: [
        'Have at hand: your latest gas bill with consumption in Smc (standard cubic metres) or the amount in euros, and the gas supply price in €/Smc. One Smc is about 10.7 kWh.',
      ],
      tempo: '2 minutes',
    },
    dopo: {
      casi: [
        {
          titolo: 'Less than €66 (example: 120 Smc at €0.50/Smc)',
          azioni: [
            'Check the Smc on the bill and whether consumption is read or estimated.',
            'Compare the price in €/Smc with your current offer.',
          ],
          link: [
            { href: '/en/bollette/come-leggere-bolletta-gas/', testo: 'How to read your gas bill' },
            { href: '/en/trucchi/autolettura-luce-gas/', testo: 'Electricity and gas meter readings' },
          ],
        },
        {
          titolo: 'About €66',
          azioni: [
            'The sum is only gas supply charges plus 10% VAT: fixed charges, transport, system charges and excise duty stay out.',
            'To compare with electricity, 120 Smc are about 1,284 kWh.',
          ],
          link: [
            { href: '/en/bollette/costo-al-kwh/', testo: 'How much is a kWh really worth' },
            { href: '/en/calcolatori/bolletta/', testo: 'Electricity bill cost' },
          ],
        },
        {
          titolo: 'More than €66',
          azioni: [
            'Remember that VAT is 10% on the first 480 Smc of the year and 22% on the rest: the calculator does not split the two rates.',
            'Use the electricity and gas offer comparison with your yearly consumption.',
          ],
          link: [
            { href: '/en/calcolatori/confronto-offerte/', testo: 'Compare electricity and gas offers' },
            { href: '/en/trucchi/autolettura-luce-gas/', testo: 'Electricity and gas meter readings' },
          ],
        },
      ],
      nota: 'Information, not advice: the sum does not replace the bill and prices change with your contract.',
    },
  },

  'bioraria-monoraria': {
    prima: {
      righe: [
        'Have at hand: your latest bill with kWh split by time band (F1, F2, F3) and the single-rate and two-rate prices from the offer sheet.',
      ],
      tempo: '2 minutes',
    },
    dopo: {
      casi: [
        {
          titolo: 'F1 below 66.7% of consumption',
          azioni: [
            'With the example prices (F1 €0.22, F23 €0.16, single rate €0.20), the two-rate plan costs €552 against €600: €48 less a year on 3,000 kWh.',
            'Ask your supplier to change the rate: you do not need to change supplier.',
            'Move the washing machine, dishwasher and charging to F2 and F3.',
          ],
          link: [
            { href: '/en/trucchi/bioraria-o-monoraria/', testo: 'Two-rate or single-rate: the time-band trick' },
            { href: '/en/risparmio/consumi-elettrodomestici/', testo: 'What an appliance uses' },
          ],
        },
        {
          titolo: 'F1 around 66.7%',
          azioni: [
            'With the example prices the two plans cost almost the same: the threshold is 66.7% of consumption in F1.',
            'Check the fixed charge and term in the offer sheet before choosing.',
          ],
          link: [
            { href: '/en/bollette/costo-al-kwh/', testo: 'How much is a kWh really worth' },
            { href: '/en/calcolatori/confronto-offerte/', testo: 'Compare electricity and gas offers' },
          ],
        },
        {
          titolo: 'F1 above 66.7%',
          azioni: [
            'With the example prices the single-rate plan is cheaper: above 66.7% of consumption in F1 the two-rate plan costs more.',
            'If you cannot move your consumption, stay on the single rate and compare offers.',
          ],
          link: [
            { href: '/en/trucchi/bioraria-o-monoraria/', testo: 'Two-rate or single-rate: the time-band trick' },
            { href: '/en/calcolatori/confronto-offerte/', testo: 'Compare electricity and gas offers' },
          ],
        },
      ],
      nota: 'Information, not advice: the comparison uses example prices and is not the full bill.',
    },
  },

  'confronto-offerte': {
    prima: {
      righe: [
        'Have at hand: two offers or offer sheets with energy price €/kWh, gas price €/Smc and yearly fixed charge; plus your yearly consumption in kWh and Smc from the bill.',
      ],
      tempo: '3 minutes',
    },
    dopo: {
      casi: [
        {
          titolo: 'Offer A costs less',
          azioni: [
            'Check the term, fixed charge and conditions in the offer sheet, not only the price.',
            'If the difference is a few euros (like the €4 in the example), weigh up whether switching is worth it.',
          ],
          link: [
            { href: '/en/bollette/come-leggere-bolletta-luce/', testo: 'How to read your electricity bill' },
            { href: '/en/calcolatori/bolletta/', testo: 'Electricity bill cost' },
          ],
        },
        {
          titolo: 'The two offers cost the same',
          azioni: [
            'Look at the fixed charge and term: when the yearly cost is equal, they matter more.',
            'Ask for the offer sheet and compare extra services too.',
          ],
          link: [
            { href: '/en/bollette/costo-al-kwh/', testo: 'How much is a kWh really worth' },
            { href: '/en/trucchi/autolettura-luce-gas/', testo: 'Electricity and gas meter readings' },
          ],
        },
        {
          titolo: 'Offer B costs less',
          azioni: [
            'In the example B costs €1,736 and A costs €1,740: €4 less a year.',
            'Before switching, check the offer sheet and use the ARERA (Italian energy regulator) Offers Portal for the official comparison.',
          ],
          link: [
            { href: '/en/calcolatori/bolletta/', testo: 'Electricity bill cost' },
            { href: '/en/calcolatori/bioraria-monoraria/', testo: 'Two-rate or single-rate' },
          ],
        },
      ],
      nota: 'Information, not advice: the comparison does not include system charges, taxes or the TV licence (canone RAI).',
    },
  },

  'conto-deposito': {
    prima: {
      righe: [
        'Have at hand: the capital you want to deposit, the gross yearly rate, the term in months and whether you pay the 0.20% stamp duty.',
      ],
      tempo: '2 minutes',
    },
    dopo: {
      casi: [
        {
          titolo: 'Positive net gain (like €202 in the example)',
          azioni: [
            'With €10,000 at 3% for 12 months, gross interest is €300, the 26% withholding tax is €78, stamp duty is €20 and the final net amount is €10,202.',
            'Compare the net rate with another offer and check the lock-in and maturity.',
          ],
          link: [
            { href: '/en/calcolatori/risparmio-annuale/', testo: 'Yearly saving' },
            { href: '/en/risparmio/conti-e-carte-senza-costi/', testo: 'Accounts and cards with no fees' },
          ],
        },
        {
          titolo: 'Break-even (net gain €0)',
          azioni: [
            'If stamp duty cancels out the interest, consider an account with no stamp duty or keep the money liquid.',
            'Keep your rainy-day fund separate from your everyday account.',
          ],
          link: [
            { href: '/en/risparmio/conti-e-carte-senza-costi/', testo: 'Accounts and cards with no fees' },
            { href: '/en/risparmio/iniziare-2027-risparmiando/', testo: 'Start 2027 by saving' },
          ],
        },
        {
          titolo: 'Loss (stamp duty higher than interest)',
          azioni: [
            'With a negative net return, look for a higher rate or a different term.',
            'Use the yearly saving calculator to see how much you build up in 12 months.',
          ],
          link: [
            { href: '/en/calcolatori/risparmio-annuale/', testo: 'Yearly saving' },
            { href: '/en/risparmio/conti-e-carte-senza-costi/', testo: 'Accounts and cards with no fees' },
          ],
        },
      ],
      nota: 'Information, not advice: the result depends on the rate and the bank’s conditions.',
    },
  },

  'aumento-stipendio': {
    prima: {
      righe: [
        'Have at hand: your current RAL (gross annual salary), the new RAL and the number of monthly payments (12, 13 or 14).',
      ],
      tempo: '1 minute',
    },
    dopo: {
      casi: [
        {
          titolo: 'Positive net difference',
          azioni: [
            'With a raise from €30,000 to €35,000 of RAL, the example gives about €3,200 more net a year, or about €267 a month over 12 payments.',
            'Check the new net pay item by item with the net salary calculator.',
          ],
          link: [
            { href: '/en/calcolatori/stipendio-netto/', testo: 'Net pay from gross salary' },
            { href: '/en/calcolatori/spese-mensili/', testo: 'Monthly spending' },
          ],
        },
        {
          titolo: 'Net difference close to zero',
          azioni: [
            'Check your contract or payslip: the raise may be gross only, or monthly payments or days worked may have changed.',
            'Run the numbers again with the right RAL and monthly payments.',
          ],
          link: [
            { href: '/en/calcolatori/stipendio-netto/', testo: 'Net pay from gross salary' },
            { href: '/en/busta-paga/come-leggerla/', testo: 'How to read your payslip' },
          ],
        },
        {
          titolo: 'Negative net difference',
          azioni: [
            'Check whether the new RAL is lower and ask your payroll office for the deduction details.',
            'Compare the two offers with the net salary calculator, including region and days worked.',
          ],
          link: [
            { href: '/en/busta-paga/come-leggerla/', testo: 'How to read your payslip' },
            { href: '/en/calcolatori/stipendio-netto/', testo: 'Net pay from gross salary' },
          ],
        },
      ],
      nota: 'Information, not advice: the estimate does not replace your payslip.',
    },
  },

  'costo-finanziamento': {
    prima: {
      righe: [
        'Have at hand: the amount financed, the yearly APR (TAEG), the number of instalments and the initial fees. If you can, also the cash price.',
      ],
      tempo: '2 minutes',
    },
    dopo: {
      casi: [
        {
          titolo: 'Cost of credit below €407 (example: €5,000 over 24 instalments)',
          azioni: [
            'Compare the APR (TAEG) with at least one other offer before signing.',
            'Ask whether you can repay early with no penalty.',
          ],
          link: [
            { href: '/en/calcolatori/rata-mutuo/', testo: 'Mortgage payment and cost' },
            { href: '/en/calcolatori/spese-mensili/', testo: 'Monthly spending' },
          ],
        },
        {
          titolo: 'Cost of credit around €407',
          azioni: [
            'In the example, €5,000 over 24 instalments gives €225.30 a month, €5,407 in total and €407 of cost of credit.',
            'Enter the cash price, if there is one, to see how much paying in instalments really costs.',
          ],
          link: [
            { href: '/en/calcolatori/spese-mensili/', testo: 'Monthly spending' },
            { href: '/en/calcolatori/rata-mutuo/', testo: 'Mortgage payment and cost' },
          ],
        },
        {
          titolo: 'Cost of credit above €407',
          azioni: [
            'Try a different term or a lower APR (TAEG) in the calculator.',
            'Put the instalment in your monthly budget before signing.',
          ],
          link: [
            { href: '/en/calcolatori/spese-mensili/', testo: 'Monthly spending' },
            { href: '/en/calcolatori/rata-mutuo/', testo: 'Mortgage payment and cost' },
          ],
        },
      ],
      nota: 'Information, not advice: always compare the APR (TAEG) on the quote.',
    },
  },

  'risparmio-annuale': {
    prima: {
      righe: [
        'Have at hand: how much you set aside each week or month and, if you know it, the gross yearly rate.',
      ],
      tempo: '1 minute',
    },
    dopo: {
      casi: [
        {
          titolo: 'Surplus: positive yearly total',
          azioni: [
            'In the example, €50 a week makes €2,600 in 12 months; at 2% gross you add €52 of interest, for €2,652 in total.',
            'Keep savings separate from your everyday account and aim for a rainy-day fund of 3 to 6 months of fixed expenses.',
          ],
          link: [
            { href: '/en/calcolatori/spese-mensili/', testo: 'Monthly spending' },
            { href: '/en/risparmio/iniziare-2027-risparmiando/', testo: 'Start 2027 by saving' },
          ],
        },
        {
          titolo: 'Break-even: yearly total at zero',
          azioni: [
            'Start with €50 a week: that is €2,600 in 12 months.',
            'Set the amount aside on payday, before you spend.',
          ],
          link: [
            { href: '/en/risparmio/iniziare-2027-risparmiando/', testo: 'Start 2027 by saving' },
            { href: '/en/calcolatori/conto-deposito/', testo: 'Deposit account' },
          ],
        },
        {
          titolo: 'Shortfall: you spend more than you can set aside',
          azioni: [
            'First see where the money goes with the monthly spending calculator.',
            'Cut one recurring expense this week and then run the numbers again.',
          ],
          link: [
            { href: '/en/calcolatori/spese-mensili/', testo: 'Monthly spending' },
            { href: '/en/risparmio/risparmiare-sulla-spesa/', testo: 'Saving on groceries' },
          ],
        },
      ],
      nota: 'Information, not advice: the result depends on how much you actually set aside.',
    },
  },

  'spese-mensili': {
    prima: {
      righe: [
        'Have at hand: your latest bank statements or receipts for the seven categories: home, bills, food and groceries, transport, leisure, debts and other.',
      ],
      tempo: '3 minutes',
    },
    dopo: {
      casi: [
        {
          titolo: 'Surplus: needs stay within 50% of the total',
          azioni: [
            'Set aside 20% of the total: on €1,820 a month that is €364.',
            'Use the yearly saving calculator to see how much that becomes in 12 months.',
          ],
          link: [
            { href: '/en/calcolatori/risparmio-annuale/', testo: 'Yearly saving' },
            { href: '/en/calcolatori/conto-deposito/', testo: 'Deposit account' },
          ],
        },
        {
          titolo: 'Break-even: needs are at 50% of the total',
          azioni: [
            'Check the debts category: instalments weigh on the budget.',
            'Compare two situations with the side-by-side tool.',
          ],
          link: [
            { href: '/en/confronto-situazioni/', testo: 'Compare economic situations' },
            { href: '/en/calcolatori/risparmio-annuale/', testo: 'Yearly saving' },
          ],
        },
        {
          titolo: 'Shortfall: needs exceed 50% of the total',
          azioni: [
            'In the example needs are €1,470 out of €1,820, which is €560 over 50%: look first at home, bills, food and transport.',
            'Pick one category to cut this week and run the numbers again.',
          ],
          link: [
            { href: '/en/risparmio/risparmiare-sulla-spesa/', testo: 'Saving on groceries' },
            { href: '/en/risparmio/ridurre-bolletta-luce/', testo: 'Cutting your electricity bill' },
          ],
        },
      ],
      nota: 'Information, not advice: the 50/30/20 rule is a reference, not a legal rule.',
    },
  },

  'come-si-calcola-irpef': {
    prima: {
      righe: [
        'Have at hand: the Certificazione Unica (annual tax certificate) or your latest payslip with the gross yearly income and the income type.',
      ],
      tempo: '1 minute',
    },
    dopo: {
      casi: [
        {
          titolo: 'Income up to €28,000',
          azioni: [
            'Check the work deduction: €1,955 up to €15,000 of income, then it falls.',
            'Compare the tax with the IRPEF (income tax) withheld on your Certificazione Unica (annual tax certificate).',
          ],
          link: [
            { href: '/en/busta-paga/detrazioni/', testo: 'Tax deductions' },
            { href: '/en/busta-paga/come-leggerla/', testo: 'How to read your payslip' },
          ],
        },
        {
          titolo: 'Income from €28,000 to €50,000',
          azioni: [
            'Only the part above €28,000 pays 33%; the first part stays at 23%.',
            'With €30,000 the example gives €6,363.64 of tax and an average rate of 21.2%.',
            'For net pay on your payslip, use the net salary calculator.',
          ],
          link: [
            { href: '/en/calcolatori/stipendio-netto/', testo: 'Net pay from gross salary' },
            { href: '/en/tasse/addizionali/', testo: 'Regional and municipal surtaxes' },
          ],
        },
        {
          titolo: 'Income above €50,000',
          azioni: [
            'The part above €50,000 pays 43%.',
            'Check regional and municipal surtaxes and the deductions you are entitled to.',
          ],
          link: [
            { href: '/en/tasse/addizionali/', testo: 'Regional and municipal surtaxes' },
            { href: '/en/busta-paga/detrazioni/', testo: 'Tax deductions' },
          ],
        },
      ],
      nota: 'Information, not advice: the sum does not include contributions, surtaxes or other deductions.',
    },
  },

  'consumi-elettrodomestici': {
    prima: {
      righe: [
        'Have at hand: the label or manual of the appliance with the power in watts, the hours of use per day, the price in €/kWh from your bill and the days of use per month.',
      ],
      tempo: '1 minute',
    },
    dopo: {
      casi: [
        {
          titolo: 'Less than €0.30 a day',
          azioni: [
            'Check standby: an appliance that is off but plugged in uses power for 8,760 hours a year.',
            'If you have a two-rate plan, move use to F2 and F3.',
          ],
          link: [
            { href: '/en/calcolatori/bioraria-monoraria/', testo: 'Two-rate or single-rate' },
            { href: '/en/risparmio/ridurre-bolletta-luce/', testo: 'Cutting your electricity bill' },
          ],
        },
        {
          titolo: 'About €0.30 a day (example: 2,000 W oven for 1 hour at €0.15/kWh)',
          azioni: [
            'In the example the oven costs €2.40 a month (1 hour, 8 times a month).',
            'Run washing machines and dishwashers full and avoid half loads.',
          ],
          link: [
            { href: '/en/bollette/costo-al-kwh/', testo: 'How much is a kWh really worth' },
            { href: '/en/calcolatori/bolletta/', testo: 'Electricity bill cost' },
          ],
        },
        {
          titolo: 'More than €0.30 a day',
          azioni: [
            'Use the real hours of operation, not the hours the appliance is plugged in.',
            'Compare the monthly cost with the weight of your bill and decide what to cut.',
          ],
          link: [
            { href: '/en/risparmio/ridurre-bolletta-luce/', testo: 'Cutting your electricity bill' },
            { href: '/en/calcolatori/bolletta/', testo: 'Electricity bill cost' },
          ],
        },
      ],
      nota: 'Information, not advice: the cost depends on the price per kWh in your offer.',
    },
  },
};
