import type { Spiegazione } from '../tipi';

export const spiegazioniExtra: Record<string, Spiegazione> = {
  'volantini-e-marca-supermercato': {
    dueRighe:
      'To save at the supermarket, compare the price per kilo or per litre. Then check whether the flyer discount is real and read the ingredients.',
    paroleSemplici: [
      'The big price on the pack is not enough. A 2 kg pack can cost more than two 1 kg packs.',
      'Look at the price per kg or per litre. It is on the shelf label and lets you compare different products.',
      'A flyer may say “30% off”. The discount must start from the lowest price of the last 30 days. If the price was already low, the discount is small or fake.',
      'A store brand may come from the same factory as a famous brand. That does not make it the same product: the recipe can change.',
      'Example: 1 kg of pasta at €1.50 costs €1.50 per kg. 2 kg at €2.60 costs €1.30 per kg. You save €0.20 per kilo.',
    ],
    glossario: [
      { termine: 'Unit price', spiegazione: 'The price of 1 kg, 1 litre or 1 metre. It lets you compare packs of different weights.' },
      { termine: 'Flyer', spiegazione: 'The sheet or page with the supermarket offers.' },
      { termine: 'Production plant', spiegazione: 'The place where the product was made. On the label you find a code or a name.' },
      { termine: 'Ingredients', spiegazione: 'What is inside the product. They are listed in order, from most to least.' },
    ],
    passi: [
      {
        titolo: 'Compare the price per kilo or per litre',
        testo: 'Look at the small number on the shelf label. If it is missing, divide the price by the grams or litres in the pack.',
      },
      {
        titolo: 'Check the price first',
        testo: 'Before you trust a discount, look at what the product cost in the 30 days before. The lowest price is the starting point.',
      },
      {
        titolo: 'Compare ingredients and factory',
        testo: 'Put the store brand and the well-known brand side by side. Read the ingredients and the weight. The same factory does not promise the same recipe.',
      },
      {
        titolo: 'Check the receipt',
        testo: 'At the till, look at the price you paid. If it differs from the shelf label, ask for a check straight away.',
      },
    ],
    controlli: [
      'You looked at the price per kilo or per litre.',
      'You checked the flyer price against the price of the 30 days before.',
      'You read the ingredients before choosing the store brand.',
      'You checked the receipt.',
    ],
    quantoCiVuole: [
      'Comparing two packs takes a few seconds.',
      'Reading a flyer takes five minutes.',
      'On €60 of shopping a week, a 10% saving is €6 a week, about €24 a month.',
    ],
    quandoNo: [
      'The price per kg is missing and you do not know the exact weight of the pack.',
      'The discount is on something you never use: saving money is no use if you buy one more thing.',
      'The big pack goes bad before you finish it.',
    ],
    seSbagli: [
      { titolo: 'You look only at the big price', testo: 'Compare packs of different weights. Do the sum again with the price per kilo.' },
      { titolo: 'You believe every flyer discount', testo: 'Look at the lowest price of 30 days ago. If it was already low, the discount is fake.' },
    ],
    faq: [
      {
        domanda: 'Is a store brand the same as the famous brand?',
        risposta: 'It may come from the same factory, but the recipe and the quality can be different. Look at the ingredients and the price per kilo.',
      },
    ],
  },
  'abbonamenti-dimenticati': {
    dueRighe:
      'Subscriptions renew on their own. Check your bank statement, note the renewal dates and cancel before the deadline. Then keep written proof.',
    paroleSemplici: [
      'Every month money leaves your account for subscriptions you may no longer use: streaming, gym, cloud storage, magazines.',
      'A ten-minute check can find forgotten charges and save you hundreds of euros a year.',
      'Before you cancel, look at the contract: the renewal date and the notice period are written there.',
      'For contracts signed online or outside a shop, you usually have 14 days to withdraw. Check how the withdrawal must be sent.',
      'Example: streaming €12.99 + gym €39 + cloud €2.99 = €54.97 a month, which is €659.64 a year. Drop the gym and you save €468 a year.',
    ],
    glossario: [
      { termine: 'Bank statement', spiegazione: 'The bank document that lists money in and money out.' },
      { termine: 'Notice period', spiegazione: 'How far in advance you must tell the supplier, so you do not pay for another term.' },
      { termine: 'Automatic renewal', spiegazione: 'A contract that carries on by itself, with no new signature.' },
      { termine: 'Withdrawal', spiegazione: 'The right to cancel a contract within a set time.' },
    ],
    passi: [
      { titolo: 'Look for repeating charges', testo: 'Open your bank statement for the last three months. Mark every payment that comes back with the same amount.' },
      { titolo: 'Note the date and the notice period', testo: 'For each subscription, find when it renews and how many days in advance you must cancel.' },
      { titolo: 'Send the cancellation in writing', testo: 'Use the customer area, email or recorded letter named in the contract. Keep the confirmation.' },
      { titolo: 'Check the next month', testo: 'See whether the charge is gone. If it comes back, write to the supplier with proof of the cancellation.' },
    ],
    controlli: [
      'You listed the repeating charges of the last three months.',
      'You found the renewal date and the notice period for each subscription.',
      'You kept the written confirmation of the cancellation.',
      'You checked the following month’s bank statement.',
    ],
    quantoCiVuole: [
      'Reading the bank statement takes ten minutes.',
      'A forgotten subscription costs €5 to €15 a month, which is €60 to €180 a year.',
      'Cancelling usually takes an email or a form in the customer area.',
    ],
    quandoNo: [
      'The contract still has a minimum term to run.',
      'The subscription is in the name of someone else in the family.',
      'The cancellation needs a notice period that has already passed.',
    ],
    seSbagli: [
      { titolo: 'You cancel by phone', testo: 'Without written confirmation it is hard to prove you cancelled. Always send an email or a message in the customer area.' },
      { titolo: 'You do not check the next month', testo: 'A charge can still come through by mistake. Check your next statement.' },
    ],
    faq: [
      {
        domanda: 'Can I withdraw from an online subscription?',
        risposta: 'For contracts signed at a distance or outside a shop, you usually have 14 days to withdraw. The period grows to 30 days for unrequested visits to your home or organised trips.',
      },
    ],
  },
  'trasporti-abbonamenti-e-spese': {
    dueRighe:
      'Compare monthly and yearly passes on your real travel days. Then claim the pass in your tax return: 19% on up to €250, which is €47.50 at most.',
    paroleSemplici: [
      'Before you pick a pass, count how many days you really take the bus, train or metro.',
      'If you travel five days a week, that is about 20 days a month. Multiply the monthly pass by 12 and compare it with the yearly one.',
      'For your tax return, a public transport pass gives a 19% deduction on up to €250.',
      'Example: a yearly pass at €300. The deduction is worked out only on €250: 19% of €250 is €47.50 less tax.',
    ],
    glossario: [
      { termine: 'Deduction', spiegazione: 'A cut in your tax. It is not a refund: it only helps if you have tax to pay.' },
      { termine: 'Yearly pass', spiegazione: 'A travel ticket valid for 12 months. It usually costs less than 12 monthly ones.' },
      { termine: 'IRPEF (Italian personal income tax)', spiegazione: 'The main tax on the money you earn.' },
    ],
    passi: [
      { titolo: 'Count your travel days', testo: 'Write down how many days a week you use public transport. Multiply by four to get the days per month.' },
      { titolo: 'Compare monthly and yearly', testo: 'Do monthly × 12 and compare it with the yearly price. If the yearly pass costs less, it wins when you travel all year round.' },
      { titolo: 'Keep the invoice', testo: 'For the deduction you need proof of a traceable payment and a document in your name.' },
      { titolo: 'Enter the cost in your 730', testo: 'Add the item if the pre-filled return does not show it. The ceiling is €250 and the deduction is 19%.' },
    ],
    controlli: [
      'You counted your real travel days.',
      'You compared monthly × 12 with the yearly pass.',
      'You kept the invoice or receipt for the pass.',
      'You entered the cost in your 730.',
    ],
    quantoCiVuole: [
      'The sum takes two minutes.',
      'Storing receipts means a folder or a photo on your phone.',
      'The highest deduction is €47.50 a year per person.',
    ],
    quandoNo: [
      'You travel for only a few months: the yearly pass can cost more than two monthly ones.',
      'You always walk or cycle: you have no cost to deduct.',
      'You bought single tickets in cash and got no receipt.',
    ],
    seSbagli: [
      { titolo: 'You buy the yearly pass out of habit', testo: 'If you travel little, start from the monthly pass and compare the cost.' },
      { titolo: 'You lose your receipt', testo: 'Without proof of payment you cannot claim the deduction.' },
    ],
    faq: [
      {
        domanda: 'How much can I get back for my pass?',
        risposta: 'The deduction is 19% on up to €250 of spending. The most you can get is €47.50 a year.',
      },
    ],
  },
  'casa-spese-da-controllare': {
    dueRighe:
      'A home costs more than the rent. Add bills, building fees, internet and TARI (waste tax). Then check whose name the contracts are in, and read the clauses.',
    paroleSemplici: [
      'A €700 rent can become €900 a month once you add bills, building fees and internet.',
      'Before you sign, ask who pays each cost and whose name the electricity and gas are in.',
      'On your bills, look for the POD (electricity supply point code) for electricity and the PDR (gas supply point code) for gas. You need them to change supplier or close a contract.',
      'TARI (waste tax) is the local rubbish tax. It is usually paid in several instalments during the year: divide it by 12 to see what it costs each month.',
      'Example: rent €700 + electricity and gas €90 + building fees €50 + internet €25 = €865 a month. TARI (waste tax) comes on top.',
    ],
    glossario: [
      { termine: 'POD', spiegazione: 'The code of the electricity meter. It stays the same when you change supplier.' },
      { termine: 'PDR', spiegazione: 'The code of the gas meter. It stays the same when you change supplier.' },
      { termine: 'TARI', spiegazione: 'The municipal waste tax.' },
      { termine: 'Security deposit', spiegazione: 'Money the owner holds as a guarantee. It must be written in the contract.' },
    ],
    passi: [
      { titolo: 'Make a full monthly list', testo: 'Add rent, bills, building fees, internet and TARI (waste tax) divided by 12. That is the real cost of each month.' },
      { titolo: 'Ask whose name the contracts are in', testo: 'Check whether electricity and gas are in your name or the owner’s. You need this to change supplier.' },
      { titolo: 'Find the POD (electricity supply point code) and the PDR (gas supply point code)', testo: 'Look for the codes on the bills. You need them for any change to the supply.' },
      { titolo: 'Read the terms before you sign', testo: 'Check the length, the notice period, the deposit and who pays which cost. Ask for a copy of the contract before signing.' },
    ],
    controlli: [
      'You added up all the monthly costs, TARI (waste tax) included.',
      'You know whose name the electricity and gas contracts are in.',
      'You found the POD (electricity supply point code) and the PDR (gas supply point code).',
      'You read the terms before signing.',
    ],
    quantoCiVuole: [
      'The full sum takes five minutes.',
      'Reading the contract takes ten minutes.',
      'Knowing who pays the bills avoids arguments and surprises after the move.',
    ],
    quandoNo: [
      'The bill is in the owner’s name and you do not want to change supplier.',
      'The building fees are not approved yet and you do not have a final figure.',
      'You have already signed the contract: you can check the clauses, but changing them may need an agreement.',
    ],
    seSbagli: [
      { titolo: 'You look only at the rent', testo: 'Add bills, building fees, internet and TARI (waste tax). The real cost can be much higher.' },
      { titolo: 'You sign without reading', testo: 'Always ask for a copy and check the length, the notice period and the deposit before signing.' },
    ],
  },
};
