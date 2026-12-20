import type { Articolo } from '../tipi';

const consultato = 'December 19, 2026';

export const worldPaesi: Articolo[] = [
  {
    slug: 'comprare-casa-usa',
    sezione: 'world',
    titolo: 'Buying a house in the USA: costs and taxes',
    descrizione:
      'Closing costs 2-5%, property tax by state and county, mortgage for foreigners, FIRPTA 15%. Guide for Italians buying in the USA. In the. Guida',
    sommario:
      'In the USA, closing costs add 2-5% to the price. Property tax is annual and varies by state and county. Non-residents pay 30% withholding on rents and 15% FIRPTA on sale.',
    minuti: 3,
    verificato: consultato,
    aCosaServe: [
      'It helps you understand closing costs (2-5%) and property tax.',
      'It also helps you understand how mortgages work for foreigners.',
    ],
    passi: [
      {
        titolo: 'Calculate closing costs',
        testo:
          'Closing costs are 2-5% of the price. They include title insurance, transfer tax, notary, appraisal. On 250,000 $: 5,000-12,500 $.',
      },
      {
        titolo: 'Check property tax',
        testo:
          'Property tax is annual and varies by state and county. Florida: 12-20 mills. On 250,000 $: 3,000-5,000 $/year. California: 0.7-1.2%.',
      },
      {
        titolo: 'Get a mortgage',
        testo:
          'LTV 65-75% for non-residents. Rate 6.5-7.5%. You need an ITIN or SSN and provable income.',
      },
      {
        titolo: 'Understand FIRPTA',
        testo:
          'FIRPTA withholds 15% of the sale price if the seller is a foreigner. Exceptions for homes ≤300,000 $ (0%) and between 300,000-1,000,000 $ (10%).',
      },
      {
        titolo: 'Check tax residence',
        testo:
          'Non-residents pay 30% withholding on rental income (reducible with treaty). On sale, FIRPTA 15% applies.',
      },
    ],
    errori: [
      {
        titolo: 'Thinking there are no taxes',
        testo:
          'Property tax is annual and varies a lot by state. On 250,000 $ in Florida: 3,000-5,000 $/year.',
      },
      {
        titolo: 'Ignoring FIRPTA',
        testo:
          'FIRPTA withholds 15% of the sale price. It is an advance, not the final tax.',
      },
      {
        titolo: 'Underestimating the mortgage',
        testo:
          'LTV 65-75% for non-residents, with higher rates. You need 25-35% down payment.',
      },
    ],
    controllo: [
      'You know closing costs (2-5%).',
      'You know property tax for your state/county.',
      'You know FIRPTA withholds 15% on sale.',
    ],
    link: [
      {
        href: '/en/calcolatori/rata-mutuo/',
        testo: 'Mortgage payment calculator',
        perche: 'To simulate the US mortgage payment.',
      },
      {
        href: '/en/world/comprare-casa-estero-italiano/',
        testo: 'Buying a house abroad as an Italian',
        perche: 'For the 7 general steps.',
      },
      {
        href: '/en/world/tasse-casa-estero-italia/',
        testo: 'Taxes on a house abroad: what to declare in Italy',
        perche: 'For the RW form and IVIE.',
      },
    ],
    fonti: [
      {
        nome: 'IRS - FIRPTA withholding',
        url: 'https://www.irs.gov/individuals/international-taxpayers/firpta-withholding',
        consultato,
      },
      {
        nome: 'IRS - ITIN',
        url: 'https://www.irs.gov/individuals/individual-taxpayer-identification-number',
        consultato,
      },
      {
        nome: 'Florida Department of Revenue - Property tax',
        url: 'https://floridarevenue.com/property/Pages/default.aspx',
        consultato,
      },
    ],
  },
  {
    slug: 'comprare-casa-uk',
    sezione: 'world',
    titolo: 'Buying a house in the UK: SDLT and council tax',
    descrizione:
      'SDLT +2% for non-residents, council tax by band, mortgage for foreigners. Guide for Italians buying in the UK. In the UK, non-residents. Guida',
    sommario:
      'In the UK, non-residents pay +2% SDLT on top of standard rates. Council tax is annual and varies by band and council. Mortgages for foreigners require 25-40% deposit and minimum income of 75,000 £.',
    minuti: 3,
    verificato: consultato,
    aCosaServe: [
      'It helps you understand SDLT for non-residents (+2%).',
      'It also helps you understand council tax and mortgages.',
    ],
    passi: [
      {
        titolo: 'Calculate SDLT',
        testo:
          '0% up to 125,000 £, 2% up to 250,000 £, 5% up to 925,000 £, 10% up to 1.5M, 12% above. +2% for non-residents. On 250,000 £: 2,500 £ + 5,000 £ = 7,500 £.',
      },
      {
        titolo: 'Know council tax',
        testo:
          'Annual, by band (A-H). Average band D: 2,392 £/year (2026-27). Check the band of the house.',
      },
      {
        titolo: 'Get a mortgage',
        testo:
          'HSBC: LTV max 75%, minimum income 75,000 £. Deposit 25-40%. Santander: rate 5.34-5.69%.',
      },
      {
        titolo: 'Check tax residence',
        testo:
          'Statutory Residence Test: 183 days + ties. Non-residents pay +2% SDLT.',
      },
    ],
    errori: [
      {
        titolo: 'Thinking SDLT is fixed',
        testo:
          'SDLT is progressive and the +2% for non-residents is significant. On 250,000 £: 7,500 £.',
      },
      {
        titolo: 'Ignoring council tax',
        testo:
          'Council tax is annual and varies by band. 2,392 £/year for 10 years: 23,920 £.',
      },
      {
        titolo: 'Underestimating the mortgage',
        testo:
          'Deposit 25-40%, minimum income 75,000 £. UK banks are cautious with foreigners.',
      },
    ],
    controllo: [
      'You know SDLT for non-residents (+2%).',
      'You know council tax for the area.',
      'You know the mortgage requires 25-40% deposit.',
    ],
    link: [
      {
        href: '/en/calcolatori/rata-mutuo/',
        testo: 'Mortgage payment calculator',
        perche: 'To simulate the UK mortgage payment.',
      },
      {
        href: '/en/world/comprare-casa-estero-italiano/',
        testo: 'Buying a house abroad as an Italian',
        perche: 'For the 7 general steps.',
      },
      {
        href: '/en/world/tasse-casa-estero-italia/',
        testo: 'Taxes on a house abroad: what to declare in Italy',
        perche: 'For the RW form and IVIE.',
      },
    ],
    fonti: [
      {
        nome: 'GOV.UK - SDLT non-resident',
        url: 'https://www.gov.uk/guidance/rates-of-stamp-duty-land-tax-for-non-uk-residents',
        consultato,
      },
      {
        nome: 'GOV.UK - Council tax 2026-27',
        url: 'https://www.gov.uk/government/statistics/council-tax-levels-set-by-local-authorities-in-england-2026-to-2027/council-tax-levels-set-by-local-authorities-in-england-2026-to-2027',
        consultato,
      },
      {
        nome: 'HSBC UK - Non-resident mortgage',
        url: 'https://www.hsbc.co.uk/mortgages/non-uk-residents/',
        consultato,
      },
    ],
  },
  {
    slug: 'comprare-casa-germania',
    sezione: 'world',
    titolo: 'Buying a house in Germany: transfer tax',
    descrizione:
      'Transfer tax 3.5-6.5% by Land, new Grundsteuer from 2025, mortgage for foreigners. Guide for Italians buying in Germany. In Germany,. Guida pratica',
    sommario:
      'In Germany, Grunderwerbsteuer varies from 3.5% (Bavaria) to 6.5% (Brandenburg, NRW). From 2025 the Grundsteuer has been reformed. Mortgages for foreigners require Schufa and provable income.',
    minuti: 3,
    verificato: consultato,
    aCosaServe: [
      'It helps you understand Grunderwerbsteuer by Land (3.5-6.5%).',
      'It also helps you understand the new Grundsteuer from 2025.',
    ],
    passi: [
      {
        titolo: 'Calculate Grunderwerbsteuer',
        testo:
          'The tax depends on the Land, not the buyer. Bavaria: 3.5%. Berlin, Hesse, Mecklenburg: 6.0%. Brandenburg, NRW, Saarland, Schleswig-Holstein: 6.5%. On 400,000 €: 14,000-26,000 €.',
      },
      {
        titolo: 'Know the new Grundsteuer',
        testo:
          'From 1 January 2025 the Grundsteuer is calculated on: land value × federal multiplier (0.031% residential) × municipal Hebesatz. The Hebesatz varies by municipality. The seller no longer pays the old Grundsteuer.',
      },
      {
        titolo: 'Understand notary costs',
        testo:
          'The notary is mandatory for the purchase contract. Notary and land registration costs are about 1.5-2% of the price. The notary also checks the Grundschuld (mortgage).',
      },
      {
        titolo: 'Get a mortgage',
        testo:
          'German banks grant mortgages to foreigners but with stricter conditions. Typical LTV: 60-80%. You need provable income and Schufa (credit score). 10-year fixed rates are competitive.',
      },
      {
        titolo: 'Check tax residence',
        testo:
          'German tax residence is based on habitual residence (Wohnsitz) or habitual stay (gewöhnlicher Aufenthalt). If you live in Germany more than 6 months, you become a tax resident.',
      },
    ],
    errori: [
      {
        titolo: 'Underestimating Grunderwerbsteuer',
        testo:
          'On a 400,000 € house in NRW you pay 26,000 € in tax. It is the highest cost after the price. Check the Land before choosing the area.',
      },
      {
        titolo: 'Thinking the old Grundsteuer still applies',
        testo:
          'From 2025 the Grundsteuer has been reformed. The old amount paid by the seller is not indicative. Ask the municipality for the new amount.',
      },
      {
        titolo: 'Ignoring Schufa',
        testo:
          'Without Schufa (German credit score) it is hard to get a mortgage. Register at least 6 months before buying.',
      },
    ],
    controllo: [
      'You know Grunderwerbsteuer for the Land you chose.',
      'You have checked the new Grundsteuer amount with the municipality.',
      'You know the notary is mandatory and costs 1.5-2%.',
    ],
    link: [
      {
        href: '/en/calcolatori/rata-mutuo/',
        testo: 'Mortgage payment calculator',
        perche: 'To simulate the German mortgage payment.',
      },
      {
        href: '/en/world/comprare-casa-estero-italiano/',
        testo: 'Buying a house abroad as an Italian',
        perche: 'For the 7 general steps.',
      },
      {
        href: '/en/world/tasse-casa-estero-italia/',
        testo: 'Taxes on a house abroad: what to declare in Italy',
        perche: 'For the RW form and IVIE.',
      },
    ],
    fonti: [
      {
        nome: 'DNotI - Grunderwerbsteuer rates by Land',
        url: 'https://www.dnoti.de/fileadmin/user_upload/Arbeitshilfen/Steuerrecht/Aktuelle_Grunderwerbsteuersaetze_Stand_28_01_2026.pdf',
        consultato,
      },
      {
        nome: 'BMF - New Grundsteuer FAQ',
        url: 'https://www.bundesfinanzministerium.de/Content/DE/FAQ/faq-die-neue-grundsteuer',
        consultato,
      },
      {
        nome: 'Bundestag - Acquisition by foreigners (WD 7-075/24)',
        url: 'https://www.bundestag.de/resource/blob/1038628/WD-7-075-24-pdf.pdf',
        consultato,
      },
    ],
  },
  {
    slug: 'comprare-casa-spagna',
    sezione: 'world',
    titolo: 'Buying a house in Spain: ITP, IBI, mortgage',
    descrizione:
      'Regional ITP (6-13%), IBI on cadastral value, mortgage LTV 60-70% for non-residents. Guide for Italians buying in Spain. In Spain ITP is. Guida',
    sommario:
      'In Spain ITP is regional: Madrid 6%, Catalonia 10-13%, Valencia 9-11%. IBI is on cadastral value. Non-residents get mortgages with LTV 60-70%.',
    minuti: 3,
    verificato: consultato,
    aCosaServe: [
      'It helps you understand regional ITP and the difference between used and new.',
      'It also helps you understand how IBI and mortgages work.',
    ],
    passi: [
      {
        titolo: 'Calculate ITP',
        testo:
          'ITP is regional. Madrid: 6%. Catalonia: 10% up to 600,000 €, then 11-13%. Valencia: 9% (11% above 1 million €). On a 250,000 € house: Madrid 15,000 €, Catalonia 25,000 €.',
      },
      {
        titolo: 'Distinguish used from new',
        testo:
          'For new homes you pay VAT (10%) + regional AJD (0.5-2%), not ITP. AJD is also paid on the mortgage.',
      },
      {
        titolo: 'Know IBI',
        testo:
          'IBI is municipal, on cadastral value (not price). Urban rates vary: Málaga 0.451%, Seville 0.662%, Zaragoza 0.400%. National average: 0.596%.',
      },
      {
        titolo: 'Get a mortgage',
        testo:
          'CaixaBank HolaBank: max LTV 70% for non-residents, fixed rate 2.80-3.80%, max term 20 years. Bankinter: max LTV 60% for second home, max term 25 years. You need 30-40% deposit + 12-15% for taxes.',
      },
      {
        titolo: 'Check tax residence',
        testo:
          'In Spain you are a tax resident if you stay more than 183 days in the calendar year, or if the centre of your economic interests is in Spain.',
      },
    ],
    errori: [
      {
        titolo: 'Thinking ITP is national',
        testo:
          'Each autonomous community has its own rate. Madrid 6%, Catalonia up to 13%. The difference on 250,000 € is 17,500 €.',
      },
      {
        titolo: 'Confusing ITP with VAT',
        testo:
          'For used homes you pay ITP. For new homes you pay VAT + AJD. You never pay both.',
      },
      {
        titolo: 'Underestimating the mortgage for non-residents',
        testo:
          'Max LTV 60-70%, deposit 30-40%. Spanish banks are more cautious with non-residents.',
      },
    ],
    controllo: [
      'You know ITP for the region you chose.',
      'You have calculated IBI on cadastral value.',
      'You know the mortgage for non-residents has LTV 60-70%.',
    ],
    link: [
      {
        href: '/en/calcolatori/rata-mutuo/',
        testo: 'Mortgage payment calculator',
        perche: 'To simulate the Spanish mortgage payment.',
      },
      {
        href: '/en/world/comprare-casa-estero-italiano/',
        testo: 'Buying a house abroad as an Italian',
        perche: 'For the 7 general steps.',
      },
      {
        href: '/en/world/tasse-casa-estero-italia/',
        testo: 'Taxes on a house abroad: what to declare in Italy',
        perche: 'For the RW form and IVIE.',
      },
    ],
    fonti: [
      {
        nome: 'Comunidad de Madrid - ITP',
        url: 'https://www.comunidad.madrid/atencion-contribuyente/transmisiones-patrimoniales-onerosas',
        consultato,
      },
      {
        nome: 'Agència Tributària de Catalunya - ITP',
        url: 'https://atc.gencat.cat/ca/tributs/itpajd/operacions/immobles/compravenda-immobles',
        consultato,
      },
      {
        nome: 'Hacienda - IBI rates 2026',
        url: 'https://serviciostelematicosext.hacienda.gob.es/SGFAL/ConsultaTipos/aspx/descargaPDF.aspx?URLPDF=2026%2FREGIMEN%20COMUN%2F1C-IBI-IAE.pdf',
        consultato,
      },
      {
        nome: 'CaixaBank HolaBank - Mortgage',
        url: 'https://www.caixabank.es/en/particular/holabank/holabank-mortgage.html',
        consultato,
      },
    ],
  },
  {
    slug: 'comprare-casa-francia',
    sezione: 'world',
    titolo: 'Buying a house in France: DMTO and taxe foncière',
    descrizione:
      'DMTO 5.81-6.32%, taxe foncière on cadastral value, HCSF mortgage rules. Guide for Italians buying in France with full costs. In France the. Guida',
    sommario:
      'In France the DMTO varies by department (5.81-6.32%). The taxe foncière is on cadastral value. Mortgages follow HCSF rules (35% effort, 25 years max).',
    minuti: 3,
    verificato: consultato,
    aCosaServe: [
      'It helps you understand DMTO (droits de mutation) by department.',
      'It also helps you understand how taxe foncière and mortgages work.',
    ],
    passi: [
      {
        titolo: 'Calculate DMTO',
        testo:
          'DMTO varies by department. Departmental rate: 3.8-5%. All-in (municipal 1.2% + costs): up to 6.32% in the temporary period (Apr 2025-Mar 2028). Standard: 5.81%. On 250,000 €: 14,525-15,800 €.',
      },
      {
        titolo: 'Know taxe foncière',
        testo:
          'Due by the owner on 1 January for the whole year. Base: 50% of cadastral rental value. Revalued by 0.8% in 2026. Taxe d\'habitation on second homes remains due.',
      },
      {
        titolo: 'Understand the mortgage',
        testo:
          'French banks apply HCSF rules: max effort 35%, max term 25 years. For non-residents: deposit 20-40%, fixed rate 3.45-4.11% over 20 years.',
      },
      {
        titolo: 'Check tax residence',
        testo:
          'In France tax domicile is based on: foyer (main residence), main stay, professional activity, centre of economic interests. Bilateral treaties prevail.',
      },
      {
        titolo: 'Understand IFI',
        testo:
          'IFI (impôt sur la fortune immobilière) applies if net real estate wealth exceeds 1.3 million € on 1 January. For non-residents, only property in France.',
      },
    ],
    errori: [
      {
        titolo: 'Thinking DMTO is uniform',
        testo:
          'It varies by department: 5.81% standard, up to 6.32% in the temporary period. Check the department before buying.',
      },
      {
        titolo: 'Forgetting taxe d\'habitation',
        testo:
          'On second homes taxe d\'habitation remains due. Only main residences are exempt from 2023.',
      },
      {
        titolo: 'Underestimating HCSF rules',
        testo:
          'Max effort is 35% of income. If the mortgage exceeds this threshold, the bank cannot grant it (except for the 20% exception).',
      },
    ],
    controllo: [
      'You know DMTO for the department you chose.',
      'You have calculated taxe foncière.',
      'You know HCSF rules limit effort to 35%.',
    ],
    link: [
      {
        href: '/en/calcolatori/rata-mutuo/',
        testo: 'Mortgage payment calculator',
        perche: 'To simulate the French mortgage payment.',
      },
      {
        href: '/en/world/comprare-casa-estero-italiano/',
        testo: 'Buying a house abroad as an Italian',
        perche: 'For the 7 general steps.',
      },
      {
        href: '/en/world/tasse-casa-estero-italia/',
        testo: 'Taxes on a house abroad: what to declare in Italy',
        perche: 'For the RW form and IVIE.',
      },
    ],
    fonti: [
      {
        nome: 'impots.gouv.fr - DMTO',
        url: 'https://www.impots.gouv.fr/particulier/questions/jachete-un-bien-immobilier-quaurai-je-payer-comme-frais-au-notaire',
        consultato,
      },
      {
        nome: 'Service-Public - IFI',
        url: 'https://www.service-public.fr/particuliers/vosdroits/F563',
        consultato,
      },
      {
        nome: 'HCSF - Mortgage rules',
        url: 'https://www.economie.gouv.fr/hcsf/mesures-0/mesure-relative-loctroi-de-credits-immobiliers',
        consultato,
      },
    ],
  },
  {
    slug: 'comprare-casa-portogallo',
    sezione: 'world',
    titolo: 'Buying a house in Portugal: IMT and IMI',
    descrizione:
      'IMT 7.5% flat for non-residents (from 25 May 2026), IMI 0.3-0.45%, mortgage. Guide for Italians buying in Portugal. From 25 May 2026. Guida pratica',
    sommario:
      'From 25 May 2026 non-residents pay flat IMT 7.5% in Portugal. Annual IMI is 0.3-0.45% on cadastral value (VPT).',
    minuti: 3,
    verificato: consultato,
    aCosaServe: [
      'It helps you understand IMT for non-residents (7.5% flat from 25 May 2026).',
      'It also helps you understand IMI and the exceptions.',
    ],
    passi: [
      {
        titolo: 'Calculate IMT for non-residents',
        testo:
          'From 25 May 2026: 7.5% flat on taxable value. On a 300,000 € house: 22,500 €. Plus stamp duty 0.8% = 2,400 €. Total: 24,900 €. Residents pay less (e.g. 10,542 € on 300,000 €).',
      },
      {
        titolo: 'Know the exceptions',
        testo:
          'The 7.5% does not apply if: you become tax resident within 2 years, you rent the house at ≤2,300 €/month for at least 36 months in the first 5 years, or you were already resident. In these cases you can request a refund of the difference.',
      },
      {
        titolo: 'Calculate IMI',
        testo:
          'IMI is 0.3-0.45% on VPT (cadastral value). On a VPT of 300,000 €: 900-1,350 €/year. Payment: May (if ≤100 €), May+November (100-500 €), May+August+November (>500 €).',
      },
      {
        titolo: 'Understand the mortgage',
        testo:
          'Portuguese banks grant mortgages to foreigners. Typical LTV 70-80%. Variable (Euribor + spread) or fixed rates. You need NIF (Portuguese tax number) and a local bank account.',
      },
      {
        titolo: 'Check tax residence',
        testo:
          'In Portugal you are a tax resident if you stay more than 183 days in the year, or if you have habitual residence. The NHR (Non-Habitual Resident) regime was modified in 2024.',
      },
    ],
    errori: [
      {
        titolo: 'Not knowing the 2026 change',
        testo:
          'Before 25 May 2026 non-residents paid general rates. From 25 May they pay 7.5% flat. The difference on 300,000 € is 11,958 €.',
      },
      {
        titolo: 'Ignoring the exceptions',
        testo:
          'If you rent at ≤2,300 €/month for 36 months, you can recover the difference. But you must register the contract and meet the terms.',
      },
      {
        titolo: 'Underestimating IMI',
        testo:
          'IMI is on VPT, not on purchase price. VPT can be lower than market price. Check VPT before buying.',
      },
    ],
    controllo: [
      'You know IMT for non-residents (7.5% from 25 May 2026).',
      'You have checked the applicable exceptions.',
      'You know IMI is on VPT, not on price.',
    ],
    link: [
      {
        href: '/en/calcolatori/rata-mutuo/',
        testo: 'Mortgage payment calculator',
        perche: 'To simulate the Portuguese mortgage payment.',
      },
      {
        href: '/en/world/comprare-casa-estero-italiano/',
        testo: 'Buying a house abroad as an Italian',
        perche: 'For the 7 general steps.',
      },
      {
        href: '/en/world/tasse-casa-estero-italia/',
        testo: 'Taxes on a house abroad: what to declare in Italy',
        perche: 'For the RW form and IVIE.',
      },
    ],
    fonti: [
      {
        nome: 'AT Portugal - IMT rates 2026',
        url: 'https://info.portaldasfinancas.gov.pt/pt/apoio_contribuinte/Folhetos_informativos/Documents/SFP-Taxas-2026.pdf',
        consultato,
      },
      {
        nome: 'Decree-Law 97/2026 - IMT non-resident',
        url: 'https://diariodarepublica.pt/dr/analise-juridica/informacoes-gerais/decreto-lei/97-2026-1124493227',
        consultato,
      },
      {
        nome: 'AT Portugal - IMI/AIMI',
        url: 'https://info.portaldasfinancas.gov.pt/pt/apoio_ao_contribuinte/Cidadaos/Casa_e_propriedades/Imposto_anual/Paginas/default.aspx',
        consultato,
      },
    ],
  },
  {
    slug: 'comprare-casa-paesi-bassi',
    sezione: 'world',
    titolo: 'Buying a house in the Netherlands: 2% or 8%',
    descrizione:
      'Transfer tax 2% (main residence) or 8% (investment). Annual OZB on WOZ value. Guide for Italians buying in the Netherlands. In the. Guida pratica',
    sommario:
      'In the Netherlands overdrachtsbelasting is 2% if the house is your main residence, 8% if it is an investment. Annual OZB is on WOZ value.',
    minuti: 3,
    verificato: consultato,
    aCosaServe: [
      'It helps you understand overdrachtsbelasting (2% or 8%).',
      'It also helps you understand how OZB and mortgages work.',
    ],
    passi: [
      {
        titolo: 'Calculate overdrachtsbelasting',
        testo:
          '2% if the house is your main residence (long-term). 8% if it is an investment, second home or holiday home. On 400,000 €: 8,000 € (2%) or 32,000 € (8%). 0% exemption for under 35 with house ≤555,000 €.',
      },
      {
        titolo: 'Declare residence',
        testo:
          'The notary requires a declaration of main residence at the deed. If you declare falsely, the tax office can reassess.',
      },
      {
        titolo: 'Know OZB',
        testo:
          'OZB is municipal, on WOZ value. WOZ value 2026 is based on the assessment of 1 January 2025. The rate varies by municipality.',
      },
      {
        titolo: 'Understand the mortgage',
        testo:
          'Dutch banks grant mortgages to foreigners with residence. Max LTV 100% for main residence. You need provable income and BSN (Dutch tax number).',
      },
      {
        titolo: 'Check tax residence',
        testo:
          'In the Netherlands tax residence is based on facts and circumstances (habitual residence, centre of interests). There is no automatic 183-day test.',
      },
    ],
    errori: [
      {
        titolo: 'Not declaring residence',
        testo:
          'If you do not declare main residence, you pay 8%. On 400,000 €: 32,000 € instead of 8,000 €. The difference is 24,000 €.',
      },
      {
        titolo: 'Thinking 8% applies to everyone',
        testo:
          '8% is only for investments and second homes. For main residence it is 2%. Do not confuse them.',
      },
      {
        titolo: 'Underestimating OZB',
        testo:
          'OZB varies by municipality. Check the rate of the chosen municipality before buying.',
      },
    ],
    controllo: [
      'You know the applicable overdrachtsbelasting (2% or 8%).',
      'You have checked OZB for the municipality.',
      'You know the 0% exemption is for under 35 with house ≤555,000 €.',
    ],
    link: [
      {
        href: '/en/calcolatori/rata-mutuo/',
        testo: 'Mortgage payment calculator',
        perche: 'To simulate the Dutch mortgage payment.',
      },
      {
        href: '/en/world/comprare-casa-estero-italiano/',
        testo: 'Buying a house abroad as an Italian',
        perche: 'For the 7 general steps.',
      },
      {
        href: '/en/world/tasse-casa-estero-italia/',
        testo: 'Taxes on a house abroad: what to declare in Italy',
        perche: 'For the RW form and IVIE.',
      },
    ],
    fonti: [
      {
        nome: 'Government.nl - Transfer tax rates',
        url: 'https://www.government.nl/themes/taxes-benefits-and-allowances/capital-transfer-tax/real-estate-transfer-tax-rates',
        consultato,
      },
      {
        nome: 'Belastingdienst - 8% rate',
        url: 'https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/prive/woning/overdrachtsbelasting/tarieven_overdrachtsbelasting/hoog-tarief-8-procent',
        consultato,
      },
      {
        nome: 'Rijksoverheid - Exemption',
        url: 'https://www.rijksoverheid.nl/themas/bouwen-en-wonen/huis-kopen/vraag-en-antwoord/huis-kopen/vrijstelling-overdrachtsbelasting',
        consultato,
      },
    ],
  },
  {
    slug: 'comprare-casa-svizzera',
    sezione: 'world',
    titolo: 'Buying a house in Switzerland: Lex Koller',
    descrizione:
      'Lex Koller for foreigners, transfer tax 1-3.3% by canton, annual property tax. Guide for Italians buying in Switzerland. In Switzerland. Guida',
    sommario:
      'In Switzerland Lex Koller limits foreign purchases. Transfer tax is cantonal (1-3.3%). Annual property tax is 0.01-0.3%.',
    minuti: 3,
    verificato: consultato,
    aCosaServe: [
      'It helps you understand Lex Koller (permit for foreigners).',
      'It also helps you understand cantonal transfer and annual taxes.',
    ],
    passi: [
      {
        titolo: 'Check Lex Koller',
        testo:
          'An Italian resident in Italy is a "foreign non-resident". You need cantonal authorisation. Holiday homes: only in 17 tourist cantons, national quota 1,500 units/year, max surface 200 m², land max 1,000 m². One unit per person.',
      },
      {
        titolo: 'Calculate transfer tax',
        testo:
          'Varies by canton: Bern 1.8% (exemption 800,000 CHF for main residence), Vaud 2.2-3.3%, Valais 1.0-1.5% + municipal, Geneva 3%, Ticino 1.1-1.3%, Zurich 0% (only notary costs). On 1 million CHF: 0 to 33,000 CHF.',
      },
      {
        titolo: 'Know annual property tax',
        testo:
          'More than half the cantons impose it: 0.01-0.3% of taxable value. Valais: 1‰ for private individuals. Neuchâtel: 2.4‰ cantonal + max 1.6‰ municipal.',
      },
      {
        titolo: 'Understand the mortgage',
        testo:
          'There is no legal right to a mortgage. Banks apply FINMA standards: max LTV 80% for main residence, 60% for second home. Minimum deposit 20% (10% hard equity). For foreigners: stricter conditions.',
      },
      {
        titolo: 'Check the reform in progress',
        testo:
          'In 2026 a tightening is under discussion: holiday quota from 1,500 to 750, every foreigner-to-foreigner resale counts. Not yet in force as of December 2026.',
      },
    ],
    errori: [
      {
        titolo: 'Thinking the EU gives automatic rights',
        testo:
          'Italians resident in Italy are "foreign non-residents". Exemption applies only to those residing in Switzerland (permit B/C). Authorisations are needed.',
      },
      {
        titolo: 'Underestimating Lex Koller',
        testo:
          'Lex Koller severely limits purchases. Not all areas allow holiday homes. Check with the canton before searching.',
      },
      {
        titolo: 'Ignoring the reform under discussion',
        testo:
          'If the reform passes, quotas are halved and foreigner-to-foreigner resales count. Follow developments.',
      },
    ],
    controllo: [
      'You know Lex Koller and the restrictions.',
      'You have checked transfer tax for the canton.',
      'You know the mortgage for foreigners has LTV 60-80%.',
    ],
    link: [
      {
        href: '/en/calcolatori/rata-mutuo/',
        testo: 'Mortgage payment calculator',
        perche: 'To simulate the Swiss mortgage payment.',
      },
      {
        href: '/en/world/comprare-casa-estero-italiano/',
        testo: 'Buying a house abroad as an Italian',
        perche: 'For the 7 general steps.',
      },
      {
        href: '/en/world/tasse-casa-estero-italia/',
        testo: 'Taxes on a house abroad: what to declare in Italy',
        perche: 'For the RW form and IVIE.',
      },
    ],
    fonti: [
      {
        nome: 'FOJ - Lex Koller',
        url: 'https://www.bj.admin.ch/en/acquisition-of-property-by-foreign-non-residents',
        consultato,
      },
      {
        nome: 'ch.ch - Taxation of real estate',
        url: 'https://www.ch.ch/en/housing/homeownership/taxation-of-real-estate',
        consultato,
      },
      {
        nome: 'UBS - Mortgage for second home',
        url: 'https://www.ubs.com/ch/en/services/guide/mortgages-and-financing/articles/mortgage-for-second-home-and-investment-property.html',
        consultato,
      },
      {
        nome: 'Federal Council - Lex Koller reform',
        url: 'https://www.bj.admin.ch/de/newnsb/4mzivVX5Ko4dpap06YtuI',
        consultato,
      },
    ],
  },
  {
    slug: 'comprare-casa-emirati',
    sezione: 'world',
    titolo: 'Buying a house in Dubai: DLD 4% and Golden Visa',
    descrizione:
      'DLD 4%, RERA service charges, mortgage LTV 50-80%, Golden Visa 10 years for 2M AED. Guide for Italians buying in Dubai. In Dubai the DLD. Guida',
    sommario:
      'In Dubai the DLD (Dubai Land Department) costs 4%. Service charges are annual. The Golden Visa lasts 10 years for investments ≥2M AED.',
    minuti: 3,
    verificato: consultato,
    aCosaServe: [
      'It helps you understand purchase costs in Dubai (DLD 4%).',
      'It also helps you understand service charges and the Golden Visa.',
    ],
    passi: [
      {
        titolo: 'Calculate DLD',
        testo:
          'DLD costs 4% of sale value: 2% seller + 2% buyer (unless agreed otherwise). Plus: 250 AED title deed, 250 AED map, 10+10 AED knowledge/innovation, 4,000 AED + VAT for service partner.',
      },
      {
        titolo: 'Know service charges',
        testo:
          'There is no fixed rate. Service charges are the annual budget approved by RERA. The owner\'s share = unit area ÷ total area. Payment quarterly or annual. Check the amount in the DLD Service Charge Index for the project.',
      },
      {
        titolo: 'Understand the mortgage',
        testo:
          'CBUAE: max LTV 80% for first home ≤5M AED, 70% above 5M AED, 60% for investment, 50% for off-plan. Max DBR 50%. Non-residents can get mortgages but with stricter conditions (lender-specific).',
      },
      {
        titolo: 'Check the Golden Visa',
        testo:
          'Real estate investment ≥2M AED: Golden Visa 10 years, renewable. Mortgaged property accepted with bank letter. Total fees: 9,884.75 AED. Alternative: 2-year visa for investment ≥400,000 AED (share).',
      },
      {
        titolo: 'Understand taxation',
        testo:
          'The UAE have no personal income tax. There is no annual property tax. But service charges are mandatory and non-payment can lead to forced sale.',
      },
    ],
    errori: [
      {
        titolo: 'Underestimating service charges',
        testo:
          'Service charges vary by project and can be significant. Check the amount in the DLD Service Charge Index before buying.',
      },
      {
        titolo: 'Thinking there are no taxes',
        testo:
          'There is no income tax or property tax, but service charges are mandatory and non-payment is sanctioned.',
      },
      {
        titolo: 'Confusing Golden Visa 10 and 2 years',
        testo:
          'Golden Visa 10 years for ≥2M AED. 2-year visa for ≥400,000 AED (share). Check which applies to your investment.',
      },
    ],
    controllo: [
      'You know DLD (4%) and additional costs.',
      'You have checked service charges for the project.',
      'You know the Golden Visa requires ≥2M AED for 10 years.',
    ],
    link: [
      {
        href: '/en/calcolatori/rata-mutuo/',
        testo: 'Mortgage payment calculator',
        perche: 'To simulate the Dubai mortgage payment.',
      },
      {
        href: '/en/world/comprare-casa-estero-italiano/',
        testo: 'Buying a house abroad as an Italian',
        perche: 'For the 7 general steps.',
      },
      {
        href: '/en/world/tasse-casa-estero-italia/',
        testo: 'Taxes on a house abroad: what to declare in Italy',
        perche: 'For the RW form and IVIE.',
      },
    ],
    fonti: [
      {
        nome: 'DLD - Sale registration',
        url: 'https://dubailand.gov.ae/en/eservices/property-sale-registration',
        consultato,
      },
      {
        nome: 'DLD - Golden Visa investor',
        url: 'https://dubailand.gov.ae/en/eservices/request-for-golden-visa-investor',
        consultato,
      },
      {
        nome: 'CBUAE - Financial stability (LTV)',
        url: 'https://centralbank.ae/en/our-operations/financial-stability',
        consultato,
      },
      {
        nome: 'u.ae - Buying property in UAE',
        url: 'https://u.ae/en/information-and-services/moving-to-the-uae/expatriates-buying-a-property-in-the-uae',
        consultato,
      },
    ],
  },
  {
    slug: 'comprare-casa-italia-da-estero',
    sezione: 'world',
    titolo: 'Buying a house in Italy from abroad',
    descrizione:
      'Tax code, notary, registration tax 2-9%, IMU, mortgage for foreigners. Guide for foreigners buying in Italy step by step. In Italy the. Guida',
    sommario:
      'In Italy the purchase is managed by the notary. Registration taxes range from 2% (first home) to 9% (second home). IMU is annual.',
    minuti: 3,
    verificato: consultato,
    aCosaServe: [
      'It helps you understand registration taxes (2-9%).',
      'It also helps you understand how the notary and IMU work.',
    ],
    passi: [
      {
        titolo: 'Get a tax code',
        testo:
          'It is needed for any deed in Italy. You get it from the Agenzia delle Entrate or the Italian consulate abroad. Without a tax code you cannot buy.',
      },
      {
        titolo: 'Calculate registration taxes',
        testo:
          'First home: 2% of cadastral value (minimum 1,000 €). Second home: 9% of cadastral value. For new homes: VAT 4% (first home) or 10% (second home) + fixed taxes (200 € each).',
      },
      {
        titolo: 'Know the notary',
        testo:
          'The notary is mandatory for the deed. They verify origin, constraints and register the deed. Costs: 1-2% of the price + taxes. The notary is impartial.',
      },
      {
        titolo: 'Understand IMU',
        testo:
          'IMU is municipal, annual. Base rate: 0.86% (first home exempt, except luxury). For second homes: 0.86% base + municipal surcharge up to 1.06%. Payment: June and December.',
      },
      {
        titolo: 'Check the mortgage',
        testo:
          'Italian banks grant mortgages to foreigners with residence in Italy. For non-residents: stricter conditions, LTV 50-70%, provable income in the country of residence.',
      },
    ],
    errori: [
      {
        titolo: 'Thinking the tax is on the price',
        testo:
          'Registration taxes are on cadastral value, not on sale price. Cadastral value is often lower than market price.',
      },
      {
        titolo: 'Forgetting IMU',
        testo:
          'IMU is annual and is paid even if the house is empty. For second homes there are no exemptions.',
      },
      {
        titolo: 'Underestimating timelines',
        testo:
          'Buying in Italy takes 2-3 months between offer, preliminary contract and deed. The notary needs time for checks.',
      },
    ],
    controllo: [
      'You know registration taxes (2% or 9%).',
      'You know IMU is annual and varies by municipality.',
      'You have an Italian tax code.',
    ],
    link: [
      {
        href: '/en/calcolatori/rata-mutuo/',
        testo: 'Mortgage payment calculator',
        perche: 'To simulate the Italian mortgage payment.',
      },
      {
        href: '/en/world/comprare-casa-estero-italiano/',
        testo: 'Buying a house abroad as an Italian',
        perche: 'For the 7 general steps.',
      },
      {
        href: '/en/tasse/agevolazioni-prima-casa/',
        testo: 'First home benefits',
        perche: 'For tax reductions.',
      },
    ],
    fonti: [
      {
        nome: 'Agenzia delle Entrate (Italian tax agency) - Registration tax',
        url: 'https://www.agenziaentrate.gov.it/portale/web/guest/schede/agevolazioni/acquisto-prima-casa',
        consultato,
      },
      {
        nome: 'Agenzia delle Entrate (Italian tax agency) - IMU',
        url: 'https://www.agenziaentrate.gov.it/portale/web/guest/schede/IMU',
        consultato,
      },
      {
        nome: 'Notariato - Buying a house',
        url: 'https://www.notariato.it/it/cittadini/compravendita-immobiliare/',
        consultato,
      },
    ],
  },
];
