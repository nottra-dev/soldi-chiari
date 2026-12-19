export const SITE = {
  nome: 'Soldi Chiari',
  dominio: 'soldi-chiari.pages.dev',
  url: 'https://soldi-chiari.pages.dev',
  tagline: 'Bills, payslips and taxes explained in plain words.',
  promessa: 'On every page you understand one thing you did not understand before, in less than 3 minutes.',
  locale: 'en_GB',
};

export type SezioneId = 'bollette' | 'busta-paga' | 'tasse' | 'risparmio' | 'secrets';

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
      'How to read electricity and gas bills: the items on them, the cost per kWh, estimated readings, switching supplier and the free market.',
    sommario: 'A bill is a sum of items. Each item has its own rule. Here you learn to recognise them and check them.',
  },
  {
    id: 'busta-paga',
    nome: 'Payslip',
    path: '/en/busta-paga/',
    titolo: 'Payslip: how to read it without being an accountant',
    descrizione:
      'How to read an Italian payslip: the items on it, IRPEF (Italian income tax) adjustments, deductions, TFR (end-of-service severance pay) and checking your net pay.',
    sommario:
      'Payslips are written for the person who prepares them, not for the person who receives them. These guides make them readable for you too.',
  },
  {
    id: 'tasse',
    nome: 'Taxes',
    path: '/en/tasse/',
    titolo: 'Taxes on work: income tax, local surtaxes and tax returns',
    descrizione:
      'How IRPEF (Italian personal income tax) works in bands, what local surtaxes are, who files a return and how the pre-filled Form 730 works.',
    sommario: 'Tax follows a few rules. Once you understand the bands, you understand almost everything else.',
  },
  {
    id: 'risparmio',
    nome: 'Saving',
    path: '/en/risparmio/',
    titolo: 'Saving: bills, bank accounts and benefits',
    descrizione:
      'How to cut your electricity bill, measure how much your appliances use, read your bank statement and claim the social bonus (bonus sociale).',
    sommario: 'Saving money is not about spending less at random. It is about knowing where your money goes.',
  },
  {
    id: 'secrets',
    nome: 'The system\'s secrets',
    path: '/en/secrets/',
    titolo: 'The system\'s secrets: tax evasion, checks and collection',
    descrizione:
      'How tax evasion works, how it is found, what you risk, and the path from the Agency\'s letter to the collection notice. Explained in plain words.',
    sommario:
      'Understanding how the system works is the first step to staying out of it. Here we explain the mechanisms, not how to get around them.',
  },
];

export const NAV = [
  { href: '/en/bollette/', label: 'Bills' },
  { href: '/en/busta-paga/', label: 'Payslip' },
  { href: '/en/tasse/', label: 'Taxes' },
  { href: '/en/risparmio/', label: 'Saving' },
  { href: '/en/secrets/', label: 'The system\'s secrets' },
  { href: '/en/trucchi/', label: 'Tips' },
  { href: '/en/calcolatori/', label: 'Calculators' },
  { href: '/en/guide/', label: 'All guides' },
];
