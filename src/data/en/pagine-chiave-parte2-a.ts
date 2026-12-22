import type { PaginaChiave } from '../tipi';

// Voci della parte 2 delle pagine chiave, divise per dimensione del file.
export const pagineChiaveParte2A: Record<string, PaginaChiave> = {
  'cambiare-fornitore': {
    inBreve: {
      lead:
        'Changing electricity or gas supplier is free and does not touch the meter. Only the company that sends your bill changes.',
      punti: [
        'The POD (electricity meter code) or the PDR (gas meter code) stay the same.',
        'The switch starts on the effective date written in the contract.',
        'The old supplier sends a closing bill for the gas or power used up to the switch.',
      ],
    },
    aChiServe: [
      'People who want to pay less or change the terms of their contract.',
      'People who found a better offer and want to know what happens next.',
    ],
    aChiNo: [
      'People who think a technician must come to the home: the meter stays the same.',
      'People with unpaid bills to the old supplier: those bills are still due.',
    ],
    esempio: {
      titolo: 'Example: from €90 to €80 on a bill',
      righe: [
        'Bill with the old supplier: €90.',
        'Offer from the new supplier: €80 for the same consumption.',
        'The POD (electricity meter code) stays the same and the power is not cut off.',
      ],
      totale: 'Saving: €10 per bill.',
      nota: 'Teaching example. Compare the yearly cost with your real consumption.',
    },
    dati: {
      titolo: 'What changes and what does not',
      colonne: ['Item', 'What happens', 'Cost'],
      righe: [
        ['Meter', 'It stays the same, with the same POD or PDR', 'Zero'],
        ['Supplier switch', 'The new supplier handles the switch', 'Free'],
        ['Switch reading', 'The network operator takes it', 'Zero'],
        ['Closing bill', 'Covers consumption up to the switch date', 'You pay for the energy used'],
        ['Instalments or unpaid bills', 'Still due to the old supplier', 'To check'],
      ],
      nota: 'The POD identifies the electricity meter, the PDR the gas meter. They do not change with the supplier.',
      fonte: {
        nome: 'ARERA (Italian energy regulator) — The Gradual Protection Service and the move to the free market',
        url: 'https://www.arera.it/consumatori/il-servizio-a-tutele-graduali',
        verificato: 'December 10, 2026',
      },
    },
    faq: [
      {
        domanda: 'How do I change electricity or gas supplier?',
        risposta:
          'Pick the offer, sign the contract and get your POD (electricity meter code) or PDR (gas meter code), tax code and supply address ready. The switch starts on the effective date written in the contract.',
      },
      {
        domanda: 'How much does it cost to change supplier?',
        risposta:
          'Switching to another supplier is free and needs no technician at home. Still check the contract for conditions, for example fixed-price offers with a set term.',
      },
      {
        domanda: 'How long does it take to change supplier?',
        risposta:
          'It depends on the effective date in the contract. Until that day you pay the old supplier, then the supply starts with the new one.',
      },
      {
        domanda: 'Does changing supplier cut off electricity or gas?',
        risposta:
          'No. The meter stays the same and the supply continues. The switch only changes the contract and the company that sends your bill.',
      },
      {
        domanda: 'What should I check on the closing bill?',
        risposta:
          'Check that consumption runs up to the switch date. Then check that the first bill from the new supplier starts on the same day.',
      },
    ],
    strumento: {
      href: '/en/calcolatori/confronto-offerte/',
      nome: 'Compare electricity and gas offers',
      perche: 'Compare two offers on the yearly cost, not only on the first-month discount.',
    },
  },

  'mercato-libero-e-tutelato': {
    inBreve: {
      lead:
        'The protected market is no longer the rule. Most households are now in the free market, except some vulnerable customers who stay on a regulated service.',
      punti: [
        'In the free market the supplier sets the price in the offer you sign.',
        'Customers who are not vulnerable and have not chosen are in the Gradual Protection Service, which ARERA says ends on 1 April 2027.',
        'Protection remains for vulnerable customers: for example people over 75, social bonus recipients or people with severe disabilities.',
      ],
    },
    aChiServe: [
      'People who do not know whether they are still on the protected service or already in the free market.',
      'People who must pick an offer before the temporary service ends.',
    ],
    aChiNo: [
      'People looking for one price that applies to everyone: it depends on the contract and on use.',
      'Vulnerable customers who only want to know how to stay on the regulated service: this page gives the general picture.',
    ],
    esempio: {
      titolo: 'Example: you never chose an offer',
      righe: [
        'You are in the Gradual Protection Service, a temporary service.',
        'For customers who are not vulnerable, this service ends on 1 April 2027 according to ARERA.',
        'From that day you need an offer on the free market.',
      ],
      totale: 'If you do nothing, the switch is automatic: read your supplier’s letter.',
      nota: 'Teaching example. Dates can change: check the ARERA page.',
    },
    dati: {
      titolo: 'The three systems at a glance',
      colonne: ['System', 'Who is in it', 'Who sets the price'],
      righe: [
        ['Free market', 'People who chose an offer', 'The supplier, under the contract'],
        ['Gradual protection', 'Non-vulnerable customers without an offer', 'ARERA, with auctions and set conditions'],
        ['Protection for vulnerable customers', 'Vulnerable customers', 'ARERA'],
      ],
      nota: 'The Gradual Protection Service for customers who are not vulnerable ends on 1 April 2027 according to ARERA.',
      fonte: {
        nome: 'ARERA (Italian energy regulator) — Vulnerable customers and the Gradual Protection Service',
        url: 'https://www.arera.it/consumatori/clienti-vulnerabili-e-servizio-tutele-graduali-1',
        verificato: 'December 10, 2026',
      },
    },
    faq: [
      {
        domanda: 'What is the difference between the free market and the protected market?',
        risposta:
          'In the free market the supplier sets the price in the offer you sign. Under protection ARERA, the energy authority, sets the price. Today protection remains only for some vulnerable customers.',
      },
      {
        domanda: 'Does the protected market still exist?',
        risposta:
          'Yes, but only for vulnerable customers. For everyone else it has ended, and those who did not choose moved to a temporary service, the Gradual Protection Service.',
      },
      {
        domanda: 'Who is a vulnerable customer for electricity and gas?',
        risposta:
          'For example people over 75, social bonus recipients, people with severe disabilities under Law 104/1992, or people living in a residential facility. The exact rules are on the ARERA page.',
      },
      {
        domanda: 'What happens on 1 April 2027?',
        risposta:
          'According to ARERA, the Gradual Protection Service for customers who are not vulnerable ends then. From that day you need an offer on the free market. Read your supplier’s letter.',
      },
      {
        domanda: 'How do I know which system I am in?',
        risposta:
          'Look at your bill: find the offer name and the price conditions. If ARERA sets the conditions, you are on a regulated service. If the supplier sets them, you are in the free market.',
      },
    ],
    strumento: {
      href: '/en/calcolatori/confronto-offerte/',
      nome: 'Compare electricity and gas offers',
      perche: 'Compare free-market offers using your yearly consumption.',
    },
  },

  'bolletta-stimata-o-effettiva': {
    inBreve: {
      lead:
        'When the meter reading is missing, the supplier estimates your use. An adjustment corrects the bill when the real reading arrives.',
      punti: [
        'On the bill look for the word “actual”, “self-reported” or “estimated”.',
        'With an estimate you pay a guess: you can send your own reading.',
        'If the estimate was too high, the adjustment gives the difference back.',
      ],
    },
    aChiServe: [
      'People who received a bill marked “estimated”.',
      'People who want to know why two bills close together are so different.',
    ],
    aChiNo: [
      'People who read the meter and sent the numbers: the reading is already self-reported.',
      'People looking for an automatic refund: the adjustment comes with the real reading.',
    ],
    esempio: {
      titolo: 'Example: estimate of 300 kWh, real use of 220 kWh',
      righe: [
        'Supplier estimate: 300 kWh (kilowatt hours).',
        'Real meter reading: 220 kWh.',
        'Difference: 80 kWh, about €13 too much with VAT (IVA, value added tax).',
      ],
      totale: 'The adjustment gives the difference back on the next bill.',
      nota: 'Teaching example. The exact amount depends on your price per kWh.',
    },
    dati: {
      titolo: 'The three possible readings',
      colonne: ['Type of reading', 'What it means', 'What to do'],
      righe: [
        ['Actual', 'The network operator read the meter', 'Nothing, it is the real figure'],
        ['Self-reported', 'You sent the meter numbers', 'Keep the confirmation of sending'],
        ['Estimated', 'Use was guessed from past months', 'Send your own reading as soon as you can'],
      ],
      nota: 'The starting and ending readings must match the previous bill.',
      fonte: {
        nome: 'ARERA (Italian energy regulator) — Consumer guide, readings and adjustments',
        url: 'https://www.arera.it/atlante-per-il-consumatore/elettricita/la-bolletta',
        verificato: 'December 10, 2026',
      },
    },
    faq: [
      {
        domanda: 'What is the difference between an estimated and an actual bill?',
        risposta:
          'Actual means the meter was read. Estimated means your use was worked out from past months, with no reading. Self-reported means you sent the numbers.',
      },
      {
        domanda: 'What should I do if my bill is estimated?',
        risposta:
          'Read the meter and send the numbers to your supplier as a self-reading, using the channel shown on the bill. Keep the confirmation of sending.',
      },
      {
        domanda: 'What is an adjustment on a bill?',
        risposta:
          'It is the difference between the estimates you paid before and your real use. If you paid too much it goes in your favour; if you paid too little you pay it now.',
      },
      {
        domanda: 'Is an estimate a mistake by the supplier?',
        risposta:
          'Not always. Estimates are used when the reading does not arrive in time or the meter cannot be reached. It becomes a problem if it is not corrected with the real reading.',
      },
      {
        domanda: 'Why is the adjustment so high?',
        risposta:
          'Because estimates add up. The more months pass without a real reading, the bigger the gap to recover. That is why you should send your own reading as soon as you can.',
      },
    ],
    strumento: {
      href: '/en/calcolatori/bolletta/',
      nome: 'Bill calculator',
      perche: 'Run the numbers again with your kWh (kilowatt hours) and offer price.',
    },
  },

  'disdetta-recesso-luce-gas': {
    inBreve: {
      lead:
        'Changing supplier and ending the supply are two different things. To end the supply you need a written notice to your supplier.',
      punti: [
        'If you change supplier, the new seller usually sends the cancellation for you.',
        'If you close the supply, you must write yourself and give the meter code and exit date.',
        'Cancelling to change supplier is free, except for written conditions in some fixed-price offers.',
      ],
    },
    aChiServe: [
      'People moving home who need to close their electricity or gas supply.',
      'People who want to change supplier and do not know who sends the cancellation.',
    ],
    aChiNo: [
      'People who only want to move the supply to a new home: that is a different request.',
      'People whose contract is in someone else’s name: the account holder must sign.',
    ],
    esempio: {
      titolo: 'Example: you leave the home and close the power supply',
      righe: [
        'Write to the supplier with the POD (electricity meter code) and the exit date.',
        'Add the meter reading for the day you leave the home.',
        'Keep the confirmation of sending and the last bill.',
      ],
      totale: 'Closing cost: it depends on the contract. Ask for the final statement.',
      nota: 'Teaching example. The sending channels are on the bill or in your online account.',
    },
    dati: {
      titolo: 'Supplier switch and closing: who does what',
      colonne: ['Situation', 'Who sends the cancellation', 'What happens'],
      righe: [
        ['You want another supplier', 'The new seller, on your mandate', 'The supply moves without interruption'],
        ['You want to end the supply', 'You, with a written notice', 'The contract ends and the supply stops'],
        ['You change your mind after signing at a distance', 'You, within the cancellation period', 'The contract ends, usually within 14 days'],
      ],
      nota: 'For fixed-price electricity with a set term there can be a cancellation fee, if written in the contract.',
      fonte: {
        nome: 'ARERA (Italian energy regulator) — Consumer guide: What is cancellation?',
        url: 'https://www.arera.it/atlante-per-il-consumatore/elettricita/il-contratto/recesso/cosa-e-il-recesso',
        verificato: 'December 22, 2026',
      },
    },
    faq: [
      {
        domanda: 'How do I cancel my electricity or gas contract?',
        risposta:
          'If you change supplier, the new seller sends the cancellation for you. If you want to end the supply, send a written notice to your supplier with the meter code and the exit date.',
      },
      {
        domanda: 'How much does cancelling electricity or gas cost?',
        risposta:
          'Cancelling to change supplier is free. For fixed-price electricity with a set term there can be a fee, only if the contract says so and it was disclosed. Ask your supplier for the final statement.',
      },
      {
        domanda: 'Do I have 14 days to cancel after signing?',
        risposta:
          'If you signed at a distance or outside business premises, you usually have 14 days to cancel. The deadline and the steps are in the contract and the order confirmation.',
      },
      {
        domanda: 'What happens after I cancel the supply?',
        risposta:
          'The supply ends on the date you give. The supplier sends a final bill for use up to that day. Keep the confirmation of cancellation.',
      },
      {
        domanda: 'Do I have to return the meter or call the network operator?',
        risposta:
          'No. The meter stays in place. The notice goes to the supplier, which handles the end of the contract.',
      },
    ],
    strumento: {
      href: '/en/assistente/',
      nome: 'Soldi Chiari assistant',
      perche: 'Write your case and it points you to the right guide for cancellation or a switch.',
    },
  },

  'bioraria-o-monoraria': {
    inBreve: {
      lead:
        'A two-rate plan costs less only if you really move use to the hours when power costs less. Otherwise a flat rate is simpler.',
      punti: [
        'With a two-rate plan you pay one price in F1 (daytime) and another in F2 and F3 (evening and weekend).',
        'Washing machine, dishwasher and car charging make the difference.',
        'In the free market the time bands can differ from ARERA’s: read the contract.',
      ],
    },
    aChiServe: [
      'People who use appliances mostly in the evening or at weekends.',
      'People comparing a two-rate offer with a flat-rate one.',
    ],
    aChiNo: [
      'People who use most power in the day, for example working from home.',
      'People whose meter is not set up for time bands.',
    ],
    esempio: {
      titolo: 'Example: 3,000 kWh a year, same starting price',
      righe: [
        'Flat rate: 3,000 kWh × €0.20 = €600.',
        'Profile A, 70% in F1: 2,100 × €0.22 + 900 × €0.16 = €606.',
        'Profile B, 40% in F1: 1,200 × €0.22 + 1,800 × €0.16 = €552.',
      ],
      totale: 'The two-rate plan costs €6 more for profile A and €48 less for profile B.',
      nota: 'Teaching example with prices made up only for the sum: real prices are in your offer sheet.',
    },
    dati: {
      titolo: 'Two profiles, same use, same price',
      colonne: ['Profile', 'Share in F1', 'Two-rate', 'Flat rate', 'Difference'],
      righe: [
        ['A — daytime use', '70%', '€606', '€600', '+€6 with the two-rate plan'],
        ['B — evening use', '40%', '€552', '€600', '−€48 with the two-rate plan'],
      ],
      nota: 'Time bands: TIV, resolution 362/2023/R/eel, Table 6. Real prices are in your offer summary sheet.',
      fonte: {
        nome: 'ARERA (Italian energy regulator) — What time-band prices are',
        url: 'https://www.arera.it/atlante-per-il-consumatore/elettricita/il-mercato-dellenergia/le-offerte-commerciali/cosa-sono-i-prezzi-per-fasce',
        verificato: 'December 10, 2026',
      },
    },
    faq: [
      {
        domanda: 'Two-rate or flat rate: which is better?',
        risposta:
          'A two-rate plan pays off if you move a lot of use to F2 and F3, meaning evenings and weekends. If most of your use is in the day, the difference is small or negative.',
      },
      {
        domanda: 'What are F1, F2 and F3?',
        risposta:
          'F1 is the daytime band from Monday to Friday. F2 is the evening and Saturday morning. F3 is Sunday and night. ARERA sets the band prices and offers can use different bands.',
      },
      {
        domanda: 'How much can I save with a two-rate plan?',
        risposta:
          'It depends on how much power you move. In the example, with 40% of use in F1 the saving is €48 a year. With 70% in F1 the two-rate plan costs €6 more.',
      },
      {
        domanda: 'Does a two-rate plan pay off with an electric car?',
        risposta:
          'It can pay off if you charge in the evening or at weekends, when power costs less. If you always charge in the day, a flat rate is often better.',
      },
      {
        domanda: 'Does changing supplier change whether it pays off?',
        risposta:
          'No. Changing supplier changes the price, not your use profile. Whether it pays off depends on when you use power.',
      },
    ],
    strumento: {
      href: '/en/calcolatori/bioraria-monoraria/',
      nome: 'Two-rate or flat-rate calculator',
      perche: 'Compare two-rate and flat-rate plans using your use by time band.',
    },
  },
  'voci-della-busta-paga': {
    inBreve: {
      lead:
        'Each payslip line has its own name. If you know the six main items, you understand the whole sheet.',
      punti: [
        'On top are the earnings (money owed to you), below are the deductions.',
        'Basic pay is the minimum set by your collective agreement (CCNL) for your level.',
        'Net pay is the difference between earnings and deductions: €1,500 minus €300 gives €1,200.',
      ],
    },
    aChiServe: [
      'People who get a payslip and do not know where to start reading it.',
      'People who want to check that basic pay and deductions are correct.',
    ],
    aChiNo: [
      'People looking for advice on their own case: this is general information.',
      'People without a collective agreement to compare: there is no basic pay to check.',
    ],
    esempio: {
      titolo: 'From gross to net: an example',
      righe: [
        'Gross (earnings): €1,500.',
        'Contributions (your share): −€138.',
        'IRPEF (income tax): −€90.',
        'Other deductions: −€72.',
      ],
      totale: 'Net: €1,200.',
      nota: 'Each item explains a piece of the missing €300.',
    },
    dati: {
      titolo: 'How you go from gross to net',
      colonne: ['Step', 'What happens', 'Where you see it'],
      righe: [
        ['Gross', 'Sum of earnings', 'Total earnings'],
        ['Minus contributions', 'Share paid by you', 'Deductions'],
        ['Equals taxable amount', 'Base for IRPEF', 'Taxable line'],
        ['Minus IRPEF and local surtaxes', 'Taxes of the month', 'Deductions'],
        ['Equals net', 'Amount paid', 'Net at the bottom'],
      ],
      nota: 'Example: basic pay €1,800 plus €200 overtime makes €2,000 gross. Then about €184 of contributions are deducted.',
      fonte: {
        nome: 'INPS (Italian social security institute) — Contributions and payslip',
        url: 'https://www.inps.it/',
        verificato: 'December 10, 2026',
      },
    },
    faq: [
      {
        domanda: 'How do I read my payslip?',
        risposta:
          'Split the sheet in two. On top are the earnings: basic pay, allowances, overtime, bonuses. Below are the deductions: contributions, IRPEF (income tax) and local surtaxes. Net pay is the difference between the two.',
      },
      {
        domanda: 'What are the items on a payslip?',
        risposta:
          'The six main items are basic pay, allowances and overtime, INPS contributions, IRPEF, local surtaxes (regional and municipal) and TFR (end-of-service severance pay). Basic pay is the minimum set by your collective agreement (CCNL) for your level.',
      },
      {
        domanda: 'What are the deductions on my payslip?',
        risposta:
          'They are the sums your employer takes from the gross and pays to the State or to INPS (the institute that manages contributions and pensions). They are contributions, income tax and local surtaxes. They must match the gross: question an odd deduction at once.',
      },
      {
        domanda: 'Why is net pay lower than gross pay?',
        risposta:
          'Because contributions, IRPEF and local surtaxes are taken off the gross. On €1,500 gross: €138 contributions, €90 IRPEF and €72 other deductions. What reaches you is €1,200.',
      },
      {
        domanda: 'What should I do if a payslip item does not add up?',
        risposta:
          'Ask for the reason in writing. Compare basic pay with the level in your collective agreement and check hours and rates for overtime and travel. Always keep your payslip.',
      },
    ],
    strumento: {
      href: '/en/calcolatori/stipendio-netto/',
      nome: 'Net salary calculator',
      perche: 'Enter your yearly gross and see what is left after contributions, IRPEF (income tax) and local surtaxes.',
    },
  },

  'tfr': {
    inBreve: {
      lead:
        'The TFR (end-of-service severance pay) is a sum your employer sets aside every month and that you get when you leave your job. It is not a pension.',
      punti: [
        'Look for TFR or provision in your payslip: some employers show it every month.',
        'Every year the employer sets aside about 6.91% of your yearly gross pay.',
        'Revaluation is 1.5% fixed plus 75% of inflation: it changes every year.',
      ],
    },
    aChiServe: [
      'People in a job who want to know how much is set aside each year.',
      'People deciding whether to leave the TFR with the company or pay it into a pension fund.',
    ],
    aChiNo: [
      'People on a collaboration contract without subordination: in that case there is no TFR.',
      'Domestic workers: the rules and the percentage can be different.',
    ],
    esempio: {
      titolo: 'TFR on €1,500 gross a month',
      righe: [
        'Gross pay: €1,500.',
        'TFR provision: about €110 a month.',
        'After 5 years: about €6,600, plus interest.',
      ],
      totale: 'Yearly provision: about €1,320.',
      nota: 'On €25,000 of yearly gross the provision is about €1,728. After ten years, with the revaluation, it goes above €18,000.',
    },
    dati: {
      titolo: 'How the TFR is built',
      colonne: ['Element', 'Rule', 'Note'],
      righe: [
        ['Yearly provision', 'About 6.91% of gross pay', 'One thirteenth divided by 13.5'],
        ['Revaluation', '1.5% fixed plus 75% of inflation', 'Set by the civil code'],
        ['Tax on the revaluation', 'Paid at the end or on an advance', 'On the revalued part'],
        ['Advance', 'Only in cases set by law', 'A formal request is needed'],
      ],
      nota: 'The exact interest rate for a single year is not a fixed number: the revaluation is 1.5% plus three quarters of inflation. Your employer must state the updated value and it can be checked on the official INPS page.',
      fonte: {
        nome: 'INPS (Italian social security institute) — TFR (end-of-service severance pay)',
        url: 'https://www.inps.it/',
        verificato: 'December 10, 2026',
      },
    },
    faq: [
      {
        domanda: 'How is the TFR calculated?',
        risposta:
          'Take your yearly gross pay and divide it by 13.5: that is about 6.91% of the gross. On €25,000 of yearly gross the provision is about €1,728. If the figure on your payslip is very different, ask your employer for the calculation.',
      },
      {
        domanda: 'How much is the TFR worth?',
        risposta:
          'It depends on your pay and your years of work. On €1,500 gross a month you set aside about €110 a month, roughly €6,600 after 5 years, plus interest. On €25,000 of yearly gross, after ten years and with the revaluation, it goes above €18,000.',
      },
      {
        domanda: 'When do you get the TFR?',
        risposta:
          'When you leave your job: retirement, resignation or dismissal. It usually arrives within a few months of the end of the employment relationship. You can receive it in the payslip or in instalments.',
      },
      {
        domanda: 'How is the TFR revalued?',
        risposta:
          'Every year the TFR already set aside grows by 1.5% plus three quarters of inflation (the average rise in prices). The exact euro figure changes every year and is not a fixed number: your employer must state the updated value.',
      },
      {
        domanda: 'Can I ask for an advance on the TFR?',
        risposta:
          'Only in specific cases set by law, for example medical or housing costs. It is not a free withdrawal: you need a formal request. If you already pay your TFR into a pension fund, it no longer grows in the payslip.',
      },
    ],
    strumento: {
      href: '/en/assistente/',
      nome: 'Soldi Chiari assistant',
      perche: 'Write your question about the TFR and it points you to guides and calculators to open.',
    },
  },

  'conguaglio-irpef': {
    inBreve: {
      lead:
        'The IRPEF year-end adjustment is the final count of the year: if you paid too much you get money back, if you paid too little it is taken from you.',
      punti: [
        'Look at your December net pay, the month when the adjustment shows up.',
        'If you changed job, two employers can each have applied the full deductions.',
        'The adjustment is not a mistake: it is the correction required by law.',
      ],
    },
    aChiServe: [
      'People whose December net pay is higher or lower than usual.',
      'People who changed job or have more than one income and want to check the CU (single tax certificate).',
    ],
    aChiNo: [
      'People looking for the exact calculation of their own debt: the employer does it.',
      'People with other undeclared income (rents, self-employment): see a CAF (tax advice centre) or a professional.',
    ],
    esempio: {
      titolo: 'Refund or bill: two cases',
      righe: [
        'You paid €100 a month: €1,200 over the year.',
        'Real tax: €1,100. Difference: €100 refunded in the payslip.',
        'If the real tax were €1,300: €100 more to pay.',
      ],
      totale: 'Refund or bill: the gap between tax paid and tax due.',
      nota: 'A refund usually arrives with the December or the January payslip.',
    },
    dati: {
      titolo: 'The most common causes of an adjustment',
      colonne: ['Cause', 'Effect on net pay', 'Where you see it'],
      righe: [
        ['More than one income in the same year', 'Adjustment, to pay or to receive', 'IRPEF adjustment line'],
        ['Deductions not applied', 'Credit', 'December payslip'],
        ['Deductions applied twice or too much', 'Debt', 'December payslip'],
        ['Regional and municipal surtaxes', 'Deductions or refunds', 'Deductions'],
        ['Change of tax bracket or contract', 'Difference to recover', 'Comparison with the CU'],
      ],
      nota: 'If the debt goes over a certain amount you can ask to spread it over the following months. The exact threshold is not given here: ask your employer or a CAF.',
      fonte: {
        nome: 'Agenzia delle Entrate (Italian tax agency) — Form 730/2026, instructions',
        url: 'https://www.agenziaentrate.gov.it/portale/documents/d/guest/730_-istruzioni_2026',
        verificato: 'December 10, 2026',
      },
    },
    faq: [
      {
        domanda: 'What is the IRPEF adjustment?',
        risposta:
          'It is the final count of the year: it lines up the tax withheld month by month with the tax actually due. If you paid too much you get a refund; if you paid too little, your employer withholds the difference.',
      },
      {
        domanda: 'Why does the IRPEF adjustment take money from me?',
        risposta:
          'It happens when you paid less tax than due during the year: for example two employers each applying the full deductions, or other income your employer does not know about. The debt is withheld in December or in the following months.',
      },
      {
        domanda: 'When does the IRPEF adjustment arrive?',
        risposta:
          'It usually shows up in the December payslip. A refund generally arrives with the December or January payslip. If your employment has ended, the adjustment arrives with the last payslip.',
      },
      {
        domanda: 'Can the adjustment debt be paid in instalments?',
        risposta:
          'If the debt goes over a certain amount you can ask to spread it over the following months. You must ask straight away and the request is free; your employer decides. The exact threshold is not published here, so ask your employer or a CAF.',
      },
      {
        domanda: 'How do I check the IRPEF adjustment?',
        risposta:
          'Take your CU (single tax certificate), which sums up the year’s pay, contributions and withholdings, and compare it with your last payslips. Check the adjustment line, its sign and that the months worked match.',
      },
    ],
    strumento: {
      href: '/en/calcolatori/stipendio-netto/',
      nome: 'Net salary calculator',
      perche: 'Estimate contributions, IRPEF and local surtaxes to see where the year-end difference comes from.',
    },
  },

  'certificazione-unica': {
    inBreve: {
      lead:
        'The CU (single tax certificate) sums up what your employer paid you and withheld. Use it to check your payslips and to fill in the 730.',
      punti: [
        'Find the CU for the right year: the 2026 CU covers income from 2025.',
        'The CU is not the payslip: it sums up the year and does not contain every monthly item.',
        'The withholding agent had to deliver it by 16 March 2026.',
      ],
    },
    aChiServe: [
      'People who want to check that the year’s income and withholdings are correct.',
      'People about to send the 730 and wanting to check the pre-filled figures.',
    ],
    aChiNo: [
      'People looking for the month-by-month detail: that is in the payslips.',
      'People with several employers who have not collected all the CU forms.',
    ],
    esempio: {
      titolo: 'Compare the CU with your payslips',
      righe: [
        'CU: €18,000 gross.',
        'CU: €2,500 of withholdings.',
        'Sum of the gross on the year’s payslips: €18,000.',
      ],
      totale: 'If the numbers do not match, ask for an explanation.',
      nota: 'Another example: the CU shows €25,000 of income, €2,300 of contributions and €3,500 of IRPEF withholdings.',
    },
    dati: {
      titolo: 'CU (single tax certificate): what to look for',
      colonne: ['Section or type', 'What it contains', 'Where to look'],
      righe: [
        ['Employment income', 'Income, contributions and IRPEF withholdings', 'Points 1, 6 and 21'],
        ['Deductible expenses', 'Codes and amounts of the expenses', 'Points 341 to 352'],
        ['Short-form CU', 'Only the points with a dash, needed for the tax return', 'Copy for the taxpayer'],
        ['Full CU', 'All the points, sent to the tax agency', 'Agenzia delle Entrate archive'],
      ],
      nota: 'Sources: Agenzia delle Entrate (Italian tax agency), CU 2026, form and instructions (updated 24 February 2026).',
      fonte: {
        nome: 'Agenzia delle Entrate (Italian tax agency) — CU 2026: form and instructions (updated 24 February 2026)',
        url: 'https://www.agenziaentrate.gov.it/portale/certificazione-unica-2026/modello-e-istruzioni',
        verificato: 'December 16, 2026',
      },
    },
    faq: [
      {
        domanda: 'What is the CU (single tax certificate)?',
        risposta:
          'It is the document the withholding agent (usually your employer or the pension body) sends to the worker. It sums up income, contributions, withholdings and deductible expenses reported to Agenzia delle Entrate.',
      },
      {
        domanda: 'Who sends the CU (single tax certificate)?',
        risposta:
          'The withholding agent sends it, for example the employer or the pension body. The deadline for issuing the 2026 CU was 16 March 2026, the same date for sending it electronically to Agenzia delle Entrate.',
      },
      {
        domanda: 'When should the CU (single tax certificate) arrive?',
        risposta:
          'The 2026 CU, covering income from 2025, had to be delivered by 16 March 2026. If it has not arrived, ask the withholding agent for a copy. If there is no reply, turn to a CAF (tax advice centre) or to Agenzia delle Entrate.',
      },
      {
        domanda: 'Where do I find the points on the CU (single tax certificate)?',
        risposta:
          'In the employment section: points 1, 6 and 21 for income, contributions and IRPEF withholdings. Deductible expenses (costs that give you a deduction) are in points 341 to 352.',
      },
      {
        domanda: 'Is the CU (single tax certificate) needed for the 730?',
        risposta:
          'Yes. The CU data ends up in the pre-filled 730: check it before sending the form. If you have more than one CU, make sure they are all there. The CU does not replace the 730.',
      },
    ],
    strumento: {
      href: '/en/assistente/',
      nome: 'Soldi Chiari assistant',
      perche: 'Ask how to check your CU and it points you to the guides to open.',
    },
  },

  'estratto-conto-contributivo-inps': {
    inBreve: {
      lead:
        'The INPS contribution statement lists the contributions credited for each period of work. Check it before you retire and report missing periods or mistakes straight away.',
      punti: [
        'Log in to the contribution statement online on the INPS website with your digital credentials.',
        'The online statement has no certifying value: for official proof ask for the certified statement.',
        'A period with no contributions is not always a mistake: it can be covered by notional contributions.',
      ],
    },
    aChiServe: [
      'People who want to check that the contributions paid by their employer are all recorded.',
      'People close to retirement who need to verify their contribution position.',
    ],
    aChiNo: [
      'People expecting a document with legal value from the online view.',
      'People looking for contributions paid into a pension fund: check the fund’s own statement.',
    ],
    esempio: {
      titolo: 'One year of work is missing',
      righe: [
        'Years worked: 10.',
        'Years showing in the statement: 9.',
        'One whole year is missing.',
      ],
      totale: 'Collect your payslips or CU forms and ask for the correction.',
      nota: 'Another example: you worked from January to June part-time. Check that all six months are there and that the employer is right.',
    },
    dati: {
      titolo: 'What to check in the contribution statement',
      colonne: ['Item', 'What to verify', 'If it does not match'],
      righe: [
        ['Period', 'Months, days or weeks credited', 'Ask for the correction with your documents'],
        ['Type of contributions', 'Employment, self-employed, notional or redemption', 'Ask INPS for the detail'],
        ['Pay', 'Amount consistent with payslips and CU', 'Compare with the CU'],
        ['Employer', 'Correct name and period of employment', 'Report the missing or wrong period'],
      ],
      nota: 'The contribution rate is not a fixed number: it depends on the type of employment and on the rules in force. The exact amount for your case can be checked on the official INPS source.',
      fonte: {
        nome: 'INPS (Italian social security institute) — Consultation of the contribution/pension statement (last updated 4 June 2025)',
        url: 'https://www.inps.it/it/it/dettaglio-scheda.it.schede-servizio-strumento.schede-servizi.consultazione-estratto-conto-contributivo-previdenziale-50119.consultazione-estratto-conto-contributivo-previdenziale.html',
        verificato: 'December 16, 2026',
      },
    },
    faq: [
      {
        domanda: 'How do I access my INPS contribution statement?',
        risposta:
          'You can view it online on the INPS website with your digital credentials. Alternatively, ask a patronato (free advice centre) or an INPS intermediary for help. You can also call the contact centre.',
      },
      {
        domanda: 'Does the INPS statement have legal value?',
        risposta:
          'The online statement is for checking and has no certifying value. If you need official proof, ask INPS for the certified statement (ECOCERT).',
      },
      {
        domanda: 'What should I do if a month of work is missing?',
        risposta:
          'File a contribution report online, attaching contracts, payslips and CU forms. INPS checks your file and tells you the outcome. Follow the status of the case and keep the request and the receipt.',
      },
      {
        domanda: 'How long does the correction take?',
        risposta:
          'The standard deadline for the decision is 30 days. In some cases the law sets different deadlines, shown on the INPS service page.',
      },
      {
        domanda: 'What are notional contributions?',
        risposta:
          'They are contributions recorded even in periods without work, for example in certain cases of illness or unemployment. Check that the periods are shown and match your working history.',
      },
    ],
    strumento: {
      href: '/en/assistente/',
      nome: 'Soldi Chiari assistant',
      perche: 'Write what you want to check and it points you to guides and calculators to open.',
    },
  },
};
