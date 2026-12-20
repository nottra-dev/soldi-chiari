import type { Articolo } from '../tipi';

const consultato = 'December 10, 2026';

export const risparmio: Articolo[] = [
  {
    slug: 'ridurre-bolletta-luce',
    sezione: 'risparmio',
    titolo: 'Cut your electricity bill',
    descrizione: 'Concrete ways to cut your electricity bill: LEDs, standby, time slots, tariff comparison and social bonus, with clear numbers. You cannot. Guida',
    sommario:
      'You cannot control much of the bill. The rest depends on three or four habits, and you can change them.',
    minuti: 3,
    verificato: 'December 10, 2026',
    aCosaServe: [
      'It helps you see where you really use energy, before buying anything new.',
      'It also helps you tell savings on consumption apart from savings on price.',
    ],
    passi: [
      {
        titolo: 'Look at the time slots',
        testo:
          'With a two-rate plan, F1 covers weekdays from 8am to 7pm, F2 covers other weekday hours and Saturday daytime, F3 covers nights, Sundays and holidays. Moving the washing machine and dishwasher to F3 only makes sense if the price difference is real.',
      },
      {
        titolo: 'Cut the consumption you do not see',
        testo:
          'Standby, chargers left plugged in, lamps on in empty rooms: these are small continuous uses. Each one matters little on its own, but over a year they add up.',
      },
      {
        titolo: 'Check the power and the supply',
        testo:
          'If the power you use is higher than you need, you pay a higher fixed fee. If the offer has expired or is indexed, the price may have gone up without you doing anything.',
      },
    ],
    tabella: {
      titolo: 'Where you save, in order of impact',
      colonne: ['Action', 'Cost', 'Effect'],
      righe: [
        ['Change offer or supplier', 'Zero', 'On the price per kWh'],
        ['Reduce the power used', 'Zero or low', 'On the fixed fee'],
        ['Replace lamps with LEDs', 'Low', 'On lighting consumption'],
        ['Turn off standbys', 'Zero', 'On continuous consumption'],
        ['High-class appliances', 'High', 'On consumption, over time'],
      ],
    },
    errori: [
      {
        titolo: 'Buy before measuring',
        testo: 'Without knowing what you use, a new purchase may solve nothing. Measure with a plug-in meter or the label.',
      },
      {
        titolo: 'Change offer every month',
        testo: 'Savings show over a year. Changing too often confuses the sums and is not always worth it.',
      },
      {
        titolo: 'Ignore the fixed fee',
        testo: 'With low consumption the fixed part is the biggest item. Cutting it is worth more than switching off a lamp.',
      },
    ],
    controllo: [
      'Take the latest bill and look at the kWh for the period.',
      'Compare with the same period the year before.',
      'Look for the F1, F2, F3 bands and see where you use the most.',
      'Check the committed power and the price of the current offer.',
    ],
    link: [
      {
        href: '/en/risparmio/consumi-elettrodomestici/',
        testo: 'How much appliances use',
        perche: 'To measure before changing habits.',
      },
      {
        href: '/en/bollette/costo-al-kwh/',
        testo: 'How much a kWh really costs',
        perche: 'To understand which part of the bill you can lower.',
      },
    ],
    fonti: [
      {
        nome: 'ARERA (Italian energy regulator) — Atlas for the consumer, time slots and consumption',
        url: 'https://www.arera.it/atlante-per-il-consumatore/elettricita/la-bolletta',
        consultato,
      },
    ],
  },
  {
    slug: 'consumi-elettrodomestici',
    sezione: 'risparmio',
    titolo: 'What each appliance costs you',
    descrizione: 'How much a household appliance costs per month and per year: watts, hours of use, kWh and price, plus the energy label tip. Watts are not consumption.',
    sommario:
      'Watts are not consumption. Consumption is power over time, and you pay it in kWh.',
    minuti: 3,
    verificato: 'December 10, 2026',
    aCosaServe: [
      'It helps you see how much it costs to keep an appliance running, before using or buying it.',
      'It also helps you read the energy label without confusing watts and kWh.',
    ],
    passi: [
      {
        titolo: 'Find the power in watts',
        testo:
          'It is written on the appliance label or in the manual. An oven can declare 2,000 W, an LED lamp 9 W.',
      },
      {
        titolo: 'Multiply by time',
        testo:
          'Power in kW times hours of use gives kWh. A 2 kW oven on for one hour uses 2 kWh. The calculation must use real running hours, not the hours it stays plugged in.',
      },
      {
        titolo: 'Multiply by the price',
        testo:
          'kWh times price in €/kWh gives the cost. At €0.15/kWh, 2 kWh costs €0.30. The price to use is the energy part of your bill.',
      },
    ],
    widget: 'elettrodomestico',
    tabella: {
      titolo: 'Example: three appliances, same price per kWh',
      colonne: ['Appliance', 'Power', 'Use', 'Cost per month'],
      righe: [
        ['Electric oven', '2,000 W', '1 hour, 8 times a month', '€2.40'],
        ['LED lamp', '9 W', '4 hours a day', '€0.16'],
        ['Hairdryer', '1,800 W', '10 minutes a day', '€1.35'],
      ],
      nota: 'Teaching examples at €0.15/kWh. Real costs depend on your offer price.',
    },
    errori: [
      {
        titolo: 'Confusing watts and kWh',
        testo: 'Watts measure power, kWh measure consumption over time. The bill is paid in kWh.',
      },
      {
        titolo: 'Using maximum power for the fridge',
        testo: 'The fridge runs the compressor on and off. The useful figure is on the label: kWh per year.',
      },
      {
        titolo: 'Forgetting standby hours',
        testo: 'An appliance on standby uses little per hour, but for 8,760 hours a year.',
      },
    ],
    controllo: [
      'Read the power on the appliance label.',
      'Estimate real daily use in hours.',
      'Look for the price in €/kWh on your bill.',
      'Use the calculator and compare the result with the weight of the bill.',
    ],
    link: [
      {
        href: '/en/risparmio/ridurre-bolletta-luce/',
        testo: 'Cut your electricity bill',
        perche: 'To turn the calculation into habits.',
      },
      {
        href: '/en/bollette/costo-al-kwh/',
        testo: 'How much a kWh really costs',
        perche: 'To find the right price to enter.',
      },
    ],
    fonti: [
      {
        nome: 'ARERA (Italian energy regulator) — Atlas for the consumer, consumption and bands',
        url: 'https://www.arera.it/atlante-per-il-consumatore/elettricita/la-bolletta',
        consultato,
      },
    ],
  },
  {
    slug: 'bonus-sociale',
    sezione: 'risparmio',
    titolo: 'Social bonus for bills',
    descrizione: 'What the social bonus is, who can get it for electricity, gas and water, how the ISEE (income indicator) threshold works and how to apply. Guida',
    sommario:
      'You do not need a separate application. You need a valid ISEE (means-tested income indicator) and a supply registered to someone in the household.',
    minuti: 3,
    verificato: 'December 10, 2026',
    aCosaServe: [
      'It helps you see whether you are entitled to the bonus and why it sometimes does not arrive even with a low ISEE (means-tested income indicator).',
      'It is also useful to know how much it is worth, so you can spot it on the bill.',
    ],
    passi: [
      {
        titolo: 'Check the ISEE (means-tested income indicator) threshold',
        testo:
          'From 1 January 2026 the threshold is €9,796 for families with up to three dependent children and €20,000 for families with at least four dependent children. ARERA (Italian energy regulator) updates the value every three years.',
      },
      {
        titolo: 'Check the supply',
        testo:
          'The contract must be registered in the name of a person in the family unit shown in the DSU (single self-declaration for ISEE), the supply must be active and for domestic use. If the bill is in the landlord\'s name, the bonus will not arrive.',
      },
      {
        titolo: 'File the DSU (single self-declaration for ISEE) and wait',
        testo:
          'The bonus is not applied for: it is activated with the Single Self-Declaration filed with INPS (Italian social security institute). Recognition on the bill usually arrives a few months after the ISEE (means-tested income indicator) certification.',
      },
    ],
    tabella: {
      titolo: 'Electricity social bonus 2026, annual amounts',
      colonne: ['Family members', 'Annual bonus', 'Monthly bonus'],
      righe: [
        ['1 or 2 members', '€146.00', '€12.00'],
        ['3 or 4 members', '€186.15', '€15.30'],
        ['More than 4 members', '€204.40', '€16.80'],
      ],
      nota: 'Values from ARERA (Italian energy regulator) in force from the first quarter of 2026 until 31 December 2026. The discount is the same every month and is added to those for gas and water, if applicable.',
      numeriDopoLaPrima: true,
    },
    errori: [
      {
        titolo: 'Thinking a low ISEE (means-tested incom