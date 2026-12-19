export type TestoSemplice = {
  sommario: string;
  esempio: string;
};

export const sempliciGuide: Record<string, TestoSemplice> = {
  'come-leggere-bolletta-luce': {
    sommario: 'In an electricity bill you always find five pieces of information. If you look for them in order, you understand why you pay that amount.',
    esempio:
      'The meter ranges from 10,500 to 10,750. You used 250 kWh. At €0.15 per kWh, energy costs €37.50. With the VAT (IVA, value added tax) (value added tax) at 10% it is €41.25. The actual bill adds transportation and taxes.',
  },
  'come-leggere-bolletta-gas': {
    sommario: 'Gas is read in cubic metres, but on the bill it becomes energy. Here are the numbers to check.',
    esempio:
      'Uses 100 Smc of gas. They become approximately 1,050 kWh. With gas at €0.50 per Smc, the raw material costs €50. Then you add fixed fees, transport and taxes.',
  },
  'costo-al-kwh': {
    sommario: 'The price written in the offer is not the final cost. To find out, divide the total bill by the kWh used.',
    esempio:
      'The bill is €90 and you have used 300 kWh. 90 divided by 300 is €0.30. Each kWh cost you €0.30, including all items.',
  },
  'bolletta-stimata-o-effettiva': {
    sommario: 'If the reading is missing, the supplier estimates consumption. The adjustment corrects the bill afterwards.',
    esempio:
      'The supplier estimates 300 kWh, but the meter reads 220 kWh. The estimate is 80 kWh too high: about €13 more with the VAT (IVA, value added tax) (the value added tax). The adjustment returns the difference.',
  },
  'cambiare-fornitore': {
    sommario: 'Changing supplier of electricity or gas does not change the meter. It only changes who sends you the bill and at what price.',
    esempio:
      'You have a €90 bill with the old supplier. You can find one for €80 new. The POD (electricity supply point code) remains the same and the light does not stop.',
  },
  'bolletta-troppo-alta': {
    sommario: 'Before calling the supplier, check the consumption, the reading and the items extras. Often the answer is already in the bill.',
    esempio:
      'The bill is €90 and shows 300 kWh (kilowatt hours). In the same month last year you used 220. The difference is 80 kWh, around €13 more.',
  },
  'mercato-libero-e-tutelato': {
    sommario: 'In the free market you choose the supplier. If you don\'t choose, you can end up in temporary service with an expiration date.',
    esempio:
      'You have never chosen an offer. supplier writes to you that the gradual protection service will end. From that day on you must have an offer from the free market.',
  },
  'come-leggerla': {
    sommario: 'The pay slip is read from the bottom: first the net, then the deductions, then the items that created them.',
    esempio:
      'On the contract you have €1,500 gross. On your pay slip you will find €300 in deductions and €1,200 net. If the net is very different, check the items one by one.',
  },
  'voci-della-busta-paga': {
    sommario: 'Each payslip line has a name. If you understand it, the final number is no longer a mystery.',
    esempio:
      'Gross €1,500. Contributions €138. IRPEF (Italian personal income tax) (income tax) €90. Other deductions €72. Net: €1,200. Each item explains a part of the missing €300.',
  },
  'conguaglio-irpef': {
    sommario: 'During the year the employer withholds an estimated tax. At the end of the year he does the actual calculation and corrects the difference.',
    esempio:
      'You paid €100 per month, i.e. €1,200. The real tax is €1,100. A refund of €100 arrives in the paycheck. If the real tax was €1,300, you would pay €100 more.',
  },
  detrazioni: {
    sommario: 'A deduction reduces the taxes you owe, not your paycheck. It is only needed if you have enough tax to pay.',
    esempio:
      'You pay €1,000 for your child\'s school. The deduction is 19%: €190 less in taxes. If your IRPEF (Italian personal income tax) is zero, you get nothing back.',
  },
  tfr: {
    sommario: 'The TFR (end-of-service severance pay) is money set aside by the employer. You see them at the end of the employment relationship.',
    esempio:
      'With €1,500 of gross salary you can set aside around €110 of TFR (end-of-service severance pay) per month. After 5 years it is approximately €6,600, plus interest.',
  },
  'stipendio-giusto-checklist': {
    sommario: 'To understand if the salary is right you don\'t need an accountant. Five checks are needed, always done in the same way.',
    esempio:
      'The contract says €1,500 gross. The pay slip says €1,380 gross. A item of €120 is missing: check the hours, deductions and the item "skills".',
  },
  'come-si-calcola-irpef': {
    sommario: 'The IRPEF (Italian personal income tax) does not have a single rate. The income is divided into three pieces and each piece pays a different percentage.',
    esempio:
      'With €30,000 of income: the first €28,000 pays 23%, i.e. €6,440. The last €2,000 pay 33%, i.e. €660. IRPEF (Italian personal income tax) gross: €7,100.',
  },
  addizionali: {
    sommario: 'In addition to the IRPEF (Italian personal income tax) there are the regional and municipal surcharges. Each region and each municipality decides its own rates.',
    esempio:
      'Taxable income €25,000. Regional surcharge at 1.23%: €307.50. Municipal surcharge at 0.8%: €200. In total about €508 per year.',
  },
  'chi-deve-dichiarare': {
    sommario: 'With only one employer and no other income you often don\'t have to declare. With two incomes there may be a duty.',
    esempio:
      'You work all year with just one employer and have no other income: usually the pay slip is enough. If you add a second job worth €2,000, check if you have to do 730.',
  },
  '730-precompilato': {
    sommario: 'The Agenzia delle Entrate (Italian tax agency) prepares the declaration with the data it already has. You have to check and add what is missing.',
    esempio:
      'In the pre-compiled form there are doctor\'s expenses, but the €1,000 school fee is missing. Add the expense and the 19% deduction gets you back €190.',
  },
  'ridurre-bolletta-luce': {
    sommario: 'Part of the bill doesn\'t depend on you. The other depends on three or four habits that you can change.',
    esempio:
      'Uses 3,000 kWh per year. If you save 10%, that\'s 300 kWh less. At €0.15 per kWh it is €45, i.e. €49.50 with the VAT (IVA, value added tax).',
  },
  'consumi-elettrodomestici': {
    sommario: 'Watts are not consumption. Consumption is power multiplied by time, and is paid in kWh.',
    esempio:
      'A 2,000 W oven turned on 1 hour a day, for 30 days, uses 60 kWh. At €0.15 per kWh it costs €9 per month.',
  },
  'bonus-sociale': {
    sommario: 'You don\'t ask with a form. You need a valid ISEE (means-tested income indicator) and a supply registered to a person in your household.',
    esempio:
      'You have a ISEE (means-tested income indicator) of €9,000 and the electricity bill is made out to you. If you are below the threshold, the discount appears on your bill without asking.',
  },
  'costi-conto-corrente': {
    sommario: 'An account is only cheap if you know the price of each transaction. The fee is only part of the expense.',
    esempio:
      'Fee €6 per month: €72 per year. Plus 20 transfers at €1: €20. Total €92. A “free” account with €2 withdrawals can cost more.',
  },
  'leggere-estratto-conto': {
    sommario: 'Two sales, two dates and many lines. If you follow the order of the columns, the statement can be read in two minutes.',
    esempio:
      'Starting balance €1,000. The salary of €1,200 comes in, €900 in expenses comes out. The final balance is €1,300. If it doesn\'t return, look for the missing line.',
  },
  'disdetta-recesso-luce-gas': {
    sommario: 'Changing supplier and closing the supply are different things. To close, written communication is required.',
    esempio:
      'You leave the house and want to turn off the lights. Write to the supplier with the POD (electricity supply point code), the meter reading and the release date. Keep your confirmation and your latest bill.',
  },
  'truffe-e-costi-nascosti': {
    sommario: 'A scam doesn\'t always ask for money. Sometimes he just asks for a “yes” on the phone and then an unwanted contract arrives.',
    esempio:
      'On the phone they offer you a 30% discount. On your bill you will discover a fee of €8 per month, i.e. €96 per year. The real discount is measured on the annual expense.',
  },
  'spese-detraibili-730': {
    sommario: 'A deductible expense is not a refund: it reduces your taxes. For many items it is 19% with a maximum ceiling.',
    esempio:
      'The bus pass costs €300. The deduction is only valid on €250: 19% of €250 is €47.50. Your child\'s gym, €210, gives €39.90.',
  },
  'conti-e-carte-senza-costi': {
    sommario: 'A no-fee account isn\'t always free. A free card can be expensive if you use it often.',
    esempio:
      'Card with €0 fee, but €2 withdrawals. If you withdraw 4 times a month, you pay €8 per month, i.e. €96 per year. Always read the information sheet.',
  },
  'risparmiare-sulla-spesa': {
    sommario: 'Two packs are not compared on their total price. Compare the price per kilo or per litre.',
    esempio:
      'Pasta at €1.50 for 1 kg costs €1.50 per kg. Pasta at €2.60 for 2 kg costs €1.30 per kg. You save €0.20 per kg. On €60 of shopping a week, a 7% saving is about €4.',
  },
  'fondo-pensione': {
    sommario: 'The pension fund is a savings for the future that can be deducted from your income. In 2026 the annual cap is €5,300.',
    esempio:
      'You earn €30,000 gross and pay €3,000 into the fund. Those €3,000 don\'t pay taxes immediately. Always check the fund\'s costs and performance.',
  },
  'errori-nei-contratti': {
    sommario: 'A contract is signed in two minutes and lasts years. Before signing, read the total price, duration and strange clauses.',
    esempio:
      'Telephone offer: €20 per month for 24 months, plus €30 activation fee. The true price is 20 × 24 + 30 = €510. Compare this to a no-strings-attached contract.',
  },
  'agevolazioni-prima-casa': {
    sommario: 'With the first home requirements, the registration tax drops from 9% to 2%. Residence and absence of other subsidized homes are required.',
    esempio:
      'House from €150,000. Tax at 9%: €13,500. First home tax at 2%: €3,000. You save €10,500, if you qualify.',
  },
  'certificazione-unica': {
    sommario: 'The CU (single tax certificate) summarizes what the employer paid and withheld. It is used to check the pay slip and do the 730.',
    esempio:
      'The CU says €18,000 gross and €2,500 deductions. Add up the gross paychecks: they must give €18,000. If he doesn\'t come back, ask for an explanation.',
  },
  'estratto-conto-contributivo-inps': {
    sommario: 'The INPS (Italian social security institute) account statement lists the credited contributions. Checking it helps you find missing periods before retirement.',
    esempio:
      'You worked for 10 years, but the extract shows 9. A whole year is missing. Collect your pay stubs or CUs and ask for correction.',
  },
};

