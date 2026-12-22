import type { Articolo } from './tipi';

const consultato = '22 dicembre 2026';

export const guide2027: Articolo[] = [
  {
    slug: 'isee-2027-dsu',
    sezione: 'tasse',
    titolo: 'ISEE 2027 e DSU: come si fa e scadenze',
    descrizione:
      'ISEE 2027 e DSU: quando scade l’ISEE 2026, come presentare la DSU 2027 online o al CAF, quali redditi guarda e cosa serve per l’Assegno unico.',
    sommario:
      'L’ISEE 2026 scade il 31 dicembre 2026. Dal 1° gennaio 2027 serve una DSU nuova, che guarda i redditi del 2025. Ecco come si fa.',
    minuti: 3,
    verificato: '22 dicembre 2026',
    aCosaServe: [
      'Serve a capire quando rifare la DSU e quali dati preparare per l’ISEE 2027.',
      'Serve anche a sapere entro quando presentarla per non perdere l’Assegno unico.',
    ],
    passi: [
      {
        titolo: 'Controlla la scadenza dell’ISEE che hai',
        testo:
          'La DSU vale dal giorno in cui la presenti fino al 31 dicembre dello stesso anno. Un ISEE ottenuto nel 2026 non vale più dal 1° gennaio 2027.',
      },
      {
        titolo: 'Prepara i dati del 2025',
        testo:
          'Per l’ISEE 2027 contano i redditi del 2025 e il patrimonio al 31 dicembre 2025. Tieni pronti 730 o Redditi, Certificazione Unica, giacenze medie e saldi dei conti.',
      },
      {
        titolo: 'Presenta la DSU sul Portale unico ISEE',
        testo:
          'Entra con SPID, CIE o CNS e compila la DSU precompilata. In alternativa vai al CAF, al Comune o a uno sportello INPS. Per la precompilata serve il consenso degli adulti del nucleo.',
      },
    ],
    tabella: {
      titolo: 'ISEE 2026 e ISEE 2027 a confronto',
      colonne: ['Aspetto', 'ISEE 2026', 'ISEE 2027'],
      righe: [
        ['Redditi guardati', '2024', '2025'],
        ['Patrimonio al', '31/12/2024', '31/12/2025'],
        ['Attestazione valida fino al', '31/12/2026', '31/12/2027'],
        ['DSU da presentare', 'Quella del 2026', 'Una nuova dal 2027'],
      ],
      nota:
        'Al 22 dicembre 2026 l’INPS non ha ancora pubblicato le istruzioni definitive per il 2027. Il calcolo segue il decreto del Presidente del Consiglio dei ministri 159/2013: controlla il Portale unico ISEE prima di compilare.',
    },
    errori: [
      {
        titolo: 'Fare la DSU a dicembre e pensare che valga per il 2027',
        testo: 'Vale fino al 31 dicembre dell’anno in cui la presenti. Dal 1° gennaio serve una DSU nuova.',
      },
      {
        titolo: 'Aspettare giugno per l’Assegno unico',
        testo:
          'Senza ISEE 2027 valido da marzo 2027 l’INPS paga l’importo minimo. Entro il 30 giugno 2027 recuperi gli arretrati da marzo.',
      },
      {
        titolo: 'Copiare i redditi del 2026',
        testo:
          'L’ISEE 2027 guarda i redditi del 2025, cioè il secondo anno precedente. Un reddito diverso può cambiare la fascia.',
      },
    ],
    controllo: [
      'Sai quando scade il tuo ISEE attuale.',
      'Hai i redditi del 2025 e non quelli del 2026.',
      'Hai chiesto il consenso agli adulti del nucleo.',
      'Conservi l’attestazione ISEE e la ricevuta della DSU.',
    ],
    link: [
      {
        href: '/calcolatori/isee/',
        testo: 'Calcolatore ISEE',
        perche: 'Per stimare il valore prima di presentare la DSU.',
      },
      {
        href: '/risparmio/bonus-sociale/',
        testo: 'Bonus sociale luce, gas e acqua',
        perche: 'Per capire quali sconti dipendono dall’ISEE.',
      },
      {
        href: '/tasse/730-precompilato/',
        testo: '730 precompilato 2027',
        perche: 'Per controllare i redditi del 2025 già dichiarati.',
      },
    ],
    fonti: [
      {
        nome: 'INPS — Portale unico ISEE, scheda del servizio',
        url: 'https://www.inps.it/it/it/dettaglio-scheda.it.schede-servizio-strumento.schede-strumenti.Portale-unico-ISEE.html',
        consultato,
      },
      {
        nome: 'INPS — Assegno unico e universale per i figli a carico',
        url: 'https://www.inps.it/it/it/dettaglio-scheda.it.schede-servizio-strumento.schede-servizi.assegno-unico-e-universale-per-i-figli-a-carico-55984.assegno-unico-e-universale-per-i-figli-a-carico.html',
        consultato,
      },
      {
        nome: 'INPS — Assegno unico 2026: presentazione domanda e aggiornamento importi, 2 febbraio 2026',
        url: 'https://www.inps.it/it/it/inps-comunica/notizie/dettaglio-news-page.news.2026.02.assegno-unico-2026-presentazione-domanda-e-aggiornamento-importi.html',
        consultato,
      },
    ],
  },
  {
    slug: 'legge-di-bilancio-2027',
    sezione: 'tasse',
    titolo: 'Bonus e incentivi 2027: cosa cambia',
    descrizione:
      'Bonus e incentivi 2027 nella legge di bilancio: IRPEF al 33% fino a 55.000 €, bonus mamme, bollo auto e cedolare secca. Testo non ancora in Gazzetta.',
    sommario:
      'Al 22 dicembre 2026 la legge di bilancio 2027 non è ancora pubblicata in Gazzetta Ufficiale. Queste sono le misure per le famiglie scritte nel testo arrivato in Parlamento.',
    minuti: 3,
    verificato: '22 dicembre 2026',
    aCosaServe: [
      'Serve a sapere quali bonus e sgravi sono nel testo della legge di bilancio 2027.',
      'Serve anche a capire cosa è già confermato e cosa può ancora cambiare prima della pubblicazione.',
    ],
    passi: [
      {
        titolo: 'Controlla lo stato della legge',
        testo:
          'Il testo è stato approvato dal Consiglio dei ministri il 28 ottobre 2026. Al 22 dicembre 2026 è in approvazione finale in Parlamento. Finché non è in Gazzetta Ufficiale, le misure possono cambiare.',
      },
      {
        titolo: 'Guarda l’IRPEF 2027',
        testo:
          'Per il solo 2027 il secondo scaglione sale al 33% fino a 55.000 € di reddito. Prima si fermava a 50.000 €. Per chi guadagna tra 50.000 e 55.000 € il risparmio massimo è di 500 € l’anno.',
      },
      {
        titolo: 'Verifica i bonus per famiglia e casa',
        testo:
          'Il testo conferma il bonus mamme da 100 € al mese e lo rende strutturale. Conferma anche i bonus edilizi: 50% sulla prima casa e 36% sugli altri immobili, con tetto di 96.000 €.',
      },
    ],
    tabella: {
      titolo: 'Le misure per le famiglie nel testo 2027',
      colonne: ['Misura', 'Cosa prevede il testo', 'Stato al 22/12/2026'],
      righe: [
        ['Secondo scaglione IRPEF', '33% fino a 55.000 €, solo per il 2027', 'In approvazione finale'],
        ['Bonus mamme', '100 € al mese, reddito fino a 40.000 €', 'Confermato e reso strutturale'],
        ['Bonus edilizi', '50% prima casa, 36% altri immobili', 'Confermati per il 2027'],
        ['Cedolare canone concordato', '5%, oppure 1% con inquilino sotto 36 anni', 'Nel testo, non ancora in vigore'],
        ['Bollo auto', 'Esenzione per un veicolo fino a 80 kW', 'Nel testo, non ancora in vigore'],
      ],
      nota:
        'Dati dal disegno di legge di bilancio 2027-2029 e dai documenti del Ministero dell’Economia. Il testo definitivo può cambiare: controlla Gazzetta Ufficiale e Ministero dell’Economia prima di fare calcoli.',
    },
    errori: [
      {
        titolo: 'Dare per certe le misure prima della Gazzetta Ufficiale',
        testo: 'La legge esiste solo dopo la pubblicazione. Fino a quel giorno sono proposte approvate in Parlamento.',
      },
      {
        titolo: 'Pensare che l’IRPEF al 33% valga per sempre',
        testo: 'L’estensione a 55.000 € è scritta per il solo 2027. Dal 2028 si torna alla regola generale.',
      },
      {
        titolo: 'Confondere il bollo auto con un rimborso',
        testo:
          'Nel testo l’esenzione vale per un solo veicolo a persona, con potenza fino a 80 kW. Le regole finali saranno nella legge pubblicata.',
      },
    ],
    controllo: [
      'Sai che il testo non è ancora in Gazzetta Ufficiale.',
      'Controlli il reddito prima di calcolare l’IRPEF.',
      'Leggi la legge pubblicata prima di contare su un bonus.',
      'Per i bonus casa guardi il tetto di 96.000 €.',
    ],
    link: [
      {
        href: '/tasse/come-si-calcola-irpef/',
        testo: 'Come si calcola l’IRPEF',
        perche: 'Per capire gli scaglioni e l’aliquota del 33%.',
      },
      {
        href: '/tasse/730-precompilato/',
        testo: '730 precompilato 2027',
        perche: 'Per vedere come le misure entrano nella dichiarazione.',
      },
      {
        href: '/tasse/canone-rai-2027/',
        testo: 'Canone RAI 2027',
        perche: 'Per sapere se la manovra cambia il canone televisivo.',
      },
      {
        href: '/tasse/agevolazioni-prima-casa/',
        testo: 'Agevolazioni prima casa',
        perche: 'Per capire come funziona il 50% sulla prima casa.',
      },
    ],
    fonti: [
      {
        nome: 'MEF — Audizione del ministro Giorgetti sul Ddl Bilancio 2027-2029, 12 novembre 2026',
        url: 'https://www.mef.gov.it/ufficio-stampa/articoli/2022-Giancarlo_Giorgetti/Audizione-del-ministro-Giorgetti-sul-Ddl-Bilancio-2027-2029/',
        consultato,
      },
      {
        nome: 'Governo — Comunicato stampa del Consiglio dei ministri n. 195, 28 ottobre 2026',
        url: 'https://www.governo.it/it/articolo/comunicato-stampa-del-consiglio-dei-ministri-n-195/32973',
        consultato,
      },
      {
        nome: 'Ragioneria Generale dello Stato — Bilancio Aperto, disegno di legge di bilancio 2027-2029',
        url: 'https://www.rgs.mef.gov.it/VERSIONE-I/bilancio_aperto/index.html',
        consultato,
      },
    ],
  },
  {
    slug: 'bollette-gennaio-2027',
    sezione: 'bollette',
    titolo: 'Bollette luce e gas a gennaio 2027',
    descrizione:
      'Bollette a gennaio 2027: come leggere consumo, quota fissa e totale, confrontare le offerte e cosa cambia con la fine delle tutele graduali il 31 marzo.',
    sommario:
      'A gennaio arriva la prima bolletta dell’anno, con la prima rata del canone RAI. Leggi consumo e totale, poi confronta le offerte sul costo annuo.',
    minuti: 3,
    verificato: '22 dicembre 2026',
    aCosaServe: [
      'Serve a capire come leggere la prima bolletta di luce e gas del 2027.',
      'Serve anche a confrontare due offerte senza farsi ingannare dal prezzo in grande.',
    ],
    passi: [
      {
        titolo: 'Leggi consumo e totale',
        testo:
          'Cerca i kWh usati nella luce o gli Smc nel gas. Poi prendi il totale da pagare e dividilo per il consumo. Così trovi il costo vero di ogni kWh o Smc.',
      },
      {
        titolo: 'Confronta le offerte sul costo annuo',
        testo:
          'Non guardare solo il prezzo dell’energia. Somma quota fissa, prezzo a consumo e spese per il tuo consumo annuo. Usa lo stesso consumo per tutte le offerte.',
      },
      {
        titolo: 'Ricorda la data del 31 marzo 2027',
        testo:
          'Chi è nel servizio a tutele graduali esce il 31 marzo 2027. Poi va nel mercato libero o, se è vulnerabile, nella maggior tutela. Meglio scegliere prima.',
      },
    ],
    tabella: {
      titolo: 'Cosa guardare nella prima bolletta del 2027',
      colonne: ['Voce', 'Dove si trova', 'A cosa serve'],
      righe: [
        ['Consumo', 'kWh nella luce, Smc nel gas', 'Dice quanto hai usato davvero'],
        ['Totale da pagare', 'In fondo alla bolletta', 'Comprende tutte le voci e le imposte'],
        ['Quota fissa', 'Nel dettaglio dei costi', 'Si paga anche senza consumare'],
        ['Canone RAI', 'Voce separata nella bolletta luce', '9 € al mese da gennaio a ottobre'],
      ],
      nota:
        'Al 22 dicembre 2026 ARERA non ha ancora pubblicato il prezzo della luce per i vulnerabili del primo trimestre 2027. Per il gas l’ultimo valore pubblicato è 0,964319 €/Smc per novembre 2026.',
    },
    errori: [
      {
        titolo: 'Confrontare solo il €/kWh dell’offerta',
        testo:
          'Il totale dipende anche da quota fissa, trasporto, oneri e imposte. Il prezzo scritto in grande non è la bolletta.',
      },
      {
        titolo: 'Usare consumi diversi per ogni offerta',
        testo: 'Per confrontare due offerte serve lo stesso consumo annuo. Prendilo da una bolletta recente.',
      },
      {
        titolo: 'Ignorare la scadenza delle tutele graduali',
        testo:
          'Dal 1° aprile 2027 il servizio cambia. Chi non sceglie può finire su un’offerta del fornitore attuale.',
      },
    ],
    controllo: [
      'Hai trovato il consumo in kWh o Smc.',
      'Hai diviso il totale per il consumo.',
      'Hai confrontato le offerte sullo stesso consumo annuo.',
      'Sai cosa succede al tuo contratto il 31 marzo 2027.',
    ],
    link: [
      {
        href: '/bollette/come-leggere-bolletta-luce/',
        testo: 'Come leggere la bolletta della luce',
        perche: 'Per trovare le voci una per una.',
      },
      {
        href: '/bollette/come-leggere-bolletta-gas/',
        testo: 'Come leggere la bolletta del gas',
        perche: 'Per capire Smc, quote fisse e consumo.',
      },
      {
        href: '/calcolatori/confronto-offerte/',
        testo: 'Confronto offerte luce e gas',
        perche: 'Per calcolare la spesa annua di due offerte.',
      },
      {
        href: '/bollette/cambiare-fornitore/',
        testo: 'Cambiare fornitore di luce e gas',
        perche: 'Per capire come passare a un’altra offerta.',
      },
    ],
    fonti: [
      {
        nome: 'ARERA — Fine tutela elettricità: cosa fare, 12 ottobre 2026',
        url: 'https://www.arera.it/consumatori/fine-tutela-ele',
        consultato,
      },
      {
        nome: 'ARERA — Valori delle componenti di vendita per il servizio di tutela della vulnerabilità gas',
        url: 'https://www.arera.it/consumatori/valori-vulnerabilita-gas',
        consultato,
      },
      {
        nome: 'ARERA — Atlante per il consumatore, la bolletta dell’elettricità',
        url: 'https://www.arera.it/atlante-per-il-consumatore/elettricita/la-bolletta',
        consultato,
      },
    ],
  },
  {
    slug: 'canone-rai-2027',
    sezione: 'tasse',
    titolo: 'Canone RAI 2027: quanto si paga',
    descrizione:
      'Canone RAI 2027: 90 € in 10 rate da 9 € nella bolletta luce. Esenzione over 75 e dichiarazione di non detenzione entro il 31 gennaio 2027. Cosa cambia.',
    sommario:
      'Nel 2027 il canone resta a 90 € l’anno, se nessuna norma pubblicata lo cambia. Si paga in bolletta da gennaio a ottobre. Due esenzioni coprono molti casi.',
    minuti: 3,
    verificato: '22 dicembre 2026',
    aCosaServe: [
      'Serve a sapere quanto costa il canone RAI nel 2027 e quando arriva in bolletta.',
      'Serve anche a capire come chiedere l’esenzione se non hai la TV o hai più di 75 anni.',
    ],
    passi: [
      {
        titolo: 'Controlla l’importo',
        testo:
          'L’importo ordinario è 90 € l’anno. Si paga al titolare di un’utenza elettrica domestica residenziale, in 10 rate da 9 € da gennaio a ottobre. Una sola volta per famiglia.',
      },
      {
        titolo: 'Se non hai la TV, presenta il Quadro A',
        testo:
          'Dichiari di non avere televisori in nessuna abitazione con utenza a tuo nome. Per tutto il 2027 la dichiarazione va inviata entro il 31 gennaio 2027. Va rinnovata ogni anno.',
      },
      {
        titolo: 'Se hai almeno 75 anni e reddito basso',
        testo:
          'Basta un reddito tuo e del coniuge fino a 8.000 € l’anno, senza conviventi con reddito, salvo colf e badanti. Il televisore deve essere nella casa di residenza.',
      },
    ],
    tabella: {
      titolo: 'Chi paga il canone RAI nel 2027',
      colonne: ['Situazione', 'Cosa fare', 'Entro quando'],
      righe: [
        ['Hai una TV in casa', '90 € l’anno in 10 rate da 9 €', 'Da gennaio a ottobre in bolletta'],
        ['Nessuna TV in casa', 'Dichiarazione di non detenzione, Quadro A', '31 gennaio 2027 per tutto l’anno'],
        ['Almeno 75 anni e reddito fino a 8.000 €', 'Esenzione con modello dedicato', 'Una volta, con i requisiti da mantenere'],
        ['Dichiarazione di non detenzione in ritardo', 'Esenzione solo sul secondo semestre', 'Entro il 30 giugno 2027'],
      ],
      nota:
        'Al 22 dicembre 2026 nessuna norma pubblicata cambia i 90 € per il 2027. Si parla di una riduzione a 70 €, ma non è legge: controlla Agenzia delle Entrate e canone.rai.it.',
    },
    errori: [
      {
        titolo: 'Pensare che la riduzione a 70 € sia già legge',
        testo: 'Al 22 dicembre 2026 non c’è nessuna norma pubblicata. L’importo in vigore resta 90 € l’anno.',
      },
      {
        titolo: 'Saltare la dichiarazione di non detenzione',
        testo: 'Va rinnovata ogni anno. Se arriva dopo il 31 gennaio, vale solo da luglio a dicembre.',
      },
      {
        titolo: 'Non controllare la prima rata di gennaio',
        testo:
          'La prima rata da 9 € arriva nella bolletta della luce di gennaio. Se non hai la TV, invia il Quadro A prima di quella data.',
      },
    ],
    controllo: [
      'Controlla in bolletta la voce canone RAI e le 10 rate da 9 €.',
      'Se non hai la TV, invii il Quadro A entro il 31 gennaio 2027.',
      'Se hai 75 anni, controlli il limite di reddito di 8.000 €.',
      'Conservi la ricevuta della dichiarazione.',
    ],
    link: [
      {
        href: '/bollette/come-leggere-bolletta-luce/',
        testo: 'Come leggere la bolletta della luce',
        perche: 'Per trovare la voce del canone TV nella bolletta.',
      },
      {
        href: '/bollette/bollette-gennaio-2027/',
        testo: 'Bollette luce e gas a gennaio 2027',
        perche: 'Per leggere la prima bolletta dell’anno.',
      },
      {
        href: '/risparmio/bonus-sociale/',
        testo: 'Bonus sociale luce, gas e acqua',
        perche: 'Per gli altri sconti che possono comparire in bolletta.',
      },
    ],
    fonti: [
      {
        nome: 'Agenzia delle Entrate — Canone TV, come si paga',
        url: 'https://www.agenziaentrate.gov.it/portale/schede/agevolazioni/canone-tv/come-si-paga-canone-tv',
        consultato,
      },
      {
        nome: 'Agenzia delle Entrate — Canone TV, cittadini ultrasettantacinquenni',
        url: 'https://www.agenziaentrate.gov.it/portale/schede/agevolazioni/canone-tv/casi-particolari-di-esonero-tv/cittadini-ultrasettantacinquenni',
        consultato,
      },
      {
        nome: 'Agenzia delle Entrate — Canone TV, dichiarazione sostitutiva',
        url: 'https://www.agenziaentrate.gov.it/portale/schede/agevolazioni/canone-tv/dichiarazione-sostitutiva-canone-tv',
        consultato,
      },
      {
        nome: 'RAI — Canone ordinario, come si paga',
        url: 'https://www.canone.rai.it/Ordinari/IlCanoneOrdinari.aspx',
        consultato,
      },
    ],
  },
  {
    slug: 'mutui-tassi-2027',
    sezione: 'risparmio',
    titolo: 'Mutui a inizio 2027: tassi e come scegliere',
    descrizione:
      'Mutui a inizio 2027: BCE al 2,75% dal 23 dicembre 2026, TAEG medio nel 2026 al 4,16%. Cosa succede a rata fissa e variabile, come confrontare e simulare.',
    sommario:
      'La BCE ha alzato i tassi il 17 dicembre 2026. Per chi ha un mutuo variabile la rata può salire. Per chi firma ora, il TAEG dice il costo vero.',
    minuti: 3,
    verificato: '22 dicembre 2026',
    aCosaServe: [
      'Serve a capire come cambiano i tassi dei mutui a inizio 2027.',
      'Serve anche a confrontare due offerte e simulare la rata prima di firmare.',
    ],
    passi: [
      {
        titolo: 'Parti dal tasso BCE',
        testo:
          'Dal 23 dicembre 2026 il tasso sui depositi è al 2,75% e quello sulle operazioni di rifinanziamento principali al 2,90%. La BCE li ha alzati di 0,25 punti il 17 dicembre 2026.',
      },
      {
        titolo: 'Leggi la tua rata: fissa o variabile',
        testo:
          'Con il tasso fisso la rata non cambia. Con il variabile la rata segue l’Euribor e lo spread della banca. Se l’Euribor sale, la rata sale al prossimo aggiornamento.',
      },
      {
        titolo: 'Confronta il TAEG e simula un aumento',
        testo:
          'Il TAEG comprende interessi e spese accessorie. Chiedilo a ogni banca. Poi simula la rata con un tasso più alto di un punto per vedere se regge.',
      },
    ],
    tabella: {
      titolo: 'Tassi ufficiali a metà dicembre 2026',
      colonne: ['Indicatore', 'Valore', 'Data e fonte'],
      righe: [
        ['Tasso BCE sui depositi', '2,75%', 'Dal 23 dicembre 2026, BCE'],
        ['BCE rifinanziamento principale', '2,90%', 'Dal 23 dicembre 2026, BCE'],
        ['TAEG medio nuovi mutui casa', '4,16%', 'Ottobre 2026, Banca d’Italia'],
        ['TAEG medio mese prima', '4,05%', 'Settembre 2026, Banca d’Italia'],
      ],
      nota:
        'Sono dati ufficiali, non previsioni. I tassi dei mutui a gennaio 2027 dipendono dalle banche e dalle prossime decisioni della BCE.',
    },
    errori: [
      {
        titolo: 'Guardare solo il TAN',
        testo: 'Il TAN è il tasso nominale. Il TAEG comprende anche le spese accessorie ed è quello da confrontare.',
      },
      {
        titolo: 'Pensare che il variabile resti fermo',
        testo: 'Con il variabile la rata si aggiorna. Dopo un rialzo BCE, l’aumento arriva con il tempo, non sempre subito.',
      },
      {
        titolo: 'Non controllare lo spread',
        testo: 'Lo spread è la parte che la banca aggiunge all’indice. Resta fisso per tutta la durata del mutuo.',
      },
    ],
    controllo: [
      'Sai se il tuo mutuo è fisso o variabile.',
      'Confronti il TAEG e non solo il TAN.',
      'Hai simulato la rata con un tasso più alto.',
      'Sai se la surroga o la rinegoziazione conviene.',
    ],
    link: [
      {
        href: '/calcolatori/rata-mutuo/',
        testo: 'Calcolatore della rata',
        perche: 'Per simulare la rata con tassi diversi.',
      },
      {
        href: '/calcolatori/costo-finanziamento/',
        testo: 'Costo reale di un finanziamento',
        perche: 'Per confrontare interessi e spese oltre al tasso.',
      },
      {
        href: '/tasse/agevolazioni-prima-casa/',
        testo: 'Agevolazioni prima casa',
        perche: 'Per le imposte ridotte quando compri la casa.',
      },
    ],
    fonti: [
      {
        nome: 'BCE — Monetary policy decisions, 17 dicembre 2026',
        url: 'https://www.ecb.europa.eu/press/pr/date/2026/html/ecb.mp261217~97b834c192.en.html',
        consultato,
      },
      {
        nome: 'Banca d’Italia — Tassi di interesse sui nuovi prestiti alle famiglie',
        url: 'https://statistiche.bancaditalia.it/argomenti/banche-moneta-e-istituzioni-finanziarie/tassi-di-interesse',
        consultato,
      },
      {
        nome: 'Banca d’Italia — Tassi di riferimento della politica monetaria',
        url: 'https://www.bancaditalia.it/compiti/polmon-garanzie',
        consultato,
      },
    ],
  },
  {
    slug: 'iniziare-2027-risparmiando',
    sezione: 'risparmio',
    titolo: 'Iniziare il 2027 risparmiando: 4 passi',
    descrizione:
      'Come iniziare il 2027 risparmiando: un piano semplice in 4 passi, esempio con 1.600 € netti al mese, fondo imprevisti e strumenti per controllare le spese.',
    sommario:
      'Risparmiare non vuol dire togliere tutto. Vuol dire decidere prima quanto mettere da parte e dove finisce ogni euro.',
    minuti: 3,
    verificato: '22 dicembre 2026',
    aCosaServe: [
      'Serve a costruire un piano di risparmio semplice per il nuovo anno.',
      'Serve anche a sapere quanto mettere da parte e dove tenerlo.',
    ],
    passi: [
      {
        titolo: 'Scrivi le spese fisse',
        testo:
          'Prendi 3 mesi di estratti conto. Segna affitto o mutuo, bollette, spesa, trasporti e abbonamenti. La somma è il minimo che ti serve ogni mese.',
      },
      {
        titolo: 'Metti da parte il giorno dello stipendio',
        testo:
          'Il giorno in cui arriva lo stipendio, trasferisci una somma fissa su un conto separato. Anche 50 € al mese sono 600 € in un anno.',
      },
      {
        titolo: 'Crea un fondo per gli imprevisti',
        testo:
          'L’obiettivo di riferimento è da 3 a 6 mesi di spese fisse. Serve per una gomma bucata o un mese senza lavoro, senza usare il conto di tutti i giorni.',
      },
      {
        titolo: 'Controlla dopo 3 mesi',
        testo:
          'Dopo tre mesi guarda cosa è riuscito e cosa no. Correggi l’importo. Poi controlla una volta l’anno bollette e conto corrente.',
      },
    ],
    tabella: {
      titolo: 'Un piano di esempio con 1.600 € netti al mese',
      colonne: ['Voce', 'Importo al mese', 'Cosa farne'],
      righe: [
        ['Spese fisse', '950 €', 'Casa, bollette, spesa e trasporti'],
        ['Risparmio automatico', '150 €', 'Trasferire su un conto separato'],
        ['Spese variabili', '500 €', 'Svago, vestiti e extra'],
        ['Totale', '1.600 €', 'Uguale allo stipendio netto'],
      ],
      nota: 'È un esempio, non una regola. Gli importi cambiano in base a stipendio, casa e famiglia.',
    },
    errori: [
      {
        titolo: 'Aspettare la fine del mese per risparmiare',
        testo: 'Se risparmi solo quello che avanza, spesso non avanza niente. Metti da parte subito una somma fissa.',
      },
      {
        titolo: 'Tenere tutti i soldi sul conto di tutti i giorni',
        testo: 'Un conto separato rende più difficile spenderli per caso. E rende visibile il traguardo.',
      },
      {
        titolo: 'Fare un piano troppo ambizioso',
        testo: 'Se il piano non regge per due mesi, abbassalo. Meglio 50 € al mese per sempre che 300 € per una volta.',
      },
    ],
    controllo: [
      'Conosci le spese fisse di un mese.',
      'Hai scelto una somma fissa da mettere da parte.',
      'Hai un conto separato per il risparmio.',
      'Hai fissato un controllo dopo 3 mesi.',
    ],
    link: [
      {
        href: '/calcolatori/spese-mensili/',
        testo: 'Calcolatore delle spese mensili',
        perche: 'Per sommare le spese fisse del mese.',
      },
      {
        href: '/calcolatori/risparmio-annuale/',
        testo: 'Calcolatore del risparmio annuale',
        perche: 'Per vedere quanto vale una somma messa da parte ogni mese.',
      },
      {
        href: '/risparmio/conti-e-carte-senza-costi/',
        testo: 'Conti e carte senza costi',
        perche: 'Per scegliere un conto che non si mangia il risparmio.',
      },
      {
        href: '/busta-paga/fondo-pensione/',
        testo: 'Il fondo pensione',
        perche: 'Per il risparmio che guarda più lontano.',
      },
    ],
    fonti: [
      {
        nome: 'Banca d’Italia — L’economia per tutti, pianificazione finanziaria',
        url: 'https://economiapertutti.bancaditalia.it/aree-tematiche/risparmio-e-investimenti/la-pianificazione',
        consultato,
      },
      {
        nome: 'Banca d’Italia — Educazione finanziaria',
        url: 'https://www.bancaditalia.it/compiti/tutela-educazione/educazione-finanziaria',
        consultato,
      },
    ],
  },
];
