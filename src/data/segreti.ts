import type { Articolo } from './tipi';

const consultato = '19 dicembre 2026';

export const segreti: Articolo[] = [
  {
    slug: 'evasione-fiscale-come-funziona',
    sezione: 'segreti',
    titolo: 'Evasione fiscale: cos’è e come funziona',
    descrizione:
      'Cosa significa evadere le tasse, i meccanismi (fatture false, contanti, lavoro in nero, società di comodo) e la differenza con il risparmio legale.',
    sommario:
      'Evasione significa nascondere al Fisco redditi o operazioni che dovresti dichiarare. I metodi sono pochi e si ripetono: fatture false, contanti non dichiarati, lavoro in nero, società di comodo.',
    minuti: 3,
    verificato: '19 dicembre 2026',
    aCosaServe: [
      'Serve a capire cos’è l’evasione e perché non è la stessa cosa del risparmio legale.',
      'Serve anche a riconoscere i meccanismi più comuni quando li incontri nella vita reale.',
    ],
    passi: [
      {
        titolo: 'Capire che cos’è l’evasione',
        testo:
          'Evasione è non dichiarare redditi o operazioni che la legge ti obbliga a dichiarare. Non è un errore di calcolo: è una scelta di nascondere. Il Fisco non sa cosa non gli dici, finché non incrocia i dati.',
      },
      {
        titolo: 'Riconoscere i quattro meccanismi principali',
        testo:
          'Fatture false o gonfiate, contanti incassati e non dichiarati, lavoro in nero, società di comodo (scatole vuote che emettono fatture senza fare nulla). Sono i quattro schemi che si ripetono nelle verifiche.',
      },
      {
        titolo: 'Distinguere evasione da risparmio legale',
        testo:
          'Risparmio legale significa usare detrazioni, deduzioni, agevolazioni e regimi fiscali previsti dalla legge. Evasione significa nascondere. La linea è netta: o usi le regole, o le aggiri.',
      },
    ],
    errori: [
      {
        titolo: 'Confondere evasione con elusione',
        testo:
          'L’elusione usa schemi legali ma contro lo spirito della legge (es. spostare la residenza in un paradiso fiscale solo per pagare meno). L’evasione è illegale. Le sanzioni sono diverse.',
      },
      {
        titolo: 'Pensare che piccoli importi non contano',
        testo:
          'Anche piccole omissioni diventano grandi se si ripetono per anni. Il Fisco incrocia i dati nel tempo, non in un solo anno.',
      },
      {
        titolo: 'Credere che i contanti siano invisibili',
        testo:
          'I pagamenti tracciati e i dati bancari permettono di ricostruire i movimenti. Il contante riduce la tracciabilità, non la elimina.',
      },
    ],
    controllo: [
      'Hai capito la differenza fra evasione, elusione e risparmio legale.',
      'Sai nominare i quattro meccanismi principali.',
      'Sai che il Fisco incrocia i dati nel tempo.',
    ],
    link: [
      {
        href: '/segreti/evasione-elusione-risparmio-legale/',
        testo: 'Evasione, elusione, risparmio legale: le tre cose diverse',
        perche: 'Per fissare la differenza con un esempio per ognuna.',
      },
      {
        href: '/segreti/come-ti-beccano/',
        testo: 'Come ti beccano: redditometro, spesometro, ISA',
        perche: 'Per capire come il Fisco scopre l’evasione.',
      },
      {
        href: '/trucchi/',
        testo: 'Trucchi: regole e diritti poco conosciuti',
        perche: 'Per il risparmio legale, non per aggirare.',
      },
    ],
    fonti: [
      {
        nome: 'Agenzia delle Entrate — Evasione fiscale: cos’è e come si combatte',
        url: 'https://www.agenziaentrate.gov.it/portale/web/guest/evasione-fiscale',
        consultato,
      },
      {
        nome: 'Guardia di Finanza — Lotta all’evasione fiscale',
        url: 'https://www.gdf.gov.it/chi-siamo/compiti/lotta-all-evasione-fiscale',
        consultato,
      },
    ],
  },
  {
    slug: 'come-ti-beccano',
    sezione: 'segreti',
    titolo: 'Come ti beccano: redditometro e spesometro',
    descrizione:
      'Gli strumenti con cui il Fisco scopre l’evasione: redditometro, spesometro, ISA, incrocio dati, pagamenti tracciati. Cosa guardano e come funzionano.',
    sommario:
      'Il Fisco non ti osserva direttamente: incrocia i dati. Redditometro, spesometro, ISA e pagamenti tracciati sono gli strumenti con cui confronta quello che dichiari con quello che spendi.',
    minuti: 3,
    verificato: '19 dicembre 2026',
    aCosaServe: [
      'Serve a capire quali dati il Fisco incrocia e come.',
      'Serve anche a non farsi prendere dal panico: il controllo è basato su dati, non su sospetti.',
    ],
    passi: [
      {
        titolo: 'Capire l’incrocio dei dati',
        testo:
          'Il Fisco raccoglie dati da banche, datori di lavoro, clienti, fornitori, notai, Pubbliche Amministrazioni. Incrocia tutto con la tua dichiarazione. Se i numeri non tornano, scatta un controllo.',
      },
      {
        titolo: 'Conoscere il redditometro',
        testo:
          'Il redditometro confronta il reddito dichiarato con le spese sostenute (casa, auto, viaggi). Se spendi molto più di quanto dichiari, il Fisco presuppone che tu abbia redditi non dichiarati.',
      },
      {
        titolo: 'Conoscere ISA e spesometro',
        testo:
          'Gli ISA (Indici Sintetici di Affidabilità) valutano la coerenza dei ricavi dichiarati con quelli attesi per il tuo settore. Lo spesometro (ora sostituito dalla fatturazione elettronica) registrava le operazioni tra privati.',
      },
      {
        titolo: 'Capire il ruolo dei pagamenti tracciati',
        testo:
          'Pagamenti con carta, bonifici e POS lasciano tracce. Il limite al contante (2.000 € dal 2023) serve proprio a rendere tracciabili le operazioni sopra soglia.',
      },
    ],
    errori: [
      {
        titolo: 'Pensare che il Fisco non veda nulla',
        testo:
          'I dati sono già incrociati. La fatturazione elettronica, i POS e i bonifici rendono quasi tutto visibile.',
      },
      {
        titolo: 'Confondere controllo con accusa',
        testo:
          'Un controllo è una verifica, non una condanna. Il contribuente può difendersi con documenti e spiegazioni.',
      },
      {
        titolo: 'Ignorare le comunicazioni',
        testo:
          'Le lettere del Fisco hanno scadenze precise. Non rispondere peggiora la situazione.',
      },
    ],
    controllo: [
      'Sai che il Fisco incrocia dati di banche, datori, notai e PA.',
      'Conosci redditometro, ISA e spesometro.',
      'Sai che i pagamenti tracciati lasciano tracce.',
    ],
    link: [
      {
        href: '/segreti/evasione-fiscale-come-funziona/',
        testo: 'Evasione fiscale: cos’è e come funziona',
        perche: 'Per capire cosa si cerca di scoprire.',
      },
      {
        href: '/segreti/cosa-rischi/',
        testo: 'Cosa rischi: sanzioni e cartella fiscale',
        perche: 'Per sapere cosa succede se il controllo trova qualcosa.',
      },
      {
        href: '/trucchi/',
        testo: 'Trucchi: regole e diritti',
        perche: 'Per il risparmio legale.',
      },
    ],
    fonti: [
      {
        nome: 'Agenzia delle Entrate — Controlli e verifiche',
        url: 'https://www.agenziaentrate.gov.it/portale/web/guest/controlli-e-verifiche',
        consultato,
      },
      {
        nome: 'Agenzia delle Entrate — ISA (Indici Sintetici di Affidabilità)',
        url: 'https://www.agenziaentrate.gov.it/portale/web/guest/isa',
        consultato,
      },
    ],
  },
  {
    slug: 'cosa-rischi',
    sezione: 'segreti',
    titolo: 'Cosa rischi: sanzioni e cartella fiscale',
    descrizione:
      'Le conseguenze dell’evasione: sanzioni (90%-180%), interessi, cartella esattoriale e casi di penale. Con esempi numerici. Con esempi in euro e passi pratici.',
    sommario:
      'L’evasione costa caro: sanzioni dal 90% al 180% dell’imposta evasa, più interessi e spese. In alcuni casi scatta anche il penale. Il tutto finisce in cartella.',
    minuti: 3,
    verificato: '19 dicembre 2026',
    aCosaServe: [
      'Serve a capire il costo reale dell’evasione, in euro.',
      'Serve anche a distinguere sanzione amministrativa da reato penale.',
    ],
    passi: [
      {
        titolo: 'Capire la sanzione amministrativa',
        testo:
          'Per omessa dichiarazione la sanzione va dal 120% al 240% dell’imposta dovuta, con un minimo di 250 €. Per infedele dichiarazione (dichiarazione falsa) la sanzione va dal 90% al 180% dell’imposta evasa. Questi sono i numeri della legge.',
      },
      {
        titolo: 'Aggiungere interessi e spese',
        testo:
          'Sulla somma evasa si calcolano gli interessi legali dal giorno in cui l’imposta andava pagata. Si aggiungono le spese di notifica e, se l’Agenzia agisce, le spese di riscossione.',
      },
      {
        titolo: 'Capire quando scatta il penale',
        testo:
          'Il penale scatta per reati tributari: dichiarazione fraudolenta (falsa fatturazione), omessa dichiarazione con soglie elevate, occultamento di documenti. Le pene vanno dalla multa alla reclusione.',
      },
      {
        titolo: 'Capire la cartella',
        testo:
          'La cartella esattoriale è il documento con cui l’Agenzia chiede il pagamento. Contiene imposta, sanzioni, interessi. Ha scadenze precise: 60 giorni per pagare o opporsi.',
      },
    ],
    errori: [
      {
        titolo: 'Pensare che la sanzione sia fissa',
        testo:
          'Le sanzioni hanno una forbice (90%-180%, 120%-240%). L’Agenzia decide in base alla gravità e alla collaborazione.',
      },
      {
        titolo: 'Ignorare gli interessi',
        testo:
          'Gli interessi si accumulano nel tempo. Più aspetti, più paghi.',
      },
      {
        titolo: 'Confondere cartella con accertamento',
        testo:
          'L’accertamento è la verifica. La cartella è la richiesta di pagamento. Sono due passi diversi.',
      },
    ],
    controllo: [
      'Sai la forbice delle sanzioni (90%-180%, 120%-240%).',
      'Sai che gli interessi si accumulano.',
      'Sai che il penale scatta per reati specifici.',
      'Sai che la cartella ha 60 giorni di scadenza.',
    ],
    link: [
      {
        href: '/segreti/accertamento-e-cartella/',
        testo: 'Accertamento e cartella: il percorso passo per passo',
        perche: 'Per capire il percorso dalla lettera alla cartella.',
      },
      {
        href: '/segreti/come-ti-beccano/',
        testo: 'Come ti beccano',
        perche: 'Per capire come parte il controllo.',
      },
      {
        href: '/trucchi/',
        testo: 'Trucchi: regole e diritti',
        perche: 'Per il risparmio legale.',
      },
    ],
    fonti: [
      {
        nome: 'D.Lgs. 471/1997 — Sanzioni amministrative per violazioni tributarie',
        url: 'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:1997-12-18;471',
        consultato,
      },
      {
        nome: 'D.Lgs. 74/2000 — Reati tributari',
        url: 'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2000-03-10;74',
        consultato,
      },
    ],
  },
  {
    slug: 'evasione-elusione-risparmio-legale',
    sezione: 'segreti',
    titolo: 'Evasione, elusione e risparmio legale',
    descrizione:
      'La differenza fra evasione (illegale), elusione (legale ma contro lo spirito) e risparmio legale (detrazioni, deduzioni). Con un esempio per ognuna.',
    sommario:
      'Tre parole, tre cose diverse. Evasione è illegale. Elusione è legale ma contro lo spirito della legge. Risparmio legale è usare le regole a tuo favore. Un esempio per ognuna.',
    minuti: 3,
    verificato: '19 dicembre 2026',
    aCosaServe: [
      'Serve a non confondere i tre concetti.',
      'Serve anche a sapere cosa puoi fare legalmente per pagare meno tasse.',
    ],
    passi: [
      {
        titolo: 'Evasione: esempio',
        testo:
          'Un idraulico fa 10 lavori da 500 € ciascuno (5.000 € totali) e non emette ricevuta. Nasconde 5.000 € al Fisco. È evasione: illegale, sanzionabile.',
      },
      {
        titolo: 'Elusione: esempio',
        testo:
          'Un professionista sposta la residenza in un Paese a bassa tassazione pur lavorando e vivendo in Italia. Usa una regola legale (residenza) per uno scopo contrario allo spirito della legge. È elusione: legale ma contestabile.',
      },
      {
        titolo: 'Risparmio legale: esempio',
        testo:
          'Una famiglia con due figli usa le detrazioni per figli a carico, la detrazione per il mutuo e il bonus prima casa. Paga meno tasse usando le regole. È risparmio legale.',
      },
    ],
    errori: [
      {
        titolo: 'Pensare che elusione sia illegale',
        testo:
          'L’elusione non è reato, ma può essere contestata con la clausola anti-elusione. Il confine è sottile.',
      },
      {
        titolo: 'Confondere risparmio con evasione',
        testo:
          'Usare le detrazioni previste dalla legge non è evasione. È il tuo diritto.',
      },
      {
        titolo: 'Ignorare le clausole anti-elusione',
        testo:
          'La legge ha clausole che bloccano gli schemi elusivi. Anche se legali, possono essere disattivati.',
      },
    ],
    controllo: [
      'Sai distinguere evasione, elusione, risparmio legale.',
      'Hai un esempio per ognuna.',
      'Sai che le clausole anti-elusione esistono.',
    ],
    link: [
      {
        href: '/segreti/evasione-fiscale-come-funziona/',
        testo: 'Evasione fiscale: cos’è e come funziona',
        perche: 'Per approfondire l’evasione.',
      },
      {
        href: '/trucchi/spese-detraibili-dimenticate/',
        testo: 'Spese detraibili che quasi tutti dimenticano',
        perche: 'Per il risparmio legale.',
      },
      {
        href: '/calcolatori/stipendio-netto/',
        testo: 'Calcolatore stipendio netto',
        perche: 'Per vedere l’effetto delle detrazioni.',
      },
    ],
    fonti: [
      {
        nome: 'Agenzia delle Entrate — Anti-elusione',
        url: 'https://www.agenziaentrate.gov.it/portale/web/guest/anti-elusione',
        consultato,
      },
      {
        nome: 'Normattiva — Statuto del contribuente, art. 10-bis (clausola anti-elusione)',
        url: 'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:legge:2000-07-27;212~art10bis',
        consultato,
      },
    ],
  },
  {
    slug: 'come-i-ricchi-pagano-meno-tasse',
    sezione: 'segreti',
    titolo: 'Come i ricchi pagano meno tasse legalmente',
    descrizione:
      'I meccanismi legali per pagare meno tasse: holding, ammortamenti, plusvalenze, trust, residenza fiscale. Spiegati in parole semplici. Con esempi in euro e.',
    sommario:
      'Non è magia: è struttura. Holding, ammortamenti, plusvalenze, trust e residenza fiscale sono strumenti legali che chi ha capitali usa per ridurre le tasse. Li spieghiamo come funzionano.',
    minuti: 3,
    verificato: '19 dicembre 2026',
    aCosaServe: [
      'Serve a capire perché i ricchi pagano meno tasse in percentuale.',
      'Serve anche a distinguere ciò che è legale da ciò che non lo è.',
    ],
    passi: [
      {
        titolo: 'Holding e società',
        testo:
          'Una holding è una società che controlla altre società. Permette di spostare profitti, usare deduzioni e gestire dividendi con tassazione agevolata (participation exemption). È legale e usata dalle grandi aziende.',
      },
      {
        titolo: 'Ammortamenti e plusvalenze',
        testo:
          'Gli ammortamenti riducono il reddito imponibile di un’azienda. Le plusvalenze (guadagni dalla vendita di beni) possono essere tassate con aliquote ridotte o differite. Sono regole previste dalla legge.',
      },
      {
        titolo: 'Trust e residenza fiscale',
        testo:
          'Un trust è un istituto giuridico che trasferisce la proprietà di beni a un trustee per beneficiari. La residenza fiscale determina dove paghi le tasse: spostarla in un Paese a bassa tassazione riduce il carico fiscale.',
      },
    ],
    errori: [
      {
        titolo: 'Pensare che sia illegale',
        testo:
          'Questi strumenti sono legali. Il problema è l’equità, non la legalità.',
      },
      {
        titolo: 'Confondere evasione con pianificazione',
        testo:
          'Pianificare le tasse usando le regole è legale. Nascondere redditi è evasione.',
      },
      {
        titolo: 'Ignorare i costi di struttura',
        testo:
          'Holding e trust costano: commercialisti, notai, adempimenti. Non convengono a tutti.',
      },
    ],
    controllo: [
      'Sai che holding, ammortamenti, plusvalenze, trust e residenza sono legali.',
      'Sai che hanno costi e complessità.',
      'Sai che non sono evasione.',
    ],
    link: [
      {
        href: '/segreti/evasione-elusione-risparmio-legale/',
        testo: 'Evasione, elusione, risparmio legale',
        perche: 'Per capire il confine.',
      },
      {
        href: '/trucchi/',
        testo: 'Trucchi: regole e diritti',
        perche: 'Per il risparmio legale accessibile a tutti.',
      },
      {
        href: '/calcolatori/stipendio-netto/',
        testo: 'Calcolatore stipendio netto',
        perche: 'Per vedere il tuo carico fiscale.',
      },
    ],
    fonti: [
      {
        nome: 'Agenzia delle Entrate — Participation exemption (Pex)',
        url: 'https://www.agenziaentrate.gov.it/portale/web/guest/participation-exemption',
        consultato,
      },
      {
        nome: 'OCSE — Convention on Mutual Administrative Assistance in Tax Matters',
        url: 'https://www.oecd.org/tax/exchange-of-tax-information/convention-on-mutual-administrative-assistance-in-tax-matters.htm',
        consultato,
      },
    ],
  },
  {
    slug: 'panama-papers-paradise-papers',
    sezione: 'segreti',
    titolo: 'Panama Papers e Paradise Papers: cosa sono stati',
    descrizione:
      'Cosa sono stati i Panama Papers (2016) e i Paradise Papers (2017): cosa hanno scoperto, chi era coinvolto, e cosa è cambiato dopo. Con esempi in euro e passi.',
    sommario:
      'Panama Papers (2016) e Paradise Papers (2017) sono state due grandi fughe di documenti. Hanno mostrato come ricchi e potenti usavano società offshore per nascondere ricchezza e ridurre le tasse.',
    minuti: 3,
    verificato: '19 dicembre 2026',
    aCosaServe: [
      'Serve a capire cosa sono stati questi scandali.',
      'Serve anche a capire cosa è cambiato (o non è cambiato) dopo.',
    ],
    passi: [
      {
        titolo: 'Panama Papers (2016)',
        testo:
          '11,5 milioni di documenti dello studio legale Mossack Fonseca (Panama). Hanno mostrato migliaia di società offshore usate da politici, imprenditori e VIP per nascondere ricchezza. Scandalo globale.',
      },
      {
        titolo: 'Paradise Papers (2017)',
        testo:
          '13,4 milioni di documenti dallo studio Appleby (Bermuda) e altri. Hanno mostrato schemi simili: trust, società offshore, riduzione delle tasse per i più ricchi.',
      },
      {
        titolo: 'Cosa è cambiato dopo',
        testo:
          'Più trasparenza, registri dei beneficiari effettivi, scambio automatico di informazioni (CRS). Ma le società offshore esistono ancora e sono legali in molti casi.',
      },
    ],
    errori: [
      {
        titolo: 'Pensare che fosse tutto illegale',
        testo:
          'Molte operazioni erano legali. Lo scandalo era la trasparenza, non sempre la legalità.',
      },
      {
        titolo: 'Credere che sia finito',
        testo:
          'Le società offshore esistono ancora. Le regole sono più strette, ma il sistema è lo stesso.',
      },
      {
        titolo: 'Confondere con l’evasione comune',
        testo:
          'Questi scandali riguardano i ricchi. L’evasione quotidiana (contanti, lavoro in nero) è un altro fenomeno.',
      },
    ],
    controllo: [
      'Sai cosa sono stati i Panama Papers e i Paradise Papers.',
      'Sai cosa hanno scoperto.',
      'Sai cosa è cambiato dopo.',
    ],
    link: [
      {
        href: '/segreti/come-i-ricchi-pagano-meno-tasse/',
        testo: 'Come i ricchi pagano meno tasse legalmente',
        perche: 'Per i meccanismi legali.',
      },
      {
        href: '/segreti/evasione-fiscale-come-funziona/',
        testo: 'Evasione fiscale: cos’è e come funziona',
        perche: 'Per il contesto.',
      },
      {
        href: '/trucchi/',
        testo: 'Trucchi: regole e diritti',
        perche: 'Per il risparmio legale.',
      },
    ],
    fonti: [
      {
        nome: 'ICIJ — Panama Papers',
        url: 'https://www.icij.org/investigations/panama-papers/',
        consultato,
      },
      {
        nome: 'ICIJ — Paradise Papers',
        url: 'https://www.icij.org/investigations/paradise-papers/',
        consultato,
      },
    ],
  },
  {
    slug: 'lavoro-in-nero',
    sezione: 'segreti',
    titolo: 'Lavoro in nero: cosa rischia chi lo fa e chi lo dà',
    descrizione:
      'Il lavoro in nero: cosa rischia chi lo fa (niente tutele, niente pensione) e chi lo dà (sanzioni, penale). Con numeri e esempi. Con esempi in euro e passi.',
    sommario:
      'Lavoro in nero significa lavorare senza contratto e senza versare contributi. Chi lo fa perde tutele e pensione. Chi lo dà rischia sanzioni pesanti e, in alcuni casi, il penale.',
    minuti: 3,
    verificato: '19 dicembre 2026',
    aCosaServe: [
      'Serve a capire i rischi del lavoro in nero, per entrambe le parti.',
      'Serve anche a sapere cosa fare se ti capita.',
    ],
    passi: [
      {
        titolo: 'Cosa rischia chi lavora in nero',
        testo:
          'Niente malattia, niente maternità, niente disoccupazione, niente pensione. Se ti fai male, nessun rimborso. Se il datore non ti paga, non hai prove. Il salario netto più alto nasconde un futuro senza tutele.',
      },
      {
        titolo: 'Cosa rischia chi dà lavoro in nero',
        testo:
          'Sanzioni amministrative da 1.500 € a 9.000 € per lavoratore (D.Lgs. 81/2008, art. 3). In alcuni casi scatta il penale (intermediazione illecita di manodopera, art. 603-bis c.p.). Il datore perde anche le agevolazioni fiscali.',
      },
      {
        titolo: 'Capire la differenza con il lavoro occasionale',
        testo:
          'Il lavoro occasionale (prestazione occasionale, voucher) è legale se registrato. Il lavoro in nero è lavoro non registrato. La differenza è la registrazione, non l’importo.',
      },
    ],
    errori: [
      {
        titolo: 'Pensare che sia un accordo privato',
        testo:
          'Il lavoro in nero viola la legge. Non è un accordo fra privati: è un reato.',
      },
      {
        titolo: 'Ignorare le tutele',
        testo:
          'Chi lavora in nero non ha alcuna tutela. In caso di infortunio, malattia o licenziamento, è solo.',
      },
      {
        titolo: 'Credere che il datore non rischi',
        testo:
          'Il datore rischia sanzioni, penale e perdita delle agevolazioni. Non è un rischio solo del lavoratore.',
      },
    ],
    controllo: [
      'Sai cosa perde chi lavora in nero (tutele, pensione).',
      'Sai le sanzioni per chi dà lavoro in nero (1.500-9.000 €).',
      'Sai che il lavoro occasionale registrato è legale.',
    ],
    link: [
      {
        href: '/segreti/cosa-rischi/',
        testo: 'Cosa rischi: sanzioni e penale',
        perche: 'Per le sanzioni in generale.',
      },
      {
        href: '/busta-paga/estratto-conto-contributivo-inps/',
        testo: 'Contributi previdenziali',
        perche: 'Per capire cosa si perde senza contributi.',
      },
      {
        href: '/trucchi/',
        testo: 'Trucchi: regole e diritti',
        perche: 'Per i diritti dei lavoratori.',
      },
    ],
    fonti: [
      {
        nome: 'D.Lgs. 81/2008, art. 3 — Sanzioni per lavoro irregolare',
        url: 'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2008-04-09;81~art3',
        consultato,
      },
      {
        nome: 'Codice penale, art. 603-bis — Intermediazione illecita di manodopera',
        url: 'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:codice.penale:1930-10-19;1398~art603bis',
        consultato,
      },
    ],
  },
  {
    slug: 'accertamento-e-cartella',
    sezione: 'segreti',
    titolo: 'Accertamento e cartella: il percorso',
    descrizione:
      'Il percorso dell’accertamento fiscale: dalla lettera dell’Agenzia alla cartella esattoriale, passo per passo, con le scadenze. Con esempio timeline.',
    sommario:
      'L’accertamento è un percorso con passi e scadenze precise. Dalla prima lettera alla cartella esattoriale: ogni passo ha un termine e un diritto di difesa.',
    minuti: 3,
    verificato: '19 dicembre 2026',
    aCosaServe: [
      'Serve a capire il percorso dell’accertamento.',
      'Serve anche a non farsi prendere dal panico e a rispettare le scadenze.',
    ],
    passi: [
      {
        titolo: 'Passo 1: la verifica o il controllo',
        testo:
          'L’Agenzia avvia un controllo (formale, sostanziale o su specifici settori). Ti arriva una comunicazione con i dati che non tornano. Hai 30 giorni per rispondere con documenti o spiegazioni.',
      },
      {
        titolo: 'Passo 2: l’avviso di accertamento',
        testo:
          'Se il controllo conferma l’irregolarità, l’Agenzia emette l’avviso di accertamento con l’imposta dovuta, le sanzioni e gli interessi. Hai 60 giorni per impugnarlo.',
      },
      {
        titolo: 'Passo 3: la cartella esattoriale',
        testo:
          'Se non paghi e non impugni, l’Agenzia affida la riscossione. Arriva la cartella esattoriale con l’importo totale. Hai 60 giorni per pagare o opporre.',
      },
      {
        titolo: 'Passo 4: la riscossione coattiva',
        testo:
          'Se non paghi, l’Agenzia può avviare procedure di riscossione coattiva (fermo amministrativo, ipoteca, pignoramento). Sono gli ultimi passi, evitabili se si interviene prima.',
      },
    ],
    errori: [
      {
        titolo: 'Ignorare la prima lettera',
        testo:
          'La prima comunicazione è l’occasione per chiarire. Non rispondere fa presumere che hai torto.',
      },
      {
        titolo: 'Aspettare la cartella',
        testo:
          'Intervenire all’avviso di accertamento è più facile che opporsi alla cartella. Le scadenze si accorciano.',
      },
      {
        titolo: 'Non conservare i documenti',
        testo:
          'Senza documenti non puoi difenderti. Conserva tutto per almeno 5 anni (10 per i reati).',
      },
    ],
    controllo: [
      'Sai le 4 fasi: verifica, avviso, cartella, riscossione.',
      'Sai le scadenze (30 giorni, 60 giorni, 60 giorni).',
      'Sai che conservare i documenti è fondamentale.',
    ],
    link: [
      {
        href: '/segreti/cosa-rischi/',
        testo: 'Cosa rischi: sanzioni e penale',
        perche: 'Per le sanzioni e gli interessi.',
      },
      {
        href: '/segreti/come-ti-beccano/',
        testo: 'Come ti beccano',
        perche: 'Per capire come parte il controllo.',
      },
      {
        href: '/trucchi/',
        testo: 'Trucchi: regole e diritti',
        perche: 'Per il risparmio legale.',
      },
    ],
    fonti: [
      {
        nome: 'Agenzia delle Entrate — Accertamento',
        url: 'https://www.agenziaentrate.gov.it/portale/web/guest/accertamento',
        consultato,
      },
      {
        nome: 'Agenzia delle Entrate — Riscossione',
        url: 'https://www.agenziaentrate.gov.it/portale/web/guest/riscossione',
        consultato,
      },
    ],
  },
  {
    slug: 'condoni-e-rottamazioni',
    sezione: 'segreti',
    titolo: 'Condono e rottamazione cartelle: come funziona',
    descrizione: 'Rottamazione quater e quinquies, saldo e stralcio, scadenze 2026, cosa paghi e cosa perdi se salti una rata. Spiegato senza giudizi.',
    sommario: 'Il condono non cancella il debito: lo rende pagabile a rate senza sanzioni e interessi. Le regole cambiano ad ogni legge di bilancio.',
    minuti: 3,
    verificato: consultato,
    aCosaServe: [
      'Capire cosa è una rottamazione e cosa include.',
      'Sapere quali scadenze valgono nel 2026 e cosa succede se salti una rata.',
    ],
    passi: [
      { titolo: 'Capire cos\'è una rottamazione', testo: 'La rottamazione (definizione agevolata) ti permette di pagare le cartelle esattoriali versando solo il capitale e le spese di notifica, senza sanzioni, interessi e aggio.' },
      { titolo: 'Conoscere la rottamazione quinquies', testo: 'La Legge di Bilancio 2026 (L. 199/2025) ha aperto la rottamazione quinquies per i carichi dal 2000 al 2023. Domanda entro il 30 aprile 2026, pagamento unico entro il 31 luglio 2026 o fino a 54 rate bimestrali in 9 anni, con interesse del 3% dal 1 agosto 2026.' },
      { titolo: 'Conoscere la rottamazione quater', testo: 'La rottamazione quater (L. 197/2022) copre i carichi dal 2000 al 30 giugno 2022, con massimo 18 rate e interesse del 2% dal 1 novembre 2023. Ultima rata il 30 novembre 2027.' },
      { titolo: 'Sapere cosa perdi se salti una rata', testo: 'Se non paghi una rata (o ne salti due anche non consecutive, oppure l\'ultima), perdi il beneficio: i versamenti già fatti contano come acconto, ripartono i termini di prescrizione e riprendono i pignoramenti.' },
      { titolo: 'Sapere che il saldo e stralcio non esiste più', testo: 'Il saldo e stralcio (per persone con ISEE fino a 20.000 euro) era del 2018 e oggi è archiviato. I debiti decaduti da quella misura rientrano nella quinquies.' },
    ],
    errori: [
      { titolo: 'Pensare che il condono cancelli il debito', testo: 'Il condono non cancella: rende pagabile. Il capitale resta dovuto.' },
      { titolo: 'Confondere quater e quinquies', testo: 'Coprono periodi diversi e hanno rate e interessi diversi. Verifica quale si applica alla tua cartella.' },
      { titolo: 'Saltare una rata pensando alla tolleranza', testo: 'La tolleranza di 5 giorni vale solo per la rata unica e per l\'ultima rata della quinquies, non per tutte.' },
    ],
    controllo: [
      'Sai che la rottamazione paga solo capitale e spese.',
      'Conosci le scadenze 2026 della quinquies.',
      'Sai cosa perdi se salti due rate.',
    ],
    link: [
      { href: '/segreti/accertamento-e-cartella/', testo: 'Come funziona l\'accertamento', perche: 'Per il percorso dalla lettera alla cartella.' },
      { href: '/segreti/evasione-fiscale-come-funziona/', testo: 'Evasione fiscale: cos\'è', perche: 'Per capire la differenza tra evasione e regolarizzazione.' },
      { href: '/trucchi/', testo: 'Trucchi: regole e diritti', perche: 'Per il risparmio legale.' },
    ],
    fonti: [
      { nome: 'Agenzia delle Entrate-Riscossione — Rottamazione quinquies', url: 'https://www.agenziaentrateriscossione.gov.it/it/Per-saperne-di-piu/definizione-agevolata-rottamazione-quinquies/ambito-applicativo/', consultato },
      { nome: 'Agenzia delle Entrate-Riscossione — Legge di Bilancio 2026', url: 'https://www.agenziaentrateriscossione.gov.it/it/Per-saperne-di-piu/ultimi-provvedimenti-normativi-riscossione/legge-di-bilancio-2026', consultato },
      { nome: 'Agenzia delle Entrate — FAQ rottamazione quinquies', url: 'https://www.agenziaentrate.gov.it/portale/documents/d/guest/faq_rottamazione_quinquies', consultato },
    ],
  },
  {
    slug: 'iva-e-scontrino',
    sezione: 'segreti',
    titolo: 'IVA e scontrino: come funzionano davvero',
    descrizione: 'Aliquote IVA 4/5/10/22%, scontrino elettronico, lotteria degli scontrini, sanzioni 2026 e frodi carosello. Con fonti ufficiali.',
    sommario: 'L\'IVA è un\'imposta sul consumo che il commerciante riscuote e versa. Lo scontrino elettronico rende la riscossione tracciabile.',
    minuti: 3,
    verificato: consultato,
    aCosaServe: [
      'Capire come si calcola l\'IVA e quali sono le aliquote.',
      'Sapere come funziona lo scontrino elettronico e la lotteria.',
      'Conoscere le sanzioni 2026 per le violazioni.',
    ],
    passi: [
      { titolo: 'Conoscere le aliquote', testo: 'L\'aliquota ordinaria è il 22%. Le ridotte sono il 10% (gas, elettricità domestica, farmaci), il 5% (alcuni alimenti) e il 4% (pane, pasta, frutta, verdura). Le aliquote non sono cambiate nel 2026.' },
      { titolo: 'Capire come funziona l\'IVA', testo: 'Il commerciante addebita l\'IVA al cliente, la versa allo Stato e detrae quella pagata ai fornitori. La differenza è il debito IVA. Se vende a un altro operatore UE, l\'operazione è in reverse charge.' },
      { titolo: 'Conoscere lo scontrino elettronico', testo: 'Dal 2021 lo scontrino cartaceo è sostituito dal documento commerciale, emesso con registratore telematico. I corrispettivi vengono memorizzati e trasmessi all\'Agenzia delle Entrate ogni giorno.' },
      { titolo: 'Capire la lotteria degli scontrini', testo: 'Se paghi con carta e dai il codice lotteria, partecipi a estrazioni settimanali, mensili e annuali (fino a 5 milioni di euro). Servono almeno 1 euro di spesa e pagamento interamente elettronico.' },
      { titolo: 'Conoscere le sanzioni 2026', testo: 'Omessa dichiarazione IVA: 120% dell\'imposta (75% se in ritardo ma prima dei controlli). Dichiarazione infedele: 70%. Mancata emissione fattura: 90% dell\'IVA non versata, minimo 500 euro. Mancata memorizzazione corrispettivi: 70% dell\'imposta, minimo 300 euro.' },
      { titolo: 'Capire la frode carosello', testo: 'Nel carosello si creano società fittizie che emettono fatture false per IVA inesistente, poi spariscono. La Guardia di Finanza ha scoperto casi da centinaia di milioni di euro nel 2026.' },
    ],
    errori: [
      { titolo: 'Pensare che l\'IVA sia un costo del commerciante', testo: 'L\'IVA è a carico del consumatore finale. Il commerciante la riscuote e la versa.' },
      { titolo: 'Confondere scontrino e fattura', testo: 'Lo scontrino è per il consumatore finale; la fattura è per operazioni B2B e va registrata.' },
      { titolo: 'Credere che la lotteria sia automatica', testo: 'Devi mostrare il codice lotteria e pagare con carta. Senza codice, nessun biglietto.' },
    ],
    controllo: [
      'Conosci le quattro aliquote IVA.',
      'Sai come funziona lo scontrino elettronico.',
      'Conosci le sanzioni principali del 2026.',
    ],
    link: [
      { href: '/segreti/evasione-fiscale-come-funziona/', testo: 'Evasione fiscale: cos\'è', perche: 'Per la differenza tra evasione e risparmio legale.' },
      { href: '/segreti/come-ti-beccano/', testo: 'Come ti beccano', perche: 'Per gli strumenti di controllo del Fisco.' },
      { href: '/trucchi/', testo: 'Trucchi: regole e diritti', perche: 'Per il risparmio legale.' },
    ],
    fonti: [
      { nome: 'Agenzia delle Entrate — Aliquote IVA', url: 'https://www.agenziaentrate.gov.it/portale/it/iva-regole-generali-aliquote-esenzioni-pagamento/norme-generali-e-aliquote', consultato },
      { nome: 'Agenzia delle Entrate — Corrispettivi elettronici', url: 'https://www.agenziaentrate.gov.it/portale/i-corrispettivi-elettronici', consultato },
      { nome: 'Agenzia delle Entrate — Lotteria degli scontrini', url: 'https://www.agenziaentrate.gov.it/portale/come-funziona', consultato },
      { nome: 'MEF — Relazione evasione 2026', url: 'https://www.mef.gov.it/export/sites/MEF/inevidenza/2026/article_00390/Relazione-evasione-fiscale-e-contributiva-2026_09_30.pdf', consultato },
    ],
  },
];
