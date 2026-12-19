import type { Spiegazione } from '../tipi';

export const spiegazioniRisparmio: Record<string, Spiegazione> = {
  'ridurre-bolletta-luce': {
    dueRighe:
      'To spend less on your bill you have to act on two levers: consume less energy and pay less per kilowatt hour.',
    paroleSemplici: [
      'The first lever is consumption. An old refrigerator can cost €80 per year more than a new one.',
      'The second is the price. You can change supplier or choose a fixed price offer, without touching the meter.',
      'Example: a house that consumes 2,700 kWh per year pays around €900. With 300 kWh less you save a hundred euros.',
      'LED lights are cheap and last for years. Replacing five light bulbs pays for itself in a few months.',
      'Time slots only count with the bi-hourly rate. With the single price, consumption in the evening makes little difference.',
    ],
    glossario: [
      {
        termine: 'LED',
        spiegazione:
          'Diode bulbs, which consume much less than the old incandescent ones and last longer.',
      },
      {
        termine: 'kWh',
        spiegazione: 'The kilowatt hour, the unit that measures the energy consumed and billed.',
      },
      {
        termine: 'Time slot',
        spiegazione:
          'The three parts of the day when the price can change: F1 is the weekday, F2 and F3 are evening and night.',
      },
      {
        termine: 'Standby',
        spiegazione:
          'The consumption of an appliance that is turned off but still connected to the socket. It can be worth tens of euros a year.',
      },
      {
        termine: 'Energy class',
        spiegazione:
          'The label that says how much an appliance consumes. The upper classes cost less on the bill.',
      },
      {
        termine: 'Timer',
        spiegazione: 'A clock that turns an appliance on and off at a precise time, without your intervention.',
      },
    ],
    passi: [
      {
        titolo: 'Take the consumption of the last twelve months',
        testo:
          'Add the kWh of the latest bills. That number is your starting point, not a national average.',
      },
      {
        titolo: 'Find the three appliances that weigh the most',
        testo:
          'Refrigerator, heater and washing machine are usually at the top. Measuring them is more useful than changing all the light bulbs.',
      },
      {
        titolo: 'Replace the lights and switch off standby',
        testo:
          'Put LED light bulbs in the most used rooms. Connect your television and computer to a switched power strip.',
      },
      {
        titolo: 'Compare two offers with the annual sum',
        testo:
          'Use your annual consumption and compare the total cost, not the first month\'s discount.',
      },
    ],
    controlli: [
      'Know your annual consumption in kWh.',
      'You have replaced the most used light bulbs.',
      'You have removed the standby from the main sockets.',
      'You compared two offers on the annual total.',
    ],
    quantoCiVuole: [
      'Reading the annual consumption takes ten minutes.',
      'Changing five light bulbs takes half an hour and costs from €15 to €30.',
      'A realistic saving is between 10% and 20% of the bill, in a year.',
    ],
    quandoNo: [
      'The heating is electric: consumption depends on the climate and insulation, not on habits.',
      'The house is rented and you cannot change the appliances.',
      'You have a fixed price tariff still in progress: changing supplier could cost you an early exit.',
      'Consumption is already low: under 1,500 kWh per year, the margin is a few tens of euros.',
    ],
    seSbagli: [
      {
        titolo: 'Just change the light bulbs',
        testo:
          'The saving is just a few euros. Start with the appliances that consume the most, not the easiest.',
      },
      {
        titolo: 'Choose the offer from the discount',
        testo:
          'The first month\'s discount is worth little. See price per kWh and fixed fee over twelve months.',
      },
      {
        titolo: 'Forget the time slots',
        testo:
          'With the two-time rate, washing during the day costs more than in the evening. Move large consumption to the right hours.',
      },
    ],
  },

  'consumi-elettrodomestici': {
    dueRighe:
      'To find out how much an appliance costs, multiply the watts by the hours of use and the energy price.',
    paroleSemplici: [
      'Each appliance has a power written in watts, for example 2,000 W for an oven.',
      'If you use it for an hour, it consumes 2 kWh: two thousand watts for one hour make two kilowatt hours.',
      'Example: 2 kWh at €0.30 per kWh costs €0.60. An oven turned on for one hour a day, for a month, costs around €18.',
      'Appliances that heat consume a lot: oven, iron, hairdryer. Those that cool, like the refrigerator, consume slowly but constantly.',
      'The energy label already gives you the annual consumption. For the refrigerator it is the most useful number.',
    ],
    glossario: [
      {
        termine: 'Watt',
        spiegazione: 'The unit of measurement of power. It tells how much energy an appliance uses at an instant.',
      },
      {
        termine: 'kWh',
        spiegazione: 'The kilowatt hour: the energy consumed in one hour by a 1,000 watt appliance.',
      },
      {
        termine: 'Power',
        spiegazione: 'The rate at which an appliance consumes energy. It is measured in watts or kilowatts.',
      },
      {
        termine: 'Energy class',
        spiegazione: 'The label with the letters from A to G. The upper classes consume less.',
      },
      {
        termine: 'Annual consumption',
        spiegazione: 'The energy that an appliance uses in a year, indicated on the label in kWh.',
      },
    ],
    passi: [
      {
        titolo: 'Find the power',
        testo:
          'Look for the label behind or under the appliance. Power is written in watts, sometimes in kilowatts.',
      },
      {
        titolo: 'Estimate hours of use',
        testo:
          'It matters how much you actually use it in a day. For the oven, one hour. For the refrigerator, twenty-four hours but with a much lower average consumption.',
      },
      {
        titolo: 'Calculate kWh',
        testo:
          'Multiply the watts by the hours and divide by a thousand. Get the kWh of the day. Then multiply by the price.',
      },
      {
        titolo: 'Compare with the label',
        testo:
          'For appliances that are always on, use the annual consumption on the label. It is more precise than calculating by hand.',
      },
    ],
    controlli: [
      'The power is that of the label, not of the manual.',
      'The hours are realistic, not ideal.',
      'You used the price per kWh of your bill.',
      'For the refrigerator you looked at the annual consumption.',
    ],
    quantoCiVuole: [
      'The calculation takes two minutes with the calculator.',
      'Measuring real consumption with a handheld meter requires a day of observation.',
      'A meter costs from €15 to €30 and is used for all devices.',
    ],
    quandoNo: [
      'The power indicated is the maximum, not the average consumption: the oven and washing machine work in cycles.',
      'The refrigerator consumes continuously: the hourly calculation does not work well.',
      'The price of energy changes with the time slot: a single price only gives an estimate.',
      'Old appliances consume more than declared when new.',
    ],
    seSbagli: [
      {
        titolo: 'Use the maximum power as an average',
        testo:
          'You overestimate your consumption. For cycle appliances, use the consumption per wash indicated in the manual.',
      },
      {
        titolo: 'Forget the price per kWh',
        testo:
          'Watts alone say nothing. Without the price you don\'t know how much you\'re spending.',
      },
      {
        titolo: 'Confuse watts and kilowatts',
        testo:
          'Two thousand watts is two kilowatts, not two thousand. A thousand times mistake changes the whole account.',
      },
    ],
  },

  'bonus-sociale': {
    dueRighe:
      'The social bonus is a discount on the bill for families with low income. It is obtained with the substitutive declaration.',
    paroleSemplici: [
      'The state pays part of your electricity, gas and water bills. You don\'t have to ask the supplier anything.',
      'The right depends on the family\'s income, measured with the indicator called ISEE (means-tested income indicator).',
      'Example: a family with ISEE (means-tested income indicator) under €9,530 is entitled to the electricity bonus. The amount depends on how many people live in the house.',
      'To obtain the bonus you must present the single self-declaration, i.e. the document that calculates the ISEE (means-tested income indicator).',
      'The discount appears on the bill automatically after the institution has received the declaration.',
    ],
    glossario: [
      {
        termine: 'ISEE',
        spiegazione:
          'The indicator of the equivalent economic situation. Measures family income and assets.',
      },
      {
        termine: 'DSU',
        spiegazione:
          'The single substitutive declaration: the form with which the ISEE (means-tested income indicator) is calculated. It occurs online or at the help center.',
      },
      {
        termine: 'INPS',
        spiegazione: 'The institution that manages the social bonus and receives the declaration.',
      },
      {
        termine: 'ARERA',
        spiegazione: 'The authority that regulates electricity, gas and water, and which establishes the rules of the bonus.',
      },
      {
        termine: 'Family unit',
        spiegazione: 'The people who live with you and count in the calculation of ISEE (means-tested income indicator).',
      },
      {
        termine: 'Self-certification',
        spiegazione: 'A declaration that you sign, without attaching documents, and for which you are responsible.',
      },
    ],
    passi: [
      {
        titolo: 'Calculate the ISEE (means-tested income indicator)',
        testo:
          'Fill out the single substitute declaration with the family\'s income and assets. The average balance of the account is needed.',
      },
      {
        titolo: 'Check the threshold',
        testo:
          'Compare the ISEE (means-tested income indicator) with the electricity bonus threshold. If you are below, you are entitled to the discount.',
      },
      {
        titolo: 'Check the meter code',
        testo:
          'Check that the supply details are correct. An incorrect code blocks the discount.',
      },
      {
        titolo: 'Wait for the next bill',
        testo:
          'The discount appears automatically, usually within two bills. There is no need to call supplier.',
      },
    ],
    controlli: [
      'The ISEE (means-tested income indicator) is updated to the current year.',
      'The threshold is respected.',
      'The meter code is correct.',
      'The discount appears on the bill.',
    ],
    quantoCiVuole: [
      'The declaration takes thirty to sixty minutes, with the documents ready.',
      'The ISEE (means-tested income indicator) lasts one year: it must be redone every year, usually by January.',
      'The electricity bonus is worth from around €130 to over €200 per year, depending on the family.',
    ],
    quandoNo: [
      'The ISEE (means-tested income indicator) exceeds the threshold: the bonus is not due.',
      'The supply is registered to another person: its declaration is needed.',
      'The house is a second home: the bonus does not apply.',
      'You have non-household supplies, such as a store - the rules are different.',
    ],
    seSbagli: [
      {
        titolo: 'You do not renew the ISEE (means-tested income indicator)',
        testo:
          'Once the bonus expires, it stops. Redo the declaration every year, even if the situation has not changed.',
      },
      {
        titolo: 'You provide untrue data',
        testo:
          'The INPS (Italian social security institute) checks and requests the amounts back. You can also pay a fine.',
      },
      {
        titolo: 'Call supplier instead of INPS (Italian social security institute)',
        testo:
          'The supplier does not decide the bonus. The practice is followed on the INPS (Italian social security institute) website.',
      },
    ],
  },

  'costi-conto-corrente': {
    dueRighe:
      'A current account costs for fees, stamp duty and commissions. The sum of these items is its true price.',
    paroleSemplici: [
      'The fee is the fixed amount that the bank charges you every month. It can be zero or up to ten euros.',
      'The bollo (tax stamp or car tax) is a tax of €34.20 per year, if the average balance exceeds €5,000. Below that threshold you don\'t pay.',
      'Example: €3 fee per month plus bollo (tax stamp or car tax) makes approximately €70 per year, before commissions.',
      'Each over-the-meter withdrawal or bank transfer may have a cost. Online transactions usually cost zero.',
      'To compare two accounts, take the items you actually use and add them over twelve months.',
    ],
    glossario: [
      {
        termine: 'Fee',
        spiegazione: 'The fixed cost of the account, charged monthly or annually.',
      },
      {
        termine: 'Bollo (stamp duty)',
        spiegazione:
          'The tax of €34.20 per year on the account. You only pay if the average balance exceeds €5,000.',
      },
      {
        termine: 'Commission',
        spiegazione: 'The cost of a single transaction, such as a transfer or withdrawal.',
      },
      {
        termine: 'Interest rate',
        spiegazione: 'The percentage that the bank pays on the balance or asks for a loan.',
      },
      {
        termine: 'Account statement',
        spiegazione: 'The document that lists all transactions for the period, with dates and amounts.',
      },
    ],
    passi: [
      {
        titolo: 'Collect the last twelve months',
        testo:
          'Download account statements. We need the whole year, because some items only arrive once.',
      },
      {
        titolo: 'Add the fixed items',
        testo:
          'Fee, bollo (tax stamp or car tax) and account maintenance costs. They are the part you pay even if you do nothing.',
      },
      {
        titolo: 'Count paid transactions',
        testo:
          'See transfers, withdrawals and payments. Many online accounts have them free.',
      },
      {
        titolo: 'Compare the annual total',
        testo:
          'Redo the same amount for an alternative account. Only the annual total tells which costs less.',
      },
    ],
    controlli: [
      'You added the fee and bollo (tax stamp or car tax) over twelve months.',
      'Have you counted the commissions you actually pay.',
      'You have verified the conditions of the alternative account.',
      'You have checked whether the bollo (tax stamp or car tax) applies to your balance.',
    ],
    quantoCiVuole: [
      'The comparison takes about half an hour, with two condition sheets.',
      'Switching accounts takes one to two hours to transfer charges and wages.',
      'The difference between an expensive account and a cheap one is between €50 and €150 per year.',
    ],
    quandoNo: [
      'You have a mortgage or loan linked to the account: closing it can have consequences.',
      'You have an average balance of under €5,000: the bollo (tax stamp or car tax) is not paid, and the comparison changes.',
      'You use the meter a lot: online accounts don\'t offer it.',
      'You have a joint account: closing requires both signatures.',
    ],
    seSbagli: [
      {
        titolo: 'Just look at the canon',
        testo:
          'Commissions can cost more than the license fee. Check the transactions you make each month.',
      },
      {
        titolo: 'Forget the bollo (tax stamp or car tax)',
        testo:
          'That\'s €34.20 per year that appears in just one month. If you don\'t look for them, you don\'t see them.',
      },
      {
        titolo: 'Close the account without moving the charges',
        testo:
          'Bills and salary remain hanging. Move charges first, then close.',
      },
    ],
  },

  'leggere-estratto-conto': {
    dueRighe:
      'The account statement lists the transactions for the period. To read it, four columns and two balances are enough.',
    paroleSemplici: [
      'Each line has a date, a description, an amount and a sign: minus if money goes out, plus if money comes in.',
      'The accounting balance is the result of recorded transactions. The available balance also takes into account what is in progress.',
      'Example: You have €1,000 accounting and an incoming check for €200. The available amount can be €800 until collected.',
      'The currency column indicates when the operation produces interest. It doesn\'t always coincide with the date.',
      'If you do not recognize a charge, immediately ask for a copy of the document justifying it.',
    ],
    glossario: [
      {
        termine: 'Account balance',
        spiegazione: 'The sum of transactions already recorded by the bank, in date order.',
      },
      {
        termine: 'Balance available',
        spiegazione:
          'The money that you can really use, taking into account the operations in progress or not yet collected.',
      },
      {
        termine: 'Currency',
        spiegazione:
          'The date from which a transaction earns interest or is counted. It may be different from the registration date.',
      },
      {
        termine: 'Charge',
        spiegazione: 'A release of money from your account, such as a bill or a withdrawal.',
      },
      {
        termine: 'Accreditation',
        spiegazione: 'An entry of money into your account, for example your salary or a refund.',
      },
      {
        termine: 'Account statement',
        spiegazione: 'The periodic summary of all account transactions.',
      },
    ],
    passi: [
      {
        titolo: 'Read the period',
        testo:
          'Check the date range. A quarterly statement contains many more transactions than a monthly one.',
      },
      {
        titolo: 'Look at the two balances',
        testo:
          'Compare accounting and available balance. If they are different, there is an operation underway.',
      },
      {
        titolo: 'Scroll through the operations one by one',
        testo:
          'Start with the largest items. A charge you don\'t recognize should be disputed immediately, not at the end of the year.',
      },
      {
        titolo: 'Check recurring expenses',
        testo:
          'Subscriptions and commissions repeat every month. They are the easiest part to cut.',
      },
    ],
    controlli: [
      'The period covers as many months as you expect.',
      'The two balances return with the movements.',
      'There are no charges you don\'t recognize.',
      'Recurring expenses are still useful.',
    ],
    quantoCiVuole: [
      'Reading takes ten to twenty minutes for a monthly excerpt.',
      'A dispute can be made in a few minutes and is free. The bank must respond within specific timeframes.',
      'A forgotten subscription costs €5 to €15 per month.',
    ],
    quandoNo: [
      'The extract is from a joint account: some transactions were carried out by the other person.',
      'There are operations in foreign currency: the exchange rate can change the amount.',
      'The bank applies a different currency: the balance may seem wrong without being so.',
      'You have a support account for a loan: the items follow different rules.',
    ],
    seSbagli: [
      {
        titolo: 'You do not dispute a charge',
        testo:
          'The deadline for contesting is usually thirteen months. Afterwards, recovering the money becomes difficult.',
      },
      {
        titolo: 'You just look at the balance',
        testo:
          'Small expenses add up. A coffee a day with commission costs more than you think.',
      },
      {
        titolo: 'Confuse the two balances',
        testo:
          'You think you have money you can\'t use. Always look at the available before making a payment.',
      },
    ],
  },
};
