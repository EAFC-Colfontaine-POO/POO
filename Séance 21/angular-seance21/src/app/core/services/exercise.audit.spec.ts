import { describe, it, expect, beforeEach } from 'vitest';
import { ExerciseService } from './exercise.service';
import { VitestRunnerService } from './vitest-runner.service';

/**
 * Audit automatique des 21 micro-exercices (Séance 21 · Vitest & Doublures) :
 *  - Le code initial ne doit JAMAIS valider l'exercice (aucun faux positif).
 *  - La solution officielle DOIT valider à 100% (21/21 exercices au vert).
 *  - La réinitialisation doit restaurer exactement initialCode et isCompleted à false.
 */
describe('Audit complet des 21 micro-exercices (Séance 21)', () => {
  let service: ExerciseService;

  beforeEach(() => {
    if (typeof localStorage !== 'undefined') {
      try {
        localStorage.clear();
      } catch {}
    }
    service = new ExerciseService(new VitestRunnerService());
  });

  it('devrait compter exactement 21 micro-exercices répartis sur 5 labos', () => {
    const all = service.exercises();
    expect(all.length).toBe(21);

    const lab1 = all.filter(e => e.labNumber === 1);
    const lab2 = all.filter(e => e.labNumber === 2);
    const lab3 = all.filter(e => e.labNumber === 3);
    const lab4 = all.filter(e => e.labNumber === 4);
    const lab5 = all.filter(e => e.labNumber === 5);

    expect(lab1.length).toBe(4);
    expect(lab2.length).toBe(5);
    expect(lab3.length).toBe(4);
    expect(lab4.length).toBe(4);
    expect(lab5.length).toBe(4);
  });

  it('aucun code initial ne valide / les solutions valident à 100% / reset fidèle', async () => {
    const problems: string[] = [];
    const all = service.exercises();
    const startCodes = new Map(all.map(e => [e.id, e.initialCode]));

    for (const ex of all) {
      const id = ex.id;
      const tag = `Ex ${ex.number} (${id})`;

      // 1. Le code initial ne doit JAMAIS valider
      service.updateCode(id, ex.initialCode);
      const resInit = await service.validateExercise(id, ex.initialCode);
      if (resInit.success) {
        problems.push(`${tag} : ERREUR - Le code de départ est validé d'emblée !`);
      }

      // 2. La solution officielle DOIT impérativement valider
      service.updateCode(id, ex.solutionCode);
      const resSol = await service.validateExercise(id, ex.solutionCode);
      if (!resSol.success) {
        const failedCriteria = (service.exercises().find(e => e.id === id)?.criteria ?? [])
          .filter(c => !c.passed)
          .map(c => c.label);
        problems.push(
          `${tag} : ÉCHEC SOLUTION - Critères KO : [${failedCriteria.join(' ; ')}] | Err: ${resSol.error ?? 'none'} | Logs: ${resSol.report?.rawLogs?.map(l => l.text).join(' - ')}`
        );
      }

      // 3. Reset fidèle
      service.resetCode(id);
      const afterReset = service.exercises().find(e => e.id === id)!;
      if (afterReset.currentCode !== startCodes.get(id)) {
        problems.push(`${tag} : Reset ne restitue pas le code de départ.`);
      }
      if (afterReset.isCompleted) {
        problems.push(`${tag} : Reset ne remet pas isCompleted à false.`);
      }
    }

    if (problems.length > 0) {
      console.error('Problèmes détectés lors de l\'audit des 21 exercices :\n' + problems.join('\n'));
    }

    expect(problems).toEqual([]);
  });
});
