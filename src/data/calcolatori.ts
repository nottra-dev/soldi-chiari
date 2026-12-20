import type { Fonte, LinkUtile } from './tipi';

export type DomandaFaq = {
  domanda: string;
  risposta: string;
};

export type Calcolatore = {
  slug: string;
  titolo: string;
  descrizione: string;
  sommario: string;
  verificato: string;
  faq: DomandaFaq[];
  link: LinkUtile[];
  fonti: Fonte[];
};

const consultato = '11 dicembre 2026';

export const calcolatoriGrandi: Calcolatore[] = [
  {
    slug: 'stipendio-netto',
    titolo: 'Stipendio netto dalla RAL',
    descrizione:
      'Calcola il netto dalla RAL: contributi INPS, IRPEF 2026, addizionali e detrazioni. Stima voce per voce, con formule e fonti ufficiali. Guida',
    sommario:
      'Inserisci la retribuzione annua lorda: vedi quanto arriva davvero, voce per voce. Ogni numero è una stima, e ti diciamo di quanto può sbagliare.',
    verificato: consultato,
    faq: [
      {
        domanda: 'Il netto che vedo è quello che prenderò davvero?',
        risposta:
          'È una stima. Il conto applica le regole del 2026 a RAL, regione e giorni di lavoro, e lo scarto tipico è dell’1-3%. Il datore di lavoro applica anche conguagli, addizionali dell’anno prima e voci scritte nel tuo contratto: la busta paga vera può essere più alta o più bassa.',
      },
      {
        domanda: 'Perché il netto mensile cambia con 12, 13 o 14 mensilità?',
        risposta:
          'La retribuzione annua lorda resta la stessa: cambia solo come si divide. Con 13 mensilità il netto mensile è più basso, ma a dicembre arriva la tredicesima. Il netto annuo, invece, non cambia.',
      },
      {
        domanda: 'Perché con pochi giorni lavorati la detrazione è più bassa?',
        risposta:
          'La detrazione per lavoro dipendente è rapportata al periodo di lavoro: si moltiplica per i giorni e si divide per 365 (art. 13 TUIR). Resta però un minimo di 690 €, che sale a 1.380 € per i contratti a tempo determinato.',
      },
      {
        domanda: 'Cosa non entra nel calcolo?',
        risposta:
          'Non entrano straordinari, premi, benefit, buoni pasto, familiari a carico, altri redditi, part-time con orari complessi e conguaglio di fine anno. Non entrano nemmeno i contributi diversi dal 9,19%: per esempio lo 0,30% CIGS, l’1% sopra 56.224 € e le aliquote di apprendisti e agricoli.',
      },
      {
        domanda: 'Perché l’addizionale cambia da regione a regione e da comune a comune?',
        risposta:
          'L’addizionale regionale è fissata da ogni Regione, con aliquote che partono dall’1,23% e salgono per scaglioni. L’addizionale comunale è decisa dal Comune, di norma fino allo 0,8%, e molti Comuni prevedono una soglia di esonero. Il calcolo usa la tabella del Ministero dell’Economia per il 2026 e l’aliquota comunale che inserisci.',
      },
    ],
    link: [
      {
        href: '/busta-paga/conguaglio-irpef/',
        testo: 'Il conguaglio IRPEF',
        perche: 'Per capire perché a dicembre lo stipendio cambia.',
      },
      {
        href: '/tasse/come-si-calcola-irpef/',
        testo: 'Come si calcola l’IRPEF',
        perche: 'Per vedere gli scaglioni uno per uno.',
      },
      {
        href: '/busta-paga/voci-della-busta-paga/',
        testo: 'Le voci della busta paga',
        perche: 'Per riconoscere ogni riga del cedolino.',
      },
      {
        href: '/trucchi/conguaglio-irpef-busta-paga/',
        testo: 'Leggere il conguaglio in busta',
        perche: 'Per controllare credito e debito a fine anno.',
      },
    ],
    fonti: [
      {
        nome: 'Agenzia delle Entrate — aliquote e calcolo dell’IRPEF (2026)',
        url: 'https://www.agenziaentrate.gov.it/portale/it/imposta-sul-reddito-delle-persone-fisiche-irpef-/aliquote-e-calcolo-dell-irpef',
        consultato,
      },
      {
        nome: 'Legge 30 dicembre 2025, n. 199 — legge di bilancio 2026, aliquota al 33%',
        url: 'https://www.gazzettaufficiale.it/eli/id/2025/12/30/25G00212/SG',
        consultato,
      },
      {
        nome: 'Art. 13 TUIR — detrazioni per lavoro dipendente e detrazione aggiuntiva',
        url: 'https://www.gazzettaufficiale.it/atto/serie_generale/caricaArticolo?art.codiceRedazionale=26G00131&art.dataPubblicazioneGazzetta=2026-07-03&art.flagTipoArticolo=1&art.idArticolo=13&art.idGruppo=1&art.idSottoArticolo=1&art.idSottoArticolo1=10&art.progressivo=0&art.versione=1',
        consultato,
      },
      {
        nome: 'Agenzia delle Entrate — circolare 4/E del 16 maggio 2025, detrazioni e cuneo fiscale',
        url: 'https://www.agenziaentrate.gov.it/portale/documents/20143/8410823/Circolare%20lavoro%20dipendente%20LB2025%20DD%20IRPEF%20n.%204%20del%2016%20maggio%202025.pdf/36979eaa-9fc5-a4ec-a7aa-136497c53f91',
        consultato,
      },
      {
        nome: 'INPS — aliquote contributive (quota IVS del lavoratore 9,19%)',
        url: 'https://www.inps.it/it/it/inps-comunica/diritti-e-obblighi-in-materia-di-sicurezza-sociale-nell-unione-e/per-le-imprese/aliquote-contributive.html',
        consultato,
      },
      {
        nome: 'MEF — addizionale regionale all’IRPEF, aliquote 2026',
        url: 'https://www1.finanze.gov.it/finanze2/dipartimentopolitichefiscali/fiscalitalocale/addregirpef/download/tabella.htm',
        consultato,
      },
      {
        nome: 'MEF — addizionale comunale all’IRPEF, disciplina del tributo',
        url: 'https://www.finanze.gov.it/it/fiscalita/fiscalita-regionale-e-locale/Addizionale-comunale-allIRPEF/disciplina-del-tributo',
        consultato,
      },
    ],
  },
  {
    slug: 'rata-mutuo',
    titolo: 'Rata e costo del mutuo',
    descrizione:
      'Rata del mutuo alla francese: interessi totali, costo e tabella anno per anno. Poi il peso della rata sullo stipendio netto che inserisci. Guida',
    sommario:
      'Importo, durata e tasso: la rata nasce da tre numeri. Qui vedi anche quanto costano gli interessi e quanto pesa la rata sullo stipendio.',
    verificato: consultato,
    faq: [
      {
        domanda: 'Che tipo di ammortamento usa il calcolatore?',
        risposta:
          'Usa l’ammortamento alla francese: rata costante, quota interessi che scende ogni mese e quota capitale che sale. È il metodo più diffuso nei mutui italiani a tasso fisso.',
      },
      {
        domanda: 'La simulazione a tasso variabile è affidabile?',
        risposta:
          'No, è una simulazione. Con il tasso variabile il calcolatore usa lo stesso tasso per tutti gli anni, come se restasse fermo. Un mutuo vero cambia con l’indice di riferimento: usa il calcolatore per vedere cosa succede se il tasso sale o scende di uno o due punti.',
      },
      {
        domanda: 'La rata comprende tutte le spese del mutuo?',
        risposta:
          'No. Restano fuori spese di istruttoria, perizia, assicurazioni, imposta sostitutiva e oneri del notaio. Per questo il costo reale del credito, cioè il TAEG, è più alto della sola somma delle rate.',
      },
      {
        domanda: 'Che cosa è la rata netta con la detrazione?',
        risposta:
          'È la rata meno il risparmio fiscale del primo anno. Gli interessi del mutuo prima casa si detraggono al 19%, su un massimo di 4.000 € di interessi all’anno: qui il beneficio è diviso per 12 e tolto dalla rata. Vale solo se hai diritto alla detrazione e se hai abbastanza IRPEF.',
      },
      {
        domanda: 'Quanto può pesare la rata sullo stipendio?',
        risposta:
          'Non c’è una norma che fissi una percentuale. Le banche valutano la sostenibilità del debito: una rata entro un terzo del netto è un riferimento comune nella pratica, non un obbligo di legge. Sopra quella soglia il margine per le spese impreviste si riduce.',
      },
    ],
    link: [
      {
        href: '/trucchi/surroga-gratuita/',
        testo: 'La surroga è gratuita',
        perche: 'Per cambiare banca senza spese quando il tasso scende.',
      },
      {
        href: '/trucchi/estinzione-anticipata/',
        testo: 'Estinzione anticipata',
        perche: 'Per capire quanto costa chiudere il mutuo prima.',
      },
      {
        href: '/trucchi/interessi-mutuo-detrazione/',
        testo: 'La detrazione degli interessi',
        perche: 'Per il 19% sugli interessi della prima casa.',
      },
      {
        href: '/trucchi/rinegoziare-mutuo/',
        testo: 'Rinegoziare il mutuo',
        perche: 'Per chiedere condizioni nuove alla stessa banca.',
      },
    ],
    fonti: [
      {
        nome: 'Banca d’Italia — il mutuo ipotecario in parole semplici',
        url: 'https://www.bancaditalia.it/pubblicazioni/guide-bi/guida-mutuo/Le-guide-della-Banca-d-Italia_Comprare-una-casa_Il-mutuo-ipotecario-in-parole-semplici.pdf',
        consultato,
      },
      {
        nome: 'Art. 15 TUIR — detrazione degli interessi del mutuo prima casa',
        url: 'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.del.presidente.della.repubblica:1986-12-22;917~art15',
        consultato,
      },
      {
        nome: 'Agenzia delle Entrate — interessi passivi per mutui, guida 2026',
        url: 'https://www.agenziaentrate.gov.it/portale/documents/20143/10186910/Interessi_passivi_per_mutui.pdf/b4f0b550-6579-9447-0c71-9db16ed05cc4',
        consultato,
      },
    ],
  },
];

