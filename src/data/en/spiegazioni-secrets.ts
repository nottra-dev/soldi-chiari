import type { Spiegazione } from '../tipi';

export const spiegazioniSecrets: Record<string, Spiegazione> = {
  'evasione-fiscale-come-funziona': {
    dueRighe:
      'Evasion means hiding from the tax office income or transactions you should declare. The mechanisms are few and repeat: fake invoices, undeclared cash, undeclared work, shell companies.',
    paroleSemplici: [
      'Evasion is not a calculation error: it is a choice to hide. The tax office does not know what you do not tell it, until it cross-checks the data.',
      'Fake or inflated invoices: invoices are issued for operations that do not exist, to lower taxes or move money out of the firm.',
      'Undeclared cash: cash is received and not declared. Cash reduces traceability, it does not remove it.',
      'Undeclared work: work is done without a contract and without contributions. Those who do it lose protections and pension; those who give it risk penalties.',
      'Shell companies: empty boxes that issue invoices without doing anything, to move profits or evade.',
      'Legal saving: using deductions, allowances, benefits provided by law. The line is clear: either you use the rules, or you get around them.',
    ],
    glossario: [
      { termine: 'Evasion', spiegazione: 'Not declaring income or transactions that the law obliges you to declare.' },
      { termine: 'Avoidance', spiegazione: 'Using legal schemes but against the spirit of the law.' },
      { termine: 'Legal saving', spiegazione: 'Using deductions, allowances and benefits provided by law.' },
      { termine: 'Shell company', spiegazione: 'A company that issues invoices without real activity.' },
    ],
    passi: [
      { titolo: 'Understand what evasion is', testo: 'Evasion is not declaring income or transactions that the law obliges you to declare.' },
      { titolo: 'Recognise the four mechanisms', testo: 'Fake invoices, undeclared cash, undeclared work, shell companies.' },
      { titolo: 'Distinguish from legal saving', testo: 'Legal saving uses the rules; evasion gets around them.' },
    ],
    controlli: [
      'You understand the difference between evasion, avoidance and legal saving.',
      'You can name the four main mechanisms.',
      'You know the tax office cross-checks data over time.',
    ],
    quantoCiVuole: ['Reading this guide: 3 minutes.'],
    quandoNo: [
      'If you look for instructions to evade: you will not find them here.',
      'If you have a complex personal case: consult a professional.',
    ],
    seSbagli: [
      { titolo: 'You confuse evasion with saving', testo: 'Re-read the guide and fix the difference with the examples.' },
      { titolo: 'You think small amounts do not count', testo: 'Remember: the tax office cross-checks over time.' },
    ],
    faq: [
      { domanda: 'What is tax evasion?', risposta: 'Not declaring income or transactions that the law obliges you to declare.' },
      { domanda: 'Is it the same as legal saving?', risposta: 'No. Legal saving uses the rules; evasion gets around them.' },
      { domanda: 'What happens if I evade?', risposta: 'Penalties, interest and, in some cases, criminal charges. See the guide "What you risk".' },
    ],
    professionista: [
      'If you have a personal case of a check or audit.',
      'If you need to regularise a past position.',
    ],
  },
  'come-ti-beccano': {
    dueRighe:
      'The tax office does not watch you directly: it cross-checks data. Redditometro, spesometro, ISA and tracked payments are the tools with which it compares what you declare with what you spend.',
    paroleSemplici: [
      'The tax office collects data from banks, employers, clients, suppliers, notaries, the PA (Public Administration). It cross-checks everything with your declaration.',
      'Redditometro: compares declared income with expenses (home, car, travel). If you spend more than you declare, the tax office presumes undeclared income.',
      'ISA (Indici Sintetici di Affidabilità): assess the coherence of declared revenue with revenue expected for your sector.',
      'Spesometro: recorded transactions between private parties (now replaced by electronic invoicing).',
      'Tracked payments: card, bank transfer, POS leave traces. The cash limit (2,000 €) exists to make operations above the threshold traceable.',
    ],
    glossario: [
      { termine: 'Redditometro', spiegazione: 'Tool that compares declared income and expenses.' },
      { termine: 'ISA', spiegazione: 'Indices that assess the coherence of declared revenue with revenue expected for the sector.' },
      { termine: 'Spesometro', spiegazione: 'Register of transactions between private parties, now replaced by electronic invoicing.' },
      { termine: 'Electronic invoicing', spiegazione: 'System that sends invoices to the tax office in real time.' },
    ],
    passi: [
      { titolo: 'Understand data cross-checks', testo: 'The tax office collects data from many sources and cross-checks them with your declaration.' },
      { titolo: 'Know the redditometro', testo: 'It compares declared income and expenses.' },
      { titolo: 'Know ISA and spesometro', testo: 'ISA assesses revenue; spesometro recorded transactions.' },
      { titolo: 'Understand tracked payments', testo: 'Card, bank transfer, POS leave traces.' },
    ],
    controlli: [
      'You know the tax office cross-checks data from banks, employers, notaries and the PA.',
      'You know redditometro, ISA and spesometro.',
      'You know tracked payments leave traces.',
    ],
    quantoCiVuole: ['Reading this guide: 3 minutes.'],
    quandoNo: ['If you look for instructions to evade: you will not find them here.'],
    seSbagli: [
      { titolo: 'You think the tax office sees nothing', testo: 'Remember: the data is already cross-checked.' },
    ],
    faq: [
      { domanda: 'Does the tax office check me?', risposta: 'The tax office cross-checks data. If the numbers do not add up, a check starts.' },
      { domanda: 'What is the redditometro?', risposta: 'It compares declared income with expenses.' },
      { domanda: 'What are ISA?', risposta: 'Indices that assess the coherence of declared revenue with revenue expected for the sector.' },
    ],
    professionista: ['If you have received a communication from the Agency.'],
  },
  'cosa-rischi': {
    dueRighe:
      'Evasion costs dearly: penalties from 90% to 180% of the evaded tax, plus interest and costs. In some cases it also becomes criminal. Everything ends in a collection notice.',
    paroleSemplici: [
      'For omitted declaration: penalty from 120% to 240% of the tax due, minimum 250 €.',
      'For unfaithful declaration (false declaration): penalty from 90% to 180% of the evaded tax.',
      'Legal interest is added from the day the tax should have been paid, plus notification and collection costs.',
      'Criminal charges apply for tax crimes: fraudulent declaration, omitted declaration above thresholds, concealment of documents. Penalties range from fines to prison.',
      'The collection notice (cartella esattoriale) is the document with which the Agency asks for payment. It contains tax, penalties, interest. Deadline: 60 days to pay or challenge.',
    ],
    glossario: [
      { termine: 'Administrative penalty', spiegazione: 'Fine imposed by the Agency for a tax violation.' },
      { termine: 'Collection notice', spiegazione: 'Document with which the Agency asks for payment of tax, penalties and interest.' },
      { termine: 'Legal interest', spiegazione: 'Interest that accumulates on the sum due.' },
      { termine: 'Tax crime', spiegazione: 'An act punishable under criminal law (fraud, concealment, etc.).' },
    ],
    passi: [
      { titolo: 'Understand the administrative penalty', testo: 'Omitted declaration: 120%-240%. Unfaithful: 90%-180%.' },
      { titolo: 'Add interest and costs', testo: 'Legal interest + notification and collection costs.' },
      { titolo: 'Understand when it becomes criminal', testo: 'For specific tax crimes: fraud, concealment, etc.' },
      { titolo: 'Understand the collection notice', testo: 'Payment document with a 60-day deadline.' },
    ],
    controlli: [
      'You know the penalty ranges (90%-180%, 120%-240%).',
      'You know interest accumulates.',
      'You know criminal charges apply to specific crimes.',
      'You know the collection notice has a 60-day deadline.',
    ],
    quantoCiVuole: ['Reading this guide: 3 minutes.'],
    quandoNo: ['If you look for instructions to evade: you will not find them here.'],
    seSbagli: [
      { titolo: 'You think the penalty is fixed', testo: 'Penalties have a range. The Agency decides based on severity.' },
    ],
    faq: [
      { domanda: 'How much does evasion cost?', risposta: 'Penalties from 90% to 180% (or 120%-240%), plus interest and costs.' },
      { domanda: 'When does it become criminal?', risposta: 'For specific tax crimes: fraud, concealment, etc.' },
      { domanda: 'What is the collection notice?', risposta: 'The document with which the Agency asks for payment. 60-day deadline.' },
    ],
    professionista: ['If you have received an audit notice or a collection notice.'],
  },
  'evasione-elusione-risparmio-legale': {
    dueRighe:
      'Three words, three different things. Evasion is illegal. Avoidance is legal but against the spirit of the law. Legal saving is using the rules in your favour. An example for each.',
    paroleSemplici: [
      'Evasion (example): a plumber does 10 jobs at 500 € each (5,000 € total) and issues no receipt. He hides 5,000 €. It is illegal.',
      'Avoidance (example): a professional moves residence to a low-tax country while working in Italy. He uses a legal rule for a purpose against the spirit of the law. Legal but challengeable.',
      'Legal saving (example): a family with two children uses the deductions for dependent children, the mortgage, the first-home benefit. They pay less tax using the rules.',
      'The line: evasion gets around, avoidance uses legally but against the spirit, legal saving uses the rules as intended.',
    ],
    glossario: [
      { termine: 'Evasion', spiegazione: 'Illegal: hiding income or transactions.' },
      { termine: 'Avoidance', spiegazione: 'Legal but against the spirit of the law.' },
      { termine: 'Legal saving', spiegazione: 'Using deductions, allowances, benefits provided by law.' },
      { termine: 'Anti-avoidance clause', spiegazione: 'Rule that blocks avoidance schemes.' },
    ],
    passi: [
      { titolo: 'Evasion: example', testo: 'Plumber who issues no receipt for 5,000 €. Illegal.' },
      { titolo: 'Avoidance: example', testo: 'Moving residence to a tax haven while working in Italy. Legal but challengeable.' },
      { titolo: 'Legal saving: example', testo: 'Using deductions for children, mortgage, first home. Legal.' },
    ],
    controlli: [
      'You can distinguish evasion, avoidance, legal saving.',
      'You have an example for each.',
      'You know anti-avoidance clauses exist.',
    ],
    quantoCiVuole: ['Reading this guide: 3 minutes.'],
    quandoNo: ['If you look for instructions to evade: you will not find them here.'],
    seSbagli: [
      { titolo: 'You think avoidance is illegal', testo: 'Avoidance is not a crime, but it can be challenged.' },
    ],
    faq: [
      { domanda: 'What is avoidance?', risposta: 'Using legal schemes but against the spirit of the law.' },
      { domanda: 'Is legal saving evasion?', risposta: 'No. Using the deductions provided by law is your right.' },
      { domanda: 'What are anti-avoidance clauses?', risposta: 'Rules that block avoidance schemes, even if legal.' },
    ],
    professionista: ['If you have doubts about complex tax schemes.'],
  },
  'come-i-ricchi-pagano-meno-tasse': {
    dueRighe:
      'It is not magic: it is structure. Holding companies, depreciation, capital gains, trusts and tax residence are legal tools that those with capital use to reduce tax. We explain how they work.',
    paroleSemplici: [
      'Holding: a company that controls other companies. Allows moving profits, using deductions, managing dividends with favourable taxation (participation exemption).',
      'Depreciation: reduces a firm’s taxable income.',
      'Capital gains: profits from selling assets, taxed at reduced rates or deferred.',
      'Trust: a legal institution that transfers ownership of assets to a trustee for beneficiaries.',
      'Tax residence: determines where you pay tax. Moving it to a low-tax country reduces the tax burden.',
      'These tools are legal. They have costs and complexity: they do not suit everyone.',
    ],
    glossario: [
      { termine: 'Holding', spiegazione: 'A company that controls other companies.' },
      { termine: 'Participation exemption', spiegazione: 'Regime that partly exempts dividends and capital gains from holdings.' },
      { termine: 'Depreciation', spiegazione: 'Cost that reduces a firm’s taxable income.' },
      { termine: 'Capital gain', spiegazione: 'Profit from selling an asset.' },
      { termine: 'Trust', spiegazione: 'Legal institution that transfers ownership to a trustee for beneficiaries.' },
      { termine: 'Tax residence', spiegazione: 'The place where a person or company pays tax.' },
    ],
    passi: [
      { titolo: 'Holding companies and firms', testo: 'A holding controls other companies, allows moving profits and managing dividends with favourable taxation.' },
      { titolo: 'Depreciation and capital gains', testo: 'Depreciation reduces income; capital gains taxed at reduced rates or deferred.' },
      { titolo: 'Trusts and tax residence', testo: 'A trust transfers ownership; tax residence determines where you pay tax.' },
    ],
    controlli: [
      'You know holding companies, depreciation, capital gains, trusts and residence are legal.',
      'You know they have costs and complexity.',
      'You know they are not evasion.',
    ],
    quantoCiVuole: ['Reading this guide: 3 minutes.'],
    quandoNo: ['If you look for instructions to evade: you will not find them here.'],
    seSbagli: [
      { titolo: 'You think it is illegal', testo: 'These tools are legal. The issue is fairness, not legality.' },
    ],
    faq: [
      { domanda: 'Is it legal to pay less tax this way?', risposta: 'Yes, they are legal tools provided by law.' },
      { domanda: 'Why does not everyone use them?', risposta: 'They have costs and complexity. They do not suit everyone.' },
      { domanda: 'Is it evasion?', risposta: 'No. Planning tax using the rules is legal.' },
    ],
    professionista: ['If you have capital and want to plan tax legally.'],
  },
  'panama-papers-paradise-papers': {
    dueRighe:
      'The Panama Papers (2016) and Paradise Papers (2017) were two large document leaks. They showed how the rich and powerful used offshore companies to hide wealth and reduce tax.',
    paroleSemplici: [
      'Panama Papers (2016): 11.5 million documents from the law firm Mossack Fonseca (Panama). Thousands of offshore companies used by politicians, business people, VIPs to hide wealth.',
      'Paradise Papers (2017): 13.4 million documents from the law firm Appleby (Bermuda) and others. Similar schemes: trusts, offshore companies, tax reduction for the richest.',
      'What changed: more transparency, registers of beneficial owners, automatic exchange of information (CRS). But offshore companies still exist and are legal in many cases.',
    ],
    glossario: [
      { termine: 'Offshore company', spiegazione: 'A company registered in a low-tax or high-secrecy country.' },
      { termine: 'Beneficial owner', spiegazione: 'The natural person who controls or benefits from a company.' },
      { termine: 'CRS', spiegazione: 'Common Reporting Standard: automatic exchange of tax information between countries.' },
    ],
    passi: [
      { titolo: 'Panama Papers (2016)', testo: '11.5 million documents, thousands of offshore companies, global scandal.' },
      { titolo: 'Paradise Papers (2017)', testo: '13.4 million documents, similar schemes.' },
      { titolo: 'What changed afterwards', testo: 'More transparency, beneficial owner registers, CRS. But offshore companies still exist.' },
    ],
    controlli: [
      'You know what the Panama Papers and Paradise Papers were.',
      'You know what they discovered.',
      'You know what changed afterwards.',
    ],
    quantoCiVuole: ['Reading this guide: 3 minutes.'],
    quandoNo: ['If you look for instructions to evade: you will not find them here.'],
    seSbagli: [
      { titolo: 'You think it was all illegal', testo: 'Many operations were legal. The scandal was transparency.' },
    ],
    faq: [
      { domanda: 'What were the Panama Papers?', risposta: 'A leak of 11.5 million documents showing the use of offshore companies.' },
      { domanda: 'What were the Paradise Papers?', risposta: 'A leak of 13.4 million documents with similar schemes.' },
      { domanda: 'What changed?', risposta: 'More transparency and information exchange, but offshore companies still exist.' },
    ],
    professionista: ['If you have interests in foreign companies.'],
  },
  'lavoro-in-nero': {
    dueRighe:
      'Undeclared work means working without a contract and without paying contributions. Those who do it lose protections and pension. Those who give it risk heavy penalties and, in some cases, criminal charges.',
    paroleSemplici: [
      'Those who work undeclared: no sick leave, maternity, unemployment benefit, pension. If you get hurt, no reimbursement. If the employer does not pay you, you have no proof.',
      'Those who give undeclared work: penalties from 1,500 € to 9,000 € per worker (D.Lgs. 81/2008, art. 3). In some cases criminal (unlawful intermediation of labour, art. 603-bis of the criminal code).',
      'Registered occasional work is legal. Undeclared work is unregistered work. The difference is registration, not the amount.',
    ],
    glossario: [
      { termine: 'Undeclared work', spiegazione: 'Work done without a contract and without contributions.' },
      { termine: 'Occasional work', spiegazione: 'Registered occasional service, legal.' },
      { termine: 'Unlawful intermediation', spiegazione: 'Crime of labour exploitation (art. 603-bis of the criminal code).' },
    ],
    passi: [
      { titolo: 'What those who work undeclared risk', testo: 'No protections, no pension, no proof.' },
      { titolo: 'What those who give undeclared work risk', testo: 'Penalties of 1,500-9,000 € per worker, in some cases criminal.' },
      { titolo: 'Difference with occasional work', testo: 'Registered occasional work is legal.' },
    ],
    controlli: [
      'You know what those who work undeclared lose (protections, pension).',
      'You know the penalties for those who give undeclared work (1,500-9,000 €).',
      'You know registered occasional work is legal.',
    ],
    quantoCiVuole: ['Reading this guide: 3 minutes.'],
    quandoNo: ['If you look for instructions to evade: you will not find them here.'],
    seSbagli: [
      { titolo: 'You think it is a private agreement', testo: 'Undeclared work breaks the law. It is not a private agreement.' },
    ],
    faq: [
      { domanda: 'What is undeclared work?', risposta: 'Work done without a contract and without contributions.' },
      { domanda: 'What do those who do it risk?', risposta: 'No protections, no pension, no proof.' },
      { domanda: 'What do those who give it risk?', risposta: 'Penalties from 1,500 € to 9,000 € per worker, in some cases criminal.' },
    ],
    professionista: ['If you happen to work or give undeclared work.'],
  },
  'accertamento-e-cartella': {
    dueRighe:
      'An audit is a path with steps and precise deadlines. From the first letter to the collection notice: each step has a term and a right of defence.',
    paroleSemplici: [
      'Step 1: the check. The Agency starts a check. You receive a communication with the data that do not add up. You have 30 days to reply.',
      'Step 2: the audit notice. If the check confirms the irregularity, the Agency issues the notice with tax, penalties, interest. You have 60 days to challenge it.',
      'Step 3: the collection notice. If you do not pay and do not challenge, the Agency assigns collection. The notice arrives with the total amount. You have 60 days to pay or oppose.',
      'Step 4: forced collection. If you do not pay, the Agency can start seizure, mortgage, garnishment. These are the last steps, avoidable if you act earlier.',
    ],
    glossario: [
      { termine: 'Audit notice', spiegazione: 'Document with which the Agency communicates the irregularity and the tax due.' },
      { termine: 'Collection notice', spiegazione: 'Document with which the Agency asks for payment.' },
      { termine: 'Forced collection', spiegazione: 'Procedures of forced recovery (seizure, mortgage, garnishment).' },
    ],
    passi: [
      { titolo: 'Step 1: the check', testo: 'Agency check, communication, 30 days to reply.' },
      { titolo: 'Step 2: the audit notice', testo: 'Irregularity confirmed, tax + penalties + interest, 60 days to challenge.' },
      { titolo: 'Step 3: the collection notice', testo: 'Collection, total amount, 60 days to pay or oppose.' },
      { titolo: 'Step 4: forced collection', testo: 'Seizure, mortgage, garnishment. Avoidable if you act earlier.' },
    ],
    controlli: [
      'You know the 4 phases: check, notice, collection notice, collection.',
      'You know the deadlines (30 days, 60 days, 60 days).',
      'You know keeping documents is essential.',
    ],
    quantoCiVuole: ['Reading this guide: 3 minutes.'],
    quandoNo: ['If you look for instructions to evade: you will not find them here.'],
    seSbagli: [
      { titolo: 'You ignore the first letter', testo: 'The first communication is the chance to clarify. Not replying makes it seem you are wrong.' },
    ],
    faq: [
      { domanda: 'What is the audit notice?', risposta: 'The document with which the Agency communicates the irregularity and the tax due.' },
      { domanda: 'What is the collection notice?', risposta: 'The document with which the Agency asks for payment. 60-day deadline.' },
      { domanda: 'What happens if I do not pay?', risposta: 'Forced collection: seizure, mortgage, garnishment.' },
    ],
    professionista: ['If you have received a communication from the Agency.'],
  },
  'condoni-e-rottamazioni': {
    dueRighe: 'An amnesty does not cancel the debt: it makes it payable in instalments without penalties and interest. The rules change with every budget law.',
    paroleSemplici: [
      'A settlement (definizione agevolata) lets you pay tax debts by paying only the capital and notification costs, without penalties, interest and fees.',
      'The quinquies plan (L. 199/2025) covers debts from 2000 to 2023. Apply by 30 April 2026, pay in one sum by 31 July 2026 or in up to 54 two-monthly instalments over 9 years, with 3% interest from 1 August 2026.',
      'The quater plan (L. 197/2022) covers debts from 2000 to 30 June 2022, with up to 18 instalments and 2% interest from 1 November 2023.',
      'If you miss one payment (or two, even non-consecutive, or the last), you lose the benefit: payments already made count as a down payment, limitation periods restart and enforcement resumes.',
      'Saldo e stralcio (for people with income up to 20,000 euro) was from 2018 and is now archived. Debts that lapsed under it re-enter the quinquies plan.',
    ],
    glossario: [
      { termine: 'Settlement', spiegazione: 'A plan that lets you pay tax debts without penalties and interest.' },
      { termine: 'Capital', spiegazione: 'The main amount of the debt, without penalties and interest.' },
      { termine: 'Fee', spiegazione: 'The commission of the collection agent.' },
      { termine: 'Forfeiture', spiegazione: 'Losing the benefit for missed payment.' },
    ],
    passi: [
      { titolo: 'Understand the settlement', testo: 'You pay only capital and costs, without penalties and interest.' },
      { titolo: 'Know the quinquies plan', testo: 'Debts 2000-2023, apply by 30 April 2026, up to 54 instalments.' },
      { titolo: 'Know the quater plan', testo: 'Debts 2000-30 June 2022, up to 18 instalments.' },
      { titolo: 'Know what you lose', testo: 'Missing two instalments loses the benefit.' },
    ],
    controlli: [
      'You know the settlement pays only capital and costs.',
      'You know the 2026 quinquies deadlines.',
      'You know what you lose if you miss two instalments.',
    ],
    quantoCiVuole: ['Reading this guide: 3 minutes.'],
    quandoNo: [
      'If you are looking for ways not to pay: you will not find them here.',
      'If you have a complex personal case: talk to a professional.',
    ],
    seSbagli: [
      { titolo: 'Confusing quater and quinquies', testo: 'Re-read the guide and check which applies to your debt.' },
      { titolo: 'Thinking the amnesty cancels the debt', testo: 'Remember: the capital stays due.' },
    ],
    faq: [
      { domanda: 'Does the amnesty cancel the debt?', risposta: 'No. It makes the debt payable in instalments, without penalties and interest. The capital stays due.' },
      { domanda: 'What is the quinquies deadline?', risposta: 'Apply by 30 April 2026; pay in one sum by 31 July 2026 or in instalments until 2035.' },
      { domanda: 'What happens if I miss a payment?', risposta: 'If you miss two instalments (even non-consecutive) or the last, you lose the benefit and enforcement resumes.' },
      { domanda: 'Does saldo e stralcio still exist?', risposta: 'No. It was from 2018 and is archived. Debts that lapsed under it re-enter the quinquies plan.' },
    ],
    professionista: ['If you have received a communication from the Agency.', 'If you need to regularise a past position.'],
  },
  'iva-e-scontrino': {
    dueRighe: 'VAT is a consumption tax that the shopkeeper collects and pays. The electronic receipt makes collection traceable.',
    paroleSemplici: [
      'The standard rate is 22%. The reduced rates are 10% (gas, domestic electricity, medicines), 5% (some foods) and 4% (bread, pasta, fruit, vegetables).',
      'The shopkeeper charges VAT to the customer, pays it to the state and deducts the VAT paid to suppliers. The difference is the VAT debt.',
      'Since 2021 the paper receipt has been replaced by the commercial document, issued with an electronic cash register. Takings are stored and sent to the tax office every day.',
      'If you pay by card and show your lottery code, you take part in weekly, monthly and annual draws (up to 5 million euro).',
      'The 2026 penalties: omitted VAT return 120% (75% if late), unfaithful return 70%, missing invoice 90% with a 500 euro minimum.',
      'In a carousel, fake companies are created that issue false invoices for non-existent VAT. The tax police uncovered cases worth hundreds of millions of euro in 2026.',
    ],
    glossario: [
      { termine: 'VAT', spiegazione: 'Value added tax, a consumption tax.' },
      { termine: 'Electronic cash register', spiegazione: 'A device that issues the electronic receipt and sends data to the tax office.' },
      { termine: 'Reverse charge', spiegazione: 'A mechanism where VAT is paid by the customer, not the supplier.' },
      { termine: 'Carousel', spiegazione: 'VAT fraud with fake companies issuing false invoices.' },
    ],
    passi: [
      { titolo: 'Know the rates', testo: 'Standard 22%, reduced 10%, 5%, 4%.' },
      { titolo: 'Understand the mechanism', testo: 'The shopkeeper collects, pays and deducts.' },
      { titolo: 'Know the electronic receipt', testo: 'Commercial document with electronic cash register.' },
      { titolo: 'Understand the lottery', testo: 'Lottery code and card payment.' },
      { titolo: 'Know the penalties', testo: 'Omitted return 120%, unfaithful 70%, missing invoice 90%.' },
    ],
    controlli: [
      'You know the four VAT rates.',
      'You know how the electronic receipt works.',
      'You know the main 2026 penalties.',
    ],
    quantoCiVuole: ['Reading this guide: 3 minutes.'],
    quandoNo: [
      'If you are looking for ways to evade VAT: you will not find them here.',
      'If you have a complex personal case: talk to a professional.',
    ],
    seSbagli: [
      { titolo: 'Thinking VAT is a cost for the shopkeeper', testo: 'Remember: VAT is borne by the final consumer.' },
      { titolo: 'Thinking the lottery is automatic', testo: 'You must show the lottery code and pay by card.' },
    ],
    faq: [
      { domanda: 'What is VAT?', risposta: 'A consumption tax that the shopkeeper collects from the customer and pays to the state.' },
      { domanda: 'What are the VAT rates in Italy?', risposta: 'Standard 22%, reduced 10%, 5% and 4%.' },
      { domanda: 'How does the receipt lottery work?', risposta: 'You pay by card, show your lottery code and take part in draws up to 5 million euro.' },
      { domanda: 'What happens if I do not issue a receipt?', risposta: 'A penalty of 70% of the tax, minimum 300 euro.' },
    ],
    professionista: ['If you run a business and need to manage VAT.', 'If you have received a notice from the Agency.'],
  },
};
