import type { TestoTrucco } from '../trucchi-testo-tipi';

export const testoTrucchi1: Record<string, TestoTrucco> = {
  'indennizzo-automatico-bolletta': {
    glossario: [
      {
        termine: 'TIQV',
        spiegazione:
          'The text that establishes the times and compensation of supplier. It is an annex to resolution ARERA (Italian energy regulator) 399/2025, in force from 1 January 2026.',
      },
      {
        termine: 'ARERA',
        spiegazione: 'The authority that regulates electricity, gas and water. It decides the standards and amounts of compensation.',
      },
      {
        termine: 'G6',
        spiegazione:
          'The most common class of gas meter in homes. Identify the capacity of the meter, not the consumption.',
      },
    ],
    seSbagli: [
      {
        titolo: 'Ask for compensation without a written complaint',
        testo:
          'Without a dated written request the procedure will not start. The supplier doesn\'t know when to count the days.',
      },
      {
        titolo: 'You don\'t check your bill',
        testo:
          'Compensation is lost if you don\'t seek it. The item is mandatory and must have the reason for it next to it.',
      },
    ],
  },

  'bolletta-stimata-rettifica': {
    glossario: [
      {
        termine: 'kWh',
        spiegazione: 'The kilowatt hour: the energy consumed counts, and is the number on which the estimate is discussed.',
      },
      {
        termine: 'TIQV',
        spiegazione:
          'The text of the quality standards of supplier. Set the times for rectification and the compensation if they expire.',
      },
    ],
    seSbagli: [
      {
        titolo: 'Communicate the self-reading out of time',
        testo:
          'The reading may come after the close of the period. In that case it enters the next bill, not the one already issued.',
      },
      {
        titolo: 'Do not keep the photo of the meter',
        testo:
          'Without proof of reading and date, the dispute is more difficult to sustain.',
      },
    ],
  },

  'bioraria-o-monoraria': {
    glossario: [
      {
        termine: 'F1, F2, F3',
        spiegazione:
          'The three price time bands. F1 is on weekdays, F2 in the evening and on Saturdays, F3 at night and on holidays.',
      },
      {
        termine: 'TIV',
        spiegazione:
          'The integrated text that regulates the sale of energy. Table 6 lists the bands and holidays.',
      },
      {
        termine: 'ARERA',
        spiegazione: 'The energy authority: decides the time slots and the rules of the offers.',
      },
      {
        termine: 'kWh',
        spiegazione: 'The kilowatt hour, the unit with which consumption is measured and offers are compared.',
      },
    ],
    seSbagli: [
      {
        titolo: 'You only move a part of your consumption',
        testo:
          'If the washing machine runs during the day, a two-rate plan costs more than a flat rate. First count the hours you really use in the evening.',
      },
      {
        titolo: 'Just look at the evening price',
        testo:
          'The price of F2 and F3 is lower, but the fixed fee and the other items also count. The comparison must be made on the total.',
      },
    ],
  },

  'standby-consumi-nascosti': {
    glossario: [
      {
        termine: 'standby',
        spiegazione:
          'Standby mode: the appliance is turned off but remains connected and consumes. You can see it from the red light.',
      },
      {
        termine: 'kWh',
        spiegazione: 'The kilowatt hour: measures the energy consumed in one hour by a 1,000 watt appliance.',
      },
      {
        termine: 'ENEA',
        spiegazione:
          'The public body that deals with energy and efficiency. Publishes data on appliance consumption.',
      },
      {
        termine: 'ARERA',
        spiegazione: 'The energy authority. Set the bill rules and the items that you can dispute.',
      },
      {
        termine: 'TV',
        spiegazione: 'The television. In standby it remains connected and consumes power even when the screen is turned off.',
      },
    ],
    seSbagli: [
      {
        titolo: 'Unplug everything',
        testo:
          'Decoder, modem and refrigerator must not be turned off. You lose recordings and consume more than you save.',
      },
      {
        titolo: 'You buy slippers without measuring',
        testo:
          'A power strip is expensive and is of no use if the appliance consumes little. Measure first with a measuring tape.',
      },
    ],
  },

  'bonus-sociale-automatico': {
    glossario: [
      {
        termine: 'ISEE',
        spiegazione:
          'The indicator that measures family income and assets. The right to the bonus depends on this value.',
      },
      {
        termine: 'DSU',
        spiegazione:
          'The single substitutive declaration: the form with which the ISEE (means-tested income indicator) is calculated. You file online or at the tax assistance center.',
      },
      {
        termine: 'CAF',
        spiegazione: 'The tax assistance center. Fills out the declaration and submits it for you.',
      },
      {
        termine: 'INPS',
        spiegazione: 'The institution that receives the declaration and recognizes the bonus.',
      },
      {
        termine: 'SII',
        spiegazione: 'The water bonus, i.e. the discount on water. This applies to families with ISEE (means-tested income indicator) below the threshold.',
      },
      {
        termine: 'ARERA',
        spiegazione: 'The authority that establishes the bonus rules for electricity, gas and water.',
      },
    ],
    seSbagli: [
      {
        titolo: 'Present the DSU (single self-declaration for ISEE) with the wrong code',
        testo:
          'The discount is not given. Check the POD (electricity supply point code) and PDR (gas supply point code) of the supply before sending.',
      },
      {
        titolo: 'You do not renew the ISEE (means-tested income indicator)',
        testo:
          'Once the bonus expires, it stops. Redo the declaration every year, even if nothing has changed.',
      },
    ],
  },

  'contatore-starato': {
    glossario: [
      {
        termine: 'TIQC',
        spiegazione:
          'The text that establishes the quality of the metering service: times and compensation for meter verification.',
      },
      {
        termine: 'RQDG',
        spiegazione: 'The regulation that establishes the quality of the gas service, including meter verification.',
      },
      {
        termine: 'ARERA',
        spiegazione: 'The authority that decides the timing, costs and compensation of checks.',
      },
      {
        termine: 'POD',
        spiegazione: 'The code of the light meter. It is used to open the verification procedure.',
      },
      {
        termine: 'PDR',
        spiegazione: 'The gas meter code. It has the same function as POD (electricity supply point code), but for gas.',
      },
      {
        termine: 'G6',
        spiegazione:
          'The class of the gas meter, that is, its capacity. Up to G6 a lower compensation applies.',
      },
    ],
    seSbagli: [
      {
        titolo: 'Ask for verification without readings',
        testo:
          'Without the readings of the last few months the practice stops. Attach your bills and photos of the meter.',
      },
      {
        titolo: 'Confuse high consumption and faulty meter',
        testo:
          'Rule out leaks and new appliances first. The verification costs money and does not reimburse a consumption that you actually made.',
      },
    ],
  },

  'verbale-oltre-90-giorni': {
    glossario: [
      {
        termine: 'Notification',
        spiegazione:
          'The delivery of the report, made by the messenger or by post. The terms start from that day, not from the date of the infringement.',
      },
      {
        termine: 'Appeal to the prefect',
        spiegazione:
          'The written request to cancel the fine, to be sent to the prefect within 60 days of notification.',
      },
    ],
    seSbagli: [
      {
        titolo: 'Appeal after 60 days',
        testo:
          'The appeal becomes inadmissible. Count the days from the notification, not from the date of the infringement.',
      },
      {
        titolo: 'Without proof of notification date',
        testo:
          'If you do not keep the envelope or receipt, the date becomes the one shown at the office. The protest weakens.',
      },
    ],
  },

  'ricorso-multa': {
    glossario: [
      {
        termine: 'PEC',
        spiegazione:
          'Certified email. It has legal value and demonstrates when the message was sent and received.',
      },
    ],
    seSbagli: [
      {
        titolo: 'You send the appeal to the wrong office',
        testo:
          'The deadline expires anyway and the appeal is lost. Check the heading on the report before sending.',
      },
      {
        titolo: 'Attach undated photos',
        testo:
          'A photo without date and place proves little. You need the shooting data and the reference to the sign.',
      },
    ],
  },

  'autovelox-omologazione': {
    glossario: [
      {
        termine: 'MIT',
        spiegazione:
          'The Ministry of Infrastructure and Transport. Approves measuring instruments and their modifications.',
      },
    ],
    seSbagli: [
      {
        titolo: 'Contest without asking for the documents',
        testo:
          'Without the approval decree and the calibration report the appeal is weak. Ask them before writing.',
      },
      {
        titolo: 'You wait too long',
        testo:
          'The deadlines for appealing start from notification. Once 60 days have passed, only the appeal to the justice of the peace remains.',
      },
    ],
  },

  'sconto-30-per-cento': {
    glossario: [
      {
        termine: 'Oblation',
        spiegazione:
          'The reduced payment that closes the fine without appeal. Valid only within 60 days of notification.',
      },
      {
        termine: 'Tax bill',
        spiegazione:
          'The act by which the Agenzia delle Entrate (Italian tax agency) collects an unpaid fine. It arrives after reminders.',
      },
    ],
    seSbagli: [
      {
        titolo: 'You pay after the deadline',
        testo:
          'The discount is lost and the full amount remains. The deadline is 60 days from notification, not from the date of the infringement.',
      },
      {
        titolo: 'You pay a different amount than you should',
        testo:
          'A partial payment does not close the case. There remains a residue that can become a tax bill.',
      },
    ],
  },

  'multa-vecchio-indirizzo': {
    glossario: [
      {
        termine: 'Registry',
        spiegazione:
          'The municipal office that records where you live. Notifications made there are valid even if they don\'t reach you.',
      },
      {
        termine: 'Residence',
        spiegazione:
          'The place where you live according to the registry office. It doesn\'t always coincide with the address you actually use.',
      },
    ],
    seSbagli: [
      {
        titolo: 'You do not update the residence',
        testo:
          'Notifications remain valid if they arrive at the registry address. So you discover the report only with the file.',
      },
      {
        titolo: 'Ignore the report',
        testo:
          'The deadline for appealing passes and the penalty increases. Opening the case immediately costs less than waiting.',
      },
    ],
  },

  'rateizzare-multa': {
    glossario: [
      {
        termine: 'ISEE',
        spiegazione:
          'The indicator that measures family income and assets. It is used to request payment in installments.',
      },
    ],
    seSbagli: [
      {
        titolo: 'Ask for the installment without the ISEE (means-tested income indicator)',
        testo:
          'The question hangs. First submit the single substitutive declaration and attach the certification.',
      },
      {
        titolo: 'Skip an instalment',
        testo:
          'The benefit lapses and the debt comes back at once. If you foresee a problem, ask for a suspension immediately.',
      },
    ],
  },

  'surroga-gratuita': {
    glossario: [
      {
        termine: 'TAN',
        spiegazione:
          'The nominal annual rate: is the price of the mortgage, without additional costs. It must be compared, you cannot look at it alone.',
      },
    ],
    seSbagli: [
      {
        titolo: 'Sign without looking at the TAN',
        testo:
          'Mortgage transfer (surroga) is free, it is not free. If the new rate is higher, you pay more every year.',
      },
      {
        titolo: 'You get the practice data wrong',
        testo:
          'The bank postpones or blocks the mortgage transfer (surroga). Check remaining amount, duration and holders before signing.',
      },
    ],
  },
};