export const calcolatoreDi = (slug: string) => calcolatoriGrandi.find((c) => c.slug === slug)!;

export const percorsoCalcolatore = (calcolatore: Calcolatore) => `/calcolatori/${calcolatore.slug}/`;

export const elencoCalcolatori = [
  {
    href: '/calcolatori/stipendio-netto/',
    titolo: 'Stipendio netto dalla RAL',
    descrizione: 'Contributi, IRPEF, addizionali e detrazioni: il netto annuo e mensile. Passi pratici, controlli e fonti ufficiali inclusi. Guida pratica con',
    grande: true,
  },
  {
    href: '/calcolatori/rata-mutuo/',
    titolo: 'Rata e costo del mutuo',
    descrizione: 'Rata, interessi totali, tabella anno per anno e peso sullo stipendio. Passi pratici, controlli e fonti ufficiali inclusi. Guida pratica con esempi',
    grande: true,
  },
  {
    href: '/calcolatori/isee/',
    titolo: 'Stima dell’ISEE',
    descrizione: 'Nucleo, redditi e patrimoni: il numero che usano le agevolazioni. Passi pratici, controlli e fonti ufficiali inclusi. Guida pratica con esempi',
    grande: true,
  },
  {
    href: '/calcolatori/bolletta/',
    titolo: 'Costo di una bolletta',
    descrizione: 'kWh, prezzo al kWh e IVA: quanto arriva davvero in fattura. Passi pratici, controlli e fonti ufficiali inclusi. Guida pratica con esempi reali,',
    grande: true,
  },
  {
    href: '/tasse/come-si-calcola-irpef/',
    titolo: 'IRPEF a scaglioni',
    descrizione: 'Imposta lorda, detrazione e aliquota media. Passi pratici, controlli e fonti ufficiali inclusi. Verifica i numeri con i tuoi dati e le fonti ufficiali.',
    grande: false,
  },
  {
    href: '/risparmio/consumi-elettrodomestici/',
    titolo: 'Consumo di un elettrodomestico',
    descrizione: 'Watt, ore e prezzo: costo al mese e all’anno. Passi pratici, controlli e fonti ufficiali inclusi. Verifica i numeri con i tuoi dati e le fonti ufficiali.',
    grande: false,
  },
];
