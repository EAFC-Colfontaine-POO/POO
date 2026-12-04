import { describe, it, expect, beforeEach } from 'vitest';
import { ExerciseService } from './exercise.service';
import { VitestRunnerService } from './vitest-runner.service';

describe('Validation des Variantes d\'Écriture Étudiants (Séance 21)', () => {
  let service: ExerciseService;

  beforeEach(() => {
    service = new ExerciseService(new VitestRunnerService());
  });

  // Labo 1
  it('Ex 1.1 : supporte les espaces variés dans expect(compte.solde).toBe(100)', async () => {
    const code = `
      describe('CompteBancaire', () => {
        it('initialisation', () => {
          const compte = new CompteBancaire('BE76', 100);
          expect( compte.solde ).toBe( 100 );
        });
      });
    `;
    const res = await service.validateExercise('ex-1-1', code);
    expect(res.success).toBe(true);
  });

  it('Ex 1.2 : supporte des retours à la ligne entre act et assert', async () => {
    const code = `
      describe('CompteBancaire', () => {
        it('depot', () => {
          const compte = new CompteBancaire('BE76', 100);
          
          compte.deposer(50);

          expect(compte.solde).toBe(150);
        });
      });
    `;
    const res = await service.validateExercise('ex-1-2', code);
    expect(res.success).toBe(true);
  });

  it('Ex 1.3 : supporte beforeEach asynchrone ou avec accolades', async () => {
    const code = `
      describe('CompteBancaire', () => {
        let compte: CompteBancaire;
        beforeEach(async () => {
          compte = new CompteBancaire('BE76-1234', 100);
        });
        it('t1', () => {
          compte.deposer(50);
          expect(compte.solde).toBe(150);
        });
        it('t2', () => {
          compte.retirer(30);
          expect(compte.solde).toBe(70);
        });
      });
    `;
    const res = await service.validateExercise('ex-1-3', code);
    expect(res.success).toBe(true);
  });

  // Labo 2
  it('Ex 2.1 : supporte toEqual avec commentaires ajoutés', async () => {
    const code = `
      describe('Livre', () => {
        it('egalite structurelle', () => {
          const livreA = new Livre('1', '978', 'Clean Code');
          const livreB = new Livre('1', '978', 'Clean Code');
          // Comparaison de contenu
          expect(livreA).toEqual(livreB);
        });
      });
    `;
    const res = await service.validateExercise('ex-2-1', code);
    expect(res.success).toBe(true);
  });

  it('Ex 2.2 : supporte toThrow sans argument ou avec SoldeInsuffisantError', async () => {
    const code = `
      describe('CompteBancaire', () => {
        it('retrait excessif', () => {
          const compte = new CompteBancaire('BE76', 100);
          expect(() => compte.retirer(500)).toThrow();
        });
      });
    `;
    const res = await service.validateExercise('ex-2-2', code);
    expect(res.success).toBe(true);
  });

  it('Ex 2.3 : ordre inversé des assertions reste valide', async () => {
    const code = `
      describe('CompteBancaire', () => {
        it('invariant', () => {
          const compte = new CompteBancaire('BE76', 100);
          expect(() => compte.retirer(500)).toThrow();
          expect(compte.solde).toBe(100);
        });
      });
    `;
    const res = await service.validateExercise('ex-2-3', code);
    expect(res.success).toBe(true);
  });

  // Labo 3
  it('Ex 3.1 : espaces et retours à la ligne dans la création de la doublure', async () => {
    const code = `
      describe('BiblioService - Doublure', () => {
        it('doublure', () => {
          const mockRepo = {
            getAll: vi.fn(),
            save: vi.fn()
          };
          const service = new BiblioService(mockRepo);
          expect(service).toBeDefined();
        });
      });
    `;
    const res = await service.validateExercise('ex-3-1', code);
    expect(res.success).toBe(true);
  });

  it('Ex 3.4 : supporte message string ou RegExp dans rejects.toThrow', async () => {
    const code = `
      describe('BiblioService - Crash', () => {
        it('erreur bd', async () => {
          const mockRepo = { getAll: vi.fn(), save: vi.fn() };
          const service = new BiblioService(mockRepo);
          mockRepo.getAll.mockRejectedValue(new Error('DB hors ligne'));
          await expect(service.recharger()).rejects.toThrow('DB hors ligne');
        });
      });
    `;
    const res = await service.validateExercise('ex-3-4', code);
    expect(res.success).toBe(true);
  });

  // Labo 4
  it('Ex 4.3 : preuve de sécurité not.toHaveBeenCalled()', async () => {
    const code = `
      describe('Preuve securite', () => {
        it('non appel', async () => {
          const mockRepo = { getAll: vi.fn(), save: vi.fn() };
          const service = new BiblioService(mockRepo);
          const livre = new Livre('1', '978', 'Titre');
          await service.ajouterLivre(livre);
          mockRepo.save.mockClear();

          await expect(service.ajouterLivre(new Livre('1', '978', 'Doublon'))).rejects.toThrow();
          expect(mockRepo.save).not.toHaveBeenCalled();
        });
      });
    `;
    const res = await service.validateExercise('ex-4-3', code);
    expect(res.success).toBe(true);
  });

  // Labo 5
  it('Ex 5.1 : calcul TTC 121€ avec variable intermédiaire ou direct', async () => {
    const code = `
      describe('FacturationService', () => {
        it('ttc', () => {
          const mockStorage = { sauvegarder: vi.fn() };
          const service = new FacturationService(mockStorage);
          expect(service.facturer(100)).toBe(121);
        });
      });
    `;
    const res = await service.validateExercise('ex-5-1', code);
    expect(res.success).toBe(true);
  });

  it('Ex 5.3 : rejet montant négatif et not.toHaveBeenCalled()', async () => {
    const code = `
      describe('FacturationService', () => {
        it('negatif', () => {
          const mockStorage = { sauvegarder: vi.fn() };
          const service = new FacturationService(mockStorage);
          expect(() => service.facturer(-50)).toThrow();
          expect(mockStorage.sauvegarder).not.toHaveBeenCalled();
        });
      });
    `;
    const res = await service.validateExercise('ex-5-3', code);
    expect(res.success).toBe(true);
  });
});
