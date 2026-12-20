// Intenti dell'assistente locale di Soldi Chiari.
// Ogni intento è scritto a mano, in italiano e in inglese.
// I numeri e le soglie vengono dalle guide del sito; la data di verifica è in `verificato`.

import type { Intent, IntentLink } from './intents-types';
export type { IntentLink, Intent } from './intents-types';


const norm = (s: string) =>
  s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();

export const normalizeToken = (w: string) => norm(w);

export function levenshtein(a: string, b: string): number {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + cost);
    }
    prev = cur;
  }
  return prev[b.length];
}

// Correzione di typo frequenti prima del matching.
const TYPO_MAP: Record<string, string> = {
  bolleta: 'bolletta',
  bollete: 'bolletta',
  abonamenti: 'abbonamenti',
  abbonamenti: 'abbonamenti',
  consumi: 'consumi',
  fornitore: 'fornitore',
  stipendio: 'stipendio',
  tfr: 'tfr',
  isee: 'isee',
  mutuo: 'mutuo',
  bioraria: 'bioraria',
  monoraria: 'monoraria',
  spesa: 'spesa',
  emergenza: 'emergenza',
  automatico: 'automatico',
  straordinari: 'straordinari',
  straordinario: 'straordinari',
  trucchi: 'trucchi',
  calcolatore: 'calcolatore',
  calcolatori: 'calcolatori',
  gas: 'gas',
  luce: 'luce',
  conto: 'conto',
  deposito: 'deposito',
  fondo: 'fondo',
  regola: 'regola',
  risparmio: 'risparmio',
  netto: 'netto',
  irpef: 'irpef',
  tasse: 'tasse',
  busta: 'busta',
  paga: 'paga',
  reading: 'reading',
  bill: 'bill',
  salary: 'salary',
  tax: 'tax',
  taxes: 'taxes',
  saving: 'saving',
  subscriptions: 'subscriptions',
  mortgage: 'mortgage',
  emergency: 'emergency',
  fund: 'fund',
  overtime: 'overtime',
  tricks: 'tricks',
  calculator: 'calculator',
  calculators: 'calculators',
  electricity: 'electricity',
};

export function fixTypo(token: string): string {
  return TYPO_MAP[token] ?? token;
}


import { INTENTS_PART1 } from './intents-part1';
import { INTENTS_PART2 } from './intents-part2';
import { INTENTS_PART3 } from './intents-part3';
import { INTENTS_PART4 } from './intents-part4';
export const INTENTS: Intent[] = [
  ...INTENTS_PART1,
  ...INTENTS_PART2,
  ...INTENTS_PART3,
  ...INTENTS_PART4,
];


const STOPWORDS = new Set('a ad al alla alle allo anche che chi ci come con cosa da dal dalla dalle dei del della delle di dove e ed gli ha hai ho i il in io la le li lo ma mi ne nei nel nella no non o per piu puo quale quali se sei si sono su sul sua suo ti tra tu un una uno the an and are as at be best but by can could do does for from get give good have help how i in is it me my need of on or please should so tell that the this to tool tools use want what when which who why will with would you your'.split(' '));

function localTokenize(value: string): string[] {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .split(' ')
    .filter((w) => w.length > 1 && !STOPWORDS.has(w))
    .map((w) => fixTypo(w));
}

export function matchIntent(message: string, _lang: 'it' | 'en'): Intent | null {
  const tokens = localTokenize(message);
  if (!tokens.length) return null;

  // fuzzy-expand tokens
  const expanded = tokens.map((t) => {
    // exact keyword present anywhere?
    // try to find a close keyword in any intent
    let foundExact = false;
    for (const intent of INTENTS) {
      if (intent.keywords.includes(t)) { foundExact = true; break; }
    }
    if (foundExact) return t;
    // fuzzy
    let minDist = 3;
    let candidate = t;
    for (const intent of INTENTS) {
      for (const kw of intent.keywords) {
        // compare to last word of keyword phrase
        const kwTokens = kw.split(' ');
        for (const kt of kwTokens) {
          if (kt.length < 4) continue;
          const d = levenshtein(t, kt);
          if (d < minDist && d <= 2) {
            minDist = d;
            candidate = kt;
          }
        }
      }
    }
    return candidate;
  });

  let bestIntent: Intent | null = null;
  let bestScore = 0;
  for (const intent of INTENTS) {
    let score = 0;
    for (const t of expanded) {
      for (const kw of intent.keywords) {
        if (kw === t) score += 5;
        else if (kw.includes(t) && t.length > 3) score += 2;
      }
    }
    // bonus for multi-token keyword matches
    const msgNorm = expanded.join(' ');
    for (const kw of intent.keywords) {
      if (kw.includes(' ') && msgNorm.includes(kw)) score += 8;
    }
    if (score > bestScore) {
      bestScore = score;
      bestIntent = intent;
    }
  }

  // fallback: if no score, return the intent with highest fuzzy token overlap
  if (bestScore === 0 && expanded.length) {
    // try single best token fuzzy
    let minOverall = 99;
    for (const intent of INTENTS) {
      for (const t of expanded) {
        for (const kw of intent.keywords) {
          const d = levenshtein(t, kw.split(' ').pop() || kw);
          if (d < minOverall) { minOverall = d; bestIntent = intent; }
        }
      }
    }
  }

  return bestIntent;
}

export function getIntent(id: string | null): Intent | null {
  if (!id) return null;
  return INTENTS.find((i) => i.id === id) ?? null;
}
