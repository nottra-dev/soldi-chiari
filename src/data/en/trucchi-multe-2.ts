import type { Trucco } from '../tipi';

const consultato = 'December 10, 2026';

export const trucchiMulte2: Trucco[] = [
  {
    slug: 'autovelox-omologazione',
    gruppo: 'multe',
    titolo: 'Speed cameras: approval is not enough',
    descrizione: 'A speed camera must be approved, not only approved in principle, to issue fines. What the rules say and how to check the record. For the. Guida',
    sommario:
      'For the Supreme Court, approval is not enough: a speed camera also needs type approval. Many fines have been cancelled for this reason.',
    verificato: 'December 10, 2026',
    cosa: [
      'A speed camera must be approved, not just approved. They are two different procedures, with different purposes.',
      'The Court of Cassation annulled checks made with approved but not approved devices, because ministerial circulars cannot replace the law.',
      'In July 2026, a decree came into force that regulates approval and provides for a transitional regime for devices already in use: it should be read before contesting.',
    ],
    regola:
      'Article 45, paragraph 6, Highway Code: detection devices are subject to approval or homologation, with the obligation of periodic checks of functionality and calibration.',
    funziona: [
      'Article 142, paragraph 6, adds that the stations must be previously reported and clearly visible. The methods of use are established by a decree of the MIT.',
      'The Constitutional Court, with ruling 113/2015, extended the obligation to carry out periodic checks of functionality and calibration to all equipment used for speed limits.',
      'The Supreme Court of Cassation, with ordinance 10505 of 18 April 2024, established that the assessment carried out with an approved but not duly approved device is illegitimate. The MIT decree of 8 June 2026, in force from 12 July 2026, regulates the approval procedure and the transfer of already approved devices.',
    ],
    passi: [
      'Read the report: it must indicate the model of the instrument and the approval or homologation decree referred to.',
      'Ask for a copy of the documentation: approval decree, calibration certificate and periodic inspection report.',
      'Check the date of the assessment: if it is before 12 July 2026, the previous regime applies and the issue of approval remains open.',
      'It also checks the signaling of the station and the visibility, as required by article 142, paragraph 6.',
      'Put the reasons in the appeal, one per point, and attach the sentences or decree you cite. Without documentary proof the reason remains an opinion.',
    ],
    quantoVale: {
      tipo: 'dipende',
      testo: [
        'If the plea is accepted, the report is dropped and you do not pay the fine. There is no recoverable amount: it depends on the amount of the report and the expenses.',
        'The value of the appeal lies in the proof: without an approval decree or calibration certificate, the reason is difficult to support.',
      ],
      daCosa: [
        'From the date of the assessment with respect to the decree of 12 July 2026.',
        'From the documentation that the administration produces in court.',
        'From the presence of the calibration certificate and periodic verification.',
        'From the reporting of the station, if it is missing or outside the expected sections.',
      ],
    },
    limiti: [
      'From 12 July 2026 the devices listed in the annex of the new decree are considered approved: the reason changes for subsequent reports.',
      'Calibration remains mandatory: a report without a valid certificate remains contestable, but proof is needed.',
      'The appeal is not automatic: it must be submitted within the deadlines, with the documents, and can be rejected.',
      'The rulings of the Supreme Court do not bind the judge of merit: they are a strong argument, not a guarantee.',
    ],
    link: [
      {
        href: '/en/trucchi/ricorso-multa/',
        testo: 'How to appeal',
        perche: 'To choose the path and respect the deadlines.',
      },
      {
        href: '/en/trucchi/verbale-oltre-90-giorni/',
        testo: 'The report beyond 90 days',
        perche: 'For a reason that doesn\'t require expertise.',
      },
    ],
    fonti: [
      {
        nome: 'Highway Code, art. 45, paragraph 6 — approval and homologation of devices',
        url: 'https://aci.gov.it/codice-della-strada/art-45',
        consultato,
      },
      {
        nome: 'Court of Cassation, order of 18 April 2024, n. 10505',
        url: 'https://documenti.camera.it/leg19/dossier/pdf/TR0111.pdf',
        consultato,
      },
      {
        nome: 'MIT - decree of 8 June 2026 on the approval, calibration and verification of speed cameras (GU 11 July 2026)',
        url: 'https://www.mit.gov.it/comunicazione/news/autovelox-il-ministro-salvini-firma-il-decreto-per-lomologazione-e-la-disciplina',
        consultato,
      },
    ],
  },
  {
    slug: 'sconto-30-per-cento',
    gruppo: 'multe',
    titolo: 'Pay the fine 30% less in five days',
    descrizione: 'If you pay a traffic fine within 5 days of notification, you get a 30% discount and no points are added to your licence. Five days for the. Guida',
    sommario:
      'Five days for the 30% discount, sixty to pay the minimum. Afterwards, the report becomes an enforceable title for half of the maximum.',
    verificato: 'December 10, 2026',
    cosa: [
      'The fine can be paid at a reduced rate: 30% less if you pay within 5 days of the dispute or notification.',
      'After 5 days the minimum fine remains, but only until the 60th day. Afterwards, the amount changes a lot.',
      'The discount is not valid for all violations: it is excluded when confiscation of the vehicle or suspension of the license is foreseen.',
    ],
    regola:
      'Article 202, paragraph 1, Highway Code: payment within 60 days of the statutory minimum, reduced by 30% if paid within 5 days.',
    funziona: [
      'The statutory minimum is the lowest amount expected for that violation: it is written in the report, together with the maximum.',
      'If you do not pay and do not appeal, the report constitutes an enforceable title for a sum equal to half the maximum fine, plus the costs of the proceedings (article 203, paragraph 3).',
      'Payment in installments can only be requested if the reduced fine exceeds €200, within 30 days (article 202-bis).',
    ],
    passi: [
      'Read the minimum and maximum amount and the date of dispute or notification in the report.',
      'Count 5 days from that date: if you pay within that period, the amount is reduced by 30%.',
      'If you have exceeded 5 days but not 60, pay the minimum indicated in the report.',
      'If you haven\'t paid and 60 days have passed, check the amount requested: it must be half the maximum plus expenses, not a made-up percentage.',
      'If the amount exceeds €200 and you cannot pay in one go, ask for installments within 30 days of the notice.',
    ],
    quantoVale: {
      tipo: 'documentato',
      testo: [
        'The discount is 30% on the statutory minimum, if you pay within 5 days. On a minimum of €100, the discount is worth €30 and you pay €70.',
        'After 5 days you pay the full minimum until the 60th day. After the 60th day the amount is half the maximum plus expenses: the increase can be much larger than the lost discount.',
      ],
      tabella: {
        titolo: 'Example of calculation on a minimum of €100',
        colonne: ['When you pay', 'Amount'],
        righe: [
          ['Within 5 days', '€70 (30% discount)'],
          ['From the 6th to the 60th day', '€100 (legal minimum)'],
          ['After the 60th day', 'Half the maximum, plus expenses'],
        ],
        nota: 'Articles 202 and 203 CdS. The value of €100 is an example: the true amount is written in the report.',
      },
    },
    limiti: [
      'Does not apply to violations resulting in vehicle confiscation or license suspension.',
      'It does not apply to some serious violations listed in article 202, paragraph 3-bis.',
      'Paying closes the dispute: if you have a reason for appeal, the discount is not a deal.',
      'Payment by bank transfer or card is released if the credit arrives within 2 days of the deadline.',
    ],
    link: [
      {
        href: '/en/trucchi/ricorso-multa/',
        testo: 'How to appeal',
        perche: 'Before paying, to know if you have a road.',
      },
      {
        href: '/en/trucchi/verbale-oltre-90-giorni/',
        testo: 'The report beyond 90 days',
        perche: 'A reason that is worth more than the discount.',
      },
    ],
    fonti: [
      {
        nome: 'Highway Code, art. 202 — reduced payment',
        url: 'https://aci.gov.it/codice-della-strada/art-202',
        consultato,
      },
      {
        nome: 'Highway Code, art. 203 - appeal and enforcement order',
        url: 'https://aci.gov.it/codice-della-strada/art-203',
        consultato,
      },
    ],
  },
];
