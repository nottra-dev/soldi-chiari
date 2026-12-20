export const SITE = {
  nome: 'Soldi Chiari',
  dominio: 'soldi-chiari.pages.dev',
  url: 'https://soldi-chiari.pages.dev',
  tagline: 'Money, bills and taxes explained in plain words.',
  promessa: 'On every page you understand one thing you did not understand before, in under 3 minutes.',
  locale: 'en_US',
};

export type SezioneId = 'bollette' | 'busta-paga' | 'tasse' | 'risparmio' | 'segreti' | 'mondo' | 'secrets' | 'world';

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
      'Guides to electricity and gas bills: bill items, cost per kWh, estimated readings, switching supplier and the free market. A bill is a sum of items.',
    sommario:
      'A bill is a sum of items. Each item has its own rule. Here you learn to recognise and check them.',
  },
  {
    id: 'busta-paga',
    nome: 'Payslip',
    path: '/en/busta-paga/',
    titolo: 'Payslip: how to read it without being an accountant',
    descrizione:
      'How to read your payslip: payslip items, IRPEF reconciliation, deductions, TFR and how to check your monthly net pay. The payslip is. Guida pratica',
    sommario: 'The payslip is written for those who compile it, not those who receive it. With the right guides it becomes readable for you too.',
  },
  {
    id: 'tasse',
    nome: 'Taxes',
    path: '/en/tasse/',
    titolo: 'Taxes on work: income tax, surcharges and filing',
    descrizione:
      'How IRPEF is calculated in brackets, what surcharges are, who must file and how the pre-filled 730 tax form works. Taxes follow a few rules.',
    sommario: 'Taxes follow a few rules. If you understand the brackets, you understand almost everything else.',
  },
  {
    id: 'risparmio',
    nome: 'Saving',
    path: '/en/risparmio/',
    titolo: 'Saving: bill, bank account and help',
    descrizione:
      'How to cut your electricity bill, measure appliance consumption, read your bank statement and use the social bonus. Saving does not mean. Guida',
    sommario: 'Saving does not mean spending less at random. It means knowing where the money goes.',
  },
  {
    id: 'secrets',
    nome: "The system's secrets", 
    path: '/en/secrets/',
    titolo: "The system's secrets: evasion, assessment and collection", 
    descrizione:
      "How tax evasion works, how it is discovered, what you risk, and the path from the Agency letter to the collection notice. Explained in plain words.",
    sommario:
      "Understanding how the system works is the first step to not ending up inside it. Here we explain the mechanisms, not how to get around them.",
  },
  {
    id: 'world',
    nome: 'In the world',
    path: '/en/world/',
    titolo: "Buying property abroad: taxes and costs by country", 
    descrizione:
      "Guides to buying property abroad: purchase costs, taxes, mortgage, tax residence and pitfalls for 10 countries. Plus 12 practical cross-cutting guides.",
    sommario:
      "Buying property outside Italy is possible. But the rules, taxes and costs change. Here you find what to expect country by country.",
  },
];

export const NAV = [
  { href: '/en/bollette/', label: 'Bills' },
  { href: '/en/busta-paga/', label: 'Payslip' },
  { href: '/en/tasse/', label: 'Taxes' },
  { href: '/en/risparmio/', label: 'Saving' },
  { href: '/en/secrets/', label: "The system's secrets" },
  { href: '/en/world/', label: 'In the world' },
  { href: '/en/trucchi/', label: 'Tips' },
  { href: '/en/calcolatori/', label: 'Calculators' },
  { href: '/en/guide/', label: 'All guides' },
];
