import type { Articolo } from './tipi';
import { SEZIONI, type SezioneId } from './site';
import { bollette } from './bollette';
import { bolletteAltre } from './bollette-2';
import { bustaPaga } from './busta-paga';
import { tasse } from './tasse';
import { risparmio } from './risparmio';

export const guide: Articolo[] = [...bollette, ...bolletteAltre, ...bustaPaga, ...tasse, ...risparmio];

export const perSezione = (sezione: SezioneId) => guide.filter((g) => g.sezione === sezione);

export const sezioneDi = (id: SezioneId) => SEZIONI.find((s) => s.id === id)!;

export const percorso = (guida: Articolo) => `/${guida.sezione}/${guida.slug}/`;

export const conCalcolatore = guide.filter((g) => g.widget !== undefined);
