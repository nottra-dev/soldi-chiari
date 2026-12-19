// English glossary and common-mistakes texts for the tips (part 1).
import type { TestoTrucco } from '../trucchi-testo-tipi';

export const testoTrucchi1: Record<string, TestoTrucco> = {
  'indennizzo-automatico-bolletta': {
    glossario: [
      {
        termine: 'TIQV',
        spiegazione:
          'The text that sets the response times and compensation for suppliers. It is an annex to ARERA (Italian energy regulator) resolution 399/2025, in force from 1 January 2026.',
      },
      {
        termine: 'ARERA',
        spiegazione: 'The authority that regulates electricity, gas and water. It sets the standards and the amounts of compensation.',
      },
      {
        termine: 'G6',
        spiegazione:
          'The most common class of gas meter in homes. It shows the capacity of the meter, not how much gas you use.',
      },
    ],
    seSbagli: [
      {
        titolo: 'Ask for compensation without a written complaint',
        testo:
          'Without a dated written request, the procedure does not start. The supplier has no date from which to count the days.',
      },
      {
        titolo: 'You do not check your bill',
        testo:
          'Compensation is lost if you do not ask for it. The item is required, and the reason for it must be written next to it.',
      },
    ],
  },

  'bolletta-stimata-rettifica': {
    glossario: [
      {
        termine: 'kWh',
        spiegazione: 'The kilowatt hour: the unit of energy used. It is the number at the centre of an estimated bill.',
      },
      {
        termine: 'TIQV',
        spiegazione:
          'The text that sets the quality standards for suppliers. It sets the time for a correction and the compensation if that time runs out.',
      },
    ],
    seSbagli: [
      {
        titolo: 'Send the self-reading too late',
        testo:
          'The reading can arrive after the period has closed. Then it goes into the next bill, not the one already issued.',
      },
      {
        titolo: 'You do not keep the photo of the meter',
        testo:
          'Without proof of the reading and the date, the dispute is harder to win.',
      },
    ],
  },

  'bioraria-o-monoraria': {
    glossario: [
      {
        termine: 'F1, F2, F3',
        spiegazione:
          'The three time bands of the price. F1 is daytime on weekdays, F2 is evening and Saturday, F3 is night and public holidays.',
      },
      {
        termine: 'TIV',
        spiegazione:
          'The integrated text that regulates the sale of energy. Table 6 lists the bands and the holidays.',
      },
      {
        termine: 'ARERA',
        spiegazione: 'The energy authority: it sets the time bands and the rules for offers.',
      },
      {
        termine: 'kWh',
        spiegazione: 'The kilowatt hour: how much electricity you use, and the unit you compare offers on.',
      },
    ],
    seSbagli: [
      {
        titolo: 'You move only part of your use to the evening',
        testo:
          'If the washing machine runs during the day, a two-rate plan costs more than a flat rate. First count the hours you really use in the evening.',
      },
      {
        titolo: 'You look only at the evening price',
        testo:
          'The F2 and F3 price is lower, but the fixed fee and the other items count too. Compare the total.',
      },
    ],
  },

  'standby-consumi-nascosti': {
    glossario: [
      {
        termine: 'standby',
        spiegazione:
          'Standby mode: the appliance is switched off but still plugged in and using power. You can see it from the red light.',
      },
      {
        termine: 'kWh',
        spiegazione: 'The kilowatt hour: the energy a 1,000 watt appliance uses in one hour.',
      },
      {
        termine: 'ENEA',
        spiegazione:
          'The public body for energy and efficiency. It publishes data on how much appliances use.',
      },
      {
        termine: 'ARERA',
        spiegazione: 'The energy authority. It sets the bill rules and the items you can dispute.',
      },
      {
        termine: 'TV',
        spiegazione: 'The television. On standby it stays plugged in and uses power even with the screen off.',
      },
    ],
    seSbagli: [
      {
        titolo: 'You unplug everything',
        testo:
          'Do not switch off the decoder, the modem or the fridge. You lose recordings and use more power than you save.',
      },
      {
        titolo: 'You buy power strips without measuring',
        testo:
          'A power strip costs money and is no use if the appliance uses very little. Measure first.',
      },
    ],
  },

  'bonus-sociale-automatico': {
    glossario: [
      {
        termine: 'ISEE',
        spiegazione:
          'The indicator that measures your family’s income and assets. Your right to the bonus depends on it.',
      },
      {
        termine: 'DSU',
        spiegazione:
          'The single self-declaration (DSU): the form used to work out the ISEE (means-tested income indicator). You file it online or at a tax assistance centre.',
      },
      {
        termine: 'CAF',
        spiegazione: 'The tax assistance centre. It fills in the form and files it for you.',
      },
      {
        termine: 'INPS',
        spiegazione: 'The Italian social security institute. It receives the declaration and grants the bonus.',
      },
      {
        termine: 'SII',
        spiegazione: 'The water bonus, a discount on your water bill. It applies to families with ISEE (means-tested income indicator) below the threshold.',
      },
      {
        termine: 'ARERA',
        spiegazione: 'The authority that sets the rules for the electricity, gas and water bonuses.',
      },
    ],
    seSbagli: [
      {
        titolo: 'You file the DSU (single self-declaration for ISEE) with the wrong code',
        testo:
          'Then you do not get the discount. Check the POD (electricity supply point code) and the PDR (gas supply point code) of your supply before sending.',
      },
      {
        titolo: 'You do not renew your ISEE (means-tested income indicator)',
        testo:
          'When it expires, the bonus stops. File the declaration again every year, even if nothing has changed.',
      },
    ],
  },

  'contatore-starato': {
    glossario: [
      {
        termine: 'TIQC',
        spiegazione:
          'The text that sets the quality of metering: the times and compensation for a meter check.',
      },
      {
        termine: 'RQDG',
        spiegazione: 'The rules that set the quality of the gas service, including meter checks.',
      },
      {
        termine: 'ARERA',
        spiegazione: 'The authority that sets the timing, costs and compensation for checks.',
      },
      {
        termine: 'POD',
        spiegazione: 'The code of your electricity meter. You use it to open the check procedure.',
      },
      {
        termine: 'PDR',
        spiegazione: 'The code of your gas meter. It works like the POD (electricity supply point code), but for gas.',
      },
      {
        termine: 'G6',
        spiegazione:
          'The class of the gas meter, meaning its capacity. Up to G6, a lower compensation applies.',
      },
    ],
    seSbagli: [
      {
        titolo: 'You ask for a check without readings',
        testo:
          'Without the readings from the last few months, the case stops. Attach your bills and photos of the meter.',
      },
      {
        titolo: 'You confuse high use with a faulty meter',
        testo:
          'Rule out leaks and new appliances first. The check costs money and does not refund gas you really used.',
      },
    ],
  },

  'verbale-oltre-90-giorni': {
    glossario: [
      {
        termine: 'Notification',
        spiegazione:
          'The delivery of the report, by hand or by post. The deadline starts on that day, not on the day of the offence.',
      },
      {
        termine: 'Appeal to the prefect',
        spiegazione:
          'A written request to cancel the fine, sent to the prefect within 60 days of notification.',
      },
    ],
    seSbagli: [
      {
        titolo: 'You appeal after 60 days',
        testo:
          'The appeal is rejected as late. Count the days from the notification, not from the day of the offence.',
      },
      {
        titolo: 'You have no proof of the notification date',
        testo:
          'If you do not keep the envelope or the receipt, the date becomes the one shown at the office. Your case gets weaker.',
      },
    ],
  },

  'ricorso-multa': {
    glossario: [
      {
        termine: 'PEC',
        spiegazione:
          'Certified email. It has legal value and proves when a message was sent and received.',
      },
    ],
    seSbagli: [
      {
        titolo: 'You send the appeal to the wrong office',
        testo:
          'The deadline passes anyway and the appeal is lost. Check the office named on the report before sending.',
      },
      {
        titolo: 'You attach photos without a date',
        testo:
          'A photo with no date or place proves little. You need the time it was taken and a link to the sign.',
      },
    ],
  },

  'autovelox-omologazione': {
    glossario: [
      {
        termine: 'MIT',
        spiegazione:
          'The Ministry of Infrastructure and Transport. It approves speed cameras and any changes to them.',
      },
    ],
    seSbagli: [
      {
        titolo: 'You challenge the fine without asking for the documents',
        testo:
          'Without the approval decree and the calibration report, the appeal is weak. Ask for them before you write.',
      },
      {
        titolo: 'You wait too long',
        testo:
          'The deadline to appeal starts from notification. After 60 days, only an appeal to the justice of the peace is left.',
      },
    ],
  },

  'sconto-30-per-cento': {
    glossario: [
      {
        termine: 'Oblation',
        spiegazione:
          'The reduced payment that closes a fine with no appeal. It is valid only within 60 days of notification.',
      },
      {
        termine: 'Tax bill',
        spiegazione:
          'The document with which the Agenzia delle Entrate (Italian tax agency) collects an unpaid fine. It arrives after reminders.',
      },
    ],
    seSbagli: [
      {
        titolo: 'You pay after the deadline',
        testo:
          'You lose the discount and the full amount stands. The deadline is 60 days from notification, not from the day of the offence.',
      },
      {
        titolo: 'You pay a different amount',
        testo:
          'A partial payment does not close the case. What is left can become a tax bill.',
      },
    ],
  },

  'multa-vecchio-indirizzo': {
    glossario: [
      {
        termine: 'Registry',
        spiegazione:
          'The town hall office that records where you live. Notices sent there are valid even if they never reach you.',
      },
      {
        termine: 'Residence',
        spiegazione:
          'The address where you officially live. It is not always the address where you actually stay.',
      },
    ],
    seSbagli: [
      {
        titolo: 'You do not update your address',
        testo:
          'Notices are valid if they arrive at your registered address. So you find out about the fine only when it is already late.',
      },
      {
        titolo: 'You ignore the notice',
        testo:
          'The deadline to appeal passes and the fine grows. Dealing with it straight away costs less than waiting.',
      },
    ],
  },

  'rateizzare-multa': {
    glossario: [
      {
        termine: 'ISEE',
        spiegazione:
          'The indicator that measures your family’s income and assets. You use it to ask to pay in instalments.',
      },
    ],
    seSbagli: [
      {
        titolo: 'You ask for instalments without the ISEE (means-tested income indicator)',
        testo:
          'The request sits there. First file the DSU (single self-declaration for ISEE) and attach the certificate.',
      },
      {
        titolo: 'You miss an instalment',
        testo:
          'You lose the payment plan and the whole debt comes due at once. If you see a problem coming, ask to pause it immediately.',
      },
    ],
  },

  'surroga-gratuita': {
    glossario: [
      {
        termine: 'TAN',
        spiegazione:
          'The nominal annual rate: the price of the mortgage, without extra costs. Compare it, but do not look at it alone.',
      },
    ],
    seSbagli: [
      {
        titolo: 'You sign without checking the TAN',
        testo:
          'A surroga (mortgage switch) is free, but not harmless. If the new rate is higher, you pay more every year.',
      },
      {
        titolo: 'You give the bank wrong details',
        testo:
          'The bank delays or blocks the surroga (mortgage switch). Check the amount left, the length and the names on the loan before signing.',
      },
    ],
  },
};
