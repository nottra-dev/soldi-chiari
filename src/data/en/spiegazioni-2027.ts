import type { Spiegazione } from '../tipi';

export const spiegazioni2027: Record<string, Spiegazione> = {
  'isee-2027-dsu': {
    dueRighe:
      'The ISEE (the indicator of your household’s economic situation) for 2026 expires on December 31, 2026. From January 1, 2027 you file a new DSU to get the ISEE 2027.',
    paroleSemplici: [
      'The DSU (single substitute declaration) is the form where you declare income, assets and the members of your household.',
      'The ISEE is the number that comes from the DSU. You use it to ask for discounts, bonuses and benefits.',
      'The DSU is valid from the day you file it until December 31 of the same year. So an ISEE obtained in 2026 expires on December 31, 2026.',
      'For the ISEE 2027, 2025 income and assets at December 31, 2025 count. The 2026 income does not count.',
      'Example: Marco files the DSU on January 15, 2027. His ISEE 2027 is valid until December 31, 2027.',
      'The single child allowance follows the same calendar. Without a valid ISEE 2027 from March 2027, INPS pays the minimum amount.',
    ],
    glossario: [
      {
        termine: 'ISEE',
        spiegazione:
          'Equivalent economic situation indicator. It is a number that measures a household’s income and assets.',
      },
      {
        termine: 'DSU',
        spiegazione:
          'Single substitute declaration. It is the form with the household data from which the ISEE is calculated.',
      },
      {
        termine: 'INPS',
        spiegazione:
          'National social security institute. It is the agency that calculates the ISEE and pays the single child allowance.',
      },
      {
        termine: 'CAF',
        spiegazione:
          'Tax assistance centre. It is an office that helps you fill in and send the DSU.',
      },
      {
        termine: 'SPID',
        spiegazione: 'Public digital identity system. It is one of the login credentials for public administration websites.',
      },
      {
        termine: 'CIE',
        spiegazione: 'Electronic identity card. You can use it as a digital identity for public services.',
      },
      {
        termine: 'CNS',
        spiegazione: 'National services card. It is a card with a chip that works as a digital identity.',
      },
    ],
    passi: [
      {
        titolo: 'Check when your ISEE expires',
        testo: 'Look at the date on your certificate. If you obtained it in 2026, it expires on December 31, 2026.',
      },
      {
        titolo: 'Collect the 2025 documents',
        testo:
          'You need the 2025 Form 730 or Redditi, the Single Certification, and the balances and average balances of your accounts at December 31, 2025.',
      },
      {
        titolo: 'Fill in the DSU online or at a CAF',
        testo:
          'On the ISEE Single Portal (the INPS website for the ISEE) you log in with SPID (digital identity), CIE (electronic identity card) or CNS (national services card). Otherwise go to a CAF (tax assistance centre) or your town hall.',
      },
      {
        titolo: 'Check the certificate and keep it',
        testo:
          'After sending, download the ISEE certificate. You need it for the single child allowance, the social bonus and other benefits.',
      },
    ],
    controlli: [
      'You checked the date of the ISEE you use today.',
      'You prepared the 2025 income.',
      'You asked the adults in the household for consent to the pre-filled form.',
      'You saved the ISEE 2027 certificate.',
    ],
    quantoCiVuole: [
      'Filling in the DSU online takes 15 to 30 minutes if you already have the documents.',
      'At a CAF you need an appointment. Ask first if there is a fee.',
      'The certificate usually arrives within a few working days.',
    ],
    quandoNo: [
      'If your 2026 income changed a lot, the ordinary ISEE may not be enough. There is a current ISEE, with its own rules.',
      'If an adult in the household does not give consent, you cannot use the pre-filled DSU.',
      'If your household changes during the year, the ISEE may no longer be correct.',
      'If you wait until after June 30, 2027, you do not get the single child allowance arrears from March.',
    ],
    seSbagli: [
      {
        titolo: 'You file the DSU on December 30 and think of 2027',
        testo: 'That DSU is valid only until December 31 of the year you file it.',
      },
      {
        titolo: 'You declare wrong data',
        testo: 'INPS can correct the ISEE. You can fix the DSU, but false data has consequences.',
      },
      {
        titolo: 'You forget to renew for the single child allowance',
        testo: 'From March 2027 you get the minimum amount. With the DSU by June 30, 2027 you get the arrears.',
      },
    ],
  },

  'legge-di-bilancio-2027': {
    dueRighe:
      'The 2027 budget law contains tax cuts and bonuses for families and workers. As of December 22, 2026 the text is not yet in the Official Gazette, so the measures are not final law.',
    paroleSemplici: [
      'The budget law sets the State’s revenue and spending for the next year. It also contains taxes and bonuses.',
      'As of December 22, 2026 the text is approved by Parliament but not yet published in the Official Gazette. It can change until publication.',
      'The 2027 IRPEF (personal income tax) has the second bracket at 33% up to €55,000. It is a 2027-only measure.',
      'Example: someone earning €55,000 saves up to €500 a year compared with the previous rule. The 33% applies to the extra €5,000 between €50,000 and €55,000.',
      'The €100 a month working mothers bonus is confirmed and made permanent. It applies up to €40,000 of work income.',
      'Home bonuses stay at 50% on the main home and 36% on other properties. The spending cap is €96,000.',
    ],
    glossario: [
      {
        termine: 'IRPEF',
        spiegazione: 'Personal income tax. It is calculated in brackets on your income.',
      },
      {
        termine: 'Bracket',
        spiegazione: 'An income band with its own rate. Each band is taxed only on the part of income that falls inside it.',
      },
      {
        termine: 'Rate',
        spiegazione: 'The percentage of tax applied to an income band.',
      },
      {
        termine: 'Flat-rate rent tax',
        spiegazione: 'A substitute tax paid on rent, with a fixed percentage.',
      },
      {
        termine: 'Official Gazette',
        spiegazione: 'The official journal of the State. A law exists when it is published there.',
      },
      {
        termine: 'Home bonuses',
        spiegazione: 'Tax deductions for renovation, energy efficiency and earthquake safety works.',
      },
    ],
    passi: [
      {
        titolo: 'Check the status of the law',
        testo:
          'Look for the text in the Official Gazette. If it is not there, the measures are still under discussion and can change.',
      },
      {
        titolo: 'Calculate IRPEF with the new brackets',
        testo:
          'For 2027: 23% up to €28,000, 33% from €28,000 to €55,000, 43% above €55,000. The rate applies only to the part of income in that band.',
      },
      {
        titolo: 'Check whether you qualify for the bonuses',
        testo:
          'Working mothers bonus: two or more children and work income up to €40,000. Home bonus: €96,000 spending cap and a 50% rate on the main home.',
      },
      {
        titolo: 'Read the published law again before using it',
        testo:
          'When the text is in the Official Gazette, check amounts, limits and dates. Only the measures written in the law are valid.',
      },
    ],
    controlli: [
      'You checked whether the law is in the Official Gazette.',
      'You know the 33% second bracket applies to 2027 only.',
      'You checked the income limit for the working mothers bonus.',
      'For home bonuses you checked the €96,000 cap.',
    ],
    quantoCiVuole: [
      'Reading the family measures takes 10 minutes.',
      'Calculating IRPEF takes 5 minutes, with a calculator or with the site’s calculator.',
      'Publication in the Official Gazette can come after the final vote in Parliament.',
    ],
    quandoNo: [
      'If your income is above €55,000, the second-bracket cut does not apply to you.',
      'If you have no dependent children, the working mothers bonus does not apply.',
      'If you have self-employment income, the rules are different and need other checks.',
      'If the text changes in the Senate, the amounts you read today may not be the final ones.',
    ],
    seSbagli: [
      {
        titolo: 'You count a bonus before publication',
        testo: 'The text can change until the Official Gazette. Wait for the law before you spend.',
      },
      {
        titolo: 'You apply 33% to all your income',
        testo: 'IRPEF is calculated in brackets. Each rate applies only to its own band.',
      },
      {
        titolo: 'You forget the cut is for 2027 only',
        testo: 'From 2028 the general rule applies again. Do not plan spending as if the cut were permanent.',
      },
    ],
  },

  'bollette-gennaio-2027': {
    dueRighe:
      'The first electricity and gas bill of 2027 is read like the 2026 ones. The difference is the date: in April the gradual protection service changes.',
    paroleSemplici: [
      'Every bill says how much energy you used, in kWh (kilowatt hours) for electricity or Smc (standard cubic metres) for gas.',
      'The total to pay includes energy, fixed fee, transport, system charges and taxes. It is not the same as the price in the offer.',
      'To find the real cost, divide the total by consumption. Example: €85 for 260 kWh is about €0.33 per kWh.',
      'If the offer says €0.15 per kWh, the difference is the other items. That is why two offers are compared on the yearly cost.',
      'ARERA (the energy regulator) updates the electricity price for vulnerable customers every quarter. It publishes the first-quarter 2027 price at the end of December.',
      'The gradual protection service ends on March 31, 2027. From April 1 vulnerable customers move to the main protection service. The others move to the free market.',
    ],
    glossario: [
      {
        termine: 'kWh',
        spiegazione: 'Kilowatt hour. It is the unit used to measure the electricity you use.',
      },
      {
        termine: 'Smc',
        spiegazione: 'Standard cubic metre. It is the unit used to measure the gas on your bill.',
      },
      {
        termine: 'ARERA',
        spiegazione: 'Regulatory authority for energy, networks and the environment. It sets the rules for electricity, gas and water.',
      },
      {
        termine: 'Fixed fee',
        spiegazione: 'An amount you pay every year or every month, even if you do not consume.',
      },
      {
        termine: 'Gradual protection',
        spiegazione: 'A temporary service for people who have not chosen a free-market supplier. It ends on March 31, 2027.',
      },
      {
        termine: 'RAI',
        spiegazione: 'The Italian public broadcaster. The RAI tax is the TV licence fee.',
      },
      {
        termine: 'TV',
        spiegazione: 'Television. You pay the RAI tax if you have a television at home.',
      },
    ],
    passi: [
      {
        titolo: 'Find consumption and total',
        testo:
          'Look for the kWh or Smc in the period. Then check the total to pay at the bottom of the bill.',
      },
      {
        titolo: 'Divide the total by consumption',
        testo:
          'Example: €85 divided by 260 kWh is about €0.33 per kWh. That is the real cost, with all items included.',
      },
      {
        titolo: 'Compare offers with the same yearly consumption',
        testo:
          'Take the 12-month consumption from your bill. Then calculate the yearly cost of each offer, with fixed fee and consumption price.',
      },
      {
        titolo: 'Decide before March 31, 2027',
        testo:
          'If you are in the gradual protection service, choose a free-market offer. If you are vulnerable, check the move to the main protection service.',
      },
    ],
    controlli: [
      'You found consumption and total on the bill.',
      'You divided the total by consumption.',
      'You compared offers with the same yearly consumption.',
      'You checked the RAI tax line.',
    ],
    quantoCiVuole: [
      'Reading a bill takes 5 minutes.',
      'Comparing three offers takes 15 minutes, with your yearly consumption at hand.',
      'A change of supplier usually takes a few weeks.',
    ],
    quandoNo: [
      'If you do not have a recent reading, the consumption on the bill may be estimated.',
      'If you are in the free market, the ARERA price does not apply to your offer.',
      'If the bill is in another person’s name, the RAI tax follows the holder of the supply.',
      'If your meter has not been read for months, the real consumption may be different.',
    ],
    seSbagli: [
      {
        titolo: 'You compare only the price per kWh in the offer',
        testo: 'The fixed fee and charges can change the total. Always compare the yearly cost.',
      },
      {
        titolo: 'You wait until April to choose a supplier',
        testo: 'From April 1, 2027 people in gradual protection move to new conditions. Choose earlier.',
      },
      {
        titolo: 'You do not send a self-reading',
        testo: 'Without a reading the supplier estimates consumption. The adjustment comes later.',
      },
    ],
  },

  'canone-rai-2027': {
    dueRighe:
      'The RAI tax (the TV licence fee) costs €90 a year. In 2027 you pay it in 10 instalments of €9 on your electricity bill, from January to October.',
    paroleSemplici: [
      'The fee is paid once per household. It is charged to the holder of a domestic residential electricity supply.',
      'The standard amount is €90 a year. It is split into 10 instalments of €9, from January to October.',
      'If you have no television at home, you send the no-TV declaration. It is called Quadro A and must be renewed every year.',
      'To cover all of 2027, the no-TV declaration must be sent by January 31, 2027. If it arrives between February 1 and June 30, it only covers July to December.',
      'People over 75 with their own and their spouse’s income up to €8,000 a year are exempt. You need the dedicated form and no other cohabitant with income, except domestic helpers and carers.',
      'As of December 22, 2026 no published rule changes the €90 for 2027. A cut to €70 is only a proposal: check the official sources.',
    ],
    glossario: [
      {
        termine: 'RAI',
        spiegazione: 'Radiotelevisione italiana. It is the public TV company.',
      },
      {
        termine: 'TV',
        spiegazione: 'Television. You owe the RAI tax if you have a television at home.',
      },
      {
        termine: 'Quadro A',
        spiegazione: 'The part of the substitute declaration where you state that you have no televisions.',
      },
      {
        termine: 'No-TV declaration',
        spiegazione: 'The form where you declare that you have no television. You send it every year.',
      },
      {
        termine: 'Over 75',
        spiegazione: 'People aged 75 or more.',
      },
      {
        termine: 'Exemption',
        spiegazione: 'When a law says you do not have to pay a tax.',
      },
    ],
    passi: [
      {
        titolo: 'Look at your January electricity bill',
        testo:
          'Look for the RAI tax line. From January to October you find a charge of €9 a month.',
      },
      {
        titolo: 'If you have no TV, send Quadro A',
        testo:
          'Fill in the form on the Agenzia delle Entrate (Italian tax agency) website. Do it early: to cover all of 2027 the deadline is January 31, 2027.',
      },
      {
        titolo: 'If you are 75, check your income',
        testo:
          'Add your income and your spouse’s. If the total does not exceed €8,000 and you live without other cohabitants with income, you can ask for the exemption.',
      },
      {
        titolo: 'Keep the receipt',
        testo:
          'Keep the confirmation of the declaration and your bills. You need them if the fee is charged by mistake.',
      },
    ],
    controlli: [
      'You found the RAI tax line on your bill.',
      'You checked whether the January 31, 2027 deadline applies to you.',
      'If you are 75, you checked the €8,000 limit.',
      'You kept the receipt of the declaration.',
    ],
    quantoCiVuole: [
      'Filling in Quadro A takes 10 minutes.',
      'The online declaration needs SPID (digital identity), CIE (electronic identity card) or CNS (national services card).',
      'The exemption does not appear on your bill in a few days: allow for processing time.',
    ],
    quandoNo: [
      'If the TV is in a second home where you do not live, the over-75 exemption does not apply.',
      'If another relative with income lives at home, the over-75 exemption usually does not apply.',
      'If you buy a TV after the no-TV declaration, you must report the change.',
      'If a declaration is false, there are criminal consequences too.',
    ],
    seSbagli: [
      {
        titolo: 'You think €70 is already the 2027 amount',
        testo: 'As of December 22, 2026 the law in force provides for €90. Check the official sources before calculating.',
      },
      {
        titolo: 'You send Quadro A in February',
        testo: 'You lose the first half of the year. The declaration only covers July to December.',
      },
      {
        titolo: 'You pay the fee without a TV',
        testo: 'You can ask for a refund of the instalments paid by mistake, with the documents.',
      },
    ],
  },

  'mutui-tassi-2027': {
    dueRighe:
      'The ECB (the European Central Bank) raised rates on December 17, 2026. Variable-rate mortgage payments can go up. If you sign now, look at the APR.',
    paroleSemplici: [
      'The ECB sets the reference rates for the euro. From December 23, 2026 the deposit facility rate is 2.75%.',
      'The ECB raised rates by 0.25 points on December 17, 2026. It is the third rise of 2026.',
      'The average APR (the rate including interest and costs) on new home loans was 4.16% in October 2026. In September it was 4.05%.',
      'The nominal rate is only the interest part. To compare two offers, look at the APR.',
      'With a fixed-rate mortgage the payment does not change. With a variable rate the payment follows Euribor (the market reference rate) plus the spread (the bank’s margin).',
      'Example: a €120,000 mortgage over 25 years with a 3% nominal rate has a payment of about €569. At 3.25% it rises to about €585, that is €16 more a month.',
    ],
    glossario: [
      {
        termine: 'ECB',
        spiegazione: 'European Central Bank. It sets the reference rates for the euro.',
      },
      {
        termine: 'APR',
        spiegazione: 'Annual percentage rate of charge. It includes interest and the accessory costs of the loan.',
      },
      {
        termine: 'Nominal rate',
        spiegazione: 'The interest rate without accessory costs. Also called TAN in Italy.',
      },
      {
        termine: 'Euribor',
        spiegazione: 'The rate at which European banks lend money to each other. Many variable mortgages use it as a base.',
      },
      {
        termine: 'Spread',
        spiegazione: 'The percentage the bank adds to the reference rate. It stays fixed in the contract.',
      },
      {
        termine: 'Switching bank',
        spiegazione: 'Moving a mortgage to another bank without changing the remaining term. Also called surroga.',
      },
    ],
    passi: [
      {
        titolo: 'Look at your mortgage contract',
        testo:
          'Find whether it is fixed or variable. If it is variable, note the index, the spread and how often the payment is updated.',
      },
      {
        titolo: 'Ask several banks for the APR',
        testo:
          'The APR includes interest and accessory costs. Compare it with the same amount and the same term.',
      },
      {
        titolo: 'Simulate the payment with a higher rate',
        testo:
          'Try a rate one point higher. If the payment is still affordable, the plan holds even if rates rise again.',
      },
      {
        titolo: 'Consider switching bank or renegotiating',
        testo:
          'If you have an old high-rate mortgage, ask your bank to renegotiate it or look for another bank. Always compare the APR.',
      },
    ],
    controlli: [
      'You know whether your mortgage is fixed or variable.',
      'You compare offers using the APR.',
      'You simulated the payment with a higher rate.',
      'You checked ancillary costs beyond interest.',
    ],
    quantoCiVuole: [
      'Checking the contract takes 5 minutes.',
      'Asking a bank for a quote takes a few days to a week.',
      'Switching bank usually takes a few weeks and has costs limited by law.',
    ],
    quandoNo: [
      'If your mortgage is fixed-rate, an ECB rise does not change the payment.',
      'If the variable rate resets every six months, the increase can arrive later.',
      'If the bank applies a rate different from the indexed one, the comparison with Euribor does not apply.',
      'If you change job or your income is unstable, the bank may ask for more guarantees.',
    ],
    seSbagli: [
      {
        titolo: 'You choose only by the lowest payment',
        testo: 'A lower payment can hide higher costs or a longer term. Look at the APR and the total cost.',
      },
      {
        titolo: 'You think the variable rate stays still',
        testo: 'The payment varies with Euribor. If rates rise, the payment can rise.',
      },
      {
        titolo: 'You do not read the accessory costs',
        testo: 'Survey, arrangement fee and insurance change the cost. Ask about them before signing.',
      },
    ],
  },

  'iniziare-2027-risparmiando': {
    dueRighe:
      'A saving plan works if you set aside a fixed amount on payday. You do not need to earn a lot: you need to decide in advance where each euro goes.',
    paroleSemplici: [
      'Saving does not mean giving up everything. It means choosing an amount to set aside every month.',
      'First write down your fixed costs: home, bills, groceries, transport. That figure is the minimum you need every month.',
      'Then choose a fixed amount to save. Even €50 a month is €600 in a year.',
      'The simplest way is an automatic transfer to a separate account on the day your salary arrives.',
      'You need a rainy-day fund. A common target is 3 to 6 months of fixed costs.',
      'Example: net salary €1,600. Fixed costs €950, saving €150, variable spending €500. The sum is exactly €1,600.',
    ],
    glossario: [
      {
        termine: 'Fixed costs',
        spiegazione: 'The costs you pay almost every month at the same level: home, bills, groceries, transport.',
      },
      {
        termine: 'Variable spending',
        spiegazione: 'Spending that changes from month to month: fun, clothes, gifts.',
      },
      {
        termine: 'Rainy-day fund',
        spiegazione: 'Money set aside for an unexpected cost or a month without salary.',
      },
      {
        termine: 'Separate account',
        spiegazione: 'A second account used only for saving. It makes it harder to spend by chance.',
      },
      {
        termine: 'Automatic transfer',
        spiegazione: 'A bank transfer or internal transfer the bank makes on its own, on a fixed day each month.',
      },
    ],
    passi: [
      {
        titolo: 'Make a list of your fixed costs',
        testo:
          'Take 3 months of bank statements. Mark rent or mortgage, bills, groceries, transport and subscriptions. Add them up.',
      },
      {
        titolo: 'Choose an amount to save',
        testo:
          'Start with a figure you can keep for 3 months. Even €50 a month is a good start.',
      },
      {
        titolo: 'Set up the automatic transfer',
        testo:
          'Open a separate account and schedule a transfer on payday. That way saving goes out before spending.',
      },
      {
        titolo: 'Check after 3 months and adjust',
        testo:
          'See whether the plan worked. If not, lower the amount. If it did, raise it a little.',
      },
      {
        titolo: 'Check bills and your account once a year',
        testo:
          'Compare electricity and gas offers and your bank account costs. Small fixed costs add up every year.',
      },
    ],
    controlli: [
      'You wrote down your fixed costs for one month.',
      'You chose a fixed amount to save.',
      'You set up the automatic transfer.',
      'You have a separate account for saving.',
    ],
    quantoCiVuole: [
      'Listing your costs takes 20 minutes, with your bank statements at hand.',
      'Opening a separate account usually takes a few days.',
      'The check after 3 months takes 10 minutes.',
    ],
    quandoNo: [
      'If you have high-interest debts, look at those first: interest can cost more than saving earns.',
      'If your salary changes a lot from month to month, set a percentage instead of a fixed amount.',
      'If household costs are shared, make the plan together with the person who shares them.',
      'If you need the money in a few months, do not put it in investments that can lose value.',
    ],
    seSbagli: [
      {
        titolo: 'You save only what is left at the end of the month',
        testo: 'Often nothing is left. Set the amount aside at once, on payday.',
      },
      {
        titolo: 'You keep your savings in your everyday account',
        testo: 'It ends up paying for daily costs. Use a separate account.',
      },
      {
        titolo: 'You start with too high an amount',
        testo: 'After two months you give up the plan. A small but steady amount is better.',
      },
    ],
  },
};
