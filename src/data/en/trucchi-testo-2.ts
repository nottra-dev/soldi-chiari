import type { TestoTrucco } from '../trucchi-testo-tipi';

export const testoTrucchi2: Record<string, TestoTrucco> = {
  'estinzione-anticipata': {
    glossario: [
      {
        termine: 'TUB',
        spiegazione:
          'The Italian banking law (Testo unico bancario): it collects the rules on credit and bank accounts. Here it gives you the right to pay off a loan early.',
      },
      {
        termine: 'ABI',
        spiegazione:
          'The Italian banking association. Its agreements apply to contracts signed before February 2007.',
      },
    ],
    seSbagli: [
      {
        titolo: 'You work out the payoff figure yourself',
        testo:
          'The amount includes unpaid instalments, interest and fees. Ask the bank for the final figure before you pay.',
      },
      {
        titolo: 'You pay without writing the reason',
        testo:
          'The bank may book the payment as a normal instalment. Write “early repayment” and the mortgage number in the payment reason.',
      },
    ],
  },

  'sospendere-rate-mutuo': {
    glossario: [
      {
        termine: 'ISEE',
        spiegazione:
          'The indicator that measures your family’s income and assets. Your request is based on it.',
      },
      {
        termine: 'MEF',
        spiegazione:
          'The Ministry of Economy and Finance. With the ABI (Italian banking association), it runs the fund that covers the paused instalments.',
      },
      {
        termine: 'ASL',
        spiegazione:
          'The local health authority. It issues the certificate that proves your health condition.',
      },
    ],
    seSbagli: [
      {
        titolo: 'You ask the wrong bank to pause the payments',
        testo:
          'The request goes to the bank that holds your mortgage, on the fund’s form. Sending it anywhere else will not stop the instalments.',
      },
      {
        titolo: 'You pause and do not look ahead',
        testo:
          'When the pause ends, the missed instalments are added to the end of the loan. The mortgage gets longer.',
      },
    ],
  },

  'rinegoziare-mutuo': {
    glossario: [
      {
        termine: 'TUB',
        spiegazione:
          'The Italian banking law (Testo unico bancario). It gives you the right to know the cost of a renegotiation in advance.',
      },
      {
        termine: 'TAN',
        spiegazione:
          'The nominal annual rate: the price of the mortgage without fees. It is the number to compare.',
      },
    ],
    seSbagli: [
      {
        titolo: 'You accept the first offer',
        testo:
          'The bank may offer a higher rate than you asked for. Compare with another bank before signing.',
      },
      {
        titolo: 'You do not ask what the change costs',
        testo:
          'A renegotiation can have fees. Before signing, ask for the full statement in writing.',
      },
    ],
  },

  'interessi-mutuo-detrazione': {
    glossario: [
      {
        termine: 'TUIR',
        spiegazione:
          'The Italian income tax law (Testo unico delle imposte sui redditi). Article 15 covers the deduction on mortgage interest.',
      },
      {
        termine: 'IRPEF',
        spiegazione:
          'Italian personal income tax. The deduction cuts this tax, not your mortgage.',
      },
    ],
    seSbagli: [
      {
        titolo: 'You claim interest that is not on your statement',
        testo:
          'The bank reports the amounts to the Agenzia delle Entrate (Italian tax agency). A different number can trigger a check.',
      },
      {
        titolo: 'You forget a shared mortgage',
        testo:
          'With a 50% share, the ceiling is split. Ask the bank for the certificate with the right shares.',
      },
    ],
  },

  'sconti-bolletta-veri-o-finti': {
    glossario: [
      {
        termine: 'kWh',
        spiegazione:
          'The kilowatt hour: the one unit that lets you compare two offers on the same basis.',
      },
    ],
    seSbagli: [
      {
        titolo: 'You pick the offer because of the discount',
        testo:
          'A first-month discount is worth a few euros. The price per kWh matters all year.',
      },
      {
        titolo: 'You do not read how long the offer lasts',
        testo:
          'After the promotion the price changes. Note the end date and compare again before it arrives.',
      },
    ],
  },

  'canone-conto-corrente': {
    glossario: [
      {
        termine: 'ISEE',
        spiegazione:
          'The indicator that measures income and assets. You use it for the free basic account and for the social bonuses.',
      },
      {
        termine: 'DM',
        spiegazione:
          'The ministerial decree that updates the ISEE (means-tested income indicator) thresholds. It changes every year: check the date.',
      },
    ],
    seSbagli: [
      {
        titolo: 'You forget the stamp duty',
        testo:
          'It is €34.20 a year when your average balance is above €5,000. It shows up once and is easy to miss.',
      },
      {
        titolo: 'You close the account while payments are still on it',
        testo:
          'Your salary and bills are left in the air. Move your payments first, then close.',
      },
    ],
  },

  'prezzo-scaffale-e-cassa': {
    glossario: [
      {
        termine: 'AGCM',
        spiegazione:
          'The authority that checks competition and price advertising. You can report a wrong price there.',
      },
      {
        termine: 'PEC',
        spiegazione:
          'Certified email. It has legal value and proves the date you sent a message.',
      },
    ],
    seSbagli: [
      {
        titolo: 'You only ask at the till',
        testo:
          'Without a written request there is no record. Ask for the refund in writing and keep the receipt.',
      },
      {
        titolo: 'You do not photograph the shelf',
        testo:
          'A photo of the label and the date is your main proof. Take it before you leave the shop.',
      },
    ],
  },

  'scadenza-o-preferibilmente-entro': {
    glossario: [
      {
        termine: 'CE marking (EC)',
        spiegazione:
          'The European mark showing a product meets safety rules. EC means European Community.',
      },
    ],
    seSbagli: [
      {
        titolo: 'You eat food after the use-by date',
        testo:
          'After the use-by date, food can be unsafe. The law bans selling it, but does not force you to throw it out at once.',
      },
      {
        titolo: 'You mix up the two dates',
        testo:
          'Use-by and best-before are not the same. The first is about safety, the second about quality.',
      },
    ],
  },

  'sconto-volantino-prezzo-gonfiato': {
    glossario: [
      {
        termine: 'Reference price',
        spiegazione:
          'The lowest price charged in the 30 days before the promotion. The discount is worked out on this, not on the list price.',
      },
    ],
    seSbagli: [
      {
        titolo: 'You work out the discount from the old price',
        testo:
          'If the price was inflated, the real discount is smaller. Look at the lowest price of the last 30 days.',
      },
      {
        titolo: 'You do not check the final price',
        testo:
          'An offer can look cheap and not be. Compare the final price with another shop.',
      },
    ],
  },

  'marca-supermercato-stabilimento': {
    glossario: [
      {
        termine: 'bollo EC',
        spiegazione:
          'The identification mark on food of animal origin. It shows the country and the factory.',
      },
      {
        termine: 'ASL',
        spiegazione:
          'The local health authority. It inspects food plants and receives reports.',
      },
    ],
    seSbagli: [
      {
        titolo: 'You look for the factory on the brand’s website',
        testo:
          'The code identifies the plant, not the brand. Ask the maker and quote the full code.',
      },
      {
        titolo: 'You report without any details',
        testo:
          'Without the batch, the date and the code, a check is hard. Photograph the label before opening the pack.',
      },
    ],
  },

  'spese-detraibili-dimenticate': {
    glossario: [
      {
        termine: 'IRPEF',
        spiegazione:
          'Italian personal income tax. The deduction cuts this tax; it is not a cash refund.',
      },
      {
        termine: 'CAF',
        spiegazione:
          'The tax assistance centre. It fills in your return and checks the expense codes.',
      },
    ],
    seSbagli: [
      {
        titolo: 'You enter the expense with the wrong code',
        testo:
          'Then the deduction is refused. Check the code in the Agenzia delle Entrate (Italian tax agency) guide or ask a tax assistance centre.',
      },
      {
        titolo: 'You add up expenses with no paperwork',
        testo:
          'At a check you cannot prove you paid. Keep the receipts and invoices.',
      },
    ],
  },

  'conguaglio-irpef-busta-paga': {
    glossario: [
      {
        termine: 'F24',
        spiegazione:
          'The form used to pay taxes and social contributions. It is used when the debt cannot be taken from your payslip.',
      },
      {
        termine: 'CAF',
        spiegazione:
          'The tax assistance centre. It checks your return and the final balance before the deadline.',
      },
    ],
    seSbagli: [
      {
        titolo: 'You ignore a negative balance on your payslip',
        testo:
          'An amount they take from your pay stays taken unless you challenge it. Read the item and ask for the details if it does not add up.',
      },
      {
        titolo: 'You file your return before you get your CU (single tax certificate)',
        testo:
          'You risk declaring amounts that differ from the certified ones. Always start from your employer’s document.',
      },
    ],
  },
};
