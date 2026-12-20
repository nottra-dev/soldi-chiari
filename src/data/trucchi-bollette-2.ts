import type { Trucco } from './tipi';

const consultato = '10 dicembre 2026';

export const trucchiBollette2: Trucco[] = [
  {
    slug: 'standby-consumi-nascosti',
    gruppo: 'bollette',
    titolo: 'Lo standby costa fino a 35 kWh all’anno',
    descrizione:
      'Quanto consumano davvero TV, decoder e caricabatterie lasciati in standby: i dati ENEA e ARERA, il conto in euro e cosa spegnere per primo. Guida',
    sommario:
      'La lucina rossa non è gratis. ENEA misura da 1 a 4 watt per apparecchio in standby, tutti i giorni dell’anno.',
    verificato: '10 dicembre 2026',
    cosa: [
      'Un apparecchio in standby non è spento: resta collegato alla rete e consuma. ENEA indica una potenza tra 1 e 4 watt per televisore e apparecchi elettronici.',
      'Su 24 ore, 1-4 watt diventano da 8,8 a 35 kWh all’anno per ogni apparecchio. Sommati su TV, decoder, console, casse e caricabatterie, il conto non è zero.',
      'Il decoder è il caso peggiore: resta acceso o in standby molte ore al giorno e consuma più di un televisore moderno.',
    ],
    regola:
      'Consumo annuo in kWh = watt × ore di standby al giorno × 365 ÷ 1000. Il costo è quel numero moltiplicato per il tuo prezzo in €/kWh.',
    funziona: [
      'ENEA scrive che «la televisione o qualsiasi apparecchiatura elettronica in stand-by assorbe una potenza da 1 a 4 W». Su un anno sono da 8,8 a 35 kWh per apparecchio.',
      'Sulla pagina efficienza energetica ENEA aggiunge che un televisore lasciato in standby consuma circa il 40% dell’energia del suo funzionamento, su un profilo di 3 ore accese e 21 in standby.',
      'Un documento ARERA del 2009 riportava un decoder a 10,7 W per 20 ore al giorno: 78,1 kWh all’anno. I decoder di oggi consumano meno, ma restano accesi a lungo.',
    ],
    passi: [
      'Conta gli apparecchi con la lucina accesa: TV, decoder, console, casse, stampante, caricabatterie lasciati in presa.',
      'Cerca la potenza in standby nel manuale o nell’etichetta. Se non c’è, usa il dato ENEA: da 1 a 4 W per apparecchio.',
      'Fai il conto: watt × ore × 365 ÷ 1000. Un apparecchio da 3 W per 24 ore sono 26,3 kWh all’anno.',
      'Moltiplica per il tuo prezzo in €/kWh: a 0,20 €/kWh, 26,3 kWh sono 5,26 € all’anno per un solo apparecchio.',
      'Attacca TV, decoder e console a una ciabatta con interruttore e spegnila la notte. È l’unica modifica che serve.',
    ],
    quantoVale: {
      tipo: 'documentato',
      testo: [
        'Il dato di partenza è ENEA: da 1 a 4 W per apparecchio, cioè da 8,8 a 35 kWh all’anno. Il valore in euro dipende dal tuo prezzo, quindi qui il conto è un esempio.',
        'Con 0,20 €/kWh: da 1,76 € a 7,00 € all’anno per apparecchio. Con dieci apparecchi in standby, la forbice va da 17,60 € a 70,00 € all’anno.',
      ],
      tabella: {
        titolo: 'Il conto dello standby, per apparecchio',
        colonne: ['Potenza in standby', 'kWh all’anno', 'Costo a 0,20 €/kWh'],
        righe: [
          ['1 W', '8,8 kWh', '1,76 €'],
          ['2 W', '17,5 kWh', '3,50 €'],
          ['3 W', '26,3 kWh', '5,26 €'],
          ['4 W', '35,0 kWh', '7,00 €'],
        ],
        nota:
          'Potenza: ENEA, 1-4 W per apparecchio elettronico in standby. Il prezzo di 0,20 €/kWh è un esempio di calcolo, non un prezzo di mercato.',
      },
    },
    limiti: [
      'Non vale per tutti gli apparecchi: frigorifero, caldaia e modem devono restare accesi. Spegnere il router non fa risparmiare in modo sensato.',
      'Il consumo in standby dipende dal modello e dall’età. Un televisore di dieci anni consuma più di uno recente.',
      'La cifra è piccola per singolo apparecchio: il risparmio diventa visibile solo se spegni più cose per molte ore.',
      'Non esiste un dato ENEA o ARERA affidabile sul consumo in standby dei caricabatterie lasciati in presa: i numeri che circolano vengono da test privati, non da fonti ufficiali.',
    ],
    link: [
      {
        href: '/risparmio/consumi-elettrodomestici/',
        testo: 'Il consumo degli elettrodomestici',
        perche: 'Per calcolare il costo di un apparecchio con i tuoi numeri.',
      },
      {
        href: '/risparmio/ridurre-bolletta-luce/',
        testo: 'Ridurre la bolletta della luce',
        perche: 'Per mettere i risparmi in ordine di grandezza.',
      },
    ],
    fonti: [
      {
        nome: 'ENEA — venti consigli per risparmiare energia (standby da 1 a 4 W)',
        url: 'https://www.media.enea.it/comunicati-e-news/archivio-anni/anno-2022/energia-caro-bollette-i-20-consigli-enea-per-risparmiare-e-aiutare-l-ambiente.html',
        consultato,
      },
      {
        nome: 'ENEA — efficienza energetica, elettrodomestici e apparecchi elettronici (standby circa 40%)',
        url: 'https://www.efficienzaenergetica.enea.it/servizi-per/cittadini/interventi-di-efficienza-e-risparmio-energetico-nelle-abitazioni/elettrodomestici-e-apparecchi-elettronici.html',
        consultato,
      },
    ],
  },
  {
    slug: 'bonus-sociale-automatico',
    gruppo: 'bollette',
    titolo: 'Il bonus sociale non si chiede: arriva con la DSU',
    descrizione:
      'Bonus luce e gas 2026: soglie ISEE, importi, come funziona l’automatismo con la DSU, dove vedere se è attivo e cosa fare se non arriva in bolletta.',
    sommario:
      'Non esiste un modulo per il bonus. Basta la DSU con l’ISEE sotto soglia: il resto lo fanno INPS e il sistema delle forniture.',
    verificato: '10 dicembre 2026',
    cosa: [
      'Il bonus sociale per luce e gas è automatico dal 2021: non si presenta domanda al fornitore. Si presenta la DSU all’INPS e si ottiene l’ISEE.',
      'Se l’ISEE è sotto soglia, INPS trasmette i dati al Sistema Informativo Integrato, che riconosce la fornitura intestata a un componente del nucleo.',
      'La maggior parte dei bonus che non arrivano dipende da una cosa sola: la bolletta è intestata a una persona diversa da quella del nucleo ISEE.',
    ],
    regola:
      'Soglia ISEE 2026: 9.796 € per nuclei fino a 3 figli a carico, 20.000 € con almeno 4 figli. Il bonus dura 12 mesi e si rinnova con la DSU successiva.',
    funziona: [
      'Le soglie 2026 sono fissate dalla delibera ARERA 2/2026/R/com del 20 gennaio 2026, in attuazione del D.M. 29 dicembre 2016 e del d.P.C.M. 21 gennaio 2025.',
      'Il meccanismo automatico è nella delibera 63/2021/R/com: INPS invia i dati al SII, che verifica l’intestazione delle forniture e comunica al fornitore l’agevolazione da applicare.',
      'L’importo del bonus elettrico 2026 è di 146,00 € all’anno per nuclei con 1-2 componenti, 186,15 € per 3-4 componenti, 204,40 € oltre 4. Il bonus gas si calcola su consumo e zona climatica.',
    ],
    passi: [
      'Presenta la DSU all’INPS: si fa online, al CAF o allo sportello. Serve la dichiarazione dei redditi e dei componenti del nucleo.',
      'Controlla l’attestazione ISEE: deve essere sotto la soglia e non scaduta.',
      'Verifica che la bolletta di luce e gas sia intestata a un componente del nucleo ISEE. Se è intestata a un’altra persona, serve una voltura.',
      'Aspetta la prima bolletta utile: il bonus compare come sconto, di solito 3-4 mesi dopo l’attestazione ISEE, e vale 12 mesi.',
      'Se non arriva, chiama lo Sportello per il consumatore Energia e Ambiente e chiedi la verifica sul SII. Porta con te ISEE, POD e PDR.',
    ],
    quantoVale: {
      tipo: 'documentato',
      testo: [
        'Bonus elettrico 2026 per fornitura domestica: 146,00 € all’anno (1-2 componenti), 186,15 € (3-4 componenti), 204,40 € (oltre 4).',
        'Il bonus gas si aggiunge e dipende dai consumi e dalla zona climatica: non c’è un importo unico nazionale.',
      ],
      tabella: {
        titolo: 'Bonus elettrico 2026',
        colonne: ['Componenti del nucleo', 'Importo annuo'],
        righe: [
          ['1-2 componenti', '146,00 €'],
          ['3-4 componenti', '186,15 €'],
          ['Oltre 4 componenti', '204,40 €'],
        ],
        nota:
          'Importi ARERA per il bonus sociale ordinario, in vigore dal 1° gennaio 2026. Servono ISEE sotto soglia e fornitura intestata a un componente del nucleo.',
      },
    },
    limiti: [
      'Non spetta se il contratto è intestato a chi non fa parte del nucleo ISEE: prima serve la voltura, poi il riconoscimento.',
      'Non è cumulabile con il bonus per disagio fisico sulla stessa fornitura: sono due agevolazioni diverse, con requisiti diversi.',
      'La fornitura deve essere domestica e attiva o sospesa per morosità. Una seconda casa o un uso professionale non danno diritto.',
      'Non esiste un portale ARERA pubblico per autocontrollare il bonus economico: la verifica passa dallo Sportello o dal fornitore, non da un link che non c’è.',
    ],
    link: [
      {
        href: '/risparmio/bonus-sociale/',
        testo: 'Il bonus sociale spiegato',
        perche: 'Per i requisiti e il funzionamento generale.',
      },
      {
        href: '/trucchi/contatore-starato/',
        testo: 'La verifica del contatore',
        perche: 'Per controllare che la bolletta misuri i consumi giusti.',
      },
    ],
    fonti: [
      {
        nome: 'ARERA — delibera 2/2026/R/com, soglie ISEE 2026',
        url: 'https://www.arera.it/fileadmin/allegati/docs/26/2-2026-R-com.pdf',
        consultato,
      },
      {
        nome: 'ARERA — bonus sociale, come si ottengono e a quanto ammontano',
        url: 'https://www.arera.it/consumatori/bonus-sociale/bonus-sociale-per-disagio-economico/come-si-ottengono-i-bonus',
        consultato,
      },
    ],
  },
  {
    slug: 'contatore-starato',
    gruppo: 'bollette',
    titolo: 'Contatore starato: puoi farlo verificare',
    descrizione:
      'Come si chiede la verifica del contatore di luce o gas, chi paga la prova, quanto costa se è regolare e cosa succede se risulta guasto. Guida',
    sommario:
      'Il contatore si può far controllare. Se è guasto non paghi la prova; se è regolare, la paghi tu, e l’importo è fissato.',
    verificato: '10 dicembre 2026',
    cosa: [
      'Un contatore può guastarsi o misurare male. Non è un’ipotesi da bar: esiste una procedura di verifica, con tempi e prezzi definiti.',
      'La richiesta si fa al fornitore, che la gira al distributore. Il distributore verifica e comunica l’esito.',
      'La differenza che quasi nessuno conosce: se il contatore è regolare paghi la prova, se è guasto non paghi nulla e i consumi si ricostruiscono.',
    ],
    regola:
      'Luce: esito entro 15 giorni lavorativi, 50 € se il contatore è regolare, zero se è guasto. Gas: esito entro 20 giorni lavorativi, costo secondo il prezzario del distributore.',
    funziona: [
      'Per l’elettricità la regola sta nel TIQC, delibera ARERA 617/2023/R/eel: il fornitore trasmette la richiesta al distributore entro 2 giorni lavorativi, il distributore comunica l’esito entro 15 giorni lavorativi.',
      'Se il contatore risulta guasto, la sostituzione avviene entro 15 giorni lavorativi e i consumi vengono ricostruiti con un verbale. Non paghi la verifica.',
      'Per il gas vale il RQDG, delibera 569/2019/R/gas: esito entro 20 giorni lavorativi, costo secondo il prezzario pubblicato dal distributore, con un tetto di 5 € se il bollo metrico è scaduto o mancano le verifiche periodiche.',
    ],
    passi: [
      'Raccogli le prove: bollette con consumi anomali, letture del contatore, periodo in cui la casa è rimasta vuota.',
      'Manda al fornitore una richiesta scritta di verifica del contatore dall’area clienti. Indica POD o PDR e il motivo.',
      'Chiedi per iscritto il costo della prova prima di autorizzarla: per la luce è fissato, per il gas dipende dal prezzario del distributore.',
      'Fissa la data della verifica: il distributore deve darti un appuntamento e il cliente può chiedere una data alternativa entro 5 giorni.',
      'Se il contatore è guasto, chiedi la ricostruzione dei consumi e la rettifica delle bollette del periodo. Se è regolare, chiedi il rapporto di prova scritto.',
    ],
    quantoVale: {
      tipo: 'documentato',
      testo: [
        'Luce: 50 € se il contatore è regolare, nulla se è guasto. Se l’esito arriva in ritardo per causa del distributore, l’indennizzo è di 40,25 € per un cliente domestico in bassa tensione.',
        'Gas: il costo è nel prezzario del distributore, con tetto di 5 € quando il bollo metrico è scaduto o le verifiche periodiche non sono state fatte. In caso di ritardo, indennizzo di 35 € per contatori fino alla classe G6.',
      ],
      tabella: {
        titolo: 'Verifica del contatore: tempi e costi',
        colonne: ['Voce', 'Luce', 'Gas'],
        righe: [
          ['Esito della verifica', '15 giorni lavorativi', '20 giorni lavorativi'],
          ['Costo se regolare', '50 €', 'Prezzario del distributore, tetto 5 € in alcuni casi'],
          ['Costo se guasto', 'Nessuno', 'Nessuno'],
          ['Indennizzo per ritardo', '40,25 €', '35 € fino a G6'],
        ],
        nota:
          'Fonti: TIQC, delibera 617/2023/R/eel, e RQDG, delibera 569/2019/R/gas. Il prezzario del gas lo pubblica il distributore locale.',
      },
    },
    limiti: [
      'La verifica non è gratuita se il contatore funziona: il costo è a carico del cliente che l’ha chiesta.',
      'Non è una perizia di parte: è la verifica del distributore, con un rapporto di prova. Per contestare in giudizio serve altro.',
      'Se il consumo alto dipende da un elettrodomestico guasto o da un impianto, il contatore è regolare e la spesa resta tua.',
      'Per il gas il prezzo della prova non è unico nazionale: dipende dal distributore, quindi va chiesto prima.',
    ],
    link: [
      {
        href: '/bollette/bolletta-troppo-alta/',
        testo: 'Bolletta troppo alta: cosa controllare',
        perche: 'Per escludere le cause più comuni prima della prova.',
      },
      {
        href: '/trucchi/indennizzo-automatico-bolletta/',
        testo: 'L’indennizzo automatico',
        perche: 'Per sapere cosa spetta se l’esito arriva in ritardo.',
      },
    ],
    fonti: [
      {
        nome: 'ARERA — verifica del contatore elettrico: costi, tempi ed esito',
        url: 'https://www.arera.it/atlante-per-il-consumatore/elettricita/la-fornitura/il-contatore/quali-possono-essere-i-costi-della-verifica',
        consultato,
      },
      {
        nome: 'ARERA — verifica del contatore gas: risultati e costi',
        url: 'https://www.arera.it/atlante-per-il-consumatore/gas/la-fornitura/il-contatore/quali-possono-essere-i-risultati-e-i-costi-della-verifica-del-contatore',
        consultato,
      },
    ],
  },
];
