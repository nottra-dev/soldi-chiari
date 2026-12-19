import type { Spiegazione } from '../tipi';

export const spiegazioniExtra: Record<string, Spiegazione> = {
  'volantini-e-marca-supermercato': {
    dueRighe:
      'To save money at the supermarket, compare the price per kilo or per litre. Then check if the discount on the flyer is real and read the ingredients.',
    paroleSemplici: [
      'The big price on the package is not enough. A 2kg pack can cost more than two 1kg packs.',
      'Look at the price per kg or per litre. It\'s written on the shelf and makes you compare different products.',
      'A flyer may say “30% off”. The discount must start from the lowest price in the last 30 days. If the price was already low, the discount is small or fake.',
      'The supermarket brand may come out of the same factory as a famous brand. It doesn\'t mean it\'s the same: the recipe can change.',
      'Example: 1kg pasta for €1.50 costs €1.50 per kg. 2kg pasta for €2.60 costs €1.30 per kg. You save €0.20 per kilo.',
    ],
    glossario: [
      { termine: 'Unit price', spiegazione: 'The price of 1 kg, 1 liter or 1 meter. It is used to compare packages of different weights.' },
      { termine: 'Flyer', spiegazione: 'The sheet or page with the supermarket offers.' },
      { termine: 'Establishment', spiegazione: 'The place where the product was processed. On the label you will find a code or name.' },
      { termine: 'Ingredients', spiegazione: 'What\'s inside the product. They are written in order, from most to least.' },
    ],
    passi: [
      {
        titolo: 'Compare the price per kilo or per litre',
        testo: 'Look at the small number on the shelf. If it isn\'t there, divide the price by the grams or liters of the package.',
      },
      {
        titolo: 'Check the price first',
        testo: 'Before you believe in a discount, look at how much the product cost in the 30 days before. The lowest price is the starting point.',
      },
      {
        titolo: 'Compare ingredients and factory',
        testo: 'Place the supermarket brand and the well-known brand next to each other. Read ingredients and weight. The same establishment does not guarantee the same recipe.',
      },
      {
        titolo: 'Check the receipt',
        testo: 'At the checkout, look at the price paid. If it is different from the tag, ask to check immediately.',
      },
    ],
    controlli: [
      'I looked at the price per kilo or per litre.',
      'I checked the price on the flyer with that of the 30 days before.',
      'I read the ingredients before choosing the supermarket brand.',
      'I checked the receipt.',
    ],
    quantoCiVuole: [
      'Comparing two packs takes a few seconds.',
      'Reading a flyer takes five minutes.',
      'On a spend of €60 per week, 10% savings are €6 per week, i.e. approximately €24 per month.',
    ],
    quandoNo: [
      'The price per kg is not written and you do not have the exact weight of the package.',
      'The discount is on a product you don\'t use: saving is no use if you buy one more thing.',
      'The large package gets ruined before I finish it.',
    ],
    seSbagli: [
      { titolo: 'Just look at the big price', testo: 'Compare packages of different weights. Recalculate with the price per kilo.' },
      { titolo: 'Believe every discount in the flyer', testo: 'Look at the lowest price from 30 days ago. If it was already low, the discount is fake.' },
    ],
    faq: [
      {
        domanda: 'Is the supermarket brand the same as the famous brand?',
        risposta: 'It may come out of the same factory, but the recipe and quality may be different. Look at the ingredients and the price per kilo.',
      },
    ],
  },
  'abbonamenti-dimenticati': {
    dueRighe:
      'Subscriptions renew themselves. Check your account statement, mark the renewal dates and cancel before the deadline with a written confirmation.',
    paroleSemplici: [
      'Every month money comes out of the account for subscriptions that you may no longer use: streaming, gym, cloud, magazines.',
      'A ten-minute check can find forgotten charges and save you hundreds of dollars a year.',
      'Before canceling, look at the contract: renewal date and days of notice are written there.',
      'For contracts made online or outside the store, you generally have 14 days to withdraw. Check how the withdrawal is communicated.',
      'Example: streaming €12.99 + gym €39 + cloud €2.99 = €54.97 per month, i.e. €659.64 per year. If you remove the gym you save €468 per year.',
    ],
    glossario: [
      { termine: 'Account statement', spiegazione: 'The bank document with income and expenses.' },
      { termine: 'Forewarning', spiegazione: 'How long in advance do you have to give notice so as not to pay another period.' },
      { termine: 'Automatic renewal', spiegazione: 'The contract that continues on its own without a new signature.' },
      { termine: 'Withdrawal', spiegazione: 'The right to dissolve a contract within a certain time.' },
    ],
    passi: [
      { titolo: 'Look for repeat charges', testo: 'Open your bank statement for the last three months. Mark each payment that comes back with the same amount.' },
      { titolo: 'Mark the date and notice', testo: 'For each subscription, find when it renews and how many days before you have to cancel.' },
      { titolo: 'Send written cancellation', testo: 'Use the customer area, email or registered letter indicated in the contract. Keep the confirmation.' },
      { titolo: 'Check the next month', testo: 'See if the charge is gone. If he comes back, write to supplier with proof of cancellation.' },
    ],
    controlli: [
      'I have listed repeat charges from the last three months.',
      'I found the renewal date and notice of each subscription.',
      'I have kept the written confirmation of the cancellation.',
      'I checked the following month\'s bank statement.',
    ],
    quantoCiVuole: [
      'Reading the bank statement takes ten minutes.',
      'A forgotten subscription costs from €5 to €15 per month, i.e. from €60 to €180 per year.',
      'Cancellation usually requires an email or a form in the customer area.',
    ],
    quandoNo: [
      'The contract has a minimum period still running.',
      'The subscription is registered in the name of another person in the family.',
      'Cancellation requires notice that has already passed.',
    ],
    seSbagli: [
      { titolo: 'Cancel at item', testo: 'Without written confirmation it is difficult to prove the cancellation. Always send an email or message in the customer area.' },
      { titolo: 'You don\'t check the next month', testo: 'A charge can still arrive in error. Check your next statement.' },
    ],
    faq: [
      {
        domanda: 'Am I entitled to withdraw from an online subscription?',
        risposta: 'For distance contracts or contracts concluded outside the shop you normally have 14 days to withdraw. The deadline increases to 30 days for unsolicited visits to your home or organized excursions.',
      },
    ],
  },
  'trasporti-abbonamenti-e-spese': {
    dueRighe:
      'Compare monthly and yearly on actual travel days. Then deduct the subscription: 19% up to €250, i.e. a maximum of €47.50.',
    paroleSemplici: [
      'Before choosing a season ticket, count how many days you actually use the bus, train or subway.',
      'If you travel five days a week, that\'s about 20 days a month. Multiply the monthly by 12 and compare it to the annual.',
      'For tax returns, the public transport season ticket gives a 19% deduction up to €250.',
      'Example: annual subscription €300. The deduction is calculated only on €250: 19% of €250 is €47.50 less in taxes.',
    ],
    glossario: [
      { termine: 'Deduction', spiegazione: 'A tax reduction. It is not a refund: it is needed if you have enough tax to pay.' },
      { termine: 'Annual subscription', spiegazione: 'A travel document valid for 12 months. It usually costs less than 12 monthly.' },
      { termine: 'IRPEF', spiegazione: 'Personal income tax, i.e. the main tax on earnings.' },
    ],
    passi: [
      { titolo: 'Count the travel days', testo: 'Write how many days a week you use the means. Multiply by four to get the days per month.' },
      { titolo: 'Compare monthly and yearly', testo: 'Make monthly × 12 and compare it to annual. If the annual one costs less, it is better if you use the transport all year round.' },
      { titolo: 'Keep the invoice', testo: 'For the deduction you need a traceable payment and a document with your name.' },
      { titolo: 'Enter the expense in 730', testo: 'Add the item if it is not already in the precompiled. The ceiling is €250 and the deduction is 19%.' },
    ],
    controlli: [
      'I counted the actual travel days.',
      'I compared monthly × 12 with annual.',
      'I have kept the invoice or receipt for the subscription.',
      'I entered the expense in 730.',
    ],
    quantoCiVuole: [
      'Doing the calculation takes two minutes.',
      'Storing receipts requires a folder or photo on your phone.',
      'The maximum deduction is €47.50 per year per person.',
    ],
    quandoNo: [
      'You only use the means in a few months: the annual one can cost more than two monthly ones.',
      'You always travel on foot or by bike: you don\'t have an expense to deduct.',
      'You bought single tickets with cash without a receipt.',
    ],
    seSbagli: [
      { titolo: 'You buy the annual out of habit', testo: 'If you use the means little, start from the monthly and compare the costs.' },
      { titolo: 'You lose your receipt', testo: 'Without a payment document you cannot deduct the expense.' },
    ],
    faq: [
      {
        domanda: 'How much can I get back with the subscription?',
        risposta: 'The deduction is 19% on a maximum of €250 of spending. The maximum is €47.50 per year.',
      },
    ],
  },
  'casa-spese-da-controllare': {
    dueRighe:
      'The cost of the house is not just the rent. Sum bills, condominium, internet and TARI (waste tax). Then check who signs the contracts and read the clauses.',
    paroleSemplici: [
      'A €700 rent can become €900 a month when you add bills, condominium and internet.',
      'Before signing, ask who pays each expense and in whose name the electricity and gas are.',
      'On your bill, look for the POD (electricity supply point code) for electricity and the PDR (gas supply point code) for gas. They are used to change supplier or close the contract.',
      'The TARI (waste tax) is the waste tax. It is usually paid in several installments during the year: divide it by 12 to understand how much it weighs per month.',
      'Example: rent €700 + electricity and gas €90 + condominium €50 + internet €25 = €865 per month. The TARI (waste tax) is added separately.',
    ],
    glossario: [
      { termine: 'POD', spiegazione: 'The code of the light meter. It remains the same even if you change supplier.' },
      { termine: 'PDR', spiegazione: 'The gas meter code. It remains the same even if you change supplier.' },
      { termine: 'TARI', spiegazione: 'The municipal waste tax.' },
      { termine: 'Security deposit', spiegazione: 'A sum that the owner keeps as collateral. It must be written in the contract.' },
    ],
    passi: [
      { titolo: 'Make a complete monthly bill', testo: 'Sum rent, bills, condominium, internet and TARI (waste tax) divided by 12. That is the true cost of each month.' },
      { titolo: 'Ask who the owner is', testo: 'Check if electricity and gas are in your name or that of the owner. You need it to change supplier.' },
      { titolo: 'Find POD (electricity supply point code) and PDR (gas supply point code)', testo: 'Look for codes on bills. They are used for any supply practice.' },
      { titolo: 'Read the terms before signing', testo: 'Check duration, notice, deposit and expenses to be paid by whom. Ask for a copy of the contract before signing.' },
    ],
    controlli: [
      'I added up all the monthly expenses, TARI (waste tax) included.',
      'I know who the electricity and gas owner is.',
      'I found POD (electricity supply point code) and PDR (gas supply point code).',
      'I read the terms before signing.',
    ],
    quantoCiVuole: [
      'Doing the full count takes five minutes.',
      'Reading the contract takes ten minutes.',
      'Knowing who pays the bills avoids arguments and surprises after the move.',
    ],
    quandoNo: [
      'The bill is in the owner\'s name and you don\'t want to change supplier.',
      'The condominium expenses are still to be approved and you do not have a certain amount.',
      'The contract is already signed: you can check the clauses, but changing it may require an agreement.',
    ],
    seSbagli: [
      { titolo: 'Just look at the rent', testo: 'Add bills, condominium, internet and TARI (waste tax). The true cost can be much higher.' },
      { titolo: 'Sign without reading', testo: 'Always ask for a copy and check duration, notice and deposit before signing.' },
    ],
  },
};
