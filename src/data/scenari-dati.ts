import type { ScenarioGrezzo } from './scenari-dati-base';
import { scenariStipendio, mutuoScenari } from './scenari-dati-a';
import { isee1Scenario, isee2Scenario } from './scenari-dati-b';
import { bolletta1Scenario, bolletta2Scenario, gasScenario, biorariaScenario, confrontoScenario } from './scenari-dati-c';
import { deposito1Scenario, deposito2Scenario, fin1Scenario, fin2Scenario } from './scenari-dati-d';
import { speseFamigliaScenario, speseSingleScenario, risparmioScenario, irpefScenario, elettroScenario, aumentoScenario } from './scenari-dati-e';

export type { ScenarioGrezzo };

export const scenariGrezzi: ScenarioGrezzo[] = [
  ...scenariStipendio,
  mutuoScenari(150000, 25, 3, 'mutuo-150000-25-anni'),
  mutuoScenari(200000, 30, 3, 'mutuo-200000-30-anni'),
  mutuoScenari(100000, 20, 3, 'mutuo-100000-20-anni'),
  mutuoScenari(250000, 30, 3, 'mutuo-250000-30-anni'),
  aumentoScenario(),
  isee1Scenario,
  isee2Scenario,
  bolletta1Scenario,
  bolletta2Scenario,
  gasScenario,
  biorariaScenario,
  confrontoScenario,
  deposito1Scenario,
  deposito2Scenario,
  fin1Scenario,
  fin2Scenario,
  speseFamigliaScenario,
  speseSingleScenario,
  risparmioScenario,
  irpefScenario,
  elettroScenario,
];
