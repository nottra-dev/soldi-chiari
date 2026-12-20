import type { Intent } from './intents-types';

export const INTENTS_PART4: Intent[] = [
  {
    id: 'rateizzazione-multa',
    keywords: ['multa', 'verbale', 'rateizzazione', 'rate', 'sconto', '90 giorni', 'pagamento', 'fine', 'infrazione', 'installments', 'discount', 'ticket'],
    title: { it: 'Multa e rateizzazione', en: 'Fine and instalments' },
    reply: {
      it: `Per gestire una multa (valori verificati il 16 dicembre 2026):

1. Controlla la data di notifica: hai 60 giorni per pagare o ricorrere.
2. Pagamento entro 5 giorni dalla notifica: sconto del 30% (se previsto).
3. Se il verbale Ã¨ notificato oltre 90 giorni dall'infrazione, Ã¨ nullo (salvo eccezioni).
4. Rateizzazione: se l'importo Ã¨ alto, puoi chiedere il pagamento a rate (di solito fino a 60 rate).
5. Ricorso: entro 60 giorni al prefetto o al giudice di pace, se ci sono errori formali o merito.
6. Verifica che i dati del verbale siano corretti (targa, luogo, data, ora).

Guide: https://soldi-chiari.pages.dev/trucchi/multa-vecchio-indirizzo/`,
      en: `To handle a fine (values verified on 16 December 2026):

1. Check the notification date: you have 60 days to pay or appeal.
2. Payment within 5 days of notification: 30% discount (if applicable).
3. If the notice is served more than 90 days after the offence, it is void (with exceptions).
4. Instalments: if the amount is high, you can request payment in instalments (usually up to 60).
5. Appeal: within 60 days to the prefect or justice of the peace, if there are formal or merit errors.
6. Check the notice data are correct (plate, place, date, time).

Guide: https://soldi-chiari.pages.dev/en/trucchi/`,
    },
    links: {
      it: [
        { label: 'Multa vecchio indirizzo', href: '/trucchi/multa-vecchio-indirizzo/' },
        { label: 'Rateizzare multa', href: '/trucchi/rateizzare-multa/' },
        { label: 'Trucchi', href: '/trucchi/' },
      ],
      en: [
        { label: 'Fine at old address', href: '/en/trucchi/' },
        { label: 'Instalments', href: '/en/trucchi/' },
        { label: 'Tricks', href: '/en/trucchi/' },
      ],
    },
    plan: {
      it: '1. Controlla la data di notifica.\n2. Valuta lo sconto 30% (5 giorni).\n3. Verifica il termine 90 giorni.\n4. Chiedi rateizzazione se necessario.\n5. Ricorri se ci sono errori.',
      en: '1. Check notification date.\n2. Consider the 30% discount (5 days).\n3. Verify the 90-day limit.\n4. Request instalments if needed.\n5. Appeal if there are errors.',
    },
    verificato: '16 dicembre 2026',
  },
  {
    id: 'disdetta',
    keywords: ['disdetta', 'recesso', 'cancellazione', 'chiudere', 'cessazione', 'contratto', 'withdrawal', 'cancellation', 'terminate', 'close', 'contract'],
    title: { it: 'Disdetta e recesso', en: 'Cancellation and withdrawal' },
    reply: {
      it: `Per disdire o recedere da un contratto (valori verificati il 16 dicembre 2026):

1. Distingui cambio fornitore (firmi il nuovo contratto, il nuovo venditore recede per te) da cessazione (vuoi interrompere la fornitura).
2. Per cessare la fornitura: comunicazione scritta al venditore con dati della fornitura e lettura del contatore.
3. Diritto di ripensamento: 14 giorni per i contratti a distanza o fuori sede (30 giorni per visite non richieste a casa).
4. Per contratti a prezzo fisso e durata determinata, l'onere di recesso anticipato deve essere scritto e firmato a parte.
5. Per gli abbonamenti: verifica il preavviso (spesso 30 giorni) e la modalitÃ  (online, raccomandata).
6. Conserva sempre la conferma della disdetta con data.

Guide: https://soldi-chiari.pages.dev/bollette/disdetta-recesso-luce-gas/`,
      en: `To cancel or withdraw from a contract (values verified on 16 December 2026):

1. Distinguish switching supplier (you sign the new contract, the new seller cancels for you) from cessation (you want to stop the supply).
2. To cease supply: written notice to the seller with supply data and meter reading.
3. Cooling-off right: 14 days for distance or off-premises contracts (30 days for unsolicited home visits).
4. For fixed-price fixed-term contracts, the early-exit fee must be written and signed separately.
5. For subscriptions: check the notice period (often 30 days) and method (online, registered mail).
6. Always keep the cancellation confirmation with the date.

Guide: https://soldi-chiari.pages.dev/en/bollette/disdetta-recesso-luce-gas/`,
    },
    links: {
      it: [
        { label: 'Disdire luce e gas', href: '/bollette/disdetta-recesso-luce-gas/' },
        { label: 'Trucchi', href: '/trucchi/' },
        { label: 'Risparmio', href: '/risparmio/' },
      ],
      en: [
        { label: 'Cancel electricity and gas', href: '/en/bollette/disdetta-recesso-luce-gas/' },
        { label: 'Tricks', href: '/en/trucchi/' },
        { label: 'Saving', href: '/en/risparmio/' },
      ],
    },
    plan: {
      it: '1. Distingui cambio da
fRÀ¢Æã¢°¢—C¢sâ6Æ6öÆ–Â6÷7FòF÷FÆRFVÆÅÂvWFòåÆã"âwV–F–âÖöFòV6öæöÖ–6òåÆã2âfÇWF–ÂG&7÷'FòV&&Æ–6òåÆãBâW66"6†&–ærW"G&v—GF’ö666–öæÆ’åÆãRâf’ÖçWFVç¦–öæR&VvöÆ&RârÀ¢Vã¢sâ6Æ7VÆFRF÷FÂ6"6÷7BåÆã"âG&—fRV6öæöÖ–6ÆÇ’åÆã2â6öç6–FW"V&Æ–2G&ç7÷'BåÆãBâW6R6"6†&–ærf÷"ö666–öæÂG&—2åÆãRâÖ–çF–â&VwVÆ&Ç’ârÀ¢ÒÀ¢fW&–f–6Fó¢sbF–6VÖ'&R##brÀ¢ÒÀ¢°¢–C¢v6W'F–f–6¦–öæR×Væ–6rÀ¢¶W—v÷&G3¢²v7RrÂv6W'F–f–6¦–öæRVæ–6rÂv6VFöÆ–æòæçVÆRrÂw6÷7F—GWFòrÂv–×÷7FrÂwVæ—VR6W'F–f–6F–öârÂvæçVÂuÒÀ¢F—FÆS¢²—C¢t6W'F–f–6¦–öæRVæ–6„5R’rÂVã¢u6–ævÆRF‚6W'F–f–6FR„5R’rÒÀ¢&WÇ“¢°¢—C¢W"W6&RÆ6W'F–f–6¦–öæRVæ–6‡fÆ÷&’fW&–f–6F’–ÂbF–6VÖ'&R##b“  £âÆ5R:‚–ÂFö7VÖVçFò6†R–ÂFF÷&R–çf–VçG&ò–ÂbÖ'¦ò6öâ&VFF—F’R&—FVçWFRFVÆÂvææò&V6VFVçFRà£"â6W'fRW"–Âs3¢ÆÖvv–÷"'FRFV’FF’:‚vœ:&V6ö×–ÆFà£2â6öçG&öÆÆ6†R’&VFF—F’RÆR&—FVçWFR6÷'&—7öæFæòÆÆRGVR'W7FRvà£Bâ6R6’6öæòW'&÷&’Â6†–VF’Æ6÷'&W¦–öæRÂFF÷&R&–ÖF’–çf–&R–Âs3à£Râ6öç6W'fÆ¢6W'fRæ6†RW"•4TRRW"fW&–f–6&R’6öçG&–'WF’”å2à ¤wV–FS¢‡GG3¢ò÷6öÆF’Ö6†–&’çvW2æFWbö'W7F×vö6W'F–f–6¦–öæR×Væ–6öÀ¢Vã¢FòW6RF†R6–ævÆRF‚6W'F–f–6FR‡fÇVW2fW&–f–VBöâbFV6VÖ&W"##b“  £âF†R5R—2F†RFö7VÖVçBF†RV×Æ÷–W"6VæG2'’bÖ&6‚v—F‚–æ6öÖRæBv—F††öÆF–æw2öbF†R&Wf–÷W2–V"à£"â—B—2W6VBf÷"F†Rs3¢Ö÷7BFF—2&RÖf–ÆÆVBà£2â6†V6²F†B–æ6öÖRæBv—F††öÆF–æw2ÖF6‚–÷W"—6Æ—2à£Bâ–bF†W&R&RW'&÷'2Â6²F†RV×Æ÷–W"Fò6÷'&V7B&Vf÷&Rf–Æ–ærF†Rs3à£Râ¶VW—C¢—B—2Ç6òæVVFVBf÷"•4TRæBFòfW&–g’”å26öçG&–'WF–öç2à ¤wV–FS¢‡GG3¢ò÷6öÆF’Ö6†–&’çvW2æFWböVâö'W7F×vöÀ¢ÒÀ¢Æ–æ·3¢°¢—C¢°¢²Æ&VÃ¢t6W'F–f–6¦–öæRVæ–6rÂ‡&Vc¢rö'W7F×vö6W'F–f–6¦–öæR×Væ–6òrÒÀ¢²Æ&VÃ¢uF76RrÂ‡&Vc¢r÷F76RòrÒÀ¢²Æ&VÃ¢t'W7FvrÂ‡&Vc¢rö'W7F×vòrÒÀ¢ÒÀ¢Vã¢°¢²Æ&VÃ¢u6–ævÆRF‚6W'F–f–6FRrÂ‡&Vc¢röVâö'W7F×vòrÒÀ¢²Æ&VÃ¢uF†W2rÂ‡&Vc¢röVâ÷F76RòrÒÀ¢²Æ&VÃ¢u—6Æ—rÂ‡&Vc¢röVâö'W7F×vòrÒÀ¢ÒÀ¢ÒÀ¢Æã¢°¢—C¢sâ&–6Wf’Æ5RVçG&ò–ÂbÖ'¦òåÆã"â6öçG&öÆÆ’FF’åÆã2âW6ÆW"–Âs3åÆãBâ6öç6W'fÆârÀ¢Vã¢sâ&V6V—fRF†R5R'’bÖ&6‚åÆã"â6†V6²F†RFFåÆã2âW6R—Bf÷"F†Rs3åÆãBâ¶VW—BârÀ¢ÒÀ¢fW&–f–6Fó¢sbF–6VÖ'&R##brÀ¢ÒÀ¥Ó° 