import type { TestoTrucco } from '../trucchi-testo-tipi';

export const testoTrucchi2: Record<string, TestoTrucco> = {
  'estinzione-anticipata': {
    glossario: [
      {
        termine: 'TUB',
        spiegazione:
          'The consolidated banking law: the law that collects the rules on credit and accounts. Here it establishes the right to early repayment.',
      },
      {
        termine: 'ABI',
        spiegazione:
          'The association of Italian banks. Its agreements apply to contracts signed before February 2007.',
      },
    ],
    seSbagli: [
      {
        titolo: 'Calculate the cost of repayment without counting the bank',
        testo:
          'The amount includes installments, interest and expenses. Ask for the final count before paying.',
      },
      {
        titolo: 'Pay the amount without indicating the reason',
        testo:
          'The bank can record the payment as an installment. On the reason for payment write early repayment and the mortgage number.',
      },
    ],
  },

  'sospendere-rate-mutuo': {
    glossario: [
      {
        termine: 'ISEE',
        spiegazione:
          'The indicator that measures family income and assets. The question is based on this value.',
      },
      {
        termine: 'MEF',
        spiegazione:
          'The Ministry of Economy. With the ABI it manages the fund that covers the suspended installments.',
      },
      {
        termine: 'ASL',
        spiegazione:
          'The local health company. Issues the certificate proving the health condition.',
      },
    ],
    seSbagli: [
      {
        titolo: 'Ask the wrong bank for a hold',
        testo:
          'The application goes to the bank that has the mortgage, with the fund forms. Presenting it elsewhere does not stop the installments.',
      },
      {
        titolo: 'You suspend and you don\'t know what happens next',
        testo:
          'At the end of the period the suspended installments are added to the queue. The duration of the mortgage is lengthening.',
      },
    ],
  },

  'rinegoziare-mutuo': {
    glossario: [
      {
        termine: 'TUB',
        spiegazione:
          'The consolidated banking law. Establishes the right to know in advance the cost of renegotiation.',
      },
      {
        termine: 'TAN',
        spiegazione:
          'The nominal annual rate, i.e. the price of the mortgage without expenses. It is the number to compare.',
      },
    ],
    seSbagli: [
      {
        titolo: 'You accept the first proposal',
        testo:
          'The bank may offer a higher rate than you were asking for. Compare with another bank before signing.',
      },
      {
        titolo: 'You don\'t ask about the cost of the operation',
        testo:
          'Renegotiation may have expenses. Before signing, ask for the complete statement in writing.',
      },
    ],
  },

  'interessi-mutuo-detrazione': {
    glossario: [
      {
        termine: 'TUIR',
        spiegazione:
          'The consolidated income tax law. Article 15 contains the deduction of mortgage interest.',
      },
      {
        termine: 'IRPEF',
        spiegazione:
          'Personal income tax. The deduction reduces this tax, not your mortgage.',
      },
    ],
    seSbagli: [
      {
        titolo: 'You declare interests that do not appear',
        testo:
          'The bank communicates the amounts to the Agency. A different number triggers an audit.',
      },
      {
        titolo: 'Forget the joint account',
        testo:
          'With a 50% mortgage the limit is divided. Ask the bank for the certificate with the right shares.',
      },
    ],
  },

  'sconti-bolletta-veri-o-finti': {
    glossario: [
      {
        termine: 'kWh',
        spiegazione:
          'The kilowatt hour: the only unit that allows you to compare two offers on the same basis.',
      },
    ],
    seSbagli: [
      {
        titolo: 'Choose the offer from the discount',
        testo:
          'The first month\'s discount is worth a few euros. The price per kWh weighs throughout the year.',
      },
      {
        titolo: 'You don\'t read the duration',
        testo:
          'After the promotion the price changes. Note the expiration date and do the comparison again beforehand.',
      },
    ],
  },

  'canone-conto-corrente': {
    glossario: [
      {
        termine: 'ISEE',
        spiegazione:
          'The indicator that measures income and assets. It is used for the free basic account and the social bonus.',
      },
      {
        termine: 'DM',
        spiegazione:
          'The ministerial decree that updates the ISEE (means-tested income indicator) thresholds. It changes every year - check the date.',
      },
    ],
    seSbagli: [
      {
        titolo: 'Forget the bollo (tax stamp or car tax)',
        testo:
          'They are €34.20 per year on an average balance above €5,000. They appear once and escape.',
      },
      {
        titolo: 'Close the account with active charges',
        testo:
          'Salary and bills remain hanging. Move charges first, then close.',
      },
    ],
  },

  'prezzo-scaffale-e-cassa': {
    glossario: [
      {
        termine: 'AGCM',
        spiegazione:
          'The authority that controls competition and price advertising. You can report a wrong price.',
      },
      {
        termine: 'PEC',
        spiegazione:
          'Certified email. It has legal value and proves the date of sending.',
      },
    ],
    seSbagli: [
      {
        titolo: 'Just ask item',
        testo:
          'Without a written request there is no trace. Request a refund in writing and keep the receipt.',
      },
      {
        titolo: 'Don\'t photograph the shelf',
        testo:
          'The photo with the tag and the date is the main evidence. Do this before leaving the store.',
      },
    ],
  },

  'scadenza-o-preferibilmente-entro': {
    glossario: [
      {
        termine: 'CE marking',
        spiegazione:
          'The European sign declaring a product\'s conformity to safety standards.',
      },
    ],
    seSbagli: [
      {
        titolo: 'Eat the product beyond the date',
        testo:
          'After the expiration date the food may be unsafe. The law prohibits its sale, it does not oblige you to throw it away immediately.',
      },
      {
        titolo: 'Confuse the two wordings',
        testo:
          'Deadline and preferably by are not the same thing. The first concerns safety, the second concerns quality.',
      },
    ],
  },

  'sconto-volantino-prezzo-gonfiato': {
    glossario: [
      {
        termine: 'Reference price',
        spiegazione:
          'The minimum price charged in the 30 days before the promotion. The discount is calculated on this, not on the list price.',
      },
    ],
    seSbagli: [
      {
        titolo: 'Calculate the discount on the previous price',
        testo:
          'If the price was inflated, the true discount is lower. Look at the thirty day minimum price.',
      },
      {
        titolo: 'You don\'t control the final price',
        testo:
          'An offer may seem convenient and not be. Compare the final price with that of another store.',
      },
    ],
  },

  'marca-supermercato-stabilimento': {
    glossario: [
      {
        termine: 'bollo EC',
        spiegazione:
          'The identification mark on foods of animal origin. Indicates country and manufacturing plant.',
      },
      {
        termine: 'ASL',
        spiegazione:
          'The local health company. Monitors food establishments and receives reports.',
      },
    ],
    seSbagli: [
      {
        titolo: 'Look for the factory on the brand\'s website',
        testo:
          'The code identifies the establishment, not the brand. Ask the manufacturer indicating the complete code.',
      },
      {
        titolo: 'Write a report without data',
        testo:
          'Without lot, expiration and code, verification is difficult. Photograph the label before opening the package.',
      },
    ],
  },

  'spese-detraibili-dimenticate': {
    glossario: [
      {
        termine: 'IRPEF',
        spiegazione:
          'Personal income tax. The deduction reduces this tax, it is not a refund.',
      },
      {
        termine: 'CAF',
        spiegazione:
          'The tax assistance center. Fill out the return and check the expense codes.',
      },
    ],
    seSbagli: [
      {
        titolo: 'Enter the expense with the wrong code',
        testo:
          'The deduction does not pass. Check the code in the Agency guide or ask the tax assistance center.',
      },
      {
        titolo: 'Sum expenses without documents',
        testo:
          'At the check you cannot prove payment. Keep talking receipts and invoices.',
      },
    ],
  },

  'conguaglio-irpef-busta-paga': {
    glossario: [
      {
        termine: 'F24',
        spiegazione:
          'The form with which taxes and contributions are paid. It is used when the debt does not pass through the paycheck.',
      },
      {
        termine: 'CAF',
        spiegazione:
          'The tax assistance center. Check the balance and declaration before the deadline.',
      },
    ],
    seSbagli: [
      {
        titolo: 'Ignore the equalization sign',
        testo:
          'An undisputed debt is retained. Read the item and ask for the detail if it doesn\'t add up.',
      },
      {
        titolo: 'Declare without waiting for CU (single tax certificate)',
        testo:
          'Risks of reporting amounts different from those certified. Always start from the employer\'s document.',
      },
    ],
  },
};
