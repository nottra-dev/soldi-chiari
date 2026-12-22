export type TestoSemplice = {
  sommario: string;
  esempio: string;
};

export const sempliciGuide: Record<string, TestoSemplice> = {
  'come-leggere-bolletta-luce': {
    sommario: 'Every electricity bill has the same five pieces of information. Look for them in order and you will understand why you pay that amount.',
    esempio:
      'The meter goes from 10,500 to 10,750. You used 250 kWh. At €0.15 per kWh, the energy costs €37.50. With VAT (IVA, value added tax) at 10%, that is €41.25. The real bill adds transport and taxes.',
  },
  'come-leggere-bolletta-gas': {
    sommario: 'The meter counts gas in cubic metres, but your bill is written in energy. Here are the numbers to check.',
    esempio:
      'You use 100 Smc of gas. That is about 1,050 kWh. With gas at €0.50 per Smc, the gas itself costs €50. Then you add fixed fees, transport and taxes.',
  },
  'costo-al-kwh': {
    sommario: 'The price in your offer is only part of the story. To find the real cost, divide the whole bill by the kWh you used.',
    esempio:
      'The bill is €90 and you used 300 kWh. 90 divided by 300 is €0.30. Each kWh cost you €0.30, all items included.',
  },
  'bolletta-stimata-o-effettiva': {
    sommario: 'When the meter reading is missing, the supplier estimates how much you used. The adjustment settles the difference later.',
    esempio:
      'The supplier estimates 300 kWh, but your meter shows 220 kWh. The estimate is 80 kWh too high: about €13 too much, VAT (IVA, value added tax) included. The adjustment gives the difference back.',
  },
  'cambiare-fornitore': {
    sommario: 'Changing electricity or gas supplier does not touch your meter. It only changes who sends the bill, and at what price.',
    esempio:
      'Your bill with the old supplier is €90. You find an offer from a new one at €80. The POD (electricity supply point code) stays the same and the lights stay on.',
  },
  'bolletta-troppo-alta': {
    sommario: 'Before you call the supplier, check the consumption, the meter reading and the extra items. Often the answer is already on the bill.',
    esempio:
      'The bill is €90 and shows 300 kWh (kilowatt hours). In the same month last year you used 220. The gap is 80 kWh, about €13 more.',
  },
  'mercato-libero-e-tutelato': {
    sommario: 'In the free market you pick your supplier. If you never pick one, you can end up on a temporary service with an end date.',
    esempio:
      'You have never chosen an offer. Your supplier writes to say the gradual protection service is ending. From that day you need an offer on the free market.',
  },
  'come-leggerla': {
    sommario: 'Read a payslip from the bottom up: first the net pay, then the deductions, then the items that created them.',
    esempio:
      'Your contract says €1,500 gross. On the payslip you find €300 of deductions and €1,200 net. If the net looks very different, check the items one by one.',
  },
  'voci-della-busta-paga': {
    sommario: 'Each line of the payslip has a name. Once you know the names, the final number stops being a mystery.',
    esempio:
      'Gross €1,500. Contributions €138. IRPEF (Italian personal income tax) €90. Other deductions €72. Net: €1,200. Each item explains a piece of the missing €300.',
  },
  'conguaglio-irpef': {
    sommario: 'During the year your employer holds back an estimate of the tax. At the end of the year it does the real sum and fixes the difference.',
    esempio:
      'You paid €100 a month, so €1,200 in all. The real tax is €1,100. You get €100 back in your pay. If the real tax was €1,300, you would pay €100 more.',
  },
  detrazioni: {
    sommario: 'A deduction lowers the tax you owe. It does not lower your pay. And it only helps if you have tax to pay.',
    esempio:
      'You pay €1,000 for your child\'s school. The deduction is 19%: €190 less tax. If your IRPEF (Italian personal income tax) is zero, you get nothing back.',
  },
  tfr: {
    sommario: 'The TFR (end-of-service severance pay) is money your employer sets aside for you. You see it when your job ends.',
    esempio:
      'On €1,500 of gross pay, about €110 a month goes into your TFR (end-of-service severance pay). After 5 years that is around €6,600, plus interest.',
  },
  'stipendio-giusto-checklist': {
    sommario: 'You do not need an accountant to see if your pay is right. You need five checks, always done the same way.',
    esempio:
      'The contract says €1,500 gross. The payslip says €1,380 gross. €120 is missing: check the hours, the deductions and the “competenze” line (pay owed for other reasons).',
  },
  'come-si-calcola-irpef': {
    sommario: 'IRPEF (Italian personal income tax) does not have one single rate. Your income is split into three parts, and each part pays a different percentage.',
    esempio:
      'With €30,000 of income: the first €28,000 pays 23%, which is €6,440. The last €2,000 pay 33%, which is €660. Gross IRPEF (Italian personal income tax): €7,100.',
  },
  addizionali: {
    sommario: 'On top of IRPEF (Italian personal income tax) come the regional and municipal surtaxes. Each region and each municipality sets its own rates.',
    esempio:
      'Taxable income €25,000. Regional surtax at 1.23%: €307.50. Municipal surtax at 0.8%: €200. About €508 a year in total.',
  },
  'chi-deve-dichiarare': {
    sommario: 'With one employer and no other income, you often do not need to file a return. With two incomes, you may have to.',
    esempio:
      'You work all year for one employer and have no other income: your payslip is usually enough. If you add a second job worth €2,000, check whether you need a 730 (Italian annual tax return).',
  },
  '730-precompilato': {
    sommario: 'Updated for 2027. The Agenzia delle Entrate (Italian tax agency) fills in the return with the data it already has. Your job is to check it and add what is missing.',
    esempio:
      'The pre-filled return shows your doctor\'s bills, but not the €1,000 school fee. Add it, and the 19% deduction gives you €190 back.',
  },
  'ridurre-bolletta-luce': {
    sommario: 'Part of the bill is out of your hands. The rest depends on three or four habits you can change.',
    esempio:
      'You use 3,000 kWh a year. If you save 10%, that is 300 kWh less. At €0.15 per kWh that is €45, or €49.50 with VAT (IVA, value added tax).',
  },
  'consumi-elettrodomestici': {
    sommario: 'Watts are not consumption. Consumption is power multiplied by time, and you pay for it in kWh.',
    esempio:
      'A 2,000 W oven on for 1 hour a day, 30 days a month, uses 60 kWh. At €0.15 per kWh it costs €9 a month.',
  },
  'bonus-sociale': {
    sommario: 'You do not apply with a form. You need a valid ISEE (means-tested income indicator) and a bill in the name of someone in your household.',
    esempio:
      'Your ISEE (means-tested income indicator) is €9,000 and the electricity bill is in your name. If you are under the threshold, the discount shows up on your bill without asking.',
  },
  'costi-conto-corrente': {
    sommario: 'A bank account is only cheap if you know the price of each transaction. The monthly fee is just one part of the cost.',
    esempio:
      'Fee €6 a month: €72 a year. Plus 20 transfers at €1 each: €20. Total €92. A “free” account with €2 withdrawals can cost more.',
  },
  'leggere-estratto-conto': {
    sommario: 'Two columns, two dates, many lines. Follow the order of the columns and a bank statement takes two minutes to read.',
    esempio:
      'Opening balance €1,000. Your €1,200 salary comes in, €900 of spending goes out. Closing balance: €1,300. If it does not match, look for the missing line.',
  },
  'disdetta-recesso-luce-gas': {
    sommario: 'Changing supplier and closing your supply are two different things. To close it, you must write to the supplier.',
    esempio:
      'You are leaving the house and want the lights off for good. Write to the supplier with the POD (electricity supply point code), the meter reading and the date. Keep the confirmation and your last bill.',
  },
  'truffe-e-costi-nascosti': {
    sommario: 'A scam does not always ask for money. Sometimes it just wants a “yes” on the phone, and then a contract you never wanted arrives.',
    esempio:
      'On the phone they offer you 30% off. On your bill you find a fee of €8 a month, which is €96 a year. A real discount is measured on the yearly spend.',
  },
  'spese-detraibili-730': {
    sommario: 'A deductible expense is not a refund: it lowers your tax. For many items the rate is 19%, up to a ceiling.',
    esempio:
      'The bus pass costs €300. The deduction only counts on €250: 19% of €250 is €47.50. Your child\'s gym at €210 gives €39.90.',
  },
  'conti-e-carte-senza-costi': {
    sommario: 'A “no-fee” account is not always free. A free card can get expensive if you use it often.',
    esempio:
      'A card with no fee, but €2 per withdrawal. If you withdraw 4 times a month, you pay €8 a month, which is €96 a year. Always read the information sheet.',
  },
  'risparmiare-sulla-spesa': {
    sommario: 'Two packs are not compared on their total price. Compare the price per kilo or per litre.',
    esempio:
      'Pasta at €1.50 for 1 kg costs €1.50 per kg. Pasta at €2.60 for 2 kg costs €1.30 per kg. You save €0.20 per kg. On €60 of shopping a week, a 7% saving is about €4.',
  },
  'fondo-pensione': {
    sommario: 'A pension fund is savings for later that you can deduct from your income. In 2026 the yearly cap is €5,300.',
    esempio:
      'You earn €30,000 gross and pay €3,000 into the fund. That €3,000 is not taxed straight away. Always check the fund\'s costs and results.',
  },
  'errori-nei-contratti': {
    sommario: 'A contract takes two minutes to sign and years to get out of. Before you sign, read the total price, the length and any strange clauses.',
    esempio:
      'Phone offer: €20 a month for 24 months, plus a €30 activation fee. The real price is 20 × 24 + 30 = €510. Compare it with a contract that has no strings.',
  },
  'agevolazioni-prima-casa': {
    sommario: 'If you meet the first-home rules, the registration tax drops from 9% to 2%. You need to live there and own no other home bought with the same benefit.',
    esempio:
      'A house at €150,000. Tax at 9%: €13,500. First-home tax at 2%: €3,000. You save €10,500, if you qualify.',
  },
  'certificazione-unica': {
    sommario: 'The CU (single tax certificate) sums up what your employer paid you and held back. Use it to check your payslips and fill in the 730.',
    esempio:
      'The CU says €18,000 gross and €2,500 of deductions. Add up your gross payslips: they must come to €18,000. If they do not, ask for an explanation.',
  },
  'estratto-conto-contributivo-inps': {
    sommario: 'The INPS (Italian social security institute) statement lists the contributions credited to you. Checking it helps you find missing periods before you retire.',
    esempio:
      'You worked for 10 years, but the statement shows 9. A whole year is missing. Collect your payslips or CUs and ask for a correction.',
  },
};

