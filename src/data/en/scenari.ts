import { scenariGrezzi } from '../scenari-dati';
import { formatoEn, type ScenarioPagina } from '../scenari';

export const scenari: ScenarioPagina[] = scenariGrezzi.map(formatoEn);
export type { ScenarioPagina };
