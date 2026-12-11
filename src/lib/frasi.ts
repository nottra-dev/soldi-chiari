const LIMITE = 24;

const parole = (testo: string) => testo.split(/\s+/).filter((p) => p.length > 0).length;

const conMaiuscola = (testo: string) => {
  const pulito = testo.trim();
  if (!pulito) return pulito;
  const prima = pulito[0];
  const maiuscola = prima === prima.toUpperCase() ? prima : prima.toUpperCase();
  return maiuscola + pulito.slice(1);
};

/**
 * Rende un testo più leggibile senza cambiare le parole: divide i periodi
 * troppo lunghi nei punti in cui c'è già una pausa (i due punti, il punto e
 * virgola, la congiunzione). I numeri restano identici.
 */
export function frasiCorte(testo: string): string {
  const frasi = testo.split(/(?<=[.!?])\s+/);
  const uscita: string[] = [];

  for (const frase of frasi) {
    if (parole(frase) <= LIMITE + 2) {
      uscita.push(frase.trim());
      continue;
    }

    // Prima scelta: i due punti e il punto e virgola, che già separano concetti.
    let pezzi = frase.split(/:\s+|;\s+/);
    // Se ancora lunghi, si spezza sulla congiunzione.
    // Poi sulle virgole, che in queste frasi separano già elenchi e concetti.
    pezzi = pezzi.flatMap((pezzo) =>
      parole(pezzo) > LIMITE + 4 ? pezzo.split(/,\s+/).map((p, i) => (i === 0 ? p : p)) : [pezzo]
    );

    uscita.push(
      ...pezzi
        .map((p) => p.trim())
        .filter((p) => p.length > 0)
        .map((p, i) => (i === 0 ? p : conMaiuscola(p)))
    );
  }

  return uscita
    .join('. ')
    .replace(/\.\s*\./g, '.')
    .replace(/\.\s+([a-zà-ù])/g, (_m, c: string) => '. ' + c.toUpperCase());
}

/** Elenco di frasi già pronte, una per paragrafo. */
export function paragrafi(righe: string[]): string[] {
  return righe.map((riga) => frasiCorte(riga));
}
