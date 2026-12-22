import type { Articolo } from '../tipi';
import { SEZIONI, type SezioneId } from './site';
import { bollette } from './bollette';
import { bolletteAltre } from './bollette-2';
import { bustaPaga } from './busta-paga';
import { tasse } from './tasse';
import { risparmio } from './risparmio';
import { guideNuove } from './guide-nuove';
import { guideExtra } from './guide-extra';
import { guide2027 } from './guide-2027';
import { secrets } from './secrets';
import { world } from './world';

export const guide: Articolo[] = [
  ...bollette,
  ...bolletteAltre,
  ...bustaPaga,
  ...tasse,
  ...risparmio,
  ...guideNuove,
  ...guideExtra,
  ...guide2027,
  ...secrets,
  ...world,
];

export const perSezione = (sezione: SezioneId) => guide.filter((g) => g.sezione === sezione);

export const sezioneDi = (id: SezioneId) => SEZIONI.find((s) => s.id === id)!;

export const percorso = (guida: Articolo) => `/en/${guida.sezione}/${guida.slug}/`;

export const conCalcolatore = guide.filter((g) => g.widget !== undefined);
