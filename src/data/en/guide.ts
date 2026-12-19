import { guideNuove } from './guide-nuove';
import { guideNuoveEn } from './en/guide-nuove';
import { guideSegreti } from './guide-segreti';
import { guideSegretiEn } from './en/guide-segreti';
import { mondo } from './mondo';
import { world } from './en/world';

const tutte: Record<string, Guida> = {
  ...guideNuove,
  ...guideNuoveEn,
  ...guideSegreti,
  ...guideSegretiEn,
  ...mondo,
  ...world,
};