export const sempliciTrucchi: Record<string, TestoSemplice> = {
  'indennizzo-automatico-bolletta': {
    sommario: 'If the supplier takes too long, the compensation arrives on your bill without you asking.',
    esempio:
      'You wait for a reply to a complaint and the supplier misses the deadline. Check your next bill: the compensation must be there, as a credit line.',
  },
  'bolletta-stimata-rettifica': {
    sommario: 'An estimate is a guess written on the bill. With a real meter reading you can ask for a new calculation.',
    esempio:
      'The bill estimates 300 kWh, but the meter shows 220 kWh. Ask for a correction with the reading: 80 kWh less is worth about €13, VAT (IVA, value added tax) included.',
  },
  'bioraria-o-monoraria': {
    sommario: 'A two-rate plan pays off only if you really move consumption to the hours when power costs less.',
    esempio:
      'You move 200 kWh a month to the evening band. If a kWh costs €0.02 less there, you save €4 a month. If you use power in the day, almost nothing changes.',
  },
  'standby-consumi-nascosti': {
    sommario: 'That little red light uses power all night too. Three devices on standby can cost around ten euros a year.',
    esempio:
      'Three appliances at 2W, 24 hours a day, use about 53 kWh a year. At €0.15 per kWh that is around €8 a year. Switch them off at the socket.',
  },
  'bonus-sociale-automatico': {
    sommario: 'There is no form for the social bonus. A valid ISEE (means-tested income indicator) under the threshold is enough: INPS (Italian social security institute) and your supplier do the rest.',
    esempio:
      'You file the DSU (single self-declaration for ISEE) and get an ISEE (means-tested income indicator) of €8,500. If the bill is in the name of someone in your household, the discount arrives without asking.',
  },
  'contatore-starato': {
    sommario: 'You can have your meter tested. If it is faulty, the test is free. If it works, you pay.',
    esempio:
      'The bill doubles for no reason. Ask for a meter test. If the test finds a fault, you pay nothing. If the meter is fine, you pay the fixed fee.',
  },
  'prezzo-scaffale-e-cassa': {
    sommario: 'The price tag is an offer. If the till asks for a different price, you can ask for the difference.',
    esempio:
      'On the shelf the detergent costs €1.99. At the till you pay €2.49. Ask straight away: the difference is €0.50. Keep the receipt in case you spot it later.',
  },
  'scadenza-o-preferibilmente-entro': {
    sommario: '“Use by” tells you when food stops being safe. “Best before” tells you when it starts to lose quality.',
    esempio:
      'The yogurt says “best before 20 December”. If it stayed in the fridge, you can eat it later too. If it says “use by”, do not eat it after that date.',
  },
  'sconto-volantino-prezzo-gonfiato': {
    sommario: 'A discount is measured against the lowest price of the last 30 days. Not against an old list price.',
    esempio:
      'The product cost €10 all month. Today the flyer says “from €15 to €10.50, 30% off”. The discount is fake: in the previous 30 days the lowest price was €10.',
  },
  'marca-supermercato-stabilimento': {
    sommario: 'Two products can leave the same factory with different recipes. Read the ingredients, not just the factory code.',
    esempio:
      'Two juices share the same factory code. One costs €1.50, the other €0.99. Read the label: the first may have more fruit, the second more water and sugar.',
  },
  'spese-detraibili-dimenticate': {
    sommario: 'Season tickets, kids\' sport and vet bills often do not show up in the pre-filled return. You can add them and get 19% back.',
    esempio:
      'Bus pass €300: deduction on €250, which is €47.50. Your child\'s gym €210: €39.90. Vet €400: €129.11 is deductible, so the deduction is on €270.89, which is €51.47.',
  },
  'conguaglio-irpef-busta-paga': {
    sommario: 'The adjustment is not a mistake. It is the final tax bill your employer works out at the end of the year.',
    esempio:
      'During the year you paid €1,200 of IRPEF (Italian personal income tax). The real bill says €1,100. In your December pay you find €100 more. If the number still looks wrong, the 730 (Italian annual tax return) fixes it.',
  },
  'surroga-gratuita': {
    sommario: 'Switching your mortgage to another bank (surroga, mortgage switch) is free by law. You do not need to give a reason.',
    esempio:
      'You have a €150,000 mortgage at 4%. You find a bank at 3%. Ask for a surroga (mortgage switch): the loan moves to the new bank with no switch costs. Compare the payment and the APR (total cost of the credit).',
  },
  'estinzione-anticipata': {
    sommario: 'On home loans there is no penalty for paying back early. You only need to ask for two documents.',
    esempio:
      'You have a first-home mortgage and want to close it with an inheritance. The bank cannot charge you a penalty. Ask for the repayment statement and the document that cancels the mortgage.',
  },
  'sospendere-rate-mutuo': {
    sommario: 'If you lose your job or work fewer hours, you can ask to pause the payments. The Gasparrini Fund is there for this.',
    esempio:
      'You lose your job and your payment is €600 a month. Ask the Gasparrini Fund to suspend it: you pay nothing for the agreed period. Interest and term stretch forward.',
  },
  'rinegoziare-mutuo': {
    sommario: 'Renegotiating your mortgage with your own bank costs little. But the bank has to agree.',
    esempio:
      'You still owe €120,000 over 20 years at 4%. Ask your bank to move it to 3%. If it agrees, you pay less interest without a notary. If it says no, you can talk to another bank about a surroga (mortgage switch).',
  },
  'interessi-mutuo-detrazione': {
    sommario: 'Interest on your first-home loan gives you a 19% deduction. The most you can get back is €760 a year.',
    esempio:
      'In 2025 you paid €3,000 in interest. 19% is €570 less tax. If you pay €4,000 in interest, the deduction tops out at €760.',
  },
  'verbale-oltre-90-giorni': {
    sommario: 'A fine must reach you within 90 days. If it arrives later, you can ask to have it cancelled.',
    esempio:
      'Offence on 1 March, notice delivered on 10 June. More than 90 days have passed. Keep the envelope and ask for cancellation because it came too late.',
  },
  'ricorso-multa': {
    sommario: 'You can appeal to the Prefect, which is free, or to the Justice of the Peace, which costs €43. You cannot do both.',
    esempio:
      'A €100 fine from a speed camera with no valid approval. The appeal to the Prefect is free. At the Justice of the Peace you pay €43, but a judge decides. Pick one route only.',
  },
  'autovelox-omologazione': {
    sommario: 'For the Court of Cassation, it is not enough for a speed camera to be approved. It must also be type-approved.',
    esempio:
      'You get a fine from a speed camera. Check the notice: does it say only “approved” or also “type-approved”? If the type approval is missing, you can raise it in your appeal.',
  },
  'sconto-30-per-cento': {
    sommario: 'You have five days to pay 30% less. After sixty days the fine gets more expensive.',
    esempio:
      'A €100 fine. Within 5 days you pay €70. After 60 days it becomes enforceable for half the maximum, so it can cost €200.',
  },
  'multa-vecchio-indirizzo': {
    sommario: 'Fines go to the address on the official register. If you move without updating it, the notice is still valid.',
    esempio:
      'You move in September but do not update your residence at the town hall. In November a fine arrives at the old address. If the register was out of date, check the notice and update your address at once.',
  },
  'rateizzare-multa': {
    sommario: 'Paying a fine in instalments is not a deal. The law sets a maximum number of instalments and income limits.',
    esempio:
      'A €300 fine. Ask for instalments before the payment deadline. Bring proof of your income: the number of instalments depends on what you declare.',
  },
  'sconti-bolletta-veri-o-finti': {
    sommario: 'A real discount is measured on your yearly spend. The big percentage in the advert may only apply to a piece of the bill.',
    esempio:
      'Bill €90: €45 is the energy supply, €45 is everything else. A 20% discount on energy alone is worth €9, not €18.',
  },
  'canone-conto-corrente': {
    sommario: 'Only one charge is set by law: the bollo (tax stamp on the account). The monthly fee and the rest are just the bank\'s prices.',
    esempio:
      'Fee €6 a month: €72 a year. If another account costs €3 a month, you save €36 a year. Compare transfers, withdrawals and cards too.',
  },
  'isee-2027-dsu': {
    sommario: 'The 2026 ISEE expires on December 31, 2026. From January 1, 2027 you file a new DSU, with 2025 income.',
    esempio:
      'Marco files the DSU on January 15, 2027. The ISEE is valid until December 31, 2027. If he files the DSU by June 30, 2027, he gets the single child allowance arrears from March.',
  },
  'legge-di-bilancio-2027': {
    sommario: 'The 2027 measures are not in the Official Gazette yet. The text can change until publication.',
    esempio:
      'Income €55,000. With the second bracket at 33% up to €55,000, the maximum saving is €500 a year. It applies to 2027 only.',
  },
  'bollette-gennaio-2027': {
    sommario: 'January bill: look at consumption and total, then compare offers on the same yearly consumption.',
    esempio:
      'Electricity bill: €85 for 260 kWh. 85 divided by 260 is about €0.33 per kWh. If the offer says €0.15 per kWh, the difference is the other items.',
  },
  'canone-rai-2027': {
    sommario: 'The TV fee stays at €90 a year, in 10 instalments of €9. With no TV you must send Quadro A by January 31, 2027.',
    esempio:
      'TV fee €90 in 10 instalments: €9 a month from January to October. If you have no TV and send Quadro A on January 20, 2027, you pay nothing for the whole year.',
  },
  'mutui-tassi-2027': {
    sommario: 'The ECB raised rates on December 17, 2026. Look at the APR and simulate the payment with a higher rate.',
    esempio:
      'A €120,000 mortgage over 25 years. With a 3% nominal rate the payment is about €569. At 3.25% it rises to about €585, that is €16 more a month.',
  },
  'iniziare-2027-risparmiando': {
    sommario: 'Set aside a fixed amount on payday. Even €50 a month is €600 in a year.',
    esempio:
      'Net salary €1,600. Fixed costs €950, automatic saving €150, variable spending €500. Total €1,600.',
  },
};
