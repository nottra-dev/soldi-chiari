import type { Trucco } from './tipi';

const consultato = '10 dicembre 2026';

export const trucchiMulte2: Trucco[] = [
  {
    slug: 'autovelox-omologazione',
    gruppo: 'multe',
    titolo: 'Autovelox: approvato non vuol dire omologato',
    descrizione:
      'La Cassazione ha annullato verbali da autovelox approvati ma non omologati. Cosa dice l’articolo 45, cosa cambia con il decreto del 2026 e cosa si può eccepire.',
    sommario:
      'Per la Cassazione l’approvazione non basta: serve l’omologazione. Molti verbali sono stati annullati per questo.',
    verificato: '10 dicembre 2026',
    cosa: [
      'Un autovelox deve essere omologato, non solo approvato. Sono due procedure diverse, con finalità diverse.',
      'La Corte di cassazione ha annullato accertamenti fatti con apparecchi approvati ma non omologati, perché le circolari ministeriali non possono sostituire la legge.',
      'A luglio 2026 è entrato in vigore un decreto che disciplina l’omologazione e prevede un regime transitorio per gli apparecchi già in uso: va letto prima di contestare.',
    ],
    regola:
      'Articolo 45, comma 6, Codice della Strada: i dispositivi di rilevamento sono soggetti ad approvazione o omologazione, con l’obbligo delle verifiche periodiche di funzionalità e taratura.',
    funziona: [
      'L’articolo 142, comma 6, aggiunge che le postazioni devono essere preventivamente segnalate e ben visibili. Le modalità d’impiego le fissa un decreto del MIT.',
      'La Corte costituzionale, con la sentenza 113/2015, ha esteso l’obbligo di verifiche periodiche di funzionalità e taratura a tutte le apparecchiature usate per i limiti di velocità.',
      'La Cassazione, con l’ordinanza 10505 del 18 aprile 2024, ha stabilito che è illegittimo l’accertamento eseguito con un apparecchio approvato ma non debitamente omologato. Il decreto MIT dell’8 giugno 2026, in vigore dal 12 luglio 2026, disciplina la procedura di omologazione e il passaggio degli apparecchi già approvati.',
    ],
    passi: [
      'Leggi il verbale: deve indicare il modello dello strumento e il decreto di approvazione o omologazione richiamato.',
      'Chiedi copia della documentazione: decreto di omologazione, certificato di taratura e verbale di verifica periodica.',
      'Controlla la data dell’accertamento: se è prima del 12 luglio 2026, si applica il regime precedente e il tema dell’omologazione resta aperto.',
      'Controlla anche la segnalazione della postazione e la visibilità, come chiede l’articolo 142, comma 6.',
      'Metti i motivi nel ricorso, uno per punto, e allega le sentenze o il decreto che citi. Senza prova documentale il motivo resta un’opinione.',
    ],
    quantoVale: {
      tipo: 'dipende',
      testo: [
        'Se il motivo è accolto, il verbale cade e non paghi la sanzione. Non c’è un importo recuperabile: dipende dall’importo del verbale e dalle spese.',
        'Il valore del ricorso sta nella prova: senza decreto di omologazione o certificato di taratura, il motivo è difficile da sostenere.',
      ],
      daCosa: [
        'Dalla data dell’accertamento rispetto al decreto del 12 luglio 2026.',
        'Dalla documentazione che l’amministrazione produce in giudizio.',
        'Dalla presenza del certificato di taratura e della verifica periodica.',
        'Dalla segnalazione della postazione, se manca o è fuori dai tratti previsti.',
      ],
    },
    limiti: [
      'Dal 12 luglio 2026 gli apparecchi elencati nell’allegato del nuovo decreto si considerano omologati: il motivo cambia per i verbali successivi.',
      'La taratura resta obbligatoria: un verbale senza certificato valido resta contestabile, ma serve la prova.',
      'Il ricorso non è automatico: va presentato nei termini, con i documenti, e può essere respinto.',
      'Le sentenze della Cassazione non vincolano il giudice di merito: sono un argomento forte, non una garanzia.',
    ],
    link: [
      {
        href: '/trucchi/ricorso-multa/',
        testo: 'Come fare ricorso',
        perche: 'Per scegliere la strada e rispettare i termini.',
      },
      {
        href: '/trucchi/verbale-oltre-90-giorni/',
        testo: 'Il verbale oltre i 90 giorni',
        perche: 'Per un motivo che non richiede perizie.',
      },
    ],
    fonti: [
      {
        nome: 'Codice della Strada, art. 45, comma 6 — approvazione e omologazione dei dispositivi',
        url: 'https://aci.gov.it/codice-della-strada/art-45',
        consultato,
      },
      {
        nome: 'Corte di cassazione, ordinanza 18 aprile 2024, n. 10505',
        url: 'https://documenti.camera.it/leg19/dossier/pdf/TR0111.pdf',
        consultato,
      },
      {
        nome: 'MIT — decreto 8 giugno 2026 su omologazione, taratura e verifica degli autovelox (GU 11 luglio 2026)',
        url: 'https://www.mit.gov.it/comunicazione/news/autovelox-il-ministro-salvini-firma-il-decreto-per-lomologazione-e-la-disciplina',
        consultato,
      },
    ],
  },
  {
    slug: 'sconto-30-per-cento',
    gruppo: 'multe',
    titolo: 'Lo sconto del 30%: cinque giorni per pagare meno',
    descrizione:
      'Pagamento in misura ridotta delle multe: sconto del 30% entro 5 giorni, minimo edittale entro 60, cosa succede dopo e quando lo sconto non si applica.',
    sommario:
      'Cinque giorni per lo sconto del 30%, sessanta per pagare il minimo. Dopo, il verbale diventa titolo esecutivo per metà del massimo.',
    verificato: '10 dicembre 2026',
    cosa: [
      'La multa si può pagare in misura ridotta: il 30% in meno se paghi entro 5 giorni dalla contestazione o dalla notifica.',
      'Passati i 5 giorni resta il minimo della sanzione, ma solo fino al 60° giorno. Dopo, l’importo cambia di molto.',
      'Lo sconto non vale per tutte le violazioni: è escluso quando è prevista la confisca del veicolo o la sospensione della patente.',
    ],
    regola:
      'Articolo 202, comma 1, Codice della Strada: pagamento entro 60 giorni nel minimo edittale, ridotto del 30% se pagato entro 5 giorni.',
    funziona: [
      'Il minimo edittale è l’importo più basso previsto per quella violazione: sta scritto nel verbale, insieme al massimo.',
      'Se non paghi e non ricorri, il verbale costituisce titolo esecutivo per una somma pari alla metà del massimo della sanzione, più le spese di procedimento (articolo 203, comma 3).',
      'La rateizzazione si può chiedere solo se la sanzione ridotta supera 200 €, entro 30 giorni (articolo 202-bis).',
    ],
    passi: [
      'Leggi sul verbale l’importo minimo e quello massimo, e la data di contestazione o di notifica.',
      'Conta 5 giorni da quella data: se paghi entro quel termine, l’importo è ridotto del 30%.',
      'Se hai superato i 5 giorni ma non i 60, paga il minimo indicato nel verbale.',
      'Se non hai pagato e sono passati 60 giorni, controlla l’importo richiesto: deve essere la metà del massimo più le spese, non una percentuale inventata.',
      'Se l’importo supera 200 € e non puoi pagare in una volta, chiedi la rateizzazione entro 30 giorni dall’avviso.',
    ],
    quantoVale: {
      tipo: 'documentato',
      testo: [
        'Lo sconto è del 30% sul minimo edittale, se paghi entro 5 giorni. Su un minimo di 100 €, lo sconto vale 30 € e paghi 70 €.',
        'Dopo i 5 giorni paghi il minimo pieno fino al 60° giorno. Dopo il 60° giorno l’importo è la metà del massimo più le spese: l’aumento può essere molto più grande dello sconto perso.',
      ],
      tabella: {
        titolo: 'Esempio di calcolo su un minimo di 100 €',
        colonne: ['Quando paghi', 'Importo'],
        righe: [
          ['Entro 5 giorni', '70 € (sconto del 30%)'],
          ['Dal 6° al 60° giorno', '100 € (minimo edittale)'],
          ['Dopo il 60° giorno', 'Metà del massimo, più le spese'],
        ],
        nota: 'Artt. 202 e 203 CdS. Il valore di 100 € è un esempio: l’importo vero è scritto nel verbale.',
      },
    },
    limiti: [
      'Non si applica alle violazioni con confisca del veicolo o sospensione della patente.',
      'Non si applica ad alcune violazioni gravi elencate dall’articolo 202, comma 3-bis.',
      'Pagare chiude la contestazione: se hai un motivo di ricorso, lo sconto non è un affare.',
      'Il pagamento con bonifico o carta è liberatorio se l’accredito arriva entro 2 giorni dalla scadenza.',
    ],
    link: [
      {
        href: '/trucchi/ricorso-multa/',
        testo: 'Come fare ricorso',
        perche: 'Prima di pagare, per sapere se hai una strada.',
      },
      {
        href: '/trucchi/verbale-oltre-90-giorni/',
        testo: 'Il verbale oltre i 90 giorni',
        perche: 'Un motivo che vale più dello sconto.',
      },
    ],
    fonti: [
      {
        nome: 'Codice della Strada, art. 202 — pagamento in misura ridotta',
        url: 'https://aci.gov.it/codice-della-strada/art-202',
        consultato,
      },
      {
        nome: 'Codice della Strada, art. 203 — ricorso e titolo esecutivo',
        url: 'https://aci.gov.it/codice-della-strada/art-203',
        consultato,
      },
    ],
  },
];
