import type { Trucco } from '../tipi';

const consultato = 'December 10, 2026';

const tub = {
  nome: 'Bank of Italy - Consolidated Banking Act, art. 120-quater (mortgage transfer (surroga)) and art. 120-ter (early termination)',
  url: 'https://www.bancaditalia.it/compiti/vigilanza/intermediari/Testo-Unico-Bancario.pdf',
  consultato,
};

export const trucchiMutuo1: Trucco[] = [
  {
    slug: 'surroga-gratuita',
    gruppo: 'mutuo',
    titolo: 'Switching mortgage is free by law',
    descrizione: 'Moving your mortgage to another bank (surroga) is free by law: no fees, same loan and only the interest rate changes. It is not a courtesy. Guida',
    sommario:
      'It is not a courtesy of the bank: it is article 120-quater of the Consolidated Banking Law. Zero expenses, zero penalties, no reasons.',
    verificato: 'December 10, 2026',
    cosa: [
      'Mortgage transfer (surroga) is the transfer of the mortgage to another bank, without closing the contract: the creditor changes, the amount, duration and mortgage remain.',
      'The law prohibits the bank from charging the customer expenses, commissions and penalties, even indirectly. You don\'t need a reason and there is no minimum period.',
      'Who pays the notary and appraisal? The law prohibits charging them to the customer: in practice the incoming bank bears them.',
    ],
    regola:
      'The mortgage transfer (surroga) is completed within 30 working days. If the original bank delays, it must compensate 1% of the loan for each month or fraction of delay.',
    funziona: [
      'Article 120-quater of the TUB (Legislative Decree 385/1993) says that the right of mortgage transfer (surroga) is not precluded by the non-collectibility of the credit. No agreement can prevent it or make it onerous: if it exists, it is null and void.',
      'Paragraph 4 lists the prohibitions: no expenses or commissions for granting the new loan, for the investigation, for land registry checks, nor indirect costs for formalities.',
      'The substitute tax and registration taxes, bollo (tax stamp or car tax), mortgage and land registry taxes are not paid: article 120-quater recalls article 8, paragraph 4-bis, of the Legislative Decree. 7/2007. The mortgage cannot be cancelled: the change in creditor is noted.',
    ],
    passi: [
      'Take the mortgage bill or contract and note: residual debt, TAN, spread, residual duration, type of rate.',
      'Ask two or three banks for a mortgage transfer (surroga) quote with the same conditions. Get them to confirm in writing that there are no costs to pay.',
      'Prepare the documents: identity, latest pay slips or tax returns, mortgage contract, purchase deed, property inspection.',
      'Sign the request and ask for the effective date. The new institution must close within 30 working days of requesting the remaining debt.',
      'Check the note on the mortgage and the receipt from the original bank. Keep everything: the interest deduction remains.',
    ],
    quantoVale: {
      tipo: 'dipende',
      testo: [
        'Savings depend on the difference between the current rate and the new one, the remaining term and the debt. There is no standard amount.',
        'What is certain is the cost of the operation for you: zero. If a bank asks for investigation costs, appraisal or mortgage transfer (surroga) commissions, ask for the written rule and report the case.',
      ],
      daCosa: [
        'From the difference in TAN and spread between the old and new contracts.',
        'From the residual debt: on €100,000 one rate point weighs much more than on €30,000.',
        'From the residual duration: with a few years ahead, the savings are smaller.',
        'From any policies: mortgage transfer (surroga) does not oblige you to change them, but read the conditions.',
      ],
    },
    limiti: [
      'The mortgage transfer (surroga) is not a right to obtain the mortgage: the new bank evaluates income and property and can refuse.',
      'It applies to individuals and micro-businesses, not to every type of financing: financial leases are excluded.',
      'It does not eliminate the costs if you decide to replace the mortgage instead of subrogating it: the replacement is a new mortgage, with notary and taxes.',
      'The delay of the original bank gives the right to 1% per month, but it must be asked for: it does not come alone.',
    ],
    link: [
      {
        href: '/en/trucchi/rinegoziare-mutuo/',
        testo: 'Renegotiate with your bank',
        perche: 'To compare the road without a notary.',
      },
      {
        href: '/en/trucchi/interessi-mutuo-detrazione/',
        testo: 'Interest deduction',
        perche: 'To avoid losing 19% after the change.',
      },
    ],
    fonti: [
      tub,
      {
        nome: 'Bank of Italy - The mortgage loan in simple words (mortgage transfer (surroga) without costs)',
        url: 'https://www.bancaditalia.it/pubblicazioni/guide-bi/guida-mutuo/Le-guide-della-Banca-d-Italia_Comprare-una-casa_Il-mutuo-ipotecario-in-parole-semplici.pdf',
        consultato,
      },
    ],
  },
  {
    slug: 'estinzione-anticipata',
    gruppo: 'mutuo',
    titolo: 'Repay your mortgage early, no penalty',
    descrizione: 'You can repay your mortgage early at any time and, for mortgages signed after 2007, the bank cannot charge a penalty. On home loans, the. Guida',
    sommario:
      'On home loans, the penalty for early repayment is null and void by law. Two documents remain to be requested, and one is free.',
    verificato: 'December 10, 2026',
    cosa: [
      'Many contracts still include a penalty for early termination. On home loans that clause is void: it does not apply.',
      'The nullity applies to total and partial repayment, for mortgages for the purchase or renovation of a home and for those for the economic or professional activity of a natural person.',
      'There is also a part that almost no one asks for: the receipt and cancellation of the mortgage, which the bank must do without any costs for the debtor.',
    ],
    regola:
      'Article 120-ter TUB: the agreement that provides for a compensation or penalty for the early repayment of housing loans is null and void. The nullity is valid from 2 February 2007 for the first home and from 3 April 2007 for other cases.',
    funziona: [
      'For mortgages signed before 2 February 2007, the law refers to the ABI-consumer associations agreement of 2 May 2007: 0.50% of the residual capital on variable rate mortgages, 1.90% or 1.50% on fixed rates depending on the half of the amortization, up to zero in the last two years.',
      'Article 40-bis TUB provides that the mortgage is extinguished with the guaranteed obligation: the bank issues the receipt and communicates to the conservator within 30 days, without any costs for the debtor.',
      'If the bank does not communicate, the conservator cancels the mortgage automatically the following day, without costs. It is an automatism, not a request to be paid.',
    ],
    passi: [
      'Ask the bank for the final statement with the value date: it is the exact amount to close the mortgage on that day.',
      'Check the stipulation date in the contract: if it is after 2 February 2007 and the loan is for the house, the penalty is not due.',
      'Pay the amount and immediately ask for the receipt with the settlement date.',
      'Request written confirmation of sending the communication to the conservator for the cancellation of the mortgage: 30 days is the deadline.',
      'Check the property inspection after one month. If the mortgage is still there, ask the bank for the impeding reason or report the delay.',
    ],
    quantoVale: {
      tipo: 'documentato',
      testo: [
        'On home loans signed from 2 February 2007 the penalty due is zero: the clause is null.',
        'On previous mortgages, the percentages of the ABI agreement of 2 May 2007 remain: 0.50% of the residual capital for the variable, 1.90% or 1.50% for the fixed according to the amortization phase.',
      ],
      tabella: {
        titolo: 'Early repayment penalty',
        colonne: ['Type of mortgage', 'Criminal'],
        righe: [
          ['First house stipulated since 2/2/2007', 'None, null clause'],
          ['Home or professional activity since 3/4/2007', 'None, null clause'],
          ['First home before 2/2/2007', 'ABI agreement 2 May 2007: 0.50% variable, 1.90%/1.50% fixed'],
          ['Last two years of amortization', 'Zero according to the ABI agreement'],
        ],
        nota:
          'Art. 120-ter and art. 161, paragraph 7-ter, TUB; ABI-consumer associations agreement of 2 May 2007 referred to by the law.',
      },
    },
    limiti: [
      'The nullity concerns mortgages for the home and business of a natural person: mortgages made out to companies follow the contract.',
      'Partial repayment does not restart the plan: the installment or duration changes according to what was agreed with the bank.',
      'Cancellation of the mortgage requires that the debt is truly repaid: if an installment or expense remains, the mortgage remains.',
      'The bill has a value date: if you pay days later, the interest changes. Ask for an updated one.',
    ],
    link: [
      {
        href: '/en/trucchi/surroga-gratuita/',
        testo: 'Free mortgage transfer (surroga)',
        perche: 'If you want to change banks instead of closing the mortgage.',
      },
      {
        href: '/en/trucchi/interessi-mutuo-detrazione/',
        testo: 'Interest deduction',
        perche: 'For the last statement before closing.',
      },
    ],
    fonti: [
      tub,
      {
        nome: 'Agenzia delle Entrate (Italian tax agency) — simplified cancellation of the mortgage after repayment',
        url: 'https://www.agenziaentrate.gov.it/portale/agenzia/amministrazione-trasparente/servizi-erogati/carta-servizi/i-nostri-servizi/area-registri-immobiliari/cancellazione-ipoteca',
        consultato,
      },
    ],
  },
  {
    slug: 'sospendere-rate-mutuo',
    gruppo: 'mutuo',
    titolo: 'Pause your mortgage payments',
    descrizione: 'When you can suspend mortgage payments: the solidarity fund for first homes, who is eligible, how to apply and what happens afterwards. Guida',
    sommario:
      'If you lose your job or have a reduction in hours, the installments may stop. It\'s not a good bank: it\'s the Gasparrini Fund.',
    verificato: 'December 10, 2026',
    cosa: [
      'The Solidarity Fund for mortgages for the purchase of the first home suspends the installments of those who have a mortgage and experience a serious event: loss of job, suspension, reduction of hours, disability, death.',
      'It doesn\'t pay the installment for you: it suspends it, extends the repayment plan and reimburses half of the interest accrued during the period.',
      'The application is not submitted to the Fund: it is submitted to the bank, which forwards it. The decision usually arrives within 15 days.',
    ],
    regola:
      'Requirements from 1 January 2024: ISEE (means-tested income indicator) not exceeding €30,000, mortgage up to €250,000, no more than 18 months of total suspension already used.',
    funziona: [
      'The Fund is established by article 2, paragraphs 475 et seq., of law 244/2007 and is managed by Consap on behalf of the MEF.',
      'Events which give the right: suspension from work for at least 30 consecutive working days; reduction of hours for at least 30 days and at least 20%; termination of permanent or fixed-term subordinate employment; termination of para-subordinate employment relationships; death, serious handicap or disability of no less than 80%.',
      'The events must have occurred after the mortgage was stipulated and in the 3 years preceding the application. The duration ranges from 6 to 18 months depending on how long the event lasted.',
    ],
    passi: [
      'Check the requirements: ISEE (means-tested income indicator) under €30,000, mortgage under €250,000, non-luxury first home property, amortizing mortgage.',
      'Download the application form and the list of documents to attach for your event from the Consap page.',
      'Submit the application to the bank where you have the mortgage, with an identity document and proof of the event: dismissal, reduction agreement, ASL certificate.',
      'Ask the bank for the date of electronic submission to Consap: it must send the documentation within 10 days.',
      'Check the outcome and the first installment suspended. Keep the communication: it is needed if the bank debits the installment anyway.',
    ],
    quantoVale: {
      tipo: 'documentato',
      testo: [
        'The suspension lasts a maximum of 18 months in total: 6 months if the event lasted 30-150 working days, 12 months if 151-302, 18 months if over 303.',
        'The Fund reimburses 50% of the interest accrued on the remaining debt during the suspension. He does not pay a portion of the installment.',
      ],
      tabella: {
        titolo: 'Duration of suspension',
        colonne: ['Duration of the event', 'Suspendable months'],
        righe: [
          ['30-150 working days', '6 months'],
          ['151-302 working days', '12 months'],
          ['Over 303 working days', '18 months'],
        ],
        nota:
          'Source: Consap, First home mortgage suspension fund; requirements and durations updated to 1 January 2024.',
      },
    },
    limiti: [
      'It is not a non-repayable contribution: the suspended installments are recovered later, with a longer plan.',
      'The income and amount requirements are needed: a mortgage of €300,000 or a ISEE (means-tested income indicator) above €30,000 are excluded.',
      'The property does not have to be luxury: categories A/1, A/8 and A/9 are excluded.',
      'The suspension obtained by the bank independently counts within the limit of 18 months: it must be declared.',
    ],
    link: [
      {
        href: '/en/trucchi/rinegoziare-mutuo/',
        testo: 'Renegotiate the mortgage',
        perche: 'If the problem is the installment and not the serious event.',
      },
      {
        href: '/en/busta-paga/come-leggerla/',
        testo: 'How to read your pay slip',
        perche: 'To document reduction of hours or suspension.',
      },
    ],
    fonti: [
      {
        nome: 'Consap — Mortgage suspension fund for the purchase of the first home',
        url: 'https://www.consap.it/fondo-di-sospensione-mutui-per-l-acquisto-della-prima-casa',
        consultato,
      },
      {
        nome: 'MEF — First home mortgage fund',
        url: 'https://www.de.mef.gov.it/it/attivita_istituzionali/interventi_finanziari/misure_casa/fondo_mutui',
        consultato,
      },
    ],
  },
];
