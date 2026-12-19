import type { Spiegazione } from '../tipi';

export const spiegazioniBollette: Record<string, Spiegazione> = {
  'come-leggere-bolletta-luce': {
    dueRighe:
      'Every electricity bill has the same five points. Find them and you will see why you pay that amount.',
    paroleSemplici: [
      'Take your last bill and lay it on the table. Do not start from the total: start from the top.',
      'At the top you find the period: the months you are paying for. Just below are two numbers: the starting reading and the ending reading of the meter.',
      'The difference between the two readings is your consumption, in kWh, or kilowatt hours. That is the unit for electricity.',
      'Example: the meter goes from 10,500 to 10,750, so you used 250 kWh. At €0.15 per kWh, the energy costs €37.50.',
      'Then come transport, system charges and taxes. That is why the total is always higher than the energy alone.',
    ],
    glossario: [
      {
        termine: 'POD',
        spiegazione:
          'The code that identifies your electricity meter. It starts with the two letters IT and does not change when you change supplier.',
      },
      {
        termine: 'kWh',
        spiegazione: 'The kilowatt hour. It measures how much electricity you use, a bit like a litre measures water.',
      },
      {
        termine: 'energy supply',
        spiegazione:
          'The item that pays for the energy you used and the fixed amounts in your contract. It is the only item the supplier makes its offer on.',
      },
      {
        termine: 'system charges',
        spiegazione:
          'Money that goes to the State for incentives and other costs set by law. The amount is the same for every supplier.',
      },
      {
        termine: 'Excise duty',
        spiegazione: 'A fixed tax on each kWh you use. The State collects it, not the supplier.',
      },
      {
        termine: 'Estimated reading',
        spiegazione:
          'The supplier did not read the meter and guessed your consumption. The guess can be too high or too low, and the adjustment settles it later.',
      },
    ],
    passi: [
      {
        titolo: 'Find the POD (electricity supply point code) and the period',
        testo:
          'Look for the POD (electricity supply point code) at the top: it is the code of your meter. Check that it matches your previous bill. Next to it, read the period: these are the months you are paying for.',
      },
      {
        titolo: 'Compare the two readings',
        testo:
          'Subtract the starting reading from the ending reading. The result is the kWh you used. If the reading dates are not inside the period, that is normal, but the gap should be small.',
      },
      {
        titolo: 'Work out the cost of one kWh',
        testo:
          'Divide the total bill by the kWh. That gives the real price of each kWh, the only number you can compare with another offer.',
      },
      {
        titolo: 'Look for the word “estimated”',
        testo:
          'If it sits next to the reading, you are paying for a guessed consumption that nobody read. Send a self-reading to your supplier.',
      },
      {
        titolo: 'Check the extra services',
        testo:
          'Near the end you may find optional items, such as cover for household appliances. If you did not ask for them, you can have them removed.',
      },
    ],
    controlli: [
      'The POD (electricity supply point code) is the same as on your first bill.',
      'The kWh are close to those of the same period last year.',
      'The reading is not marked as estimated.',
      'The total divided by the kWh gives a number you recognise.',
    ],
    quantoCiVuole: [
      'The first full read takes about ten minutes. After that it takes two.',
      'The check costs nothing. A correction can be worth anything from a few euros to a few hundred, depending on the error.',
      'Writing to your supplier to ask for a correction is free. You do not need a middleman.',
    ],
    quandoNo: [
      'The bill includes an adjustment for several months: the consumption is not just for the period written at the top.',
      'You have just changed supplier: the first bill may include closing the old contract.',
      'The supply is new and you have no earlier bill to compare with.',
      'The meter is faulty or out of reach: the reading is missing and consumption has to be estimated.',
    ],
    seSbagli: [
      {
        titolo: 'You pay an estimate that is too high',
        testo:
          'The debt does not vanish: the next adjustment corrects it. But if the estimate is far off, ask for a fix straight away with your self-reading.',
      },
      {
        titolo: 'You do not check the POD (electricity supply point code)',
        testo:
          'You could be paying the bill of another house or another person. In that case, ask your supplier for a refund and report the error at once.',
      },
      {
        titolo: 'You divide by the wrong kWh',
        testo:
          'You compare two offers on different numbers and pick the wrong one. Do the sum again: total divided by the kWh you used.',
      },
    ],
  },

  'come-leggere-bolletta-gas': {
    dueRighe:
      'You read a gas bill like an electricity bill, but consumption is measured in cubic metres and then turned into energy.',
    paroleSemplici: [
      'The gas comes out of the meter in Smc, or standard cubic metres: the volume of gas you used.',
      'Your bill charges you for energy, not volume. So the supplier multiplies the Smc by a number that depends on the heating value of the gas.',
      'Example: 100 Smc become about 1,050 kWh. If you pay €0.50 per Smc of gas, that is €50 before the other items.',
      'Fixed fees for gas are higher than for electricity. You pay them even in August, when the heating is off.',
      'At the bottom you find system charges, transport and taxes. As with electricity, the total is higher than the gas alone.',
    ],
    glossario: [
      {
        termine: 'PDR',
        spiegazione:
          'The code of your gas meter. Like the POD (electricity supply point code) for electricity, it stays the same when you change supplier.',
      },
      {
        termine: 'Smc',
        spiegazione:
          'The standard cubic metre. It measures the volume of gas under fixed conditions, so the number can be compared.',
      },
      {
        termine: 'Heating value',
        spiegazione:
          'How much energy one cubic metre of gas holds. It changes little from area to area, and it is used to switch from Smc to kWh.',
      },
      {
        termine: 'Fixed fee',
        spiegazione: 'The part of the bill you pay even if you use no gas. It covers the meter and the contract.',
      },
      {
        termine: 'Self-reading',
        spiegazione: 'The number you read on the meter and send to your supplier. It keeps estimated bills away.',
      },
      {
        termine: 'Excise duty',
        spiegazione: 'A tax on the Smc you use. The State collects it, and it also applies to gas used for heating.',
      },
    ],
    passi: [
      {
        titolo: 'Start with the meter and the PDR (gas supply point code)',
        testo:
          'Open the meter box and read the number. Then find the PDR (gas supply point code) on the bill: it must match the one in your contract.',
      },
      {
        titolo: 'Read the Smc for the period',
        testo:
          'Subtract the starting reading from the ending reading. That gives the Smc you used. If the bill also shows kWh, check that the ratio is about ten to one.',
      },
      {
        titolo: 'Split the fixed items from the rest',
        testo:
          'Fixed fees are always there, even with zero consumption. The items that follow consumption grow with the Smc. Knowing which part weighs most shows you where you can save.',
      },
      {
        titolo: 'Send your self-reading',
        testo:
          'Every month, or when your supplier asks, type the number on its website or app. Then the bill is not estimated.',
      },
      {
        titolo: 'Compare the same period',
        testo:
          'Gas is used in winter. Compare your January bill with January last year, not with July.',
      },
    ],
    controlli: [
      'The PDR (gas supply point code) on your bill belongs to your meter.',
      'The ratio between Smc and kWh is about ten to one.',
      'The fixed fees are shown separately.',
      'There are no extra services you did not ask for.',
    ],
    quantoCiVuole: [
      'Reading a gas bill takes about ten minutes the first time.',
      'A self-reading takes two minutes a month. That is enough to avoid estimates.',
      'A correction for a wrong reading costs nothing. Refunds arrive on your bill, usually within two bills.',
    ],
    quandoNo: [
      'The meter is in a locked or blocked room: you must ask the owner or the building manager.',
      'You use a gas cylinder or a tank: there is no bill, and different rules apply.',
      'The house has been empty for months: you still pay the fixed fees, and zero consumption does not cancel them.',
      'The building has one shared meter: the manager splits the cost, not the supplier.',
    ],
    seSbagli: [
      {
        titolo: 'You do not send the self-reading',
        testo:
          'Your supplier estimates and the adjustment comes later. In winter the estimate can be much lower than reality, and the final bill hurts.',
      },
      {
        titolo: 'You compare Smc with kWh',
        testo:
          'They are different units, so the numbers do not compare. To compare two offers, use the same unit and the same period.',
      },
      {
        titolo: 'You forget the fixed fees',
        testo:
          'An offer with a good price per cubic metre can cost more than another one if its fixed fees are high. Always look at the yearly total.',
      },
    ],
  },

  'costo-al-kwh': {
    dueRighe:
      'The cost of a kWh is the total bill divided by the kWh you used. It is the only number that lets you compare two offers.',
    paroleSemplici: [
      'The price in the offer is not what you pay. It covers only energy, not transport, system charges and taxes.',
      'Take a real bill and divide the total by the kWh. If you paid €82.50 for 250 kWh, each kWh cost you €0.33.',
      'On the same bill, energy may cost €0.15 per kWh. The rest is other items, and no offer can lower them.',
      'To compare two offers, do the same sum with your yearly consumption. Do not use the advertised price.',
      'The calculator below does the first part: kWh and energy price, plus tax.',
    ],
    glossario: [
      {
        termine: 'kWh',
        spiegazione: 'The kilowatt hour, the unit used to measure the electricity you use.',
      },
      {
        termine: 'Flat rate',
        spiegazione: 'One price for every hour of the day. It is the opposite of a two-rate plan.',
      },
      {
        termine: 'Fixed fee',
        spiegazione: 'The part of the bill you pay even if you use nothing. It depends on the meter and the contract.',
      },
      {
        termine: 'system charges',
        spiegazione: 'Items set by law, the same for everyone. They do not depend on the offer you pick.',
      },
      {
        termine: 'Annual consumption',
        spiegazione: 'The kWh you use in twelve months. It is the number to enter when you work out what an offer costs.',
      },
      {
        termine: 'Value added tax',
        spiegazione: 'The tax added on top. On household electricity it is 10%, so one tenth of the price.',
      },
    ],
    passi: [
      {
        titolo: 'Get a full bill',
        testo:
          'You need a bill with the total and the kWh. With only the offer price, you cannot work out the real cost.',
      },
      {
        titolo: 'Divide the total by the kWh',
        testo:
          'Use the total with tax. The result is the real cost of a kWh: what you actually pay.',
      },
      {
        titolo: 'Separate energy from the other items',
        testo:
          'See how much the energy supply weighs. The rest does not change with the supplier, so it does not belong in the comparison.',
      },
      {
        titolo: 'Do the sums for a whole year',
        testo:
          'Multiply the cost per kWh of the new offer by your yearly kWh. Add the fixed fees. Only then do you see the difference.',
      },
    ],
    controlli: [
      'You used the total with taxes, not the offer price.',
      'The kWh are the ones for the period shown at the top.',
      'You added the fixed fees to the yearly comparison.',
      'You used the same time of year for both offers.',
    ],
    quantoCiVuole: [
      'The sum takes two minutes on your phone calculator.',
      'Changing supplier is free and needs no technician. The meter stays the same.',
      'A realistic saving is between 5% and 15% of the bill, no more.',
    ],
    quandoNo: [
      'The bill includes an adjustment: the cost per kWh for the period cannot be compared.',
      'You are on a two-rate plan: the average cost depends on when you use power.',
      'The house is empty for months: the fixed fees weigh a lot and spoil the comparison.',
      'The bill includes extra services: remove them before you calculate.',
    ],
    seSbagli: [
      {
        titolo: 'You compare only the energy price',
        testo:
          'You pick an offer that looks cheaper and pay more. Compare the yearly total, not the price in euros per kWh.',
      },
      {
        titolo: 'You forget the tax',
        testo: 'The tax on household electricity is 10%. A price without tax is one tenth lower than the real one.',
      },
      {
        titolo: 'You use made-up consumption',
        testo:
          'If you declare 2,000 kWh and use 3,500, the estimate is wrong. Take your consumption from the meter or from your last yearly bill.',
      },
    ],
  },

  'bolletta-stimata-o-effettiva': {
    dueRighe:
      'An estimated bill works out consumption without reading the meter. An actual bill starts from a number someone read.',
    paroleSemplici: [
      'When your supplier does not read the meter, it estimates consumption from your earlier months.',
      'An estimate is not a mistake: it is a shortcut. It becomes a problem when it drifts away from real consumption.',
      'Example: you pay for an estimated 200 kWh and you used 260. The next adjustment asks you for the 60 kWh difference all at once.',
      'You can avoid this by sending the meter number yourself. It is called a self-reading, and most suppliers accept it every month.',
      'The bill must tell you whether the reading is actual, estimated or sent by you. Look for that word next to the consumption.',
    ],
    glossario: [
      {
        termine: 'Self-reading',
        spiegazione: 'The meter number you read and send to your supplier, by website, app or phone.',
      },
      {
        termine: 'Adjustment',
        spiegazione:
          'The correction that comes later. If the estimates were different from real consumption, the difference is charged or refunded.',
      },
      {
        termine: 'Actual reading',
        spiegazione: 'A reading really taken from the meter, by the supplier or the distributor.',
      },
      {
        termine: 'Distributor',
        spiegazione:
          'The company that runs the meters and the network. It is not the supplier that sends your bill, but it is the one that reads the meters.',
      },
      {
        termine: 'kWh',
        spiegazione: 'The kilowatt hour: the unit that measures electricity consumption.',
      },
    ],
    passi: [
      {
        titolo: 'Look for the right word',
        testo:
          'Actual, estimated or customer reading must appear next to the consumption. If it is missing, ask your supplier to show it.',
      },
      {
        titolo: 'Read the meter',
        testo:
          'Write down the number and the date. Compare it with the starting reading on your bill: the difference shows what you really used.',
      },
      {
        titolo: 'Send your self-reading',
        testo:
          'Send the number from the supplier website or app. Keep the confirmation: you need it if the next bill ignores the data.',
      },
      {
        titolo: 'Check the adjustment',
        testo:
          'When it arrives, check that the kWh charged match the difference you worked out. If they do not, ask for the details.',
      },
    ],
    controlli: [
      'The bill says whether the reading is estimated.',
      'The meter number matches the one you sent.',
      'The adjustment does not exceed the real difference.',
      'The reading date falls inside the billing period.',
    ],
    quantoCiVuole: [
      'A self-reading takes two minutes a month.',
      'You can ask for a correction in minutes, and it is free.',
      'The adjustment usually arrives within one or two bills. It is not a penalty.',
    ],
    quandoNo: [
      'The meter is blocked or broken: an estimate is the only way until it is fixed.',
      'You changed supplier: the closing reading can take a few weeks.',
      'You rent and the meter is in a locked room: the owner has to help.',
      'Your consumption has changed a lot, for example because a new family moved in: the estimate is more likely to be wrong.',
    ],
    seSbagli: [
      {
        titolo: 'You wait for the adjustment',
        testo:
          'The bill arrives all at once and hits one month hard. Send a self-reading as soon as you see an estimate.',
      },
      {
        titolo: 'You do not write down the reading you sent',
        testo: 'Without a confirmation it is hard to prove you sent it. Keep the email or the screenshot.',
      },
      {
        titolo: 'You think the estimate is a supplier mistake',
        testo:
          'The contract allows estimates. It only becomes a mistake when the number is far from real consumption, and then the adjustment corrects it.',
      },
    ],
  },

  'cambiare-fornitore': {
    dueRighe:
      'Changing electricity or gas supplier is free and does not touch the meter. Only the company that sends you the bill changes.',
    paroleSemplici: [
      'Pick the offer, sign the contract and wait for the switch date. Nothing gets disconnected and no technician comes to your door.',
      'You need three pieces of data: the meter code, your tax code (codice fiscale) and the supply address.',
      'Example: you sign on 10 March with effect from 1 May. Until 30 April you pay the old supplier.',
      'The old supplier sends you a closing bill for the consumption up to the switch. It is not a penalty.',
      'Before you sign, look at the yearly total, not the discount on the first month.',
    ],
    glossario: [
      {
        termine: 'POD',
        spiegazione: 'The code of the electricity meter. The new supplier needs it to take over the supply.',
      },
      {
        termine: 'PDR',
        spiegazione: 'The gas meter code. It does the same job as the POD (electricity supply point code), for gas.',
      },
      {
        termine: 'Effective date',
        spiegazione: 'The date the new contract starts. From that day you pay the new supplier.',
      },
      {
        termine: 'Closing bill',
        spiegazione: 'The old supplier’s last bill. It covers consumption up to the switch date.',
      },
      {
        termine: 'tax code',
        spiegazione: 'The code that identifies you as a customer. It is used to register the contract.',
      },
      {
        termine: 'Fixed price offer',
        spiegazione:
          'A price locked for a set period, usually twelve or twenty-four months. After that it ends and moves to the variable price.',
      },
    ],
    passi: [
      {
        titolo: 'Prepare the three details',
        testo:
          'Open a bill and copy the meter code, your tax code (codice fiscale) and the exact supply address.',
      },
      {
        titolo: 'Compare the yearly total',
        testo:
          'Use your yearly consumption and add energy, fixed fees and taxes. A discount on the first month does not tell you what you spend in a year.',
      },
      {
        titolo: 'Sign and wait for the date',
        testo:
          'The contract shows the effective date. The switch happens without a break: on that day you do not have to do anything.',
      },
      {
        titolo: 'Check your closing bill',
        testo:
          'Check that consumption runs up to the switch date. Then check the first bill from the new supplier: it must start on the same day.',
      },
    ],
    controlli: [
      'The meter code is the right one.',
      'The effective date is written in the contract.',
      'The closing bill ends on the day of the switch.',
      'The first new bill does not charge the same consumption twice.',
    ],
    quantoCiVuole: [
      'The request takes ten minutes. The switch usually happens in a week or two.',
      'Changing supplier is free. The meter stays the same and you pay no penalties.',
      'Realistic savings are between 5% and 15% of your yearly bill.',
    ],
    quandoNo: [
      'You have unpaid bills with the old supplier: the switch may be blocked.',
      'The supply is in someone else’s name: you need their consent.',
      'Your building has one shared supply: the contract belongs to the building manager.',
      'You have a meter to connect or a new house: you must activate a supply first.',
    ],
    seSbagli: [
      {
        titolo: 'You assume the switch is done without a confirmation',
        testo:
          'The switch can slip because of a data error. Check the new supplier’s confirmation and the effective date.',
      },
      {
        titolo: 'You leave bills unpaid',
        testo:
          'The old supplier can block the switch. Pay or dispute the amounts before you sign a new contract.',
      },
      {
        titolo: 'You pick only on the discount',
        testo:
          'A discount on the first month is worth a few euros. Look at the price per kilowatt hour and the fixed fee over twelve months.',
      },
    ],
  },

  'bolletta-troppo-alta': {
    dueRighe:
      'A high bill usually has one clear cause: consumption, estimates, adjustments or extra services. You find it by comparing numbers.',
    paroleSemplici: [
      'Before you call your supplier, compare the bill with the same period last year.',
      'Look at three numbers: the kWh used, the price of each kWh and the period billed.',
      'Example: the bill has doubled, but the kWh are the same. Then the problem is the price or the extra items.',
      'If the kWh went up, look for the cause at home: heating, new appliances, leaks or an adjustment.',
      'A bill covering three months always looks huge. Check how many weeks it covers.',
    ],
    glossario: [
      {
        termine: 'Extra cover',
        spiegazione: 'A paid add-on, such as help with household appliances. You can remove it.',
      },
      {
        termine: 'Power limit',
        spiegazione:
          'The most power the meter lets you draw, in kW. If you raise it, the fixed fee goes up.',
      },
      {
        termine: 'Self-reading',
        spiegazione: 'The meter number you send to your supplier. It helps avoid estimates.',
      },
      {
        termine: 'Adjustment',
        spiegazione: 'The difference between what you paid on estimates and what you really used.',
      },
      {
        termine: 'Fixed fee',
        spiegazione: 'The part you pay even with zero consumption. It depends on the meter and the power limit.',
      },
      {
        termine: 'energy supply',
        spiegazione: 'The item that pays for the energy you used. It is the one that changes from supplier to supplier.',
      },
    ],
    passi: [
      {
        titolo: 'Compare consumption and period',
        testo:
          'Put a bill next to one from a year ago. If the number of days is similar but the kWh are not, your consumption really changed.',
      },
      {
        titolo: 'Look for estimates and adjustments',
        testo:
          'Check whether the reading is estimated and whether there is an adjustment. Many high bills are just catch-ups from earlier months.',
      },
      {
        titolo: 'Check the price and the power limit',
        testo:
          'Multiply the cost of one kilowatt hour by the kWh you used. Then check whether your power limit went up. Both raise the total.',
      },
      {
        titolo: 'Look for extra services',
        testo:
          'Scroll to the items near the bottom. Add-ons, cover and assistance add up, and often nobody asked for them.',
      },
      {
        titolo: 'Ask for the breakdown',
        testo:
          'If the numbers do not add up, write to your supplier and ask how each item was worked out. The reply usually arrives within thirty days.',
      },
    ],
    controlli: [
      'You compared the same period last year.',
      'You checked whether the reading is estimated.',
      'You checked the power limit.',
      'You looked for extra services to remove.',
    ],
    quantoCiVuole: [
      'The check takes about fifteen minutes with two bills in your hand.',
      'Asking for details is free, and the reply comes within about a month.',
      'Removing an extra service usually saves a few euros a month, not hundreds.',
    ],
    quandoNo: [
      'Your household changed: new family members, new heating, new appliances. Then the consumption is real.',
      'The bill covers a longer period than usual: a month-to-month comparison will not work.',
      'Your meter is faulty: consumption can be estimated for months.',
      'Your price is variable and the market went up: the total grows even with no mistakes.',
    ],
    seSbagli: [
      {
        titolo: 'You assume a mistake straight away',
        testo: 'You waste time and miss the cause. Start from the three numbers: consumption, price, period.',
      },
      {
        titolo: 'You pay without understanding',
        testo:
          'You only have to pay the part of a disputed bill that you do not dispute. Write to your supplier and keep the letter.',
      },
      {
        titolo: 'You do not ask for details',
        testo:
          'Without the item-by-item breakdown you cannot prove the error. Ask in writing and keep the answer.',
      },
    ],
  },

  'mercato-libero-e-tutelato': {
    dueRighe:
      'The old protected market is no longer the rule. The Gradual Protection Service is temporary, and it ends on 1 April 2027 for customers who are not vulnerable. The protected service stays only for vulnerable people, under strict rules.',
    paroleSemplici: [
      'In the free market the price is set by the offer you sign with your supplier. You can change whenever you want.',
      'In the protected service the price is set by the energy authority and updated at intervals. It is not necessarily lower.',
      'Example: two families with the same consumption can pay €600 or €750 a year, just because of the offer they picked.',
      'Since the end of the protected service, people who chose nothing moved to an offer from their own supplier. It is called a safeguard offer.',
      'Some people can stay in the protected service. They are the vulnerable: people over 75, social bonus recipients and people with a severe disability.',
    ],
    glossario: [
      {
        termine: 'Free market',
        spiegazione: 'The system where each supplier makes its own offers and the customer picks one.',
      },
      {
        termine: 'Protected service',
        spiegazione:
          'The old system, with a price set by the authority. It stays only for some groups of people, not for everyone.',
      },
      {
        termine: 'Vulnerable',
        spiegazione:
          'A person with the right to protected conditions: over 75, severe disability, social bonus or a home in a flood zone.',
      },
      {
        termine: 'Energy authority',
        spiegazione:
          'The public body that sets the rules of the sector and, in the protected service, also the price. It is ARERA (Italian energy regulator), the Regulatory Authority for Energy, Networks and the Environment.',
      },
      {
        termine: 'Safeguard offer',
        spiegazione:
          'The offer given to people who chose no new supplier after the protected service ended. It is not the protected service.',
      },
      {
        termine: 'Social bonus',
        spiegazione:
          'A discount on the bill for households with low income. Your ISEE (means-tested income indicator) decides whether you get it, and it arrives on the bill without a separate application.',
      },
    ],
    passi: [
      {
        titolo: 'Find your market on the bill',
        testo:
          'Look for the words free market or protected service on the first page. If you cannot find them, ask your supplier in writing.',
      },
      {
        titolo: 'Check whether you are vulnerable',
        testo:
          'Look at age, disability and whether you get the social bonus. If you qualify, you can ask to move back to the protected service.',
      },
      {
        titolo: 'Look at the date, not the name',
        testo:
          'The safeguard offer keeps getting new names. What matters is the end date and the price, not the label.',
      },
      {
        titolo: 'Choose on the yearly total',
        testo:
          'Take your yearly consumption and compare the total cost of the offers. Then check the length, whether the price is fixed or variable, and any exit costs.',
      },
    ],
    controlli: [
      'The bill says which market you are in.',
      'You know the end date of your offer.',
      'You know whether you qualify for the protected service as a vulnerable person.',
      'You compared the yearly total, not the price at one moment.',
    ],
    quantoCiVuole: [
      'Finding out your market takes five minutes.',
      'Comparing three offers takes half an hour, with your yearly consumption to hand.',
      'Changing supplier is free and takes ten minutes of paperwork.',
    ],
    quandoNo: [
      'The supply is in someone else’s name: that person decides.',
      'The house is a second home: the social bonus does not apply.',
      'Your building has one shared supply: the building manager decides.',
      'You owe money to your supplier: the switch can be blocked until you pay.',
    ],
    seSbagli: [
      {
        titolo: 'You think the protected service is open to everyone',
        testo:
          'After 2024, it is not. If you are not vulnerable, your only route is to pick an offer on the free market.',
      },
      {
        titolo: 'You confuse “vulnerable” with “household customer”',
        testo:
          'Living in your own home is not enough. The law asks for specific conditions, such as age or the social bonus.',
      },
      {
        titolo: 'You wait until the last day',
        testo:
          'Without a choice you land on the safeguard offer, which usually costs more than the best offers around.',
      },
    ],
  },
};
