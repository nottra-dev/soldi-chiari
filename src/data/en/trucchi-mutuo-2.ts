import type { Trucco } from '../tipi';

const consultato = 'December 10, 2026';

export const trucchiMutuo2: Trucco[] = [
  {
    slug: 'rinegoziare-mutuo',
    gruppo: 'mutuo',
    titolo: 'Renegotiate your mortgage',
    descrizione: 'How to ask your bank to change the terms of your mortgage without a new contract: what you can negotiate and what to check. Renegotiating. Guida',
    sommario:
      'Renegotiating costs little and does not involve the notary. But it is not a right: you need the bank\'s yes and a convincing proposal.',
    verificato: 'December 10, 2026',
    cosa: [
      'Renegotiation changes the contract with the same bank: rate, spread, duration. The mortgage remains as it is and a notary is not needed.',
      'The law allows the change to be agreed without costs with a private agreement, even if not authenticated. However, it does not oblige the bank to accept.',
      'Compared to the mortgage transfer (surroga) it has an advantage and a limitation: it is fast and light, but it offers no competition. The meter-proposal from another bank is the best leverage.',
    ],
    regola:
      'Article 120-quater, paragraph 5, TUB: the bank and the customer can agree to change the conditions without costs, with a private agreement, even if not authenticated. It is an option, not an obligation for the bank.',
    funziona: [
      'Renegotiation is not a new mortgage: the old contract is not extinguished, the mortgage is not canceled and the replacement tax is not paid.',
      'Mortgage transfer (surroga) is something else: the bank changes, the mortgage with annotation remains, and the law imposes zero costs for the customer.',
      'The interest deduction remains in both cases, but commensurate with the residual portion of the loan. The right is not lost simply because the conditions have changed.',
    ],
    passi: [
      'Take the contract and write the current conditions: TAN, spread, type of rate, installment, residual duration, residual debt.',
      'Get a real quote from another bank, even just to have a number to show.',
      'Ask for an appointment with the manager and present the written request: extension of the duration, reduction of the spread, change from variable to fixed.',
      'Request that the change be made without costs, as provided for in article 120-quater, paragraph 5, and put the new conditions in writing.',
      'Check the new repayment plan and the first installment. If the bank refuses, ask for a written reason and consider mortgage transfer (surroga).',
    ],
    quantoVale: {
      tipo: 'dipende',
      testo: [
        'Savings depend on how much the rate drops and how much remains to be paid. There is no standard amount, and no bank is obliged to grant a reduction.',
        'The cost of the operation, if the bank accepts the change without charges, is zero: no notary, no taxes, no investigation.',
      ],
      daCosa: [
        'From the difference between the current rate and the one the bank offers.',
        'From the residual debt and the remaining years.',
        'From the type of rate: a renegotiated fixed rate is not easily renegotiated again in a short time.',
        'From the presence of a competing offer: it is the lever that moves the negotiation.',
      ],
    },
    limiti: [
      'The bank can say no: the law provides for the possibility of an agreement, not a right for the customer.',
      'Extending the duration lowers the installment but increases the total interest: the overall cost must be looked at, not just the instalment.',
      'If the bank offers a new contract instead of the variation, you return to the field of replacement: notary and taxes at your expense.',
      'The renegotiation does not suspend the installments: for a serious event the solution is the Solidarity Fund.',
    ],
    link: [
      {
        href: '/en/trucchi/surroga-gratuita/',
        testo: 'Free mortgage transfer (surroga)',
        perche: 'To bring competition into the negotiation.',
      },
      {
        href: '/en/trucchi/sospendere-rate-mutuo/',
        testo: 'Suspend installments',
        perche: 'To understand the right path when income drops.',
      },
    ],
    fonti: [
      {
        nome: 'Bank of Italy - Consolidated Banking Act, art. 120-quater, paragraph 5',
        url: 'https://www.bancaditalia.it/compiti/vigilanza/intermediari/Testo-Unico-Bancario.pdf',
        consultato,
      },
      {
        nome: 'Agenzia delle Entrate (Italian tax agency) — interest expense for mortgages, repayment and renegotiation',
        url: 'https://www.agenziaentrate.gov.it/portale/documents/20143/10186910/Interessi_passivi_per_mutui.pdf',
        consultato,
      },
    ],
  },
  {
    slug: 'interessi-mutuo-detrazione',
    gruppo: 'mutuo',
    titolo: '19% tax break on mortgage interest',
    descrizione: 'Mortgage interest on your first home is 19% deductible, up to €4,000 per year. Who is entitled, which documents you need and limits. Guida pratica',
    sommario:
      'The interest on the first home loan is worth 19%, but only up to €4,000. The maximum recoverable is €760 per year.',
    verificato: 'December 10, 2026',
    cosa: [
      'The interest expense on the mortgage for the main home is deducted at 19%, on a maximum of €4,000 of interest per year.',
      'The data is already in CU (single tax certificate): those who have an employed job often do not have to do anything, because the deduction is applied on the pay slip.',
      'The part that almost no one controls is the joint account: with a 50% mortgage the limit is divided, and with a mortgage higher than the cost of the house the deduction must be compared.',
    ],
    regola:
      'Article 15, paragraph 1, letter b, of the TUIR: 19% deduction on interest and additional charges up to €4,000 for mortgages stipulated since 1993. The theoretical maximum is €760 per year.',
    funziona: [
      'A mortgage loan is needed for the purchase of the main residence, the purchase in the year before or after the signing and the use of the property as a habitual residence within one year.',
      'If the mortgage exceeds the cost of the property, the deduction is calculated only on the proportional share: value of the property divided by the amount of the mortgage, applied to the interest paid.',
      'In the declaration it goes in line E7, column 1, of Form 730 (Italian annual tax return) (line RP7 in PF Income). There are 7 charge codes for mortgages until 2021, 48 for 2022-2024, 57 from 2025.',
    ],
    passi: [
      'Search the CU (single tax certificate) for the mortgage interest: they are indicated between points 341 and 352, with the charge code.',
      'Check the code: 7 for mortgages until 2021, 48 for 2022-2024, 57 from 2025.',
      'Check the amount on the bank\'s annual statement: interest plus additional charges, without capital.',
      'If the mortgage is jointly held, divide the €4,000 limit according to the contract quotas.',
      'If you have a mortgage transfer (surroga) or renegotiation, check that the interests are still indicated: the right remains, commensurate with the residual share.',
    ],
    quantoVale: {
      tipo: 'documentato',
      testo: [
        'The deduction is 19% on a maximum of €4,000 of interest: €760 per year is the theoretical ceiling for a mortgage in the name of a single person.',
        'With a 50% joint mortgage, the limit is divided: €2,000 of interest each, €380 of maximum deduction each.',
      ],
      tabella: {
        titolo: 'The deduction in practice',
        colonne: ['Situation', 'Deductible interest', 'Maximum deduction'],
        righe: [
          ['Mortgage in the name of a person', '4.000 €', '760 €'],
          ['50% joint mortgage', '€2,000 each', '€380 each'],
          ['Interest less than €4,000', 'Real amount', '19% of the amount'],
          ['Mortgage higher than the cost of the house', 'Proportional share', '19% of the share'],
        ],
        nota: 'Art. 15, paragraph 1, letter. b, TUIR. For mortgages prior to 1993 the limit is for each holder.',
      },
    },
    limiti: [
      'It applies to the main residence and appurtenances, not to a second home.',
      'There is no limit to the value of the property: the limit concerns interest, and the proportion applies only if the mortgage exceeds the cost of the house.',
      'If the property is not used as a habitual residence within one year, the deduction is not available for those years.',
      'The deduction reduces the tax, not the income: if the IRPEF (Italian personal income tax) is zero, it does not produce a refund beyond the tax due.',
    ],
    link: [
      {
        href: '/en/tasse/730-precompilato/',
        testo: 'The Form 730 (Italian annual tax return)',
        perche: 'To see where the bank data arrives.',
      },
      {
        href: '/en/trucchi/surroga-gratuita/',
        testo: 'Free mortgage transfer (surroga)',
        perche: 'To change banks without losing the deduction.',
      },
    ],
    fonti: [
      {
        nome: 'Agenzia delle Entrate (Italian tax agency) — Interest expense for mortgages (2026 declaration guide)',
        url: 'https://www.agenziaentrate.gov.it/portale/documents/20143/10186910/Interessi_passivi_per_mutui.pdf',
        consultato,
      },
      {
        nome: 'Agenzia delle Entrate (Italian tax agency) — instructions 730/2026',
        url: 'https://www.agenziaentrate.gov.it/portale/documents/d/guest/730_-istruzioni_2026',
        consultato,
      },
    ],
  },
];
