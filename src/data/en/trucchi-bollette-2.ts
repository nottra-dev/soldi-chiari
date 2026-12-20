import type { Trucco } from '../tipi';

const consultato = 'December 10, 2026';

export const trucchiBollette2: Trucco[] = [
  {
    slug: 'standby-consumi-nascosti',
    gruppo: 'bollette',
    titolo: 'Standby: up to 35 kWh a year',
    descrizione: 'Appliances on standby can use up to 35 kWh per year in a home. Here is how much it costs in euros and which devices to unplug. With examples in euros and.',
    sommario:
      'The little red light is not free. ENEA measures from 1 to 4 watts per device in standby, every day of the year.',
    verificato: 'December 10, 2026',
    cosa: [
      'An appliance in standby is not turned off: it remains connected to the network and consumes. ENEA indicates a power between 1 and 4 watts for televisions and electronic devices.',
      'Over 24 hours, 1-4 watts become 8.8 to 35 kWh per year for each appliance. Added up across TVs, decoders, consoles, speakers and chargers, the bill is not zero.',
      'The decoder is the worst case: it remains on or on standby for many hours a day and consumes more than a modern television.',
    ],
    regola:
      'Annual consumption in kWh = watts × standby hours per day × 365 ÷ 1000. The cost is that number multiplied by your price in €/kWh.',
    funziona: [
      'ENEA writes that “the television or any electronic equipment in stand-by absorbs power from 1 to 4 W”. Over a year they are from 8.8 to 35 kWh per appliance.',
      'On the energy efficiency page ENEA adds that a television left on standby consumes approximately 40% of its operating energy, on a profile of 3 hours on and 21 on standby.',
      'A paper ARERA (Italian energy regulator) from 2009 reported a decoder at 10.7 W for 20 hours a day: 78.1 kWh per year. Today\'s decoders consume less power, but stay on for a long time.',
    ],
    passi: [
      'Count the devices with the light on: TV, decoder, console, speakers, printer, battery charger left plugged in.',
      'Look for standby power in the manual or on the label. If not there, use the ENEA data: from 1 to 4 W per device.',
      'Do the math: watts × hours × 365 ÷ 1000. A 3 W appliance for 24 hours is 26.3 kWh per year.',
      'Multiply by your price in €/kWh: at €0.20/kWh, 26.3 kWh is €5.26 per year for a single appliance.',
      'Attach your TV, cable box and console to a power strip with a switch and turn it off at night. It\'s the only change needed.',
    ],
    quantoVale: {
      tipo: 'documentato',
      testo: [
        'The starting data is ENEA: from 1 to 4 W per appliance, i.e. from 8.8 to 35 kWh per year. The value in euros depends on your price, so here the bill is an example.',
        'With €0.20/kWh: from €1.76 to €7.00 per year per appliance. With ten devices on standby, the range ranges from €17.60 to €70.00 per year.',
      ],
      tabella: {
        titolo: 'The standby account, per device',
        colonne: ['Standby power', 'kWh per year', 'Cost at €0.20/kWh'],
        righe: [
          ['1W', '8.8 kWh', '1,76 €'],
          ['2W', '17.5 kWh', '3,50 €'],
          ['3W', '26.3 kWh', '5,26 €'],
          ['4W', '35.0 kWh', '7,00 €'],
        ],
        nota:
          'Power: ENEA, 1-4 W for electronic device in standby. The price of €0.20/kWh is a calculation example, not a market price.',
      },
    },
    limiti: [
      'This does not apply to all appliances: the refrigerator, boiler and modem must remain switched on. Turning off the router doesn\'t save money in a sensible way.',
      'Standby consumption depends on the model and age. A ten year old television consumes more than a recent one.',
      'The figure is small for a single appliance: the savings only become visible if you turn off multiple things for many hours.',
      'There is no reliable ENEA or ARERA (Italian energy regulator) data on the standby consumption of battery chargers left plugged in: the numbers circulating come from private tests, not from official sources.',
    ],
    link: [
      {
        href: '/en/risparmio/consumi-elettrodomestici/',
        testo: 'The consumption of household appliances',
        perche: 'To calculate the cost of an appliance with your numbers.',
      },
      {
        href: '/en/risparmio/ridurre-bolletta-luce/',
        testo: 'Reduce your electricity bill',
        perche: 'To put the savings in order of magnitude.',
      },
    ],
    fonti: [
      {
        nome: 'ENEA — twenty tips for saving energy (standby from 1 to 4 W)',
        url: 'https://www.media.enea.it/comunicati-e-news/archivio-anni/anno-2022/energia-caro-bollette-i-20-consigli-enea-per-risparmiare-e-aiutare-l-ambiente.html',
        consultato,
      },
      {
        nome: 'ENEA — energy efficiency, household appliances and electronic devices (standby approximately 40%)',
        url: 'https://www.efficienzaenergetica.enea.it/servizi-per/cittadini/interventi-di-efficienza-e-risparmio-energetico-nelle-abitazioni/elettrodomestici-e-apparecchi-elettronici.html',
        consultato,
      },
    ],
  },
  {
    slug: 'bonus-sociale-automatico',
    gruppo: 'bollette',
    titolo: 'The social bonus arrives automatically',
    descrizione: 'The social bonus for electricity and gas is not requested: it arrives automatically when you file the DSU (self-declaration for ISEE). With examples in euros.',
    sommario:
      'There is no bonus form. The DSU (single self-declaration for ISEE) with the ISEE (means-tested income indicator) below the threshold is enough: INPS (Italian social security institute) and the supply system will do the rest.',
    verificato: 'December 10, 2026',
    cosa: [
      'The social bonus for electricity and gas is automatic from 2021: no application must be submitted at supplier. The DSU (single self-declaration for ISEE) is presented to the INPS (Italian social security institute) and the ISEE (means-tested income indicator) is obtained.',
      'If the ISEE (means-tested income indicator) is below the threshold, INPS (Italian social security institute) transmits the data to the Integrated Information System, which recognizes the supply registered to a component of the core.',
      'Most of the bonuses that don\'t arrive depend on only one thing: the bill is made out to a person other than the one in the family ISEE (means-tested income indicator).',
    ],
    regola:
      'Threshold ISEE (means-tested income indicator) 2026: €9,796 for families with up to 3 dependent children, €20,000 with at least 4 children. The bonus lasts 12 months and is renewed with the next DSU (single self-declaration for ISEE).',
    funziona: [
      'The 2026 thresholds are set by resolution ARERA (Italian energy regulator) 2/2026/R/com of 20 January 2026, implementing the Ministerial Decree. 29 December 2016 and the Prime Ministerial Decree. January 21, 2025.',
      'The automatic mechanism is in resolution 63/2021/R/com: INPS (Italian social security institute) sends the data to the SII, which verifies the heading of the supplies and communicates to supplier the relief to be applied.',
      'The amount of the 2026 electricity bonus is €146.00 per year for households with 1-2 components, €186.15 for 3-4 components, €204.40 over 4. The gas bonus is calculated on consumption and climate zone.',
    ],
    passi: [
      'Present the DSU (single self-declaration for ISEE) at the INPS (Italian social security institute): it is done online, at the CAF (tax assistance centre) or at the meter. You need the tax return and the household members\' declaration.',
      'Check the ISEE (means-tested income indicator) attestation: it must be below the threshold and not expired.',
      'Check that the electricity and gas bill is made out to a member of the core ISEE (means-tested income indicator). If it is registered in the name of another person, a transfer is required.',
      'Wait for the first useful bill: the bonus appears as a discount, usually 3-4 months after the ISEE (means-tested income indicator) certification, and is valid for 12 months.',
      'If it does not arrive, call the Energy and Environment Consumer Help Desk and ask for verification on the SII. Take with you ISEE (means-tested income indicator), POD (electricity supply point code), and PDR (gas supply point code).',
    ],
    quantoVale: {
      tipo: 'documentato',
      testo: [
        '2026 electricity bonus for domestic supply: €146.00 per year (1-2 components), €186.15 (3-4 components), €204.40 (over 4).',
        'The gas bonus is added and depends on consumption and the climate zone: there is no single national amount.',
      ],
      tabella: {
        titolo: 'Electricity bonus 2026',
        colonne: ['Core components', 'Annual amount'],
        righe: [
          ['1-2 components', '146,00 €'],
          ['3-4 components', '186,15 €'],
          ['Over 4 components', '204,40 €'],
        ],
        nota:
          'Amounts ARERA (Italian energy regulator) for the ordinary social bonus, in force from 1 January 2026. ISEE (means-tested income indicator) below the threshold and supply registered to a member of the core are needed.',
      },
    },
    limiti: [
      'It is not applicable if the contract is made out to someone who is not part of the nucleus ISEE (means-tested income indicator): first the transfer is needed, then the recognition.',
      'It cannot be combined with the bonus for physical discomfort on the same supply: they are two different benefits, with different requirements.',
      'The supply must be domestic and active or suspended due to non-payment. A second home or professional use does not qualify.',
      'There is no public ARERA (Italian energy regulator) portal to self-check the economic bonus: the verification takes place from the Help Desk or from the supplier, not from a link that doesn\'t exist.',
    ],
    link: [
      {
        href: '/en/risparmio/bonus-sociale/',
        testo: 'The social bonus explained',
        perche: 'For requirements and general operation.',
      },
      {
        href: '/en/trucchi/contatore-starato/',
        testo: 'Meter verification',
        perche: 'To check that the bill measures the correct consumption.',
      },
    ],
    fonti: [
      {
        nome: 'ARERA (Italian energy regulator) — resolution 2/2026/R/com, thresholds ISEE (means-tested income indicator) 2026',
        url: 'https://www.arera.it/fileadmin/allegati/docs/26/2-2026-R-com.pdf',
        consultato,
      },
      {
        nome: 'ARERA (Italian energy regulator) — social bonus, how to obtain it and how much it amounts to',
        url: 'https://www.arera.it/consumatori/bonus-sociale/bonus-sociale-per-disagio-economico/come-si-ottengono-i-bonus',
        consultato,
      },
    ],
  },
  {
    slug: 'contatore-starato',
    gruppo: 'bollette',
    titolo: 'A wrong meter: you can ask for a check',
    descrizione: 'If the meter seems inaccurate, you can ask the distributor to verify it and stop estimated bills. How the procedure works and what it costs.',
    sommario:
      'The meter can be checked. If it\'s broken you don\'t pay for the test; if it is regular, you pay it, and the amount is fixed.',
    verificato: 'December 10, 2026',
    cosa: [
      'A meter can fail or measure poorly. It\'s not a coffee shop hypothesis: there is a verification procedure, with defined times and prices.',
      'The request is made to supplier, who forwards it to the distributor. The distributor checks and communicates the outcome.',
      'The difference that almost no one knows: if the meter is regular you pay for the test, if it is faulty you pay nothing and consumption is rebuilt.',
    ],
    regola:
      'Electricity: outcome within 15 working days, €50 if the meter is regular, zero if it is faulty. Gas: outcome within 20 working days, cost according to the distributor\'s price list.',
    funziona: [
      'For electricity the rule is in the TIQC, resolution ARERA (Italian energy regulator) 617/2023/R/eel: supplier transmits the request to the distributor within 2 working days, the distributor communicates the outcome within 15 working days.',
      'If the meter is faulty, the replacement takes place within 15 working days and the consumption is reconstructed with a report. You don\'t pay for the audit.',
      'For gas, the RQDG applies, resolution 569/2019/R/gas: outcome within 20 working days, cost according to the price list published by the distributor, with a ceiling of €5 if the bollo (tax stamp or car tax) metric has expired or periodic checks are missing.',
    ],
    passi: [
      'Collect evidence: bills with anomalous consumption, meter readings, period in which the house was empty.',
      'Send supplier a written request to verify the meter from the customer area. Indicate POD (electricity supply point code) or PDR (gas supply point code) and the reason.',
      'Ask for the cost of the test in writing before authorizing it: for electricity it is fixed, for gas it depends on the distributor\'s price list.',
      'Set the date of the check: the distributor must give you an appointment and the customer can request an alternative date within 5 days.',
      'If the meter is faulty, ask for the reconstruction of consumption and the correction of bills for the period. If it is regular, ask for the written test report.',
    ],
    quantoVale: {
      tipo: 'documentato',
      testo: [
        'Electricity: €50 if the meter is regular, nothing if it is faulty. If the result arrives late due to the distributor, the compensation is €40.25 for a low voltage domestic customer.',
        'Gas: the cost is in the distributor\'s price list, with a ceiling of €5 when the bollo (tax stamp or car tax) metric has expired or periodic checks have not been carried out. In case of delay, compensation of €35 for meters up to class G6.',
      ],
      tabella: {
        titolo: 'Meter verification: times and costs',
        colonne: ['item', 'Light', 'Gas'],
        righe: [
          ['Result of the verification', '15 working days', '20 working days'],
          ['Cost if regular', '50 €', 'Distributor price list, €5 cap in some cases'],
          ['Cost if broken', 'Nobody', 'Nobody'],
          ['Compensation for delay', '40,25 €', '€35 up to D6'],
        ],
        nota:
          'Sources: TIQC, resolution 617/2023/R/eel, and RQDG, resolution 569/2019/R/gas. The gas price list is published by the local distributor.',
      },
    },
    limiti: [
      'The check is not free if the meter works: the cost is borne by the customer who requested it.',
      'It is not a biased appraisal: it is the distributor\'s verification, with a test report. To contest in court you need something else.',
      'If the high consumption depends on a faulty appliance or system, the meter is regular and the expense remains yours.',
      'For gas the price of the test is not the same nationally: it depends on the distributor, so you must ask first.',
    ],
    link: [
      {
        href: '/en/bollette/bolletta-troppo-alta/',
        testo: 'Bill too high: what to check',
        perche: 'To rule out the most common causes before testing.',
      },
      {
        href: '/en/trucchi/indennizzo-automatico-bolletta/',
        testo: 'Automatic compensation',
        perche: 'To find out what you are entitled to if the result arrives late.',
      },
    ],
    fonti: [
      {
        nome: 'ARERA (Italian energy regulator) — verification of the electricity meter: costs, times and outcome',
        url: 'https://www.arera.it/atlante-per-il-consumatore/elettricita/la-fornitura/il-contatore/quali-possono-essere-i-costi-della-verifica',
        consultato,
      },
      {
        nome: 'ARERA (Italian energy regulator) — gas meter verification: results and costs',
        url: 'https://www.arera.it/atlante-per-il-consumatore/gas/la-fornitura/il-contatore/quali-possono-essere-i-risultati-e-i-costi-della-verifica-del-contatore',
        consultato,
      },
    ],
  },
];
