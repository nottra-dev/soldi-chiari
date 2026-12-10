import type { Trucco } from './tipi';

const consultato = '10 dicembre 2026';

export const trucchiMutuo2: Trucco[] = [
  {
    slug: 'rinegoziare-mutuo',
    gruppo: 'mutuo',
    titolo: 'Rinegoziare il mutuo: cosa chiedere',
    descrizione:
      'Rinegoziazione del mutuo: cosa si può cambiare, perché la banca non è obbligata a dire sì, cosa portare e quando conviene rispetto alla surroga.',
    sommario:
      'Rinegoziare costa poco e non tocca il notaio. Ma non è un diritto: serve il sì della banca e una proposta convincente.',
    verificato: '10 dicembre 2026',
    cosa: [
      'La rinegoziazione cambia il contratto con la stessa banca: tasso, spread, durata. L’ipoteca resta com’è e non serve un notaio.',
      'La legge permette di pattuire la variazione senza spese con una scrittura privata anche non autenticata. Non obbliga però la banca ad accettare.',
      'Rispetto alla surroga ha un vantaggio e un limite: è veloce e leggera, ma non porta concorrenza. La controproposta di un’altra banca è la leva migliore.',
    ],
    regola:
      'Articolo 120-quater, comma 5, TUB: banca e cliente possono pattuire la variazione delle condizioni senza spese, con scrittura privata anche non autenticata. È una facoltà, non un obbligo per la banca.',
    funziona: [
      'La rinegoziazione non è un nuovo mutuo: non si estingue il vecchio contratto, non si cancella l’ipoteca e non si paga l’imposta sostitutiva.',
      'La surroga è un’altra cosa: cambia la banca, resta l’ipoteca con annotazione, e la legge impone zero spese per il cliente.',
      'La detrazione degli interessi resta in entrambi i casi, ma commisurata alla quota residua del mutuo. Non si perde il diritto per il solo fatto di aver cambiato condizioni.',
    ],
    passi: [
      'Prendi il contratto e scrivi le condizioni attuali: TAN, spread, tipo di tasso, rata, durata residua, debito residuo.',
      'Fai un preventivo reale da un’altra banca, anche solo per avere un numero da mostrare.',
      'Chiedi un appuntamento con il gestore e presenta la richiesta scritta: allungamento della durata, riduzione dello spread, passaggio da variabile a fisso.',
      'Chiedi che la variazione sia fatta senza spese, come prevede l’articolo 120-quater, comma 5, e metti per scritto le nuove condizioni.',
      'Controlla il nuovo piano di ammortamento e la prima rata. Se la banca rifiuta, chiedi il motivo scritto e valuta la surroga.',
    ],
    quantoVale: {
      tipo: 'dipende',
      testo: [
        'Il risparmio dipende da quanto scende il tasso e da quanto resta da pagare. Non c’è un importo standard, e nessuna banca è obbligata a concedere una riduzione.',
        'Il costo dell’operazione, se la banca accetta la variazione senza spese, è zero: niente notaio, niente imposte, niente istruttoria.',
      ],
      daCosa: [
        'Dalla differenza tra il tasso attuale e quello che la banca propone.',
        'Dal debito residuo e dagli anni che mancano.',
        'Dal tipo di tasso: un fisso rinegoziato non si rinegozia di nuovo facilmente in tempi brevi.',
        'Dalla presenza di un’offerta concorrente: è la leva che sposta la trattativa.',
      ],
    },
    limiti: [
      'La banca può dire no: la norma prevede una possibilità di accordo, non un diritto del cliente.',
      'Allungare la durata abbassa la rata ma aumenta gli interessi totali: va guardato il costo complessivo, non solo la rata.',
      'Se la banca propone un nuovo contratto al posto della variazione, torni nel campo della sostituzione: notaio e imposte a tuo carico.',
      'La rinegoziazione non sospende le rate: per un evento grave la strada è il Fondo di solidarietà.',
    ],
    link: [
      {
        href: '/trucchi/surroga-gratuita/',
        testo: 'La surroga gratuita',
        perche: 'Per portare la concorrenza nella trattativa.',
      },
      {
        href: '/trucchi/sospendere-rate-mutuo/',
        testo: 'Sospendere le rate',
        perche: 'Per capire la strada giusta quando il reddito cala.',
      },
    ],
    fonti: [
      {
        nome: 'Banca d’Italia — Testo Unico Bancario, art. 120-quater, comma 5',
        url: 'https://www.bancaditalia.it/compiti/vigilanza/intermediari/Testo-Unico-Bancario.pdf',
        consultato,
      },
      {
        nome: 'Agenzia delle Entrate — interessi passivi per mutui, estinzione e rinegoziazione',
        url: 'https://www.agenziaentrate.gov.it/portale/documents/20143/10186910/Interessi_passivi_per_mutui.pdf',
        consultato,
      },
    ],
  },
  {
    slug: 'interessi-mutuo-detrazione',
    gruppo: 'mutuo',
    titolo: 'Il 19% degli interessi del mutuo',
    descrizione:
      'Detrazione IRPEF del 19% sugli interessi del mutuo prima casa: limite di 4.000 €, requisiti, rigo della dichiarazione e cosa succede dopo una surroga.',
    sommario:
      'Gli interessi del mutuo prima casa valgono il 19%, ma solo fino a 4.000 €. Il massimo recuperabile è 760 € all’anno.',
    verificato: '10 dicembre 2026',
    cosa: [
      'Gli interessi passivi del mutuo per l’abitazione principale si detraggono al 19%, su un massimo di 4.000 € di interessi all’anno.',
      'Il dato è già nella Certificazione Unica: chi ha un lavoro dipendente spesso non deve fare nulla, perché la detrazione è applicata in busta paga.',
      'La parte che quasi nessuno controlla è la cointestazione: con mutuo al 50% il limite si divide, e con un mutuo più alto del costo della casa la detrazione va rapportata.',
    ],
    regola:
      'Articolo 15, comma 1, lettera b, del TUIR: detrazione del 19% su interessi e oneri accessori fino a 4.000 € per i mutui stipulati dal 1993. Il massimo teorico è 760 € all’anno.',
    funziona: [
      'Servono un mutuo ipotecario per l’acquisto dell’abitazione principale, l’acquisto nell’anno precedente o successivo alla stipula e l’uso dell’immobile come dimora abituale entro un anno.',
      'Se il mutuo supera il costo dell’immobile, la detrazione si calcola solo sulla quota proporzionale: valore dell’immobile diviso importo del mutuo, applicato agli interessi pagati.',
      'In dichiarazione va nel rigo E7, colonna 1, del modello 730 (rigo RP7 in Redditi PF). I codici onere sono 7 per i mutui fino al 2021, 48 per il 2022-2024, 57 dal 2025.',
    ],
    passi: [
      'Cerca nella Certificazione Unica gli interessi passivi del mutuo: sono indicati tra i punti 341 e 352, con il codice onere.',
      'Controlla il codice: 7 per mutui fino al 2021, 48 per il 2022-2024, 57 dal 2025.',
      'Verifica l’importo sul conteggio annuale della banca: interessi più oneri accessori, senza capitale.',
      'Se il mutuo è cointestato, dividi il limite dei 4.000 € secondo le quote del contratto.',
      'Se hai una surroga o una rinegoziazione, controlla che gli interessi siano ancora indicati: il diritto resta, commisurato alla quota residua.',
    ],
    quantoVale: {
      tipo: 'documentato',
      testo: [
        'La detrazione è del 19% su un massimo di 4.000 € di interessi: 760 € all’anno è il tetto teorico per un mutuo intestato a una sola persona.',
        'Con un mutuo cointestato al 50%, il limite si divide: 2.000 € di interessi a testa, 380 € di detrazione massima ciascuno.',
      ],
      tabella: {
        titolo: 'La detrazione in pratica',
        colonne: ['Situazione', 'Interessi detraibili', 'Detrazione massima'],
        righe: [
          ['Mutuo intestato a una persona', '4.000 €', '760 €'],
          ['Mutuo cointestato al 50%', '2.000 € a testa', '380 € a testa'],
          ['Interessi inferiori a 4.000 €', 'Importo reale', '19% dell’importo'],
          ['Mutuo più alto del costo casa', 'Quota proporzionale', '19% della quota'],
        ],
        nota: 'Art. 15, comma 1, lett. b, TUIR. Per i mutui anteriori al 1993 il limite è per ciascun intestatario.',
      },
    },
    limiti: [
      'Vale per l’abitazione principale e le pertinenze, non per una seconda casa.',
      'Non c’è un limite al valore dell’immobile: il limite riguarda gli interessi, e la proporzione si applica solo se il mutuo supera il costo della casa.',
      'Se l’immobile non è adibito a dimora abituale entro un anno, la detrazione non spetta per quegli anni.',
      'La detrazione riduce l’imposta, non il reddito: se l’IRPEF è zero, non produce un rimborso oltre l’imposta dovuta.',
    ],
    link: [
      {
        href: '/tasse/730-precompilato/',
        testo: 'Il 730 precompilato',
        perche: 'Per vedere dove arrivano i dati della banca.',
      },
      {
        href: '/trucchi/surroga-gratuita/',
        testo: 'La surroga gratuita',
        perche: 'Per cambiare banca senza perdere la detrazione.',
      },
    ],
    fonti: [
      {
        nome: 'Agenzia delle Entrate — Interessi passivi per mutui (guida dichiarazione 2026)',
        url: 'https://www.agenziaentrate.gov.it/portale/documents/20143/10186910/Interessi_passivi_per_mutui.pdf',
        consultato,
      },
      {
        nome: 'Agenzia delle Entrate — istruzioni 730/2026',
        url: 'https://www.agenziaentrate.gov.it/portale/documents/d/guest/730_-istruzioni_2026',
        consultato,
      },
    ],
  },
];