export const sempliciTrucchi: Record<string, TestoSemplice> = {
  'indennizzo-automatico-bolletta': {
    sommario: 'If the supplier is delayed beyond the expected time, the compensation arrives in the bill without request.',
    esempio:
      'You wait for a response to a complaint and the supplier exceeds the quality times. Check your next bill: the compensation must appear as item cancellation.',
  },
  'bolletta-stimata-rettifica': {
    sommario: 'The estimate is a hypothesis written on the bill. With the true reading you can ask for a recalculation.',
    esempio:
      'The bill estimates 300 kWh, but the meter shows 220 kWh. Ask for rectification with the reading: 80 kWh less is worth around €13 with the VAT (IVA, value added tax) (the value added tax).',
  },
  'bioraria-o-monoraria': {
    sommario: 'The two-time schedule is only worthwhile if you really shift consumption to the hours when it costs less.',
    esempio:
      'You move 200 kWh per month to the evening slot. If the kWh costs €0.02 less there, you save €4 per month. If you consume during the day, almost nothing changes.',
  },
  'standby-consumi-nascosti': {
    sommario: 'The little red light also consumes power at night. Three devices on standby can cost around ten euros a year.',
    esempio:
      'Three appliances at 2W for 24 hours a day use approximately 53 kWh per year. At €0.15 per kWh that\'s around €8 per year. Peel them off with a slipper.',
  },
  'bonus-sociale-automatico': {
    sommario: 'There is no form for the social bonus. A valid ISEE (means-tested income indicator) below the threshold is enough: INPS (Italian social security institute) and supplier will take care of it.',
    esempio:
      'Do the DSU (single self-declaration for ISEE) and get a ISEE (means-tested income indicator) of €8,500. If the supply is registered in the name of a person in your household, the discount arrives on the bill without asking.',
  },
  'contatore-starato': {
    sommario: 'The meter can be checked. If it\'s broken the test is free; If it works you pay for it.',
    esempio:
      'The bill doubles for no reason. Ask for meter verification. If the proof says it\'s broken you pay nothing; if it is regular you pay the fixed expense.',
  },
  'prezzo-scaffale-e-cassa': {
    sommario: 'The price tag is an offer. If you pay a different price at the checkout, you can ask for the difference.',
    esempio:
      'On the shelf the detergent costs €1.99. At the checkout you pay €2.49. Ask for verification immediately: the difference is €0.50. Keep the receipt in case you notice it later.',
  },
  'scadenza-o-preferibilmente-entro': {
    sommario: '“Best before” says when the food is no longer safe. “Preferably I come in” he says when he loses quality.',
    esempio:
      'The yogurt says “preferably by December 20th.” If it has been stored in the fridge, you can eat it later too. If it says “use by”, don\'t eat it after that date.',
  },
  'sconto-volantino-prezzo-gonfiato': {
    sommario: 'The discount is compared to the lowest price in the last 30 days. Not with the old list price.',
    esempio:
      'The product cost €10 for the whole month. Today the flyer says "from €15 to €10.50, 30% discount". The discount is fake: in the 30 days before the lowest price was €10.',
  },
  'marca-supermercato-stabilimento': {
    sommario: 'Two products can come out of the same factory but have different recipes. Look at the ingredients, not just the code.',
    esempio:
      'Two juices have the same establishment code. One costs €1.50, the other €0.99. Read the label: the first may have more fruit and the second more water and sugar.',
  },
  'spese-detraibili-dimenticate': {
    sommario: 'Season tickets, children\'s sports and veterinary services often do not arrive in the pre-compiled form. You can add them and get 19% back.',
    esempio:
      'Bus €300: deduction on €250, i.e. €47.50. Son\'s gym €210: €39.90. Veterinary €400: deductible €129.11, deduction on €270.89, i.e. €51.47.',
  },
  'conguaglio-irpef-busta-paga': {
    sommario: 'The adjustment is not an error. It is the final tax bill that the employer makes at the end of the year.',
    esempio:
      'During the year you paid €1,200 of IRPEF (Italian personal income tax) (income tax). The real bill says €1,100. In the December payslip you will find €100 more. If the number does not add up, it is corrected with 730.',
  },
  'surroga-gratuita': {
    sommario: 'Mortgage mortgage transfer (surroga) is free by law. No penalties or motivations are needed.',
    esempio:
      'You have a mortgage of €150,000 at 4%. You find a bank at 3%. Ask for mortgage transfer (surroga): the mortgage passes to the new bank without mortgage transfer (surroga) costs. Always compare installment and APR (the total cost of the credit).',
  },
  'estinzione-anticipata': {
    sommario: 'There is no penalty for early repayment on home loans. You can ask for two documents.',
    esempio:
      'You have a first home mortgage and want to close it with an inheritance. The bank cannot ask you for a penalty. Ask for the repayment statement and the document to cancel the mortgage.',
  },
  'sospendere-rate-mutuo': {
    sommario: 'If you lose your job or work fewer hours, you can ask to stop the payments. The Gasparrini Fund is made for this.',
    esempio:
      'You lose your job and the installment is €600 per month. Ask the Gasparrini Fund for suspension: you do not pay the installment for the agreed period. Interest and duration move forward.',
  },
  'rinegoziare-mutuo': {
    sommario: 'Renegotiating your mortgage with your bank costs little. But the bank must agree.',
    esempio:
      'You have €120,000 left and 20 years at 4%. Ask your bank to increase them to 3%. If he accepts, you pay less interest without going to the notary. If he refuses, you can contact another bank for mortgage transfer (surroga).',
  },
  'interessi-mutuo-detrazione': {
    sommario: 'The interest on the first home loan gives a 19% deduction. The maximum is €760 per year.',
    esempio:
      'In 2025 you paid €3,000 in interest. 19% is €570 less in taxes. If you pay €4,000 in interest, the maximum deduction is €760.',
  },
  'verbale-oltre-90-giorni': {
    sommario: 'The fine must arrive within 90 days. If it arrives later, you can ask for it to be cancelled.',
    esempio:
      'Infringement on March 1st, report notified on June 10th. It\'s been more than 90 days. Keep the envelope and ask for cancellation due to lateness.',
  },
  'ricorso-multa': {
    sommario: 'You can appeal to the Prefect, which is free, or to the Justice of the Peace, which costs €43. You can\'t do both.',
    esempio:
      '€100 fine without valid speed camera. The appeal is free to the Prefect. You pay €43 to the Justice of the Peace, but a judge decides. Choose only one path.',
  },
  'autovelox-omologazione': {
    sommario: 'For the Court of Cassation, it is not enough that the speed camera is approved: it must also be approved.',
    esempio:
      'Receive a fine from a speed camera. Check the report: does it only mention “approved” or also “approved”? If the approval is missing, you can assert the reason in the appeal.',
  },
  'sconto-30-per-cento': {
    sommario: 'You have five days to pay 30% less. After sixty days the fine becomes more expensive.',
    esempio:
      'Fine of €100. Within 5 days you pay €70. After 60 days the report becomes enforceable for half the maximum: it can cost €200.',
  },
  'multa-vecchio-indirizzo': {
    sommario: 'The fine arrives at the address listed in the registers. If you have moved house without updating your residence, the report remains valid.',
    esempio:
      'You change your residence in September but you don\'t update the Municipality. In November a fine arrives at the old address. If the registry was old, check the notification and update the residence immediately.',
  },
  'rateizzare-multa': {
    sommario: 'Paying a fine in installments is not a negotiation. The law provides for a maximum number of installments and income thresholds.',
    esempio:
      'Fine of €300. Ask for installments within the payment deadline. Bring your income documentation: the installments change based on what you declare.',
  },
  'sconti-bolletta-veri-o-finti': {
    sommario: 'A real discount is measured on the annual expense. The percentage written in large letters can only apply to a part of the bill.',
    esempio:
      'Bill €90: €45 is energy supply, €45 is other items. A 20% discount on energy alone is worth €9, not €18.',
  },
  'canone-conto-corrente': {
    sommario: 'The only cost imposed by law is the bollo (tax stamp or car tax). The fee and other items are bank prices.',
    esempio:
      'Fee €6 per month: €72 per year. If another account costs €3 per month, you save €36 per year. Also compare bank transfers, withdrawals and cards.',
  },
};
