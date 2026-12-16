/**
 * Legge un numero scritto come si usa in Italia.
 * Accetta il punto come separatore delle migliaia (1.234,56) e anche il punto
 * come separatore decimale quando non è ambiguo (30000.50, 0.15).
 * Restituisce NaN se il testo non è un numero.
 */
export function numeroItaliano(valore: string): number {
  const pulito = valore.replace(/[\s\u00a0\u202f]/g, '').replace(/€/g, '');
  if (pulito === '') return NaN;
  if (!/^[+-]?[\d.,]+$/.test(pulito)) return NaN;

  const segno = pulito.startsWith('-') ? -1 : 1;
  const corpo = pulito.replace(/^[+-]/, '');
  if (!/\d/.test(corpo)) return NaN;

  let normalizzato: string;
  const ultimoPunto = corpo.lastIndexOf('.');
  const ultimaVirgola = corpo.lastIndexOf(',');

  if (ultimoPunto >= 0 && ultimaVirgola >= 0) {
    if (ultimaVirgola > ultimoPunto) {
      if (!/^\d{1,3}(\.\d{3})*,\d+$/.test(corpo)) return NaN;
      normalizzato = corpo.replace(/\./g, '').replace(',', '.');
    } else {
      if (!/^\d{1,3}(,\d{3})*\.\d+$/.test(corpo)) return NaN;
      normalizzato = corpo.replace(/,/g, '');
    }
  } else if (ultimaVirgola >= 0) {
    if (!/^\d+(,\d+)?$/.test(corpo)) return NaN;
    normalizzato = corpo.replace(',', '.');
  } else if (ultimoPunto >= 0) {
    if (/^\d{1,3}(\.\d{3})+$/.test(corpo) && !/^0\./.test(corpo)) {
      normalizzato = corpo.replace(/\./g, '');
    } else if (/^\d+(\.\d+)?$/.test(corpo)) {
      normalizzato = corpo;
    } else {
      return NaN;
    }
  } else {
    if (!/^\d+$/.test(corpo)) return NaN;
    normalizzato = corpo;
  }

  const numero = segno * Number(normalizzato);
  return Number.isFinite(numero) ? numero : NaN;
}
