import type { Trucco } from '../tipi';

const consultato = 'December 10, 2026';

const cds201 = {
  nome: 'Highway Code, art. 201 - notification of the report',
  url: 'https://aci.gov.it/codice-della-strada/art-201',
  consultato,
};

export const trucchiMulte1: Trucco[] = [
  {
    slug: 'verbale-oltre-90-giorni',
    gruppo: 'multe',
    titolo: 'Fines notified after 90 days',
    descrizione: 'A fine notified more than 90 days after the offence is invalid, with some exceptions: how to tell and what to write in your appeal. Guida pratica',
    sommario:
      'The fine is not eternal: the report must arrive within 90 days. If it arrives later, ask for extinction, with the dates in hand.',
    verificato: 'December 10, 2026',
    cosa: [
      'When the violation is not immediately contested, the report must be notified within 90 days of the verification.',
      'If the deadline passes, the obligation to pay expires for those who did not receive the notification in time. The Code does not use the word "nullity", but the practical effect is that the sum is no longer due.',
      'Nobody tells you at the time of payment: the deadline is enforced with an appeal, attaching the date of the assessment and that of the notification.',
    ],
    regola:
      'Article 201, paragraph 1, Highway Code: notification within 90 days of the assessment. For residents abroad the deadline is 360 days.',
    funziona: [
      'There are three terms, not one: 90 days for the violator, 100 days for those jointly and severally liable when the violation was reported immediately to the driver, 360 days for those who reside abroad.',
      'Article 201, paragraph 5, says that the obligation to pay is extinguished if the notification has not been made within the prescribed period. It is the rule to be cited in the appeal.',
      'The proof that counts is the envelope: the date of assessment is on the report, the date of notification is on the report or on the acknowledgment of receipt of the registered letter.',
    ],
    passi: [
      'Take the report and write down the date and time of the investigation, not the time you found it on the windshield.',
      'Look at the notification report or the acknowledgment of receipt: it shows the day on which the report was delivered.',
      'Count the days: if you have passed the 90th day and do not live abroad, you have a reason for appeal.',
      'Don\'t pay a small amount: payment closes the door to an appeal. Prepare the appeal to the Prefect within 60 days of notification.',
      'Attach report, notification and a day count. Request the extinction of the obligation pursuant to article 201, paragraph 5.',
    ],
    quantoVale: {
      tipo: 'dipende',
      testo: [
        'If the deadline has expired, the entire amount is not due: there is no fixed amount to be recovered, it is the fine that is not paid.',
        'The value depends on the amount of the report and the expenses that the organization has added. For this reason, keep the original minutes.',
      ],
      daCosa: [
        'From the amount of the fine indicated in the report.',
        'From the difference between the date of assessment and the date of notification.',
        'From the fact that you have already paid: payment makes it more difficult to enforce the term.',
      ],
    },
    limiti: [
      'The rule does not apply if the violation was reported immediately: there the report is already delivered and the 90 day deadline does not apply in the same way.',
      'If you live abroad the deadline is 360 days: 90 days are not enough to contest.',
      'If the notification was made to another jointly and severally liable person, your deadline may be different: look at who the report is addressed to.',
      'The deadline does not apply if the report was served by hand at the time of the assessment.',
    ],
    link: [
      {
        href: '/en/trucchi/ricorso-multa/',
        testo: 'How to appeal',
        perche: 'To choose Prefect or Justice of the Peace and respect the terms.',
      },
      {
        href: '/en/trucchi/sconto-30-per-cento/',
        testo: 'The 30% discount',
        perche: 'To decide whether to pay immediately or dispute.',
      },
    ],
    fonti: [
      cds201,
      {
        nome: 'State Police - the deadlines for notification of sanctions',
        url: 'https://poliziamoderna.poliziadistato.it/articolo/572887f70dbf1218737401',
        consultato,
      },
    ],
  },
  {
    slug: 'ricorso-multa',
    gruppo: 'multe',
    titolo: 'Appeal a fine: Prefect or Justice',
    descrizione: 'How to appeal a traffic fine to the Prefect within 60 days or to the Justice of the Peace within 30 days, and when you pay the minimum amount first.',
    sommario:
      'Two paths, not one: the Prefect is free and has certain deadlines, the Justice of the Peace costs €43 but a judge decides. You can\'t use both.',
    verificato: 'December 10, 2026',
    cosa: [
      'You can appeal against a report to the Prefect or appeal to the Justice of the Peace. They are alternatives: if you choose one, the other becomes inadmissible.',
      'The appeal to the Prefect costs nothing and has a strong automatism: if the deadlines pass without an order, the appeal is considered accepted.',
      'The opposition to the Justice of the Peace costs the unified contribution, normally €43, and requires a written document with the reasons and evidence.',
    ],
    regola:
      'Prefect: 60 days from notification, no contribution. Justice of the Peace: 30 days (60 if resident abroad), unified contribution of €43 up to €1,100 in value.',
    funziona: [
      'Appeal to the Prefect, article 203 of the Code of Civil Procedure: it is presented to the investigating body or sent by registered mail or certified e-mail. The body transmits the documents within 60 days and the Prefect decides within 120 days: if the cumulative terms expire without an order, the appeal is considered accepted (article 204, paragraph 1-bis).',
      'Opposition to the Justice of the Peace: article 204-bis of the CdS refers to article 7 of Legislative Decree 150/2011. 30 day deadline, 60 for those residing abroad. The unified contribution is €43 for disputes up to €1,100 (article 13, Presidential Decree 115/2002).',
      'The opposition does not alone suspend the execution: the suspension must be requested from the judge, who grants it with an order in the presence of serious and detailed reasons.',
    ],
    passi: [
      'Decide the path before writing: Prefect if you want zero costs and certain times, Justice of the Peace if you want a judge.',
      'Write the reasons in order: facts, rule violated, evidence. One reason per paragraph, no stories.',
      'Attach a copy of the report, the notification and evidence: photos, documents, certificates.',
      'For the Prefect, send everything to the verifying body by registered mail or certified email within 60 days and keep the receipt.',
      'For the Justice of the Peace, file the appeal with the registry within 30 days, pay the unified contribution and bring proof of payment.',
    ],
    quantoVale: {
      tipo: 'documentato',
      testo: [
        'Appeal to the Prefect: zero cost, no unified contribution.',
        'Opposition to the Justice of the Peace: unified contribution of €43 for disputes up to €1,100, €98 from €1,100 to €5,200, €237 above. If you oppose multiple verbals, the value adds up.',
      ],
      tabella: {
        titolo: 'The two roads compared',
        colonne: ['Item', 'Prefect', 'Justice of the Peace'],
        righe: [
          ['Term', '60 days', '30 days (60 if abroad)'],
          ['Cost', 'Nobody', 'Single contribution of €43'],
          ['Who decides', 'The Prefect', 'A judge'],
          ['If times pass', 'Appeal accepted', 'The judge decides anyway'],
          ['Suspension', 'It does not suspend additional sanctions', 'Only if requested and motivated'],
        ],
        nota:
          'Articles 203, 204 and 204-bis of the CdS; art. 7 Legislative Decree 150/2011; art. 13 Presidential Decree 115/2002 for the unified contribution.',
      },
    },
    limiti: [
      'If you have paid a small amount, you can no longer appeal: payment closes the dispute.',
      'The appeal to the Prefect does not suspend additional sanctions, such as the suspension of the driving licence.',
      'Opposition to the Justice of the Peace is inadmissible if you have already lodged an appeal with the Prefect.',
      'The unified contribution is not always €43: it depends on the value of the opposing sanctions.',
    ],
    link: [
      {
        href: '/en/trucchi/verbale-oltre-90-giorni/',
        testo: 'The report beyond 90 days',
        perche: 'For a reason for appeal which is proven with two dates.',
      },
      {
        href: '/en/trucchi/autovelox-omologazione/',
        testo: 'Speed  cameras and approval',
        perche: 'To dispute a report from a non-approved device.',
      },
    ],
    fonti: [
      {
        nome: 'Highway Code, art. 203 and art. 204 - appeal and decision of the Prefect',
        url: 'https://aci.gov.it/codice-della-strada/art-203',
        consultato,
      },
      {
        nome: 'Legislative Decree 150/2011, art. 7 — opposition to administrative sanction',
        url: 'https://www.gazzettaufficiale.it/atto/serie_generale/caricaArticolo?art.codiceRedazionale=011G0192&art.dataPubblicazioneGazzetta=2011-09-21&art.flagTipoArticolo=0&art.idArticolo=7&art.idGruppo=2&art.idSottoArticolo=1&art.idSottoArticolo1=10&art.progressivo=0&art.versione=1',
        consultato,
      },
    ],
  },
];
