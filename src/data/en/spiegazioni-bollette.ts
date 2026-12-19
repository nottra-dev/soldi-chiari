import type { Spiegazione } from '../tipi';

export const spiegazioniBollette: Record<string, Spiegazione> = {
  'come-leggere-bolletta-luce': {
    dueRighe:
      'An electricity bill always has the same five points. If you find them, you understand why you pay that amount.',
    paroleSemplici: [
      'Take the last bill and put it on the table. Don\'t start from the total: start from the top.',
      'At the top you will find the period, i.e. the months you are paying. Just below there are two numbers: the starting reading and the finishing reading of the meter.',
      'The difference between the two readings is the consumption, measured in kWh, i.e. kilowatt hours: the unit that measures energy.',
      'Example: if the meter goes from 10,500 to 10,750, you have consumed 250 kWh. At €0.15 per kWh, energy costs €37.50.',
      'Then come transportation, charges and taxes. This is why the total is always higher than the energy alone.',
    ],
    glossario: [
      {
        termine: 'POD',
        spiegazione:
          'The code that identifies your electricity meter. It starts with two fixed letters, I and T, and does not change if you change supplier.',
      },
      {
        termine: 'kWh',
        spiegazione: 'The kilowatt hour. Measure how much energy you consume: it\'s like a liter for water.',
      },
      {
        termine: 'energy supply',
        spiegazione:
          'The party that pays for the energy consumed and the fixed amounts of the contract. It is the only item on which the supplier makes its offer.',
      },
      {
        termine: 'system charges',
        spiegazione:
          'Money that goes to the State for incentives and other expenses decided by law. They are the same for all suppliers.',
      },
      {
        termine: 'Excise duty',
        spiegazione: 'A fixed tax on each kWh consumed. The State collects it, not the supplier.',
      },
      {
        termine: 'Estimated reading',
        spiegazione:
          'The supplier has not read the meter and estimates consumption. It can be wrong at the top or bottom, and is corrected with the adjustment.',
      },
    ],
    passi: [
      {
        titolo: 'Find the POD (electricity supply point code) and period',
        testo:
          'Look for the code POD (electricity supply point code) at the top, i.e. the one for the meter. Check that it is the same as your previous bill. Next to it read the period: these are the months you are paying.',
      },
      {
        titolo: 'Compare the two readings',
        testo:
          'Subtract the starting reading from the finishing reading. The result is the kWh consumed. If the dates of the readings do not fall within the period, the deviation is normal, but must be small.',
      },
      {
        titolo: 'Calculate the cost of one kWh',
        testo:
          'Divide the total bill by the kWh. Get the true price of each kWh, the only number you can compare with another offer.',
      },
      {
        titolo: 'Search for the word esteemed',
        testo:
          'If it appears next to the reading, you are paying a calculated and unread consumption. Do the self-reading and communicate it to supplier.',
      },
      {
        titolo: 'Check the extra services',
        testo:
          'After all, there may be items optional ones, such as the protection of household appliances. If you didn\'t ask for them, you can have them removed.',
      },
    ],
    controlli: [
      'The POD (electricity supply point code) is identical to that of the first bill.',
      'The kWh are similar to those of the same period last year.',
      'The reading is not marked as estimated.',
      'The total divided by the kWh gives a number you recognize.',
    ],
    quantoCiVuole: [
      'The first complete reading takes about ten minutes. From the second it takes two minutes.',
      'The check costs nothing. A correction can be worth from a few euros to a few hundred, depending on the error.',
      'Writing to supplier to request a rectification is free. You don\'t need an intermediary.',
    ],
    quandoNo: [
      'The bill contains an adjustment for several months: the consumption is not that of just the period written above.',
      'You have just changed supplier: the first bill may contain the closure of the old contract.',
      'The supply is new and you do not yet have a previous bill to compare.',
      'The meter is faulty or unreachable: the reading is missing and consumption is necessarily estimated.',
    ],
    seSbagli: [
      {
        titolo: 'You pay too high an estimate',
        testo:
          'The debt does not disappear: the subsequent adjustment corrects it. However, if the estimate is significantly wrong, ask for correction immediately with the self-reading.',
      },
      {
        titolo: 'You don\'t check the POD (electricity supply point code)',
        testo:
          'You can pay the bill of another house or another person. In that case, ask for a refund at supplier and report the error immediately.',
      },
      {
        titolo: 'You are wrong to divide by kWh',
        testo:
          'You compare two offers on different numbers and choose the wrong one. Redo the division: total divided by kWh consumed.',
      },
    ],
  },

  'come-leggere-bolletta-gas': {
    dueRighe:
      'The gas bill is read like the electricity bill, but consumption is measured in cubic meters and then converted into energy.',
    paroleSemplici: [
      'The gas comes out of the meter measured in Smc, i.e. standard cubic metres: the volume of gas you used.',
      'However, the bill makes you pay for the energy, not the volume. For this reason the supplier multiplies the Smc by a number that depends on the calorific value of the gas.',
      'Example: 100 Smc become more or less 1,050 kWh. If you pay €0.50 per Smc of raw material, that\'s €50 before the other items.',
      'The fixed quotas for gas are higher than those for electricity. You pay them even in August, when the heating is off.',
      'At the bottom you will find charges, transportation and taxes. As with electricity, the total is higher than just the gas consumed.',
    ],
    glossario: [
      {
        termine: 'PDR',
        spiegazione: 'The code of your gas meter. Like the POD (electricity supply point code) for light, it stays the same even if you change supplier.',
      },
      {
        termine: 'Smc',
        spiegazione:
          'The standard cubic meter. Measure the volume of gas under reference conditions, so the number is comparable.',
      },
      {
        termine: 'Calorific power',
        spiegazione:
          'How much energy does one cubic meter of gas contain. It changes little from area to area and is used to switch from Smc to kWh.',
      },
      {
        termine: 'Fixed fee',
        spiegazione: 'The part of the bill you pay even if you don\'t use gas. It covers the meter and the contract.',
      },
      {
        termine: 'Self-reading',
        spiegazione: 'The number that you read on the meter and communicate to supplier. Avoid estimated bills.',
      },
      {
        termine: 'Excise duty',
        spiegazione: 'A tax on SMC consumed. The State collects it and it also applies to heating gas.',
      },
    ],
    passi: [
      {
        titolo: 'Start from the meter and the PDR (gas supply point code)',
        testo:
          'Open the meter compartment and read the number. Then look for the PDR (gas supply point code) on the bill: it must coincide with that of the contract.',
      },
      {
        titolo: 'Read the SMCs of the period',
        testo:
          'Subtract the initial reading from the final reading. Get the Smc consumed. If the bill also shows kWh, check that the ratio is approximately ten times.',
      },
      {
        titolo: 'Divide the fixed items from the payable ones',
        testo:
          'Fixed quotas are always there, even with zero consumption. The items on consumption grows with the Smc. Knowing which portion weighs tells you where you can save.',
      },
      {
        titolo: 'Communicate your self-reading',
        testo:
          'Every month, or when the supplier asks for it, write the number on the site or with the app. So the bill is not estimated.',
      },
      {
        titolo: 'Compare the same period',
        testo:
          'Gas is consumed in winter. Compare your January bill with January of the previous year, not with July.',
      },
    ],
    controlli: [
      'The PDR (gas supply point code) on your bill is that of your meter.',
      'The ratio between Smc and kWh is approximately ten to one.',
      'Fixed quotas are indicated separately.',
      'There are no extra services that you didn\'t ask for.',
    ],
    quantoCiVuole: [
      'Reading a gas bill takes about ten minutes the first time.',
      'Self-reading takes two minutes per month. That\'s enough to avoid estimates.',
      'A correction for a wrong reading costs nothing. Refunds arrive on your bill, usually within two bills.',
    ],
    quandoNo: [
      'The meter is in a closed or inaccessible room: you must ask the owner or administrator.',
      'You have a donut or bottled gas: the bill doesn\'t exist and the rules are different.',
      'The house has been empty for months: you still pay the fixed rates, and zero consumption doesn\'t cancel them.',
      'The condominium has a centralized meter: the distribution is done by the administrator, not the supplier.',
    ],
    seSbagli: [
      {
        titolo: 'You do not communicate the self-reading',
        testo:
          'The supplier estimate and the adjustment comes later. In winter the estimate can be much lower than true, and the final bill is painful.',
      },
      {
        titolo: 'Comparisons Smc with kWh',
        testo:
          'They are different units: the numbers are not comparable. If you compare two offers, use the same unit and the same period.',
      },
      {
        titolo: 'Forget about fixed odds',
        testo:
          'An offer with a good price per cubic meter can cost more than another, if the fixed prices are high. Always look at the annual sum.',
      },
    ],
  },

  'costo-al-kwh': {
    dueRighe:
      'The cost of a kWh is the total bill divided by the kWh consumed. It is the only number that allows you to compare two offers.',
    paroleSemplici: [
      'The price written in the offer is not what you pay. It only covers energy, not transportation, charges and taxes.',
      'Take a real bill and divide the total by kWh. If you paid €82.50 for 250 kWh, each kWh cost you €0.33.',
      'In the same bill, energy could cost €0.15 per kWh. The rest are the other items, which no offer can lower.',
      'To compare two offers, do the same calculation with your annual consumption. Do not use the advertised price.',
      'The calculator below does the first part: kWh and energy price, plus tax.',
    ],
    glossario: [
      {
        termine: 'kWh',
        spiegazione: 'The kilowatt hour, the unit with which the electricity consumed is measured.',
      },
      {
        termine: 'Single hourly price',
        spiegazione: 'A single price for all hours of the day. It is contrasted with the time slot tariff.',
      },
      {
        termine: 'Fixed fee',
        spiegazione: 'The part of the bill you pay even if you consume zero. It depends on the meter and the contract.',
      },
      {
        termine: 'system charges',
        spiegazione: 'items decided by law, equal for everyone. They do not depend on the offer you choose.',
      },
      {
        termine: 'Annual consumption',
        spiegazione: 'The kWh you use in twelve months. It is the number to enter to estimate the cost of an offer.',
      },
      {
        termine: 'Value added tax',
        spiegazione:
          'The tax that is added to the total. On home energy it is 10%, therefore a tenth of the price.',
      },
    ],
    passi: [
      {
        titolo: 'Get a full bill',
        testo:
          'You need a bill with the total and kWh. If you only have the offer price, you cannot calculate the true cost.',
      },
      {
        titolo: 'Divide the total by kWh',
        testo:
          'Use the total including tax. The result is the real cost of a kWh, what you really pay.',
      },
      {
        titolo: 'Separates energy from others items',
        testo:
          'Look how much the energy supply weighs. The rest does not change with supplier, so it does not enter into the comparison.',
      },
      {
        titolo: 'Recalculate your annual consumption',
        testo:
          'Multiply the cost per kWh of the new offer by your annual kWh. Add fixed odds. Only then do you see the difference.',
      },
    ],
    controlli: [
      'You used the total with taxes, not the offer price.',
      'The kWh are those of the period written above.',
      'You have added the fixed quotas to the annual comparison.',
      'You used the same time of year for both offers.',
    ],
    quantoCiVuole: [
      'The calculation takes two minutes with your phone\'s calculator.',
      'Changing supplier is free and does not require a technician. The meter remains the same.',
      'A realistic saving is between 5% and 15% of the bill, no more.',
    ],
    quandoNo: [
      'The bill contains an adjustment: the cost per kWh for the period is not comparable.',
      'You have a time slot tariff: the average cost depends on when you consume.',
      'The house is empty for months: the fixed quotas weigh heavily and distort the comparison.',
      'The bill includes extra services: remove them before calculating.',
    ],
    seSbagli: [
      {
        titolo: 'You only compare the price of energy',
        testo:
          'Choose an offer that seems lower and pay more. The comparison should be made on the annual total, not on the price in euros per kWh.',
      },
      {
        titolo: 'Forget the tax',
        testo:
          'The tax on home energy is 10%. A price without tax is one tenth lower than true.',
      },
      {
        titolo: 'You use fake consumption',
        testo:
          'If you declare 2,000 kWh and consume 3,500, the estimate is wrong. Take consumption from the meter or from the latest annual bill.',
      },
    ],
  },

  'bolletta-stimata-o-effettiva': {
    dueRighe:
      'An estimated bill calculates consumption without reading the meter. An effective one starts from a number actually read.',
    paroleSemplici: [
      'When the supplier fails to read the meter, estimate consumption with your previous months.',
      'The estimate is not an error: it is a shortcut. It becomes a problem when it moves away from real consumption.',
      'Example: you pay an estimated 200 kWh and you have consumed 260. The subsequent adjustment asks you for the 60 kWh difference all together.',
      'You can avoid this by communicating the meter number yourself. It\'s called self-reading and most suppliers take it every month.',
      'The bill must tell you whether the reading is actual, estimated or reported by you. Look for the word next to consumption.',
    ],
    glossario: [
      {
        termine: 'Self-reading',
        spiegazione: 'The number of the meter that you read and communicate to supplier, via website, app or telephone.',
      },
      {
        termine: 'Adjustment',
        spiegazione:
          'The fix that comes next. If you have paid estimates that are different from the actual consumption, the difference is recovered or refunded.',
      },
      {
        termine: 'Actual reading',
        spiegazione: 'A reading actually taken from the meter, the supplier or the distributor.',
      },
      {
        termine: 'Distributor',
        spiegazione:
          'The company that manages the meters and the network. It\'s not the supplier who sends you the bill, but it\'s the one who reads the meters.',
      },
      {
        termine: 'kWh',
        spiegazione: 'The kilowatt hour: the unit that measures electricity consumption.',
      },
    ],
    passi: [
      {
        titolo: 'Search for the right word',
        testo:
          'Actual, estimated or communicated must be written next to consumption. If it isn\'t there, ask supplier to point it out.',
      },
      {
        titolo: 'Read the meter',
        testo:
          'Write down the number and date. Compare it with the starting reading on your bill: the difference tells you how much you actually consumed.',
      },
      {
        titolo: 'Communicate your self-reading',
        testo:
          'Send the number from the supplier website or app. Keep the confirmation: it is needed if the next bill ignores the data.',
      },
      {
        titolo: 'Check the balance',
        testo:
          'When it arrives, check that the kWh recovered corresponds to the difference you had calculated. If he doesn\'t return, ask for the details.',
      },
    ],
    controlli: [
      'The bill says whether the reading is estimated.',
      'The meter number corresponds to the one communicated.',
      'The adjustment does not exceed the real difference.',
      'The reading date is within the billing period.',
    ],
    quantoCiVuole: [
      'Self-reading takes two minutes per month.',
      'A correction can be requested within minutes and is free.',
      'The balance usually arrives within one or two bills. It is not a penalty.',
    ],
    quandoNo: [
      'The meter is inaccessible or broken: the estimate is the only way until they repair it.',
      'You changed supplier: the closing reading may take a few weeks.',
      'The house is rented and the meter is in a closed room: it serves the owner.',
      'Consumption has changed a lot, for example for a new family in the house: the estimate is more wrong.',
    ],
    seSbagli: [
      {
        titolo: 'Wait for the settlement',
        testo:
          'The bill arrives all together and weighs on only one month. Communicate your self-reading as soon as you see an estimate.',
      },
      {
        titolo: 'You do not write down the reading communicated',
        testo:
          'Without confirmation it is difficult to prove that you sent it. Keep the email or screenshot.',
      },
      {
        titolo: 'Do you think the estimate is an error of supplier',
        testo:
          'The estimate is provided for in the contract. It becomes an error only if the number is far from real consumption, and then it is corrected with an adjustment.',
      },
    ],
  },

  'cambiare-fornitore': {
    dueRighe:
      'Changing supplier electricity or gas is free and does not affect the meter. Only change who sends you the bill.',
    paroleSemplici: [
      'Choose the offer, sign the contract and wait for the changeover date. There is no need to disconnect anything and no technician will come.',
      'You need three pieces of data: the meter code, your tax code (codice fiscale) and the supply address.',
      'Example: you sign on March 10th with effect from May 1st. Until April 30th you pay the old supplier.',
      'The old supplier sends you a closing bill with the consumption up to the passage. It is not a penalty.',
      'Before signing, look at the annual sum, not the first month\'s discount.',
    ],
    glossario: [
      {
        termine: 'POD',
        spiegazione: 'The code of the light meter. It is needed by the new supplier to take charge of the supply.',
      },
      {
        termine: 'PDR',
        spiegazione: 'The gas meter code. It has the same function as POD (electricity supply point code), but for gas.',
      },
      {
        termine: 'Effective date',
        spiegazione: 'The date from which the new contract takes effect. From that day you pay the new supplier.',
      },
      {
        termine: 'Closing bill',
        spiegazione: 'Old man\'s last invoice supplier. It covers consumption until the day of the changeover.',
      },
      {
        termine: 'tax code',
        spiegazione: 'The sequence that identifies you as a customer. It is used to register the contract.',
      },
      {
        termine: 'Fixed price offer',
        spiegazione:
          'A price that is locked in for a period, usually twelve or twenty-four months. It then expires and switches to the variable price.',
      },
    ],
    passi: [
      {
        titolo: 'Prepare the three data',
        testo:
          'Open a bill and copy the meter code, your tax code (codice fiscale) and the exact address of the supply.',
      },
      {
        titolo: 'Compare the annual sum',
        testo:
          'Use your annual consumption and add energy, fixed quotas and taxes. The first month\'s discount doesn\'t tell you how much you spend in a year.',
      },
      {
        titolo: 'Sign and wait for the date',
        testo:
          'The contract indicates the effective date. The transition takes place seamlessly: on the day of the changeover you don\'t have to do anything.',
      },
      {
        titolo: 'Check your closing bill',
        testo:
          'Check that consumption arrives on the changeover date. Then check the first bill of the new supplier: it must start from the same day.',
      },
    ],
    controlli: [
      'The meter code is the right one.',
      'The effective date is written in the contract.',
      'The closing bill ends on the day of the move.',
      'The first new bill does not repeat the same consumption.',
    ],
    quantoCiVuole: [
      'The request takes ten minutes. The transition usually arrives in a week or two.',
      'Changing supplier is free. The meter remains the same and you do not pay penalties.',
      'Realistic savings are between 5% and 15% of your annual bill.',
    ],
    quandoNo: [
      'You have unpaid bills with the old supplier: the passage may be blocked.',
      'The supply is registered to another person: their consent is required.',
      'You are in a condominium with centralized supply: the contract belongs to the administrator.',
      'You have a meter to connect or a new house: you need activation first.',
    ],
    seSbagli: [
      {
        titolo: 'Assume the change is done without confirmation',
        testo:
          'The passage may slip due to an error in the data. Check the confirmation of the new supplier and the effective date.',
      },
      {
        titolo: 'You leave bills open',
        testo:
          'Old supplier can block the passage. Pay or dispute the amounts before signing the new contract.',
      },
      {
        titolo: 'Choose only based on the discount',
        testo:
          'The first month\'s discount is worth a few euros. Look at the price of each kilowatt hour and the fixed fee for twelve months.',
      },
    ],
  },

  'bolletta-troppo-alta': {
    dueRighe:
      'A high bill usually has a specific cause: consumption, estimates, adjustments or extra services. It is found by comparing numbers.',
    paroleSemplici: [
      'Before calling supplier, compare the bill with that of the same period the previous year.',
      'Look at three numbers: kilowatt hours (kWh) consumed, the price of each kWh and the period billed.',
      'Example: the bill has doubled, but the kWh are the same. Then the problem is in the price or in the items extras.',
      'If the kWh has increased, look for the cause in the house: heating, new appliances, leaks or an adjustment.',
      'A bill with three months of consumption always seems enormous. Check how many weeks it covers.',
    ],
    glossario: [
      {
        termine: 'Premium',
        spiegazione: 'An extra paid service, such as assistance on household appliances. It can be removed.',
      },
      {
        termine: 'Power engaged',
        spiegazione:
          'The maximum power the meter lets you use, measured in kW. If you raise it, the fixed fee grows.',
      },
      {
        termine: 'Self-reading',
        spiegazione: 'The meter number that you communicate. It helps to avoid estimates.',
      },
      {
        termine: 'Adjustment',
        spiegazione: 'The difference between what you paid with estimates and actual consumption.',
      },
      {
        termine: 'Fixed fee',
        spiegazione: 'The part you pay even without consuming. It depends on the meter and the power.',
      },
      {
        termine: 'energy supply',
        spiegazione: 'The item that pays for the energy consumed. It is the one that changes from supplier to supplier.',
      },
    ],
    passi: [
      {
        titolo: 'Compare consumption and period',
        testo:
          'Place a bill next to one from a year ago. If the days are similar and the kWh are not, consumption has really changed.',
      },
      {
        titolo: 'Look for estimates and adjustments',
        testo:
          'Read if the reading is estimated and if there is an adjustment. Many high bills are just carryovers from previous months.',
      },
      {
        titolo: 'Check the price and potency',
        testo:
          'Multiply the cost of a kilowatt hour by the kilowatt hours consumed. Then see if the power used has increased. Both items raise the count.',
      },
      {
        titolo: 'Look for extra services',
        testo:
          'Scroll to the items at the bottom. Rewards, protections and assistance add up and often no one has asked for them.',
      },
      {
        titolo: 'Ask for the detail',
        testo:
          'If the numbers don\'t add up, write to supplier and ask for the item calculation for item. The response usually arrives within thirty days.',
      },
    ],
    controlli: [
      'You compared the same period the year before.',
      'Have you checked if the reading is estimated.',
      'You have checked the power used.',
      'You\'ve been looking for extra services to take away.',
    ],
    quantoCiVuole: [
      'The check takes about fifteen minutes with two bills in hand.',
      'A detailed request is free and the response arrives within about a month.',
      'Removing an extra service is usually worth a few euros a month, not hundreds.',
    ],
    quandoNo: [
      'The house has changed: new family, new heating, new appliances. Then consumption is real.',
      'The bill covers a longer period than usual: the month-to-month comparison doesn\'t add up.',
      'You have a faulty meter: consumption can be estimated for months.',
      'The price is variable and the market has risen: the account also grows without errors.',
    ],
    seSbagli: [
      {
        titolo: 'You immediately think of a mistake',
        testo:
          'You waste time and can\'t find the cause. Start from the three numbers: consumption, price, period.',
      },
      {
        titolo: 'You pay without understanding',
        testo:
          'A disputed bill must be paid only for the undisputed portion. Write to supplier and keep the request.',
      },
      {
        titolo: 'You don\'t ask for details',
        testo:
          'Without calculating item for item you cannot prove the error. Ask in writing and keep the answer.',
      },
    ],
  },

  'mercato-libero-e-tutelato': {
    dueRighe:
      'From 2024 the houses are all on the free market. Protection remains only for some vulnerable people, with precise rules.',
    paroleSemplici: [
      'In the free market the price is decided on supplier with the offer you sign. You can change whenever you want.',
      'In protection, the price is decided by the energy authority, with periodic updates. It\'s not necessarily a lower price.',
      'Example: two families with the same consumption can pay €600 or €750 per year, just for the chosen offer.',
      'Since the end of the protection, those who have not chosen have moved on to an offer of their own supplier. It\'s called a safeguard offer.',
      'Some people have the right to remain in guardianship. They are the vulnerable: over 75s, social bonus recipients, seriously disabled people.',
    ],
    glossario: [
      {
        termine: 'Free market',
        spiegazione: 'The regime in which each supplier offers its offers and the customer chooses.',
      },
      {
        termine: 'Protection',
        spiegazione:
          'The old regime at a price decided by the authority. It remains only for some categories, not for all.',
      },
      {
        termine: 'Vulnerable',
        spiegazione:
          'A person with the right to protected conditions: over 75, serious disability, social bonus or housing in a flood zone.',
      },
      {
        termine: 'Energy Authority',
        spiegazione:
          'The public body that sets the rules of the sector and, in the protection, also the price: it is called ARERA (Italian energy regulator), i.e. the Regulatory Authority for energy, networks and the environment.',
      },
      {
        termine: 'Safeguarding',
        spiegazione:
          'The offer applied to those who have not chosen a new supplier after the end of the protection. It\'s not protection.',
      },
      {
        termine: 'Social bonus',
        spiegazione: 'A discount on the bill for families with low income. It is obtained with the tax return.',
      },
    ],
    passi: [
      {
        titolo: 'Recognize the regime from the bill',
        testo:
          'Look for the words free market or protection on the first page. If you can\'t find it, ask supplier in writing.',
      },
      {
        titolo: 'Check if you are vulnerable',
        testo:
          'Look at age, disability and the presence of the social bonus. If you return, you can ask for a transfer to guardianship.',
      },
      {
        titolo: 'Look at the date, not the name',
        testo:
          'The safeguard offer has a changing name. What matters is the expiry date and the price, not the label.',
      },
      {
        titolo: 'Choose with the annual sum',
        testo:
          'Take your annual consumption and compare the total cost of the offers. Then check duration, fixed or variable price and exit costs.',
      },
    ],
    controlli: [
      'The bill says which regime you are in.',
      'Know the expiration date of your offer.',
      'Do you know if you are entitled to protection as a vulnerable person.',
      'You compared the annual sum, not the spot price.',
    ],
    quantoCiVuole: [
      'Figuring out your regimen takes five minutes.',
      'Comparing three offers takes half an hour, with the annual consumption in hand.',
      'Changing supplier is free and requires ten minutes of practice.',
    ],
    quandoNo: [
      'The supply is registered to another person: you decide.',
      'The house is a second home: the social bonus does not apply.',
      'You are in a condominium with a single supply: the administrator decides.',
      'You have debts with the supplier: the passage can be blocked until you pay.',
    ],
    seSbagli: [
      {
        titolo: 'You believe that guardianship is open to all',
        testo:
          'After 2024 it is not. If you are not vulnerable, the only way is to choose a free market offer.',
      },
      {
        titolo: 'Confuse vulnerable with domestic client',
        testo:
          'It\'s not enough to live in your own home. Legal requirements are needed, such as age or social bonus.',
      },
      {
        titolo: 'You wait until the last day',
        testo:
          'Without a choice you move on to the safeguard offer, which usually costs more than the best available offer.',
      },
    ],
  },
};
