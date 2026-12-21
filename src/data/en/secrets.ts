import type { Articolo } from '../tipi';

const consultato = 'December 19, 2026';

export const secrets: Articolo[] = [
  {
    slug: 'evasione-fiscale-come-funziona',
    sezione: 'secrets',
    titolo: 'Tax evasion: what it is and how it works',
    descrizione:
      'What tax evasion means, the common mechanisms (fake invoices, undeclared cash, undeclared work, shell companies) and how it differs from legal saving.',
    sommario:
      'Evasion means hiding from the tax office income or transactions you should declare. The methods are few and repeat: fake invoices, undeclared cash, undeclared work, shell companies.',
    minuti: 3,
    verificato: 'December 19, 2026',
    aCosaServe: [
      'It helps you understand what evasion is and why it is not the same as legal tax saving.',
      'It also helps you recognise the most common mechanisms when you meet them in real life.',
    ],
    passi: [
      {
        titolo: 'Understand what evasion is',
        testo:
          'Evasion is not declaring income or transactions that the law obliges you to declare. It is not a calculation error: it is a choice to hide. The tax office does not know what you do not tell it, until it cross-checks the data.',
      },
      {
        titolo: 'Recognise the four main mechanisms',
        testo:
          'Fake or inflated invoices, cash received and not declared, undeclared work, shell companies (empty boxes that issue invoices without doing anything). These are the four schemes that repeat in checks.',
      },
      {
        titolo: 'Distinguish evasion from legal saving',
        testo:
          'Legal saving means using deductions, allowances, benefits and tax regimes provided by law. Evasion means hiding. The line is clear: either you use the rules, or you get around them.',
      },
    ],
    errori: [
      {
        titolo: 'Confusing evasion with avoidance',
        testo:
          'Avoidance uses legal schemes but against the spirit of the law (e.g. moving residence to a tax haven only to pay less). Evasion is illegal. The penalties are different.',
      },
      {
        titolo: 'Thinking small amounts do not count',
        testo:
          'Even small omissions become large if they repeat for years. The tax office cross-checks data over time, not in a single year.',
      },
      {
        titolo: 'Believing cash is invisible',
        testo:
          'Tracked payments and bank data allow reconstruction of movements. Cash reduces traceability, it does not remove it.',
      },
    ],
    controllo: [
      'You understand the difference between evasion, avoidance and legal saving.',
      'You can name the four main mechanisms.',
      'You know the tax office cross-checks data over time.',
    ],
    link: [
      {
        href: '/en/secrets/evasione-elusione-risparmio-legale/',
        testo: 'Evasion, avoidance, legal saving: three different things',
        perche: 'To fix the difference with an example for each.',
      },
      {
        href: '/en/secrets/come-ti-beccano/',
        testo: 'How they catch you: redditometro, spesometro, ISA',
        perche: 'To understand how the tax office discovers evasion.',
      },
      {
        href: '/en/trucchi/',
        testo: 'Tips: little-known rules and rights',
        perche: 'For legal saving, not for getting around.',
      },
    ],
    fonti: [
      {
        nome: 'Agenzia delle Entrate (Italian tax agency) — Tax evasion: what it is and how it is fought',
        url: 'https://www.agenziaentrate.gov.it/portale/web/guest/evasione-fiscale',
        consultato,
      },
      {
        nome: 'Guardia di Finanza (Italian finance police) — Fight against tax evasion',
        url: 'https://www.gdf.gov.it/chi-siamo/compiti/lotta-all-evasione-fiscale',
        consultato,
      },
    ],
  },
  {
    slug: 'come-ti-beccano',
    sezione: 'secrets',
    titolo: 'How they catch you: redditometro and ISA',
    descrizione:
      'The tools with which the tax office discovers evasion: redditometro, spesometro, ISA, data cross-checks, tracked payments. What they look at and how they work.',
    sommario:
      'The tax office does not watch you directly: it cross-checks data. Redditometro, spesometro, ISA and tracked payments are the tools with which it compares what you declare with what you spend.',
    minuti: 3,
    verificato: 'December 19, 2026',
    aCosaServe: [
      'It helps you understand which data the tax office cross-checks and how.',
      'It also helps you not panic: the check is based on data, not on suspicion.',
    ],
    passi: [
      {
        titolo: 'Understand data cross-checks',
        testo:
          'The tax office collects data from banks, employers, clients, suppliers, notaries, Public Administrations. It cross-checks everything with your declaration. If the numbers do not add up, a check starts.',
      },
      {
        titolo: 'Know the redditometro',
        testo:
          'The redditometro compares declared income with expenses (home, car, travel). If you spend much more than you declare, the tax office presumes you have undeclared income.',
      },
      {
        titolo: 'Know ISA and spesometro',
        testo:
          'ISA (Indici Sintetici di Affidabilità) assess the coherence of declared revenue with revenue expected for your sector. The spesometro (now replaced by electronic invoicing) recorded transactions between private parties.',
      },
      {
        titolo: 'Understand the role of tracked payments',
        testo:
          'Card payments, bank transfers and POS leave traces. The cash limit (2,000 € from 2023) exists precisely to make operations above the threshold traceable.',
      },
    ],
    errori: [
      {
        titolo: 'Thinking the tax office sees nothing',
        testo:
          'The data is already cross-checked. Electronic invoicing, POS and bank transfers make almost everything visible.',
      },
      {
        titolo: 'Confusing a check with an accusation',
        testo:
          'A check is a verification, not a conviction. The taxpayer can defend with documents and explanations.',
      },
      {
        titolo: 'Ignoring the letters',
        testo:
          'Tax office letters have precise deadlines. Not replying makes the situation worse.',
      },
    ],
    controllo: [
      'You know the tax office cross-checks data from banks, employers, notaries and the PA (Public Administration).',
      'You know redditometro, ISA and spesometro.',
      'You know tracked payments leave traces.',
    ],
    link: [
      {
        href: '/en/secrets/evasione-fiscale-come-funziona/',
        testo: 'Tax evasion: what it is and how it works',
        perche: 'To understand what they try to discover.',
      },
      {
        href: '/en/secrets/cosa-rischi/',
        testo: 'What you risk: penalties, interest, collection notice',
        perche: 'To know what happens if the check finds something.',
      },
      {
        href: '/en/trucchi/',
        testo: 'Tips: rules and rights',
        perche: 'For legal saving.',
      },
    ],
    fonti: [
      {
        nome: 'Agenzia delle Entrate (Italian tax agency) — Checks and audits',
        url: 'https://www.agenziaentrate.gov.it/portale/web/guest/controlli-e-verifiche',
        consultato,
      },
      {
        nome: 'Agenzia delle Entrate (Italian tax agency) — ISA (Indici Sintetici di Affidabilità)',
        url: 'https://www.agenziaentrate.gov.it/portale/web/guest/isa',
        consultato,
      },
    ],
  },
  {
    slug: 'cosa-rischi',
    sezione: 'secrets',
    titolo: 'What you risk: penalties and collection',
    descrizione:
      'The consequences of evasion: penalties (90%-180%), interest, collection notice (cartella esattoriale) and criminal cases. With numerical examples.',
    sommario:
      'Evasion costs dearly: penalties from 90% to 180% of the evaded tax, plus interest and costs. In some cases it also becomes criminal. Everything ends in a collection notice.',
    minuti: 3,
    verificato: 'December 19, 2026',
    aCosaServe: [
      'It helps you understand the real cost of evasion, in euros.',
      'It also helps you distinguish an administrative penalty from a criminal offence.',
    ],
    passi: [
      {
        titolo: 'Understand the administrative penalty',
        testo:
          'For omitted declaration the penalty ranges from 120% to 240% of the tax due, with a minimum of 250 €. For unfaithful declaration (false declaration) the penalty ranges from 90% to 180% of the evaded tax. These are the numbers in the law.',
      },
      {
        titolo: 'Add interest and costs',
        testo:
          'Legal interest is calculated on the evaded sum from the day the tax should have been paid. Notification costs and, if the Agency acts, collection costs are added.',
      },
      {
        titolo: 'Understand when it becomes criminal',
        testo:
          'Criminal offences apply for tax crimes: fraudulent declaration (false invoicing), omitted declaration above thresholds, concealment of documents. Penalties range from fines to prison.',
      },
      {
        titolo: 'Understand the collection notice',
        testo:
          'The collection notice (cartella esattoriale) is the document with which the Agency asks for payment. It contains tax, penalties, interest. It has precise deadlines: 60 days to pay or challenge it.',
      },
    ],
    errori: [
      {
        titolo: 'Thinking the penalty is fixed',
        testo:
          'Penalties have a range (90%-180%, 120%-240%). The Agency decides based on severity and cooperation.',
      },
      {
        titolo: 'Ignoring interest',
        testo:
          'Interest accumulates over time. The longer you wait, the more you pay.',
      },
      {
        titolo: 'Confusing the collection notice with the audit',
        testo:
          'The audit is the check. The collection notice is the payment request. They are two different steps.',
      },
    ],
    controllo: [
      'You know the penalty ranges (90%-180%, 120%-240%).',
      'You know interest accumulates.',
      'You know criminal offences apply to specific crimes.',
      'You know the collection notice has a 60-day deadline.',
    ],
    link: [
      {
        href: '/en/secrets/accertamento-e-cartella/',
        testo: 'Audit and collection notice: the path step by step',
        perche: 'To understand the path from the letter to the collection notice.',
      },
      {
        href: '/en/secrets/come-ti-beccano/',
        testo: 'How they catch you',
        perche: 'To understand how the check starts.',
      },
      {
        href: '/en/trucchi/',
        testo: 'Tips: rules and rights',
        perche: 'For legal saving.',
      },
    ],
    fonti: [
      {
        nome: 'D.Lgs. 471/1997 (Italian legislative decree) — Administrative penalties for tax violations',
        url: 'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:1997-12-18;471',
        consultato,
      },
      {
        nome: 'D.Lgs. 74/2000 (Italian legislative decree) — Tax crimes',
        url: 'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2000-03-10;74',
        consultato,
      },
    ],
  },
  {
    slug: 'evasione-elusione-risparmio-legale',
    sezione: 'secrets',
    titolo: 'Evasion, avoidance, legal saving',
    descrizione:
      'The difference between evasion (illegal), avoidance (legal but against the spirit) and legal saving (deductions, allowances). With an example for each.',
    sommario:
      'Three words, three different things. Evasion is illegal. Avoidance is legal but against the spirit of the law. Legal saving is using the rules in your favour. An example for each.',
    minuti: 3,
    verificato: 'December 19, 2026',
    aCosaServe: [
      'It helps you not confuse the three concepts.',
      'It also helps you know what you can legally do to pay less tax.',
    ],
    passi: [
      {
        titolo: 'Evasion: example',
        testo:
          'A plumber does 10 jobs at 500 € each (5,000 € total) and issues no receipt. He hides 5,000 € from the tax office. That is evasion: illegal, punishable.',
      },
      {
        titolo: 'Avoidance: example',
        testo:
          'A professional moves residence to a low-tax country while working and living in Italy. He uses a legal rule (residence) for a purpose against the spirit of the law. That is avoidance: legal but challengeable.',
      },
      {
        titolo: 'Legal saving: example',
        testo:
          'A family with two children uses the deductions for dependent children, the mortgage deduction and the first-home benefit. They pay less tax using the rules. That is legal saving.',
      },
    ],
    errori: [
      {
        titolo: 'Thinking avoidance is illegal',
        testo:
          'Avoidance is not a crime, but it can be challenged with the anti-avoidance clause. The line is thin.',
      },
      {
        titolo: 'Confusing saving with evasion',
        testo:
          'Using the deductions provided by law is not evasion. It is your right.',
      },
      {
        titolo: 'Ignoring anti-avoidance clauses',
        testo:
          'The law has clauses that block avoidance schemes. Even if legal, they can be disarmed.',
      },
    ],
    controllo: [
      'You can distinguish evasion, avoidance, legal saving.',
      'You have an example for each.',
      'You know anti-avoidance clauses exist.',
    ],
    link: [
      {
        href: '/en/secrets/evasione-fiscale-come-funziona/',
        testo: 'Tax evasion: what it is and how it works',
        perche: 'To deepen evasion.',
      },
      {
        href: '/en/trucchi/spese-detraibili-dimenticate/',
        testo: 'Deductible expenses almost everyone forgets',
        perche: 'For legal saving.',
      },
      {
        href: '/en/calcolatori/stipendio-netto/',
        testo: 'Net pay calculator',
        perche: 'To see the effect of deductions.',
      },
    ],
    fonti: [
      {
        nome: 'Agenzia delle Entrate (Italian tax agency) — Anti-avoidance',
        url: 'https://www.agenziaentrate.gov.it/portale/web/guest/anti-elusione',
        consultato,
      },
      {
        nome: 'Normattiva (Italian legislation portal) — Taxpayer statute, art. 10-bis (anti-avoidance clause)',
        url: 'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:legge:2000-07-27;212~art10bis',
        consultato,
      },
    ],
  },
  {
    slug: 'come-i-ricchi-pagano-meno-tasse',
    sezione: 'secrets',
    titolo: 'How the rich pay less tax legally',
    descrizione:
      'The legal mechanisms to pay less tax: holding companies, depreciation, capital gains, trusts, tax residence. Explained in plain words. Guida',
    sommario:
      'It is not magic: it is structure. Holding companies, depreciation, capital gains, trusts and tax residence are legal tools that those with capital use to reduce tax. We explain how they work.',
    minuti: 3,
    verificato: 'December 19, 2026',
    aCosaServe: [
      'It helps you understand why the rich pay less tax in percentage.',
      'It also helps you distinguish what is legal from what is not.',
    ],
    passi: [
      {
        titolo: 'Holding companies and firms',
        testo:
          'A holding is a company that controls other companies. It allows moving profits, using deductions and managing dividends with favourable taxation (participation exemption). It is legal and used by large firms.',
      },
      {
        titolo: 'Depreciation and capital gains',
        testo:
          'Depreciation reduces a firm’s taxable income. Capital gains (profits from selling assets) can be taxed at reduced rates or deferred. These are rules provided by law.',
      },
      {
        titolo: 'Trusts and tax residence',
        testo:
          'A trust is a legal institution that transfers ownership of assets to a trustee for beneficiaries. Tax residence determines where you pay tax: moving it to a low-tax country reduces the tax burden.',
      },
    ],
    errori: [
      {
        titolo: 'Thinking it is illegal',
        testo:
          'These tools are legal. The issue is fairness, not legality.',
      },
      {
        titolo: 'Confusing evasion with planning',
        testo:
          'Planning tax using the rules is legal. Hiding income is evasion.',
      },
      {
        titolo: 'Ignoring structure costs',
        testo:
          'Holding companies and trusts cost: accountants, notaries, compliance. They do not suit everyone.',
      },
    ],
    controllo: [
      'You know holding companies, depreciation, capital gains, trusts and residence are legal.',
      'You know they have costs and complexity.',
      'You know they are not evasion.',
    ],
    link: [
      {
        href: '/en/secrets/evasione-elusione-risparmio-legale/',
        testo: 'Evasion, avoidance, legal saving',
        perche: 'To understand the boundary.',
      },
      {
        href: '/en/trucchi/',
        testo: 'Tips: rules and rights',
        perche: 'For legal saving accessible to everyone.',
      },
      {
        href: '/en/calcolatori/stipendio-netto/',
        testo: 'Net pay calculator',
        perche: 'To see your tax burden.',
      },
    ],
    fonti: [
      {
        nome: 'Agenzia delle Entrate (Italian tax agency) — Participation exemption (Pex)',
        url: 'https://www.agenziaentrate.gov.it/portale/web/guest/participation-exemption',
        consultato,
      },
      {
        nome: 'OECD — Convention on Mutual Administrative Assistance in Tax Matters',
        url: 'https://www.oecd.org/tax/exchange-of-tax-information/convention-on-mutual-administrative-assistance-in-tax-matters.htm',
        consultato,
      },
    ],
  },
  {
    slug: 'panama-papers-paradise-papers',
    sezione: 'secrets',
    titolo: 'Panama Papers and Paradise Papers: what they were',
    descrizione:
      'What the Panama Papers (2016) and Paradise Papers (2017) were: what they discovered, who was involved, and what changed afterwards. Guida pratica',
    sommario:
      'The Panama Papers (2016) and Paradise Papers (2017) were two large document leaks. They showed how the rich and powerful used offshore companies to hide wealth and reduce tax.',
    minuti: 3,
    verificato: 'December 19, 2026',
    aCosaServe: [
      'It helps you understand what these scandals were.',
      'It also helps you understand what changed (or did not change) afterwards.',
    ],
    passi: [
      {
        titolo: 'Panama Papers (2016)',
        testo:
          '11.5 million documents from the law firm Mossack Fonseca (Panama). They showed thousands of offshore companies used by politicians, business people and VIPs to hide wealth. A global scandal.',
      },
      {
        titolo: 'Paradise Papers (2017)',
        testo:
          '13.4 million documents from the law firm Appleby (Bermuda) and others. They showed similar schemes: trusts, offshore companies, tax reduction for the richest.',
      },
      {
        titolo: 'What changed afterwards',
        testo:
          'More transparency, registers of beneficial owners, automatic exchange of information (CRS). But offshore companies still exist and are legal in many cases.',
      },
    ],
    errori: [
      {
        titolo: 'Thinking it was all illegal',
        testo:
          'Many operations were legal. The scandal was transparency, not always legality.',
      },
      {
        titolo: 'Believing it is over',
        testo:
          'Offshore companies still exist. The rules are tighter, but the system is the same.',
      },
      {
        titolo: 'Confusing with everyday evasion',
        testo:
          'These scandals concern the rich. Everyday evasion (cash, undeclared work) is a different phenomenon.',
      },
    ],
    controllo: [
      'You know what the Panama Papers and Paradise Papers were.',
      'You know what they discovered.',
      'You know what changed afterwards.',
    ],
    link: [
      {
        href: '/en/secrets/come-i-ricchi-pagano-meno-tasse/',
        testo: 'How the rich pay less tax legally',
        perche: 'For the legal mechanisms.',
      },
      {
        href: '/en/secrets/evasione-fiscale-come-funziona/',
        testo: 'Tax evasion: what it is and how it works',
        perche: 'For context.',
      },
      {
        href: '/en/trucchi/',
        testo: 'Tips: rules and rights',
        perche: 'For legal saving.',
      },
    ],
    fonti: [
      {
        nome: 'ICIJ (International Consortium of Investigative Journalists) — Panama Papers',
        url: 'https://www.icij.org/investigations/panama-papers/',
        consultato,
      },
      {
        nome: 'ICIJ (International Consortium of Investigative Journalists) — Paradise Papers',
        url: 'https://www.icij.org/investigations/paradise-papers/',
        consultato,
      },
    ],
  },
  {
    slug: 'lavoro-in-nero',
    sezione: 'secrets',
    titolo: 'Undeclared work: what you risk',
    descrizione:
      'Undeclared work: what those who do it risk (no protections, no pension) and what those who give it risk (penalties, criminal offence). With numbers and.',
    sommario:
      'Undeclared work means working without a contract and without paying contributions. Those who do it lose protections and pension. Those who give it risk heavy penalties and, in some cases, criminal charges.',
    minuti: 3,
    verificato: 'December 19, 2026',
    aCosaServe: [
      'It helps you understand the risks of undeclared work, for both sides.',
      'It also helps you know what to do if it happens to you.',
    ],
    passi: [
      {
        titolo: 'What those who work undeclared risk',
        testo:
          'No sick leave, no maternity, no unemployment benefit, no pension. If you get hurt, no reimbursement. If the employer does not pay you, you have no proof. The higher net pay hides a future with no protections.',
      },
      {
        titolo: 'What those who give undeclared work risk',
        testo:
          'Administrative penalties from 1,500 € to 9,000 € per worker (D.Lgs. 81/2008, art. 3). In some cases it becomes criminal (unlawful intermediation of labour, art. 603-bis of the criminal code). The employer also loses tax benefits.',
      },
      {
        titolo: 'Understand the difference with occasional work',
        testo:
          'Occasional work (occasional service, vouchers) is legal if registered. Undeclared work is unregistered work. The difference is registration, not the amount.',
      },
    ],
    errori: [
      {
        titolo: 'Thinking it is a private agreement',
        testo:
          'Undeclared work breaks the law. It is not a private agreement: it is an offence.',
      },
      {
        titolo: 'Ignoring protections',
        testo:
          'Those who work undeclared have no protection at all. In case of accident, illness or dismissal, they are alone.',
      },
      {
        titolo: 'Believing the employer risks nothing',
        testo:
          'The employer risks penalties, criminal charges and loss of benefits. It is not only the worker’s risk.',
      },
    ],
    controllo: [
      'You know what those who work undeclared lose (protections, pension).',
      'You know the penalties for those who give undeclared work (1,500-9,000 €).',
      'You know registered occasional work is legal.',
    ],
    link: [
      {
        href: '/en/secrets/cosa-rischi/',
        testo: 'What you risk: penalties and criminal charges',
        perche: 'For penalties in general.',
      },
      {
        href: '/en/busta-paga/estratto-conto-contributivo-inps/',
        testo: 'Social security contributions',
        perche: 'To understand what you lose without contributions.',
      },
      {
        href: '/en/trucchi/',
        testo: 'Tips: rules and rights',
        perche: 'For workers’ rights.',
      },
    ],
    fonti: [
      {
        nome: 'D.Lgs. 81/2008 (Italian legislative decree), art. 3 — Penalties for irregular work',
        url: 'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2008-04-09;81~art3',
        consultato,
      },
      {
        nome: 'Italian criminal code, art. 603-bis — Unlawful intermediation of labour',
        url: 'https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:codice.penale:1930-10-19;1398~art603bis',
        consultato,
      },
    ],
  },
  {
    slug: 'accertamento-e-cartella',
    sezione: 'secrets',
    titolo: 'Audit and collection: the path',
    descrizione:
      'The path of a tax audit: from the Agency’s letter to the collection notice (cartella esattoriale), step by step, with deadlines. With an example timeline.',
    sommario:
      'An audit is a path with steps and precise deadlines. From the first letter to the collection notice: each step has a term and a right of defence.',
    minuti: 3,
    verificato: 'December 19, 2026',
    aCosaServe: [
      'It helps you understand the path of an audit.',
      'It also helps you not panic and respect the deadlines.',
    ],
    passi: [
      {
        titolo: 'Step 1: the check',
        testo:
          'The Agency starts a check (formal, substantive or on specific sectors). You receive a communication with the data that do not add up. You have 30 days to reply with documents or explanations.',
      },
      {
        titolo: 'Step 2: the audit notice',
        testo:
          'If the check confirms the irregularity, the Agency issues the audit notice with the tax due, penalties and interest. You have 60 days to challenge it.',
      },
      {
        titolo: 'Step 3: the collection notice',
        testo:
          'If you do not pay and do not challenge, the Agency assigns collection. The collection notice (cartella esattoriale) arrives with the total amount. You have 60 days to pay or oppose.',
      },
      {
        titolo: 'Step 4: forced collection',
        testo:
          'If you do not pay, the Agency can start forced collection procedures (administrative seizure, mortgage, garnishment). These are the last steps, avoidable if you act earlier.',
      },
    ],
    errori: [
      {
        titolo: 'Ignoring the first letter',
        testo:
          'The first communication is the chance to clarify. Not replying makes it seem you are wrong.',
      },
      {
        titolo: 'Waiting for the collection notice',
        testo:
          'Acting at the audit notice is easier than opposing the collection notice. Deadlines get shorter.',
      },
      {
        titolo: 'Not keeping documents',
        testo:
          'Without documents you cannot defend yourself. Keep everything for at least 5 years (10 for crimes).',
      },
    ],
    controllo: [
      'You know the 4 phases: check, notice, collection notice, collection.',
      'You know the deadlines (30 days, 60 days, 60 days).',
      'You know keeping documents is essential.',
    ],
    link: [
      {
        href: '/en/secrets/cosa-rischi/',
        testo: 'What you risk: penalties and criminal charges',
        perche: 'For penalties and interest.',
      },
      {
        href: '/en/secrets/come-ti-beccano/',
        testo: 'How they catch you',
        perche: 'To understand how the check starts.',
      },
      {
        href: '/en/trucchi/',
        testo: 'Tips: rules and rights',
        perche: 'For legal saving.',
      },
    ],
    fonti: [
      {
        nome: 'Agenzia delle Entrate (Italian tax agency) — Audit',
        url: 'https://www.agenziaentrate.gov.it/portale/web/guest/accertamento',
        consultato,
      },
      {
        nome: 'Agenzia delle Entrate (Italian tax agency) — Collection',
        url: 'https://www.agenziaentrate.gov.it/portale/web/guest/riscossione',
        consultato,
      },
    ],
  },
  {
    slug: 'condoni-e-rottamazioni',
    sezione: 'secrets',
    titolo: 'Tax amnesty and debt settlement: how it works',
    descrizione: 'Instalment plans for Italian tax debts: what you pay, 2026 deadlines and what you lose if you miss a payment. Official sources.',
    sommario: 'An amnesty does not cancel the debt: it makes it payable in instalments without penalties and interest. The rules change with every budget law.',
    minuti: 3,
    verificato: consultato,
    aCosaServe: [
      'Understand what a settlement plan is and what it includes.',
      'Know the 2026 deadlines and what happens if you miss a payment.',
    ],
    passi: [
      { titolo: 'Understand what a settlement is', testo: 'A settlement (definizione agevolata) lets you pay tax debts by paying only the capital and notification costs, without penalties, interest and fees.' },
      { titolo: 'Know the quinquies plan', testo: 'The 2026 Budget Law (L. 199/2025) opened the quinquies plan for debts from 2000 to 2023. Apply by 30 April 2026, pay in one sum by 31 July 2026 or in up to 54 two-monthly instalments over 9 years, with 3% interest from 1 August 2026.' },
      { titolo: 'Know the quater plan', testo: 'The quater plan (L. 197/2022) covers debts from 2000 to 30 June 2022, with up to 18 instalments and 2% interest from 1 November 2023. Last instalment on 30 November 2027.' },
      { titolo: 'Know what you lose if you miss a payment', testo: 'If you miss one payment (or two, even non-consecutive, or the last), you lose the benefit: payments already made count as a down payment, limitation periods restart and enforcement resumes.' },
      { titolo: 'Know that saldo e stralcio no longer exists', testo: 'Saldo e stralcio (for people with income up to 20,000 euro) was from 2018 and is now archived. Debts that lapsed under it re-enter the quinquies plan.' },
    ],
    errori: [
      { titolo: 'Thinking the amnesty cancels the debt', testo: 'The amnesty does not cancel: it makes payable. The capital stays due.' },
      { titolo: 'Confusing quater and quinquies', testo: 'They cover different periods and have different instalments and interest. Check which applies to your debt.' },
      { titolo: 'Skipping a payment relying on the grace period', testo: 'The 5-day grace period applies only to the single payment and to the last instalment of the quinquies plan, not to all.' },
    ],
    controllo: [
      'You know the settlement pays only capital and costs.',
      'You know the 2026 quinquies deadlines.',
      'You know what you lose if you miss two instalments.',
    ],
    link: [
      { href: '/en/secrets/accertamento-e-cartella/', testo: 'How assessment works', perche: 'For the path from the letter to the collection notice.' },
      { href: '/en/secrets/evasione-fiscale-come-funziona/', testo: 'Tax evasion: what it is', perche: 'To understand the difference between evasion and regularisation.' },
      { href: '/en/trucchi/', testo: 'Tips: rules and rights', perche: 'For legal saving.' },
    ],
    fonti: [
      { nome: 'Agenzia delle Entrate-Riscossione — Rottamazione quinquies', url: 'https://www.agenziaentrateriscossione.gov.it/it/Per-saperne-di-piu/definizione-agevolata-rottamazione-quinquies/ambito-applicativo/', consultato },
      { nome: 'Agenzia delle Entrate-Riscossione — Budget Law 2026', url: 'https://www.agenziaentrateriscossione.gov.it/it/Per-saperne-di-piu/ultimi-provvedimenti-normativi-riscossione/legge-di-bilancio-2026', consultato },
      { nome: 'Agenzia delle Entrate — FAQ rottamazione quinquies', url: 'https://www.agenziaentrate.gov.it/portale/documents/d/guest/faq_rottamazione_quinquies', consultato },
    ],
  },
  {
    slug: 'iva-e-scontrino',
    sezione: 'secrets',
    titolo: 'VAT and receipts: how they really work',
    descrizione: 'VAT rates 4/5/10/22%, electronic receipts, receipt lottery, 2026 penalties and carousel fraud. With official sources.',
    sommario: 'VAT is a consumption tax that the shopkeeper collects and pays. The electronic receipt makes collection traceable.',
    minuti: 3,
    verificato: consultato,
    aCosaServe: [
      'Understand how VAT is calculated and what the rates are.',
      'Know how electronic receipts and the lottery work.',
      'Know the 2026 penalties for violations.',
    ],
    passi: [
      { titolo: 'Know the rates', testo: 'The standard rate is 22%. The reduced rates are 10% (gas, domestic electricity, medicines), 5% (some foods) and 4% (bread, pasta, fruit, vegetables). Rates did not change in 2026.' },
      { titolo: 'Understand how VAT works', testo: 'The shopkeeper charges VAT to the customer, pays it to the state and deducts the VAT paid to suppliers. The difference is the VAT debt. If selling to another EU operator, the operation is reverse charge.' },
      { titolo: 'Know the electronic receipt', testo: 'Since 2021 the paper receipt has been replaced by the commercial document, issued with an electronic cash register. Takings are stored and sent to the tax office every day.' },
      { titolo: 'Understand the receipt lottery', testo: 'If you pay by card and show your lottery code, you take part in weekly, monthly and annual draws (up to 5 million euro). You need at least 1 euro of spending and full electronic payment.' },
      { titolo: 'Know the 2026 penalties', testo: 'Omitted VAT return: 120% of the tax (75% if late but before checks). Unfaithful return: 70%. Missing invoice: 90% of unpaid VAT, minimum 500 euro. Missing storage of takings: 70% of the tax, minimum 300 euro.' },
      { titolo: 'Understand carousel fraud', testo: 'In a carousel, fake companies are created that issue false invoices for non-existent VAT, then disappear. The tax police uncovered cases worth hundreds of millions of euro in 2026.' },
    ],
    errori: [
      { titolo: 'Thinking VAT is a cost for the shopkeeper', testo: 'VAT is borne by the final consumer. The shopkeeper collects it and pays it.' },
      { titolo: 'Confusing receipt and invoice', testo: 'The receipt is for the final consumer; the invoice is for B2B operations and must be recorded.' },
      { titolo: 'Thinking the lottery is automatic', testo: 'You must show the lottery code and pay by card. Without the code, no ticket.' },
    ],
    controllo: [
      'You know the four VAT rates.',
      'You know how the electronic receipt works.',
      'You know the main 2026 penalties.',
    ],
    link: [
      { href: '/en/secrets/evasione-fiscale-come-funziona/', testo: 'Tax evasion: what it is', perche: 'For the difference between evasion and legal saving.' },
      { href: '/en/secrets/come-ti-beccano/', testo: 'How they catch you', perche: 'For the tax office control tools.' },
      { href: '/en/trucchi/', testo: 'Tips: rules and rights', perche: 'For legal saving.' },
    ],
    fonti: [
      { nome: 'Agenzia delle Entrate — VAT rates', url: 'https://www.agenziaentrate.gov.it/portale/it/iva-regole-generali-aliquote-esenzioni-pagamento/norme-generali-e-aliquote', consultato },
      { nome: 'Agenzia delle Entrate — Electronic receipts', url: 'https://www.agenziaentrate.gov.it/portale/i-corrispettivi-elettronici', consultato },
      { nome: 'Agenzia delle Entrate — Receipt lottery', url: 'https://www.agenziaentrate.gov.it/portale/come-funziona', consultato },
      { nome: 'MEF — Evasion report 2026', url: 'https://www.mef.gov.it/export/sites/MEF/inevidenza/2026/article_00390/Relazione-evasione-fiscale-e-contributiva-2026_09_30.pdf', consultato },
    ],
  },
];
