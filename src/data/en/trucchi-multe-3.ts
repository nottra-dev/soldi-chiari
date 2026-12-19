import type { Trucco } from '../tipi';

const consultato = 'December 11, 2026';

export const trucchiMulte3: Trucco[] = [
  {
    slug: 'multa-vecchio-indirizzo',
    gruppo: 'multe',
    titolo: 'Fine sent to your old address',
    descrizione: 'If the fine reaches an old address that you never updated, the notification can be invalid. What the law says and how to appeal.',
    sommario:
      'The fine follows the address that appears in the registers, not the one you remember. If the registers are updated and the notification is regular, the report remains valid.',
    verificato: 'December 11, 2026',
    cosa: [
      'The notification is valid if it arrives at the residence indicated in the vehicle archive or the PRA, even if you no longer live there (art. 201, paragraph 3, Highway Code).',
      'It is void if the change of residence was already registered and the notification to the old address was made without the formalities of the art. 140 c.p.c.',
      'The deadlines for objecting are 60 days to the Prefect or 30 to the Justice of the Peace. Appeal to the Prefect is free.',
    ],
    regola:
      'The notifications of the report are considered valid when they are made to the residence, domicile or office resulting from the registration certificate, the national vehicle archive or the PRA (art. 201, paragraph 3, Highway Code).',
    funziona: [
      'Anyone who moves house declares the new residence to the Municipality. The Municipality updates the registry and transmits the change to the Motorization Authority, which updates the vehicle archive and the PRA.',
      'If you did not indicate the license plate when changing residence, the vehicle archive remains at the old address. The Court of Cassation established that in that case the error lies with the owner, not with the administration (ord. 8803/2026).',
      'If the notification takes place at an address other than that of the registers, the formalities of the art must be triggered. 140 c.p.c.: deposit in the municipal house, posting of the notice and registered letter. Without it, the notification is null and void.',
      'The notification must be made within 90 days of the assessment. Beyond this, the obligation to pay is extinguished, but the defect must be asserted through an appeal.',
    ],
    passi: [
      'Take the report and note the date of notification and the address written on the envelope.',
      'Ask the Municipality for your residence history with the dates: it helps to demonstrate when you moved.',
      'Search for the change of residence application and check whether you have indicated the vehicle registration number.',
      'If the address on the report was no longer your and the registers were updated, write the appeal to the Prefect within 60 days, without bollo (tax stamp or car tax).',
      'If the notification occurred without the formalities of the art. 140 c.p.c., request the nullity in the same appeal and attach the residence history.',
      'If the deadline has passed, consider appealing to the Justice of the Peace within 30 days of notification: it costs €43 in contribution.',
    ],
    quantoVale: {
      tipo: 'dipende',
      testo: [
        'The value is the fine plus interest and collection costs, if the report becomes enforceable. On a €100 violation the final sum can be much higher.',
        'Appealing to the Prefect costs nothing. The one to the Justice of the Peace costs €43 in unified contribution.',
      ],
      daCosa: [
        'From the amount of the fine and interest.',
        'From the date of the change of residence with respect to the notification.',
        'From proof that you communicated the license plate.',
        'From the terms: 60 days for the Prefect, 30 for the Justice of the Peace.',
      ],
    },
    limiti: [
      'Moving is not enough: without proof of the change of residence and the license plate communicated, the notification to the old address remains valid.',
      'Appeal to the Prefect and appeal to the Justice of the Peace are alternatives: if you choose the Prefect, you cannot go to the judge on the same report.',
      'If you have already paid a reduced amount, the appeal is inadmissible.',
      'The appeal to the Justice of the Peace requires €43 of unified contribution.',
      'The rules change with the sentences and with the new Highway Code: check the verification date and the source.',
    ],
    link: [
      {
        href: '/en/trucchi/verbale-oltre-90-giorni/',
        testo: 'The report beyond 90 days',
        perche: 'For the other defect contested in the appeal.',
      },
      {
        href: '/en/trucchi/ricorso-multa/',
        testo: 'How to appeal',
        perche: 'For the complete procedure before the Prefect or the judge.',
      },
    ],
    fonti: [
      {
        nome: 'Highway Code - notification of the report, art. 201 (ACI)',
        url: 'https://aci.gov.it/codice-della-strada/art-201',
        consultato,
      },
      {
        nome: 'Code of civil procedure - notification to the unavailable, art. 140',
        url: 'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:regio.decreto:1940-10-28;1443~art140',
        consultato,
      },
      {
        nome: 'ACI — change of residence and update of the PRA',
        url: 'https://aci.gov.it/pratica-auto/cambio-di-residenza',
        consultato,
      },
      {
        nome: 'Prefecture of Rome - appeal against violations of the Highway Code',
        url: 'https://prefettura.interno.gov.it/it/prefetture/roma/ricorso-violazioni-codice-strada',
        consultato,
      },
      {
        nome: 'Cass. ord. 8803/2026 — change of residence and vehicle registration',
        url: 'http://www.circolazione-stradale.it/Giurisprudenza/Anno-2026/Ordinanza-CC-8803-2026',
        consultato,
      },
    ],
  },
  {
    slug: 'rateizzare-multa',
    gruppo: 'multe',
    titolo: 'Pay a fine in instalments',
    descrizione: 'You can pay a traffic fine in up to eight instalments if the amount is at least €200, or up to twelve with a higher amount.',
    sommario:
      'It is not a negotiation with the Municipality: it is a procedure written in the law, with income thresholds and a maximum number of installments.',
    verificato: 'December 11, 2026',
    cosa: [
      'Payment in installments is only requested if the sum exceeds €200 and the income does not exceed €10,628.16, plus €1,032.91 for each cohabiting family member (art. 202-bis CdS).',
      'The installments can be 12, 24 or 60 depending on the amount, with a minimum of €100 per instalment.',
      'Asking for payment in installments means renouncing the appeal to the Prefect and the Justice of the Peace. If you miss an installment or two, the plan lapses.',
    ],
    regola:
      'Anyone with a taxable income not exceeding €10,628.16, increased by €1,032.91 for each cohabiting family member, can ask to pay in installments a fine exceeding €200 (art. 202-bis, Highway Code).',
    funziona: [
      'The application is submitted within 30 days of notification, with the report, a document and the latest tax return.',
      'The Prefect is asked if the report comes from the Traffic Police, Carabinieri or Guardia di Finanza; to the Mayor or the President of the Council if it comes from the local police or the Region.',
      'Number of installments: up to €2,000 a maximum of 12, from 2,001 to €5,000 a maximum of 24, over €5,000 a maximum of 60. With the minimum installment of €100, a €1,000 statement is paid in 10 instalments.',
      'Interest at 4.5% per year is applied to the sums paid in installments (art. 21, Presidential Decree 602/1973). The authority responds within 90 days; without an answer the application is considered rejected.',
      'If you miss the first installment or two subsequent installments, the benefit expires: the report becomes enforceable for half of the maximum fine, plus expenses.',
    ],
    passi: [
      'Check the amount of the report: under €200 the installment of the art. 202-bis does not apply.',
      'Take the latest tax return and calculate the threshold: €10,628.16 plus €1,032.91 for each cohabiting family member.',
      'Write the request within 30 days to the Prefect or the Municipality, indicating the number of installments you request.',
      'Attach report, document, ISEE (means-tested income indicator) and last declaration: the Prefectures ask for these documents.',
      'Before signing, consider renouncing the appeal: if you plan to object, don\'t ask for an instalment.',
      'Pay the first installment when due and keep the receipts: a missed installment will invalidate the plan.',
    ],
    quantoVale: {
      tipo: 'documentato',
      testo: [
        'The number of installments depends on the amount, not on the income: the law establishes three brackets.',
        'The minimum installment is €100, so the amount also decides how many installments you can really get.',
      ],
      tabella: {
        titolo: 'How many installments, for what amount',
        colonne: ['Amount due', 'Maximum number of installments', 'Minimum installment'],
        numeriDopoLaPrima: true,
        righe: [
          ['Up to €2,000', '12', '100 €'],
          ['From €2,001 to €5,000', '24', '100 €'],
          ['Over €5,000', '60', '100 €'],
        ],
        nota: 'Art. 202-bis, paragraph 4, Highway Code. Interest at 4.5% per year (art. 21, Presidential Decree 602/1973).',
      },
    },
    limiti: [
      'The income threshold is low: many reports do not fall within the installment provisions of the art. 202-bis.',
      'If the violation was ascertained by a local agent, the application goes to the Municipality, not the Prefecture.',
      'Requesting installment payments loses the right to appeal.',
      'Missing an installment invalidates the plan and changes the amount due.',
      'After the injunction order, another installment is applied (art. 26, L. 689/1981): from 3 to 30 installments, minimum €15.',
    ],
    link: [
      {
        href: '/en/trucchi/sconto-30-per-cento/',
        testo: '30% discount in 5 days',
        perche: 'For the cheapest route, if you have the money and the terms.',
      },
      {
        href: '/en/trucchi/multa-vecchio-indirizzo/',
        testo: 'Fine at the old address',
        perche: 'To first check if the notification is valid.',
      },
    ],
    fonti: [
      {
        nome: 'Highway Code - installment payments, art. 202-bis (ACI)',
        url: 'https://aci.gov.it/codice-della-strada/art-202-bis',
        consultato,
      },
      {
        nome: 'Prefecture of Milan - installment of fines art. 202-bis CdS',
        url: 'https://prefettura.interno.gov.it/it/prefetture/milano/rateazione-sanzioni-art-202-bis-cds',
        consultato,
      },
      {
        nome: 'Presidential Decree 602/1973 - installment interests, art. 21',
        url: 'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.del.presidente.della.repubblica:1973-09-29;602~art21',
        consultato,
      },
      {
        nome: 'Law 689/1981 - installment of the sanction, art. 26',
        url: 'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:legge:1981-11-24;689~art26',
        consultato,
      },
    ],
  },
];
