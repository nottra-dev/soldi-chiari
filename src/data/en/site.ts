export const SITE = {
  nome: 'Soldi Chiari',
  dominio: 'soldi-chiari.pages.dev',
  url: 'https://soldi-chiari.pages.dev',
  tagline: 'Bills, payslips and taxes explained in plain words.',
  promessa: 'On every page you understand one thing you did not understand before, in less than 3 minutes.',
  locale: 'en_GB',
};

export type SezioneId = 'bollette' | 'busta-paga' | 'tasse' | 'risparmio';

export type Sezione = {
  id: SezioneId;
  nome: string;
  path: string;
  titolo: string;
  descrizione: string;
  sommario: string;
};

export const SEZIONI: Sezione[] = [
  {
    id: 'bollette',
    nome: 'Bills',
    path: '/en/bollette/',
    titolo: 'Electricity and gas bills: how to read them',
    descrizione:
      'Guides to electricity and gas bills: bill items, cost per kWh, estimated readings, switching supplier and the free market.',
    sommario: 'A bill is a sum of items. Every item has its own rule. Here you learn to recognise them and check them.',
  },
  {
    id: 'busta-paga',
    nome: 'Payslip',
    path: '/en/busta-paga/',
    titolo: 'Payslip: how to read it without being an accountant',
    descrizione:
      'How to read an Italian payslip: payslip items, IRPEF (income tax) adjustment, deductions, TFR (severance pay) and checking your net pay.',
    sommario:
      'A payslip is written for the person who prepares it, not for the person who receives it. With the right guides it becomes readable for you too.',
  },
  {
    id: 'tasse',
    nome: 'Taxes',
    path: '/en/tasse/',
    titolo: 'Taxes on work: income tax, local surtaxes and tax returns',
    descrizione:
      'How IRPEF (Italian personal income tax) is calculated in brackets, what local surtaxes are, who must file a return and how the pre-filled Form 730 works.',
    sommario: 'Taxes follow a few rules. If you understand the brackets, you understand almost everything else.',
  },
  {
    id: 'risparmio',
    nome: 'Saving',
    path: '/en/risparmio/',
    titolo: 'Saving: bills, bank accounts and benefits',
    descrizione:
      'How to cut your electricity bill, measure how much your appliances use, read your bank statement and claim the social bonus (bonus sociale).',
    sommario: 'Saving money does not mean spending less at random. It means knowing where your money goes.',
  },
];

export const NAV = [
  { href: '/en/bollette/', label: 'Bills' },
  { href: '/en/busta-paga/', label: 'Payslip' },
  { href: '/en/tasse/', label: 'Taxes' },
  { href: '/en/risparmio/', label: 'Saving' },
  { href: '/en/trucchi/', label: 'Tips' },
  { href: '/en/calcolatori/', label: 'Calculators' },
  { href: '/en/guide/', label: 'All guides' },
];
