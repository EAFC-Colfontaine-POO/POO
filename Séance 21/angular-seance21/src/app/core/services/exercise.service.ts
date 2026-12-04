import { Injectable, signal, computed, inject } from '@angular/core';
import { Exercise, ValidationCriterion, TabId } from '../models/app.models';
import { VitestRunnerService } from './vitest-runner.service';
import { VitestRunReport } from '../models/testing.models';
import { stripComments } from './validation-utils';

export interface ExerciseValidationResult {
  success: boolean;
  report: VitestRunReport;
  error?: string;
  criteria: ValidationCriterion[];
}

@Injectable({
  providedIn: 'root'
})
export class ExerciseService {
  private readonly STORAGE_KEY = 'ts_seance21_exercises_v1';
  private readonly vitestRunner: VitestRunnerService;

  readonly exercises = signal<Exercise[]>([]);

  readonly completedCount = computed(() =>
    this.exercises().filter(e => e.isCompleted).length
  );

  readonly totalCount = computed(() =>
    this.exercises().length
  );

  readonly progressPercentage = computed(() => {
    const total = this.totalCount();
    if (total === 0) return 0;
    return Math.round((this.completedCount() / total) * 100);
  });

  private readonly exerciseDefinitions: Omit<Exercise, 'currentCode'>[] = [
    // =========================================================================
    // LABO 1 : Anatomie Vitest, beforeEach & Pattern AAA (4 exercices)
    // =========================================================================
    {
      id: 'ex-1-1',
      labNumber: 1,
      number: '1.1',
      title: 'Première assertion AAA',
      subtitle: 'Vérifier le solde initial d\'un CompteBancaire',
      sectionId: 'anatomie-aaa',
      estimatedTime: '3 min',
      difficulty: 'Débutant',
      statement: 'Complétez la phase Assert du test pour vérifier que compte.solde est égal à 100 avec l\'assertion expect(compte.solde).toBe(100).',
      contextCode: `export class CompteBancaire {
  constructor(public readonly numero: string, private _solde: number = 0) {}
  get solde(): number { return this._solde; }
  deposer(montant: number): void { this._solde += montant; }
  retirer(montant: number): void { this._solde -= montant; }
}`,
      hint: 'Utilisez expect(compte.solde).toBe(100); dans le bloc it().',
      initialCode: `describe('CompteBancaire', () => {
  it('devrait être initialisé avec le solde de départ fourni', () => {
    // 1. ARRANGE :
    const compte = new CompteBancaire('BE76-1234', 100);

    // 2. ACT : (aucune action ici, on teste l'état initial)

    // 3. ASSERT : Vérifiez que compte.solde vaut 100
    // Complétez ici :
  });
});
`,
      solutionCode: `describe('CompteBancaire', () => {
  it('devrait être initialisé avec le solde de départ fourni', () => {
    // 1. ARRANGE :
    const compte = new CompteBancaire('BE76-1234', 100);

    // 2. ACT : (aucune action ici, on teste l'état initial)

    // 3. ASSERT :
    expect(compte.solde).toBe(100);
  });
});
`,
      isCompleted: false,
      solutionExplanation: [
        'Le pattern AAA structure chaque test en 3 phases claires.',
        'compte.solde est une propriété publique (getter).',
        'toBe(100) vérifie la stricte égalité primitive ===.'
      ],
      criteria: [
        {
          id: 'c1-assert',
          label: 'Assertion expect().toBe(100)',
          description: 'Vérifie que compte.solde est testé avec .toBe(100).',
          passed: false,
          hint: 'Écrivez expect(compte.solde).toBe(100);'
        },
        {
          id: 'c1-exec',
          label: 'Test Vitest vert',
          description: 'La suite de test passe avec succès dans Vitest.',
          passed: false,
          hint: 'Lancez l\'exécution pour vérifier.'
        }
      ]
    },

    {
      id: 'ex-1-2',
      labNumber: 1,
      number: '1.2',
      title: 'Tester une action (Act)',
      subtitle: 'Appeler deposer() et vérifier le nouveau solde',
      sectionId: 'anatomie-aaa',
      estimatedTime: '3 min',
      difficulty: 'Débutant',
      statement: 'Dans le test ci-dessous, réalisez l\'action compte.deposer(50) dans la phase Act, puis prouvez dans la phase Assert que le solde vaut désormais 150.',
      contextCode: `// CompteBancaire :
deposer(montant: number): void {
  this._solde += montant;
}`,
      hint: 'Appelez compte.deposer(50) puis écrivez expect(compte.solde).toBe(150);',
      initialCode: `describe('CompteBancaire', () => {
  it('devrait créditer le solde lors d un dépot valide', () => {
    // 1. ARRANGE :
    const compte = new CompteBancaire('BE76-1234', 100);

    // 2. ACT : Déposer 50€
    // Complétez ici :

    // 3. ASSERT : Vérifier que le solde vaut 150€
    // Complétez ici :
  });
});
`,
      solutionCode: `describe('CompteBancaire', () => {
  it('devrait créditer le solde lors d un dépot valide', () => {
    // 1. ARRANGE :
    const compte = new CompteBancaire('BE76-1234', 100);

    // 2. ACT : Déposer 50€
    compte.deposer(50);

    // 3. ASSERT : Vérifier que le solde vaut 150€
    expect(compte.solde).toBe(150);
  });
});
`,
      isCompleted: false,
      solutionExplanation: [
        'La phase Act exécute la méthode publique dont on souhaite éprouver le comportement.',
        'La phase Assert confirme la mutation d\'état attendue : 100 + 50 = 150.'
      ],
      criteria: [
        {
          id: 'c2-act',
          label: 'Appel compte.deposer(50)',
          description: 'La méthode deposer(50) doit être exécutée.',
          passed: false,
          hint: 'Appelez compte.deposer(50);'
        },
        {
          id: 'c2-assert',
          label: 'Assertion expect().toBe(150)',
          description: 'Vérifie que le solde final est 150.',
          passed: false,
          hint: 'expect(compte.solde).toBe(150);'
        },
        {
          id: 'c2-exec',
          label: 'Test Vitest vert',
          description: 'La suite de tests réussit sans erreur.',
          passed: false,
          hint: 'Cliquez sur « Lancer ng test ».'
        }
      ]
    },

    {
      id: 'ex-1-3',
      labNumber: 1,
      number: '1.3',
      title: 'Isoler l\'état avec beforeEach',
      subtitle: 'Réparer deux tests qui échouent en cascade',
      sectionId: 'anatomie-aaa',
      estimatedTime: '4 min',
      difficulty: 'Facile',
      statement: 'Ces deux tests échouent car compte est instancié une seule fois hors des tests. Déplacez l\'instanciation dans un bloc beforeEach(() => { compte = new CompteBancaire(\'BE76-1234\', 100); }); pour rendre chaque test indépendant.',
      contextCode: `// Règle d'or en POO :
// Un test ne doit jamais dépendre des modifications effectuées par un autre test !`,
      hint: 'Déclarez let compte: CompteBancaire; puis beforeEach(() => { compte = new CompteBancaire(\'BE76-1234\', 100); });',
      initialCode: `describe('CompteBancaire', () => {
  // ❌ ERREUR : Instance partagée et polluée entre les tests !
  const compte = new CompteBancaire('BE76-1234', 100);

  it('devrait créditer le solde de 50', () => {
    compte.deposer(50);
    expect(compte.solde).toBe(150);
  });

  it('devrait débiter le solde de 30 en partant de 100', () => {
    // Si le test précédent a modifié compte, le solde vaut 150 au lieu de 100 !
    compte.retirer(30);
    expect(compte.solde).toBe(70);
  });
});
`,
      solutionCode: `describe('CompteBancaire', () => {
  let compte: CompteBancaire;

  // Remise à neuf avant CHAQUE test :
  beforeEach(() => {
    compte = new CompteBancaire('BE76-1234', 100);
  });

  it('devrait créditer le solde de 50', () => {
    compte.deposer(50);
    expect(compte.solde).toBe(150);
  });

  it('devrait débiter le solde de 30 en partant de 100', () => {
    compte.retirer(30);
    expect(compte.solde).toBe(70);
  });
});
`,
      isCompleted: false,
      solutionExplanation: [
        'Sans beforeEach, le deuxième test partait d\'un solde de 150 : 150 - 30 = 120 !== 70.',
        'beforeEach s\'exécute avant chaque it(), garantissant un objet flambant neuf.',
        'L\'ordre d\'exécution des tests n\'a ainsi aucun impact.'
      ],
      criteria: [
        {
          id: 'c3-before',
          label: 'Présence du hook beforeEach',
          description: 'Utilisation de beforeEach(() => { ... }) pour réinstancier CompteBancaire.',
          passed: false,
          hint: 'Ajoutez beforeEach(() => { compte = new CompteBancaire(\'BE76-1234\', 100); });'
        },
        {
          id: 'c3-exec',
          label: 'Les 2 tests passent au vert',
          description: 'Les deux it() s\'exécutent et réussissent.',
          passed: false,
          hint: 'Vérifiez la console Vitest.'
        }
      ]
    },

    {
      id: 'ex-1-4',
      labNumber: 1,
      number: '1.4',
      title: 'Un it() = un comportement',
      subtitle: 'Découper un test fourre-tout en deux tests lisibles',
      sectionId: 'anatomie-aaa',
      estimatedTime: '4 min',
      difficulty: 'Facile',
      statement: 'Ce test « fourre-tout » teste à la fois un dépôt et un retrait dans un même bloc it(). Découpez-le en deux blocs it() distincts : un pour le dépôt et un pour le retrait.',
      contextCode: `// Anti-pattern 1 : Le test fourre-tout.
// Quand il casse, impossible de savoir quelle opération a échoué.`,
      hint: 'Créez deux it() : it(\'devrait créditer...\', () => { ... }) et it(\'devrait débiter...\', () => { ... }).',
      initialCode: `describe('CompteBancaire', () => {
  let compte: CompteBancaire;

  beforeEach(() => {
    compte = new CompteBancaire('BE76-1234', 100);
  });

  // ❌ Test fourre-tout : plusieurs ACT dans le même test !
  it('devrait gérer dépôt et retrait', () => {
    compte.deposer(50);
    expect(compte.solde).toBe(150);

    compte.retirer(30);
    expect(compte.solde).toBe(120);
  });
});
`,
      solutionCode: `describe('CompteBancaire', () => {
  let compte: CompteBancaire;

  beforeEach(() => {
    compte = new CompteBancaire('BE76-1234', 100);
  });

  it('devrait créditer le solde lors d un dépot', () => {
    compte.deposer(50);
    expect(compte.solde).toBe(150);
  });

  it('devrait débiter le solde lors d un retrait', () => {
    compte.retirer(30);
    expect(compte.solde).toBe(70);
  });
});
`,
      isCompleted: false,
      solutionExplanation: [
        '1 it = 1 comportement métier unique avec une seule action Act.',
        'Si un bug survient sur le retrait, le titre du test désigne immédiatement le coupable.'
      ],
      criteria: [
        {
          id: 'c4-multi-it',
          label: 'Au moins 2 blocs it() séparés',
          description: 'Le fichier comporte deux tests unitaires distincts.',
          passed: false,
          hint: 'Écrivez deux blocs it() séparés.'
        },
        {
          id: 'c4-clean',
          label: 'Test du dépôt et test du retrait',
          description: 'Chaque test vérifie son opération propre.',
          passed: false,
          hint: 'Un test pour deposer(50) et un test pour retirer(30).'
        },
        {
          id: 'c4-exec',
          label: 'Tests Vitest verts',
          description: 'Les tests passent avec succès.',
          passed: false,
          hint: 'Exécutez la validation.'
        }
      ]
    },

    // =========================================================================
    // LABO 2 : toBe vs toEqual & Exceptions (toThrow / .rejects) (5 exercices)
    // =========================================================================
    {
      id: 'ex-2-1',
      labNumber: 2,
      number: '2.1',
      title: 'Référence vs Valeur (toEqual)',
      subtitle: 'Comprendre l\'égalité stricte vs l\'égalité structurelle',
      sectionId: 'assertions-exceptions',
      estimatedTime: '3 min',
      difficulty: 'Débutant',
      statement: 'Ce test échoue avec toBe() car livreA et livreB sont deux objets distincts en mémoire (===). Remplacez toBe() par toEqual() pour comparer leur structure en profondeur.',
      contextCode: `export class Livre {
  constructor(public id: string, public isbn: string, public titre: string) {}
}`,
      hint: 'Remplacez .toBe(livreB) par .toEqual(livreB);',
      initialCode: `describe('Livre', () => {
  it('devrait avoir deux instances identiques en contenu', () => {
    const livreA = new Livre('1', '978-2', 'Clean Code');
    const livreB = new Livre('1', '978-2', 'Clean Code');

    // ❌ toBe échoue car livreA !== livreB en mémoire (références distinctes) :
    expect(livreA).toBe(livreB);
  });
});
`,
      solutionCode: `describe('Livre', () => {
  it('devrait avoir deux instances identiques en contenu', () => {
    const livreA = new Livre('1', '978-2', 'Clean Code');
    const livreB = new Livre('1', '978-2', 'Clean Code');

    // ✅ toEqual compare les propriétés récursivement (égalité structurelle) :
    expect(livreA).toEqual(livreB);
  });
});
`,
      isCompleted: false,
      solutionExplanation: [
        'toBe utilise Object.is / === : deux instances créées par new ont deux adresses mémoire distinctes.',
        'toEqual effectue une comparaison profonde de toutes les propriétés de l\'objet.'
      ],
      criteria: [
        {
          id: 'c21-toequal',
          label: 'Utilisation de .toEqual(livreB)',
          description: 'L\'assertion compare les instances avec toEqual.',
          passed: false,
          hint: 'expect(livreA).toEqual(livreB);'
        },
        {
          id: 'c21-exec',
          label: 'Test Vitest vert',
          description: 'Le test passe avec succès.',
          passed: false,
          hint: 'Vérifiez la console Vitest.'
        }
      ]
    },

    {
      id: 'ex-2-2',
      labNumber: 2,
      number: '2.2',
      title: 'Exception synchrone (toThrow)',
      subtitle: 'Tester qu\'une opération invalide lève une erreur',
      sectionId: 'assertions-exceptions',
      estimatedTime: '4 min',
      difficulty: 'Facile',
      statement: 'Vérifiez que retirer 500€ d\'un compte ayant 100€ lève une erreur. N\'oubliez pas d\'envelopper l\'appel dans une fonction fléchée : expect(() => compte.retirer(500)).toThrow();',
      contextCode: `// CompteBancaire :
retirer(montant: number): void {
  if (montant > this._solde) throw new SoldeInsuffisantError();
  this._solde -= montant;
}`,
      hint: 'Écrivez expect(() => compte.retirer(500)).toThrow(); ou .toThrow(SoldeInsuffisantError);',
      initialCode: `describe('CompteBancaire', () => {
  it('devrait lever une exception si le solde est insuffisant', () => {
    const compte = new CompteBancaire('BE76-1234', 100);

    // Enveloppez l'appel compte.retirer(500) dans une fonction fléchée avec .toThrow() :
    // Complétez ici :
  });
});
`,
      solutionCode: `describe('CompteBancaire', () => {
  it('devrait lever une exception si le solde est insuffisant', () => {
    const compte = new CompteBancaire('BE76-1234', 100);

    expect(() => compte.retirer(500)).toThrow(SoldeInsuffisantError);
  });
});
`,
      isCompleted: false,
      solutionExplanation: [
        'Si l\'on écrivait expect(compte.retirer(500)), l\'erreur exploserait avant même que expect ne soit exécutée.',
        'La fonction fléchée () => ... permet à Vitest d\'intercepter l\'exception dans son propre try/catch.'
      ],
      criteria: [
        {
          id: 'c22-arrow',
          label: 'Fonction fléchée () => compte.retirer(500)',
          description: 'L\'appel doit être différé dans une fonction anonyme.',
          passed: false,
          hint: 'expect(() => compte.retirer(500)).toThrow()'
        },
        {
          id: 'c22-throw',
          label: 'Assertion .toThrow()',
          description: 'L\'assertion vérifie la levée de l\'erreur.',
          passed: false,
          hint: 'Appelez .toThrow()'
        },
        {
          id: 'c22-exec',
          label: 'Test Vitest vert',
          description: 'Le test valide l\'exception.',
          passed: false,
          hint: 'Lancez l\'exécution.'
        }
      ]
    },

    {
      id: 'ex-2-3',
      labNumber: 2,
      number: '2.3',
      title: 'Vérification d\'invariant après erreur',
      subtitle: 'Prouver que l\'état n\'a pas été altéré',
      sectionId: 'assertions-exceptions',
      estimatedTime: '4 min',
      difficulty: 'Facile',
      statement: 'Après avoir vérifié l\'exception avec .toThrow(), ajoutez une deuxième assertion pour prouver que le solde du compte est resté strictement intact à 100.',
      contextCode: `// Règle d'or de fiabilité POO :
// Une opération rejetée ne doit JAMAIS laisser l'objet dans un état corrompu !`,
      hint: 'Ajoutez expect(compte.solde).toBe(100); après l\'assertion .toThrow().',
      initialCode: `describe('CompteBancaire', () => {
  it('devrait refuser le retrait ET laisser le solde intact', () => {
    const compte = new CompteBancaire('BE76-1234', 100);

    // 1. Vérifier que le retrait de 500€ est rejeté :
    expect(() => compte.retirer(500)).toThrow();

    // 2. Preuve d'intégrité : vérifier que compte.solde vaut TOUJOURS 100
    // Complétez ici :
  });
});
`,
      solutionCode: `describe('CompteBancaire', () => {
  it('devrait refuser le retrait ET laisser le solde intact', () => {
    const compte = new CompteBancaire('BE76-1234', 100);

    // 1. Rejet de l'opération invalide :
    expect(() => compte.retirer(500)).toThrow();

    // 2. Preuve d'invariant préservé :
    expect(compte.solde).toBe(100);
  });
});
`,
      isCompleted: false,
      solutionExplanation: [
        'Tester l\'exception seule ne garantit pas que le solde n\'a pas été débité avant le throw !',
        'Vérifier que compte.solde === 100 prouve que l\'invariant d\'encapsulation a tenu bon.'
      ],
      criteria: [
        {
          id: 'c23-solde',
          label: 'Assertion expect(compte.solde).toBe(100)',
          description: 'Vérifie que le solde n\'a pas été modifié.',
          passed: false,
          hint: 'expect(compte.solde).toBe(100);'
        },
        {
          id: 'c23-exec',
          label: 'Test Vitest vert',
          description: 'Le test réussit.',
          passed: false,
          hint: 'Vérifiez la console.'
        }
      ]
    },

    {
      id: 'ex-2-4',
      labNumber: 2,
      number: '2.4',
      title: 'Erreur asynchrone (.rejects)',
      subtitle: 'Tester le rejet d\'une promesse avec .rejects.toThrow()',
      sectionId: 'assertions-exceptions',
      estimatedTime: '4 min',
      difficulty: 'Intermédiaire',
      statement: 'Vérifiez que la promesse service.ajouterLivre(doublon) est rejetée avec l\'erreur attendue en utilisant : await expect(service.ajouterLivre(doublon)).rejects.toThrow(/existe déjà/);',
      contextCode: `// BiblioService :
async ajouterLivre(livre: Livre): Promise<void> {
  if (this.livres().some(l => l.id === livre.id)) {
    throw new Error(\`Un livre avec l'id \${livre.id} existe déjà\`);
  }
  await this.repository.save(livre);
}`,
      hint: 'N\'oubliez ni le mot-clé await devant expect, ni le modificateur .rejects.toThrow(/existe déjà/).',
      initialCode: `describe('BiblioService', () => {
  it('devrait rejeter l ajout d un doublon d identifiant', async () => {
    const mockRepo = { getAll: vi.fn(), save: vi.fn() };
    const service = new BiblioService(mockRepo);
    const livreOriginal = new Livre('1', '978-A', 'Livre 1');
    const doublon = new Livre('1', '978-B', 'Doublon');

    // Pré-remplir la liste avec le premier livre :
    await service.ajouterLivre(livreOriginal);

    // Vérifiez le rejet asynchrone lors de l'ajout du doublon :
    // Complétez ici :
  });
});
`,
      solutionCode: `describe('BiblioService', () => {
  it('devrait rejeter l ajout d un doublon d identifiant', async () => {
    const mockRepo = { getAll: vi.fn(), save: vi.fn() };
    const service = new BiblioService(mockRepo);
    const livreOriginal = new Livre('1', '978-A', 'Livre 1');
    const doublon = new Livre('1', '978-B', 'Doublon');

    await service.ajouterLivre(livreOriginal);

    await expect(service.ajouterLivre(doublon))
      .rejects.toThrow(/existe déjà/);
  });
});
`,
      isCompleted: false,
      solutionExplanation: [
        'Pour les méthodes asynchrones (retournant une Promise), on ne passe pas de fonction fléchée mais la promesse directement.',
        '.rejects indique à Vitest d\'attendre le rejet de la promesse.',
        'Le mot-clé await est obligatoire devant expect(...) pour attendre la résolution de la vérification.'
      ],
      criteria: [
        {
          id: 'c24-rejects',
          label: 'Syntaxe await expect(...).rejects.toThrow()',
          description: 'L\'assertion utilise .rejects.toThrow avec await.',
          passed: false,
          hint: 'await expect(service.ajouterLivre(doublon)).rejects.toThrow(/existe déjà/);'
        },
        {
          id: 'c24-exec',
          label: 'Test Vitest vert',
          description: 'Le rejet asynchrone est validé.',
          passed: false,
          hint: 'Vérifiez la console.'
        }
      ]
    },

    {
      id: 'ex-2-5',
      labNumber: 2,
      number: '2.5',
      title: 'Corriger l\'anti-pattern try/catch',
      subtitle: 'Remplacer une fausse capture par .toThrow()',
      sectionId: 'assertions-exceptions',
      estimatedTime: '4 min',
      difficulty: 'Facile',
      statement: 'Ce test utilise un try/catch manuel qui avalerait l\'erreur si jamais elle n\'était pas levée ! Supprimez le bloc try/catch et remplacez-le par expect(() => compte.retirer(999)).toThrow();',
      contextCode: `// Anti-pattern 4 : Le try/catch manuel
// Si la méthode ne throw pas, le bloc catch n'est pas exécuté, et le test passe quand même !`,
      hint: 'Supprimez try et catch, écrivez directement expect(() => compte.retirer(999)).toThrow();',
      initialCode: `describe('CompteBancaire', () => {
  it('devrait lever une erreur lors d un retrait excessif', () => {
    const compte = new CompteBancaire('BE76-1234', 100);

    // ❌ Piège : Si retirer() ne lève rien, ce test reste quand même vert !
    try {
      compte.retirer(999);
      expect(true).toBe(true);
    } catch {
      expect(true).toBe(true);
    }
  });
});
`,
      solutionCode: `describe('CompteBancaire', () => {
  it('devrait lever une erreur lors d un retrait excessif', () => {
    const compte = new CompteBancaire('BE76-1234', 100);

    expect(() => compte.retirer(999)).toThrow();
  });
});
`,
      isCompleted: false,
      solutionExplanation: [
        'Le try/catch manuel est un piège classique de débutant.',
        '.toThrow() échoue si l\'exception N\'EST PAS levée, ce qui garantit la fiabilité du test.'
      ],
      criteria: [
        {
          id: 'c25-notry',
          label: 'Suppression du bloc try/catch',
          description: 'Aucun mot-clé try ou catch dans le test.',
          passed: false,
          hint: 'Supprimez les blocs try et catch.'
        },
        {
          id: 'c25-throw',
          label: 'Assertion .toThrow()',
          description: 'Utilisation de expect(() => compte.retirer(999)).toThrow().',
          passed: false,
          hint: 'expect(() => compte.retirer(999)).toThrow();'
        },
        {
          id: 'c25-exec',
          label: 'Test Vitest vert',
          description: 'Le test valide le comportement.',
          passed: false,
          hint: 'Lancez l\'exécution.'
        }
      ]
    },

    // =========================================================================
    // LABO 3 : Doublures & Mocks programmables avec vi.fn() (4 exercices)
    // =========================================================================
    {
      id: 'ex-3-1',
      labNumber: 3,
      number: '3.1',
      title: 'Créer une doublure d\'interface',
      subtitle: 'Instancier un mock en RAM avec vi.fn()',
      sectionId: 'isolation-doublures',
      estimatedTime: '3 min',
      difficulty: 'Débutant',
      statement: 'Créez un objet mockRepo implémentant le contrat ILivreRepository avec deux méthodes espionnes : getAll: vi.fn() et save: vi.fn().',
      contextCode: `export interface ILivreRepository {
  getAll(): Promise<Livre[]>;
  save(livre: Livre): Promise<void>;
}`,
      hint: 'const mockRepo = { getAll: vi.fn(), save: vi.fn() };',
      initialCode: `describe('BiblioService - Doublure', () => {
  it('devrait être initialisé avec une doublure en RAM', () => {
    // Créez l'objet mockRepo avec les deux méthodes espionnes vi.fn() :
    const mockRepo = {
      // Complétez ici :
    };

    const service = new BiblioService(mockRepo as any);
    expect(service).toBeDefined();
    expect(typeof mockRepo.getAll).toBe('function');
  });
});
`,
      solutionCode: `describe('BiblioService - Doublure', () => {
  it('devrait être initialisé avec une doublure en RAM', () => {
    const mockRepo = {
      getAll: vi.fn(),
      save: vi.fn()
    };

    const service = new BiblioService(mockRepo as any);
    expect(service).toBeDefined();
    expect(typeof mockRepo.getAll).toBe('function');
  });
});
`,
      isCompleted: false,
      solutionExplanation: [
        'vi.fn() crée une fonction simulée en RAM qui enregistre chaque appel.',
        'La doublure respecte l\'interface sans toucher à aucune base de données ni réseau.'
      ],
      criteria: [
        {
          id: 'c31-getall',
          label: 'getAll: vi.fn()',
          description: 'Méthode getAll configurée comme espionne.',
          passed: false,
          hint: 'getAll: vi.fn()'
        },
        {
          id: 'c31-save',
          label: 'save: vi.fn()',
          description: 'Méthode save configurée comme espionne.',
          passed: false,
          hint: 'save: vi.fn()'
        },
        {
          id: 'c31-exec',
          label: 'Test Vitest vert',
          description: 'La création de la doublure est validée.',
          passed: false,
          hint: 'Exécutez pour valider.'
        }
      ]
    },

    {
      id: 'ex-3-2',
      labNumber: 3,
      number: '3.2',
      title: 'Programmer une réponse asynchrone',
      subtitle: 'Utiliser mockResolvedValue() et recharger le service',
      sectionId: 'isolation-doublures',
      estimatedTime: '4 min',
      difficulty: 'Facile',
      statement: 'Programmez mockRepo.getAll avec .mockResolvedValue(fauxLivres), appelez await service.recharger(), puis vérifiez que service.livres() contient bien les livres.',
      contextCode: `// BiblioService :
async recharger(): Promise<void> {
  this.livres.set(await this.repository.getAll());
}`,
      hint: 'mockRepo.getAll.mockResolvedValue(fauxLivres); await service.recharger(); expect(service.livres()).toEqual(fauxLivres);',
      initialCode: `describe('BiblioService', () => {
  it('devrait recharger les livres depuis la doublure', async () => {
    const mockRepo = { getAll: vi.fn(), save: vi.fn() };
    const service = new BiblioService(mockRepo);
    const fauxLivres = [
      new Livre('1', '978-A', 'Clean Code', [], 3),
      new Livre('2', '978-B', 'Design Patterns', [], 2)
    ];

    // 1. ARRANGE : Programmer la réponse du mock
    // Complétez ici :

    // 2. ACT : Recharger le service
    // Complétez ici :

    // 3. ASSERT : Vérifier que service.livres() vaut fauxLivres
    // Complétez ici :
  });
});
`,
      solutionCode: `describe('BiblioService', () => {
  it('devrait recharger les livres depuis la doublure', async () => {
    const mockRepo = { getAll: vi.fn(), save: vi.fn() };
    const service = new BiblioService(mockRepo);
    const fauxLivres = [
      new Livre('1', '978-A', 'Clean Code', [], 3),
      new Livre('2', '978-B', 'Design Patterns', [], 2)
    ];

    // 1. ARRANGE
    mockRepo.getAll.mockResolvedValue(fauxLivres);

    // 2. ACT
    await service.recharger();

    // 3. ASSERT
    expect(service.livres()).toEqual(fauxLivres);
  });
});
`,
      isCompleted: false,
      solutionExplanation: [
        '.mockResolvedValue() fait retourner une promesse résolue avec les données voulues.',
        'service.livres() est un signal Angular mis à jour par le service.'
      ],
      criteria: [
        {
          id: 'c32-mockresolved',
          label: 'mockRepo.getAll.mockResolvedValue(fauxLivres)',
          description: 'Programmation du retour du mock.',
          passed: false,
          hint: 'mockRepo.getAll.mockResolvedValue(fauxLivres);'
        },
        {
          id: 'c32-recharger',
          label: 'await service.recharger()',
          description: 'Appel asynchrone de la méthode du service.',
          passed: false,
          hint: 'await service.recharger();'
        },
        {
          id: 'c32-assert',
          label: 'expect(service.livres()).toEqual(fauxLivres)',
          description: 'Vérification de l\'état du signal.',
          passed: false,
          hint: 'expect(service.livres()).toEqual(fauxLivres);'
        },
        {
          id: 'c32-exec',
          label: 'Test Vitest vert',
          description: 'Le test passe avec succès.',
          passed: false,
          hint: 'Lancez l\'exécution.'
        }
      ]
    },

    {
      id: 'ex-3-3',
      labNumber: 3,
      number: '3.3',
      title: 'Vérifier un signal dérivé (computed)',
      subtitle: 'Prouver le recalcul automatique du signal totalExemplaires',
      sectionId: 'isolation-doublures',
      estimatedTime: '3 min',
      difficulty: 'Facile',
      statement: 'Après le chargement des 2 faux livres (3 et 2 exemplaires), vérifiez que le signal dérivé service.totalExemplaires() a recalculé 5 via expect(service.totalExemplaires()).toBe(5).',
      contextCode: `// BiblioService :
readonly totalExemplaires = computed(() =>
  this.livres().reduce((acc, l) => acc + (l.nbExemplaires ?? 1), 0)
);`,
      hint: 'Ajoutez expect(service.totalExemplaires()).toBe(5); dans la phase Assert.',
      initialCode: `describe('BiblioService', () => {
  it('devrait recalculer le signal computed totalExemplaires', async () => {
    const mockRepo = { getAll: vi.fn(), save: vi.fn() };
    const service = new BiblioService(mockRepo);
    const fauxLivres = [
      new Livre('1', '978-A', 'Clean Code', [], 3),
      new Livre('2', '978-B', 'Design Patterns', [], 2)
    ];

    mockRepo.getAll.mockResolvedValue(fauxLivres);
    await service.recharger();

    // ASSERT : Vérifiez que service.totalExemplaires() vaut 5 (3 + 2) :
    // Complétez ici :
  });
});
`,
      solutionCode: `describe('BiblioService', () => {
  it('devrait recalculer le signal computed totalExemplaires', async () => {
    const mockRepo = { getAll: vi.fn(), save: vi.fn() };
    const service = new BiblioService(mockRepo);
    const fauxLivres = [
      new Livre('1', '978-A', 'Clean Code', [], 3),
      new Livre('2', '978-B', 'Design Patterns', [], 2)
    ];

    mockRepo.getAll.mockResolvedValue(fauxLivres);
    await service.recharger();

    expect(service.totalExemplaires()).toBe(5);
  });
});
`,
      isCompleted: false,
      solutionExplanation: [
        'En architecture Signal-First, les signaux dérivés computed se recalculent de manière synchrone.',
        'Tester un computed permet de garantir qu\'aucun bug de formule ne se glisse dans le calcul d\'agrégats.'
      ],
      criteria: [
        {
          id: 'c33-computed',
          label: 'expect(service.totalExemplaires()).toBe(5)',
          description: 'Assertion sur la valeur calculée.',
          passed: false,
          hint: 'expect(service.totalExemplaires()).toBe(5);'
        },
        {
          id: 'c33-exec',
          label: 'Test Vitest vert',
          description: 'Le calcul dérivé est vérifié.',
          passed: false,
          hint: 'Vérifiez la console.'
        }
      ]
    },

    {
      id: 'ex-3-4',
      labNumber: 3,
      number: '3.4',
      title: 'Simuler une panne réseau/BD (mockRejectedValue)',
      subtitle: 'Simuler un crash serveur impossible à tester sur une vraie base',
      sectionId: 'isolation-doublures',
      estimatedTime: '4 min',
      difficulty: 'Intermédiaire',
      statement: 'Configurez mockRepo.getAll.mockRejectedValue(new Error(\'DB hors ligne\')) puis vérifiez que await expect(service.recharger()).rejects.toThrow(\'DB hors ligne\') propage bien l\'erreur.',
      contextCode: `// Force des doublures en RAM :
// Simuler une défaillance réseau à la demande en 1 milliseconde !`,
      hint: 'mockRepo.getAll.mockRejectedValue(new Error(\'DB hors ligne\')); await expect(service.recharger()).rejects.toThrow(\'DB hors ligne\');',
      initialCode: `describe('BiblioService - Résilience', () => {
  it('devrait propager l exception en cas de panne de base de données', async () => {
    const mockRepo = { getAll: vi.fn(), save: vi.fn() };
    const service = new BiblioService(mockRepo);

    // 1. ARRANGE : Simuler une coupure de base de données avec mockRejectedValue :
    // Complétez ici :

    // 2. ACT & ASSERT : Vérifier que service.recharger() rejette l'erreur 'DB hors ligne'
    // Complétez ici :
  });
});
`,
      solutionCode: `describe('BiblioService - Résilience', () => {
  it('devrait propager l exception en cas de panne de base de données', async () => {
    const mockRepo = { getAll: vi.fn(), save: vi.fn() };
    const service = new BiblioService(mockRepo);

    mockRepo.getAll.mockRejectedValue(new Error('DB hors ligne'));

    await expect(service.recharger()).rejects.toThrow('DB hors ligne');
  });
});
`,
      isCompleted: false,
      solutionExplanation: [
        'mockRejectedValue permet de tester les scénarios catastrophes (timeout, disque plein, erreur SQL).',
        'C\'est une force majeure des tests unitaires en isolation que les tests manuels ne peuvent égaler.'
      ],
      criteria: [
        {
          id: 'c34-rejectvalue',
          label: 'mockRepo.getAll.mockRejectedValue(...)',
          description: 'Configuration du rejet d\'erreur dans le mock.',
          passed: false,
          hint: 'mockRepo.getAll.mockRejectedValue(new Error(\'DB hors ligne\'));'
        },
        {
          id: 'c34-rejectassert',
          label: 'await expect(...).rejects.toThrow(...)',
          description: 'Assertion asynchrone sur le rejet.',
          passed: false,
          hint: 'await expect(service.recharger()).rejects.toThrow(\'DB hors ligne\');'
        },
        {
          id: 'c34-exec',
          label: 'Test Vitest vert',
          description: 'Le crash test réussit.',
          passed: false,
          hint: 'Exécutez pour valider.'
        }
      ]
    },

    // =========================================================================
    // LABO 4 : Espionnage & Vérification des Interactions (4 exercices)
    // =========================================================================
    {
      id: 'ex-4-1',
      labNumber: 4,
      number: '4.1',
      title: 'Vérifier un appel (toHaveBeenCalledTimes)',
      subtitle: 'Prouver que la dépendance a été appelée le bon nombre de fois',
      sectionId: 'espionnage-interactions',
      estimatedTime: '3 min',
      difficulty: 'Débutant',
      statement: 'Après avoir appelé await service.recharger(), vérifiez avec l\'espionne que mockRepo.getAll a été sollicitée exactement 1 fois via expect(mockRepo.getAll).toHaveBeenCalledTimes(1).',
      contextCode: `// Espionnage Vitest :
// L'espionne mémorise le nombre d'appels dans mockRepo.getAll.mock.calls.length`,
      hint: 'Ajoutez expect(mockRepo.getAll).toHaveBeenCalledTimes(1);',
      initialCode: `describe('BiblioService - Espionnage', () => {
  it('devrait solliciter la persistance exactement une fois lors du rechargement', async () => {
    const mockRepo = { getAll: vi.fn().mockResolvedValue([]), save: vi.fn() };
    const service = new BiblioService(mockRepo);

    await service.recharger();

    // ASSERT : Vérifiez que mockRepo.getAll a été appelée 1 fois
    // Complétez ici :
  });
});
`,
      solutionCode: `describe('BiblioService - Espionnage', () => {
  it('devrait solliciter la persistance exactement une fois lors du rechargement', async () => {
    const mockRepo = { getAll: vi.fn().mockResolvedValue([]), save: vi.fn() };
    const service = new BiblioService(mockRepo);

    await service.recharger();

    expect(mockRepo.getAll).toHaveBeenCalledTimes(1);
  });
});
`,
      isCompleted: false,
      solutionExplanation: [
        'toHaveBeenCalledTimes(1) garantit que le service n\'effectue pas d\'appels redondants ou de boucles infinies.',
        'C\'est une vérification clé de performance et de respect du contrat.'
      ],
      criteria: [
        {
          id: 'c41-times',
          label: 'expect(mockRepo.getAll).toHaveBeenCalledTimes(1)',
          description: 'Vérifie que la méthode a été appelée 1 seule fois.',
          passed: false,
          hint: 'expect(mockRepo.getAll).toHaveBeenCalledTimes(1);'
        },
        {
          id: 'c41-exec',
          label: 'Test Vitest vert',
          description: 'L\'espionne valide l\'appel unique.',
          passed: false,
          hint: 'Exécutez la validation.'
        }
      ]
    },

    {
      id: 'ex-4-2',
      labNumber: 4,
      number: '4.2',
      title: 'Vérifier les arguments (toHaveBeenCalledWith)',
      subtitle: 'Prouver que l\'argument exact a été transmis au stockage',
      sectionId: 'espionnage-interactions',
      estimatedTime: '4 min',
      difficulty: 'Facile',
      statement: 'Après l\'ajout d\'un nouveau livre via await service.ajouterLivre(nouveauLivre), prouvez que mockRepo.save a bien reçu exactement nouveauLivre avec expect(mockRepo.save).toHaveBeenCalledWith(nouveauLivre).',
      contextCode: `// BiblioService :
async ajouterLivre(livre: Livre): Promise<void> {
  // ...
  await this.repository.save(livre);
}`,
      hint: 'expect(mockRepo.save).toHaveBeenCalledWith(nouveauLivre);',
      initialCode: `describe('BiblioService', () => {
  it('devrait transmettre le livre exact à la méthode save() du repository', async () => {
    const mockRepo = { getAll: vi.fn(), save: vi.fn().mockResolvedValue(undefined) };
    const service = new BiblioService(mockRepo);
    const nouveauLivre = new Livre('42', '978-X', 'Refactoring', ['Informatique'], 1);

    await service.ajouterLivre(nouveauLivre);

    // ASSERT : Vérifiez que mockRepo.save a été appelée avec nouveauLivre
    // Complétez ici :
  });
});
`,
      solutionCode: `describe('BiblioService', () => {
  it('devrait transmettre le livre exact à la méthode save() du repository', async () => {
    const mockRepo = { getAll: vi.fn(), save: vi.fn().mockResolvedValue(undefined) };
    const service = new BiblioService(mockRepo);
    const nouveauLivre = new Livre('42', '978-X', 'Refactoring', ['Informatique'], 1);

    await service.ajouterLivre(nouveauLivre);

    expect(mockRepo.save).toHaveBeenCalledWith(nouveauLivre);
  });
});
`,
      isCompleted: false,
      solutionExplanation: [
        'toHaveBeenCalledWith inspecte les arguments réels reçus par l\'espionne.',
        'Cela garantit que l\'objet n\'a pas été altéré ou substitué lors de son transfert vers la couche de persistance.'
      ],
      criteria: [
        {
          id: 'c42-with',
          label: 'expect(mockRepo.save).toHaveBeenCalledWith(nouveauLivre)',
          description: 'Vérifie les arguments passés à save.',
          passed: false,
          hint: 'expect(mockRepo.save).toHaveBeenCalledWith(nouveauLivre);'
        },
        {
          id: 'c42-exec',
          label: 'Test Vitest vert',
          description: 'L\'argument exact est confirmé par l\'espionne.',
          passed: false,
          hint: 'Vérifiez la console.'
        }
      ]
    },

    {
      id: 'ex-4-3',
      labNumber: 4,
      number: '4.3',
      title: 'Preuve de sécurité (not.toHaveBeenCalled)',
      subtitle: 'Garantir qu\'aucune donnée n\'a fuité en cas d\'erreur métier',
      sectionId: 'espionnage-interactions',
      estimatedTime: '4 min',
      difficulty: 'Intermédiaire',
      statement: 'Lors d\'une tentative d\'ajout d\'un livre en doublon (qui rejette une erreur), prouvez la sécurité du système en vérifiant que mockRepo.save n\'a JAMAIS été appelée : expect(mockRepo.save).not.toHaveBeenCalled();',
      contextCode: `// Preuve de sécurité :
// Une exception ne suffit pas : il faut prouver qu'aucune écriture corrompue n'a eu lieu !`,
      hint: 'Ajoutez expect(mockRepo.save).not.toHaveBeenCalled(); après le rejet.',
      initialCode: `describe('BiblioService - Preuve de Sécurité', () => {
  it('ne doit JAMAIS sauvegarder si une règle métier est violée', async () => {
    const mockRepo = { getAll: vi.fn(), save: vi.fn() };
    const service = new BiblioService(mockRepo);
    const existant = new Livre('1', '978-A', 'Original');
    const doublon = new Livre('1', '978-B', 'Copie');

    await service.ajouterLivre(existant);
    mockRepo.save.mockClear(); // Remise à zéro du compteur de l'espionne

    // 1. Rejet attendu :
    await expect(service.ajouterLivre(doublon)).rejects.toThrow();

    // 2. PREUVE DE SÉCURITÉ : prouvez que mockRepo.save n'a JAMAIS été appelée :
    // Complétez ici :
  });
});
`,
      solutionCode: `describe('BiblioService - Preuve de Sécurité', () => {
  it('ne doit JAMAIS sauvegarder si une règle métier est violée', async () => {
    const mockRepo = { getAll: vi.fn(), save: vi.fn() };
    const service = new BiblioService(mockRepo);
    const existant = new Livre('1', '978-A', 'Original');
    const doublon = new Livre('1', '978-B', 'Copie');

    await service.ajouterLivre(existant);
    mockRepo.save.mockClear();

    await expect(service.ajouterLivre(doublon)).rejects.toThrow();

    expect(mockRepo.save).not.toHaveBeenCalled();
  });
});
`,
      isCompleted: false,
      solutionExplanation: [
        'Le modificateur .not inverse l\'assertion.',
        'Sans expect(mockRepo.save).not.toHaveBeenCalled(), un bug vicieux pourrait écrire en base AVANT de lever l\'exception.',
        'Cette double preuve (erreur + zéro écriture) est la marque de fabrique du développeur senior.'
      ],
      criteria: [
        {
          id: 'c43-notcalled',
          label: 'expect(mockRepo.save).not.toHaveBeenCalled()',
          description: 'Prouve l\'absence totale d\'appel vers la persistance.',
          passed: false,
          hint: 'expect(mockRepo.save).not.toHaveBeenCalled();'
        },
        {
          id: 'c43-exec',
          label: 'Test Vitest vert',
          description: 'La preuve de sécurité est validée.',
          passed: false,
          hint: 'Exécutez pour valider.'
        }
      ]
    },

    {
      id: 'ex-4-4',
      labNumber: 4,
      number: '4.4',
      title: 'Ne pas tester le mock',
      subtitle: 'Corriger un test inutile qui teste la doublure au lieu du service',
      sectionId: 'espionnage-interactions',
      estimatedTime: '4 min',
      difficulty: 'Facile',
      statement: 'Ce test est inutile : il teste ce que retourne le mock lui-même ! Corrigez-le pour appeler await service.recharger() et vérifier l\'état réel du service expect(service.livres()).toEqual(fauxLivres);',
      contextCode: `// Anti-pattern 3 : Tester le mock
// Vérifier expect(await mock.getAll()).toEqual(...) ne teste AUCUNE ligne de votre code métier !`,
      hint: 'Supprimez l\'appel à mockRepo.getAll() dans l\'assert, appelez await service.recharger() et testez expect(service.livres()).toEqual(fauxLivres);',
      initialCode: `describe('BiblioService', () => {
  it('devrait charger les livres dans le service', async () => {
    const mockRepo = { getAll: vi.fn(), save: vi.fn() };
    const service = new BiblioService(mockRepo);
    const fauxLivres = [new Livre('1', '978', 'Test')];
    mockRepo.getAll.mockResolvedValue(fauxLivres);

    // ❌ Piège : ce test vérifie le retour du mock, pas le comportement du service !
    expect(await mockRepo.getAll()).toEqual(fauxLivres);
  });
});
`,
      solutionCode: `describe('BiblioService', () => {
  it('devrait charger les livres dans le service', async () => {
    const mockRepo = { getAll: vi.fn(), save: vi.fn() };
    const service = new BiblioService(mockRepo);
    const fauxLivres = [new Livre('1', '978', 'Test')];
    mockRepo.getAll.mockResolvedValue(fauxLivres);

    await service.recharger();

    expect(service.livres()).toEqual(fauxLivres);
  });
});
`,
      isCompleted: false,
      solutionExplanation: [
        'Le mock n\'est qu\'un outil d\'isolation en RAM.',
        'La seule cible de test légitime est la classe métier sous test (BiblioService).'
      ],
      criteria: [
        {
          id: 'c44-nomocktest',
          label: 'Aucun test direct sur mockRepo.getAll()',
          description: 'Le mock n\'est plus la cible de l\'assertion.',
          passed: false,
          hint: 'Supprimez expect(await mockRepo.getAll()).'
        },
        {
          id: 'c44-servicecall',
          label: 'Appel await service.recharger()',
          description: 'Le service sous test est exécuté.',
          passed: false,
          hint: 'await service.recharger();'
        },
        {
          id: 'c44-exec',
          label: 'Test Vitest vert',
          description: 'Le test valide le vrai comportement du service.',
          passed: false,
          hint: 'Lancez l\'exécution.'
        }
      ]
    },

    // =========================================================================
    // LABO 5 : Testabilité POO & Injection de Dépendances (4 exercices)
    // =========================================================================
    {
      id: 'ex-5-1',
      labNumber: 5,
      number: '5.1',
      title: 'Injecter une doublure de stockage',
      subtitle: 'Tester le calcul TTC d\'un service découplé par DIP',
      sectionId: 'testabilite-poo',
      estimatedTime: '4 min',
      difficulty: 'Facile',
      statement: 'Instanciez FacturationService en lui passant un faux stockage { sauvegarder: vi.fn() }. Appelez service.facturer(100) et vérifiez que le total TTC calculé vaut 121 (100 * 1.21).',
      contextCode: `export interface IFactureStorage {
  sauvegarder(facture: { total: number }): void;
}

export class FacturationService {
  constructor(private storage: IFactureStorage) {}
  facturer(montantHT: number): number {
    const totalTTC = Math.round(montantHT * 1.21 * 100) / 100;
    this.storage.sauvegarder({ total: totalTTC });
    return totalTTC;
  }
}`,
      hint: 'const mockStorage = { sauvegarder: vi.fn() }; const service = new FacturationService(mockStorage); const ttc = service.facturer(100); expect(ttc).toBe(121);',
      initialCode: `describe('FacturationService', () => {
  it('devrait calculer la TVA à 21% sans toucher au disque', () => {
    // 1. ARRANGE : Créez une doublure de IFactureStorage avec sauvegarder: vi.fn()
    // et injectez-la dans FacturationService :
    // Complétez ici :

    // 2. ACT : Facturer 100€ HT
    // Complétez ici :

    // 3. ASSERT : Vérifier que le retour vaut 121€ TTC
    // Complétez ici :
  });
});
`,
      solutionCode: `describe('FacturationService', () => {
  it('devrait calculer la TVA à 21% sans toucher au disque', () => {
    const mockStorage = { sauvegarder: vi.fn() };
    const service = new FacturationService(mockStorage);

    const totalTTC = service.facturer(100);

    expect(totalTTC).toBe(121);
  });
});
`,
      isCompleted: false,
      solutionExplanation: [
        'Grâce au principe d\'inversion des dépendances (DIP), FacturationService dépend d\'une interface, pas d\'une base Dexie.',
        'On peut donc lui injecter une simple fonction en RAM et vérifier le calcul instantanément.'
      ],
      criteria: [
        {
          id: 'c51-mock',
          label: 'Création de la doublure mockStorage',
          description: 'Objet contenant sauvegarder: vi.fn().',
          passed: false,
          hint: 'const mockStorage = { sauvegarder: vi.fn() };'
        },
        {
          id: 'c51-calc',
          label: 'Vérification du retour TTC = 121',
          description: 'expect(totalTTC).toBe(121);',
          passed: false,
          hint: 'expect(totalTTC).toBe(121);'
        },
        {
          id: 'c51-exec',
          label: 'Test Vitest vert',
          description: 'Le calcul TTC est validé.',
          passed: false,
          hint: 'Exécutez pour valider.'
        }
      ]
    },

    {
      id: 'ex-5-2',
      labNumber: 5,
      number: '5.2',
      title: 'Espionner la sauvegarde de facture',
      subtitle: 'Vérifier la structure du payload transmis à la dépendance',
      sectionId: 'testabilite-poo',
      estimatedTime: '4 min',
      difficulty: 'Facile',
      statement: 'Après avoir facturé 100€ HT, vérifiez avec l\'espionne que mockStorage.sauvegarder a bien été appelée avec l\'argument { total: 121 } à l\'aide de toHaveBeenCalledWith({ total: 121 }).',
      contextCode: `// FacturationService :
this.storage.sauvegarder({ total: totalTTC });`,
      hint: 'expect(mockStorage.sauvegarder).toHaveBeenCalledWith({ total: 121 });',
      initialCode: `describe('FacturationService', () => {
  it('devrait persister la facture avec le montant TTC exact', () => {
    const mockStorage = { sauvegarder: vi.fn() };
    const service = new FacturationService(mockStorage);

    service.facturer(100);

    // ASSERT : Vérifiez que mockStorage.sauvegarder a reçu { total: 121 }
    // Complétez ici :
  });
});
`,
      solutionCode: `describe('FacturationService', () => {
  it('devrait persister la facture avec le montant TTC exact', () => {
    const mockStorage = { sauvegarder: vi.fn() };
    const service = new FacturationService(mockStorage);

    service.facturer(100);

    expect(mockStorage.sauvegarder).toHaveBeenCalledWith({ total: 121 });
  });
});
`,
      isCompleted: false,
      solutionExplanation: [
        'toHaveBeenCalledWith utilise la comparaison structurelle profonde.',
        'Cela confirme que le bon objet facture { total: 121 } a été transmis au module de sauvegarde.'
      ],
      criteria: [
        {
          id: 'c52-with',
          label: 'expect(mockStorage.sauvegarder).toHaveBeenCalledWith({ total: 121 })',
          description: 'Vérification du payload sauvegardé.',
          passed: false,
          hint: 'expect(mockStorage.sauvegarder).toHaveBeenCalledWith({ total: 121 });'
        },
        {
          id: 'c52-exec',
          label: 'Test Vitest vert',
          description: 'L\'argument de sauvegarde est validé.',
          passed: false,
          hint: 'Lancez l\'exécution.'
        }
      ]
    },

    {
      id: 'ex-5-3',
      labNumber: 5,
      number: '5.3',
      title: 'Montant négatif interdit',
      subtitle: 'Vérifier le rejet d\'un montant HT négatif et l\'absence de sauvegarde',
      sectionId: 'testabilite-poo',
      estimatedTime: '4 min',
      difficulty: 'Intermédiaire',
      statement: 'Vérifiez que service.facturer(-50) lève une erreur via .toThrow(), ET prouvez que mockStorage.sauvegarder n\'a pas été appelée via expect(mockStorage.sauvegarder).not.toHaveBeenCalled().',
      contextCode: `// FacturationService :
facturer(montantHT: number): number {
  if (montantHT < 0) throw new MontantInvalideError();
  // ...
}`,
      hint: 'expect(() => service.facturer(-50)).toThrow(); expect(mockStorage.sauvegarder).not.toHaveBeenCalled();',
      initialCode: `describe('FacturationService', () => {
  it('devrait rejeter un montant négatif sans jamais sauvegarder', () => {
    const mockStorage = { sauvegarder: vi.fn() };
    const service = new FacturationService(mockStorage);

    // 1. Vérifiez que facturer(-50) lève une exception :
    // Complétez ici :

    // 2. Prouvez qu'aucune sauvegarde n'a été déclenchée :
    // Complétez ici :
  });
});
`,
      solutionCode: `describe('FacturationService', () => {
  it('devrait rejeter un montant négatif sans jamais sauvegarder', () => {
    const mockStorage = { sauvegarder: vi.fn() };
    const service = new FacturationService(mockStorage);

    expect(() => service.facturer(-50)).toThrow();

    expect(mockStorage.sauvegarder).not.toHaveBeenCalled();
  });
});
`,
      isCompleted: false,
      solutionExplanation: [
        'Vérifier à la fois la levée d\'erreur et le fait que la doublure n\'a pas été appelée protège la persistance contre des écritures corrompues.'
      ],
      criteria: [
        {
          id: 'c53-throw',
          label: 'expect(() => service.facturer(-50)).toThrow()',
          description: 'Vérifie la levée d\'exception sur montant négatif.',
          passed: false,
          hint: 'expect(() => service.facturer(-50)).toThrow();'
        },
        {
          id: 'c53-notcalled',
          label: 'expect(mockStorage.sauvegarder).not.toHaveBeenCalled()',
          description: 'Prouve qu\'aucune écriture n\'a eu lieu.',
          passed: false,
          hint: 'expect(mockStorage.sauvegarder).not.toHaveBeenCalled();'
        },
        {
          id: 'c53-exec',
          label: 'Test Vitest vert',
          description: 'Le scénario d\'erreur est validé.',
          passed: false,
          hint: 'Exécutez pour valider.'
        }
      ]
    },

    {
      id: 'ex-5-4',
      labNumber: 5,
      number: '5.4',
      title: 'Audit d\'anti-pattern (Sonder les tripes)',
      subtitle: 'Corriger un test qui viole l\'encapsulation en accédant aux champs privés',
      sectionId: 'testabilite-poo',
      estimatedTime: '4 min',
      difficulty: 'Intermédiaire',
      statement: 'Ce test viole l\'encapsulation en castant (service as any).storage pour sonder une propriété privée ! Corrigez-le pour tester le comportement via l\'API publique de facturer(200) et vérifier le calcul (242€) ainsi que la sauvegarde.',
      contextCode: `// Anti-pattern 5 : Sonder les tripes
// Les tests qui accèdent aux champs privés cassent au moindre refactoring interne.
// Un test ne doit interagir qu'avec le contrat public !`,
      hint: 'Supprimez l\'accès (service as any).storage, écrivez const total = service.facturer(200); expect(total).toBe(242); expect(mockStorage.sauvegarder).toHaveBeenCalledWith({ total: 242 });',
      initialCode: `describe('FacturationService', () => {
  it('devrait fonctionner correctement', () => {
    const mockStorage = { sauvegarder: vi.fn() };
    const service = new FacturationService(mockStorage);

    // ❌ Piège : Sonder les tripes privées du service avec "as any" !
    expect((service as any).storage).toBeDefined();
    expect((service as any).storage.sauvegarder).toBeDefined();
  });
});
`,
      solutionCode: `describe('FacturationService', () => {
  it('devrait fonctionner correctement', () => {
    const mockStorage = { sauvegarder: vi.fn() };
    const service = new FacturationService(mockStorage);

    const total = service.facturer(200);

    expect(total).toBe(242);
    expect(mockStorage.sauvegarder).toHaveBeenCalledWith({ total: 242 });
  });
});
`,
      isCompleted: false,
      solutionExplanation: [
        'Sonder les membres privés d\'une classe est le pire anti-pattern de test en POO : il lie le test aux détails d\'implémentation au lieu du contrat public.',
        'En testant uniquement l\'API publique (facturer), le test reste robuste même si l\'architecture interne évolue.'
      ],
      criteria: [
        {
          id: 'c54-noasany',
          label: 'Aucun cast « as any » ni accès privé',
          description: 'L\'encapsulation est scrupuleusement respectée.',
          passed: false,
          hint: 'Supprimez tout cast (service as any).'
        },
        {
          id: 'c54-publiccall',
          label: 'Test via l\'API publique facturer(200)',
          description: 'Appel de la méthode facturer() et vérification du résultat.',
          passed: false,
          hint: 'const total = service.facturer(200); expect(total).toBe(242);'
        },
        {
          id: 'c54-exec',
          label: 'Test Vitest vert',
          description: 'Le test valide le contrat public.',
          passed: false,
          hint: 'Lancez l\'exécution.'
        }
      ]
    }
  ];

  constructor(customRunner?: VitestRunnerService) {
    if (customRunner) {
      this.vitestRunner = customRunner;
    } else {
      try {
        this.vitestRunner = inject(VitestRunnerService);
      } catch {
        this.vitestRunner = new VitestRunnerService();
      }
    }
    this.initExercises();
  }

  private initExercises(): void {
    let saved: Record<string, string> = {};
    let completedMap: Record<string, boolean> = {};

    if (typeof localStorage !== 'undefined') {
      try {
        const rawCode = localStorage.getItem(`${this.STORAGE_KEY}_codes`);
        if (rawCode) saved = JSON.parse(rawCode);

        const rawComp = localStorage.getItem(`${this.STORAGE_KEY}_completed`);
        if (rawComp) completedMap = JSON.parse(rawComp);
      } catch {}
    }

    const initialList: Exercise[] = this.exerciseDefinitions.map(def => {
      const isComp = completedMap[def.id] ?? false;
      const cur = saved[def.id] ?? def.initialCode;
      return {
        ...def,
        currentCode: cur,
        isCompleted: isComp,
        criteria: def.criteria.map(c => ({ ...c, passed: isComp }))
      };
    });

    this.exercises.set(initialList);
  }

  updateCode(exerciseId: string, code: string): void {
    this.exercises.update(list =>
      list.map(e => e.id === exerciseId ? { ...e, currentCode: code } : e)
    );
    this.persistCodes();
  }

  resetCode(exerciseId: string): void {
    this.exercises.update(list =>
      list.map(e => {
        if (e.id === exerciseId) {
          return {
            ...e,
            currentCode: e.initialCode,
            isCompleted: false,
            criteria: e.criteria.map(c => ({ ...c, passed: false }))
          };
        }
        return e;
      })
    );
    this.persistCodes();
    this.persistCompleted();
  }

  /**
   * Validation complète d'un exercice :
   * 1. Vérification par analyse statique (regex) sur code décommenté.
   * 2. Exécution réelle asynchrone dans le bac à sable Vitest en mémoire.
   */
  async validateExercise(exerciseId: string, rawCode: string): Promise<ExerciseValidationResult> {
    const cleanCode = stripComments(rawCode);
    const ex = this.exercises().find(e => e.id === exerciseId);
    if (!ex) {
      throw new Error(`Exercice introuvable : ${exerciseId}`);
    }

    const updatedCriteria: ValidationCriterion[] = ex.criteria.map(c => ({ ...c, passed: false }));

    // Exécution dans le runner Vitest
    const report = await this.vitestRunner.runSuite(rawCode);
    const vitestPassed = report.totalFailed === 0 && report.totalPassed > 0;

    let allRegexPassed = true;

    switch (exerciseId) {
      // LABO 1
      case 'ex-1-1': {
        const hasAssert = /expect\s*\(\s*compte\.solde\s*\)\.toBe\s*\(\s*100\s*\)/.test(cleanCode);
        updatedCriteria[0].passed = hasAssert;
        updatedCriteria[1].passed = vitestPassed;
        allRegexPassed = hasAssert && vitestPassed;
        break;
      }
      case 'ex-1-2': {
        const hasAct = /compte\.deposer\s*\(\s*50\s*\)/.test(cleanCode);
        const hasAssert = /expect\s*\(\s*compte\.solde\s*\)\.toBe\s*\(\s*150\s*\)/.test(cleanCode);
        updatedCriteria[0].passed = hasAct;
        updatedCriteria[1].passed = hasAssert;
        updatedCriteria[2].passed = vitestPassed;
        allRegexPassed = hasAct && hasAssert && vitestPassed;
        break;
      }
      case 'ex-1-3': {
        const hasBefore = /beforeEach\s*\(\s*(?:async\s*)?\(\s*\)\s*=>/.test(cleanCode);
        const hasNewInBefore = /compte\s*=\s*new\s+CompteBancaire/.test(cleanCode);
        const beforeOk = hasBefore && hasNewInBefore;
        updatedCriteria[0].passed = beforeOk;
        updatedCriteria[1].passed = vitestPassed && (report.totalPassed >= 2);
        allRegexPassed = beforeOk && vitestPassed && (report.totalPassed >= 2);
        break;
      }
      case 'ex-1-4': {
        const itMatches = cleanCode.match(/\bit\s*\(/g);
        const hasMultiIt = (itMatches?.length ?? 0) >= 2;
        const hasDepot = /deposer\s*\(\s*50\s*\)/.test(cleanCode) && /toBe\s*\(\s*150\s*\)/.test(cleanCode);
        const hasRetrait = /retirer\s*\(\s*30\s*\)/.test(cleanCode) && /toBe\s*\(\s*70\s*\)/.test(cleanCode);
        const cleanSplit = hasDepot && hasRetrait;
        updatedCriteria[0].passed = hasMultiIt;
        updatedCriteria[1].passed = cleanSplit;
        updatedCriteria[2].passed = vitestPassed && (report.totalPassed >= 2);
        allRegexPassed = hasMultiIt && cleanSplit && vitestPassed;
        break;
      }

      // LABO 2
      case 'ex-2-1': {
        const hasToEqual = /expect\s*\(\s*livreA\s*\)\.toEqual\s*\(\s*livreB\s*\)/.test(cleanCode);
        const noToBe = !/expect\s*\(\s*livreA\s*\)\.toBe\s*\(\s*livreB\s*\)/.test(cleanCode);
        const ok = hasToEqual && noToBe;
        updatedCriteria[0].passed = ok;
        updatedCriteria[1].passed = vitestPassed;
        allRegexPassed = ok && vitestPassed;
        break;
      }
      case 'ex-2-2': {
        const hasArrow = /expect\s*\(\s*\(\s*\)\s*=>\s*compte\.retirer\s*\(\s*500\s*\)\s*\)/.test(cleanCode);
        const hasThrow = /\.toThrow\s*\(/.test(cleanCode);
        updatedCriteria[0].passed = hasArrow;
        updatedCriteria[1].passed = hasThrow;
        updatedCriteria[2].passed = vitestPassed;
        allRegexPassed = hasArrow && hasThrow && vitestPassed;
        break;
      }
      case 'ex-2-3': {
        const hasSolde = /expect\s*\(\s*compte\.solde\s*\)\.toBe\s*\(\s*100\s*\)/.test(cleanCode);
        updatedCriteria[0].passed = hasSolde;
        updatedCriteria[1].passed = vitestPassed;
        allRegexPassed = hasSolde && vitestPassed;
        break;
      }
      case 'ex-2-4': {
        const hasRejects = /await\s+expect\s*\(\s*service\.ajouterLivre\s*\(\s*doublon\s*\)\s*\)\s*\.\s*rejects\s*\.\s*toThrow/.test(cleanCode);
        updatedCriteria[0].passed = hasRejects;
        updatedCriteria[1].passed = vitestPassed;
        allRegexPassed = hasRejects && vitestPassed;
        break;
      }
      case 'ex-2-5': {
        const hasNoTryCatch = !/\btry\b/.test(cleanCode) && !/\bcatch\b/.test(cleanCode);
        const hasThrow = /expect\s*\(\s*\(\s*\)\s*=>\s*compte\.retirer\s*\(\s*999\s*\)\s*\)\.toThrow/.test(cleanCode);
        updatedCriteria[0].passed = hasNoTryCatch;
        updatedCriteria[1].passed = hasThrow;
        updatedCriteria[2].passed = vitestPassed;
        allRegexPassed = hasNoTryCatch && hasThrow && vitestPassed;
        break;
      }

      // LABO 3
      case 'ex-3-1': {
        const hasGetAll = /getAll\s*:\s*vi\.fn\s*\(/.test(cleanCode);
        const hasSave = /save\s*:\s*vi\.fn\s*\(/.test(cleanCode);
        updatedCriteria[0].passed = hasGetAll;
        updatedCriteria[1].passed = hasSave;
        updatedCriteria[2].passed = vitestPassed;
        allRegexPassed = hasGetAll && hasSave && vitestPassed;
        break;
      }
      case 'ex-3-2': {
        const hasResolved = /mockRepo\.getAll\.mockResolvedValue\s*\(\s*fauxLivres\s*\)/.test(cleanCode);
        const hasRecharger = /await\s+service\.recharger\s*\(/.test(cleanCode);
        const hasAssert = /expect\s*\(\s*service\.livres\s*\(\s*\)\s*\)\.toEqual\s*\(\s*fauxLivres\s*\)/.test(cleanCode);
        updatedCriteria[0].passed = hasResolved;
        updatedCriteria[1].passed = hasRecharger;
        updatedCriteria[2].passed = hasAssert;
        updatedCriteria[3].passed = vitestPassed;
        allRegexPassed = hasResolved && hasRecharger && hasAssert && vitestPassed;
        break;
      }
      case 'ex-3-3': {
        const hasComputed = /expect\s*\(\s*service\.totalExemplaires\s*\(\s*\)\s*\)\.toBe\s*\(\s*5\s*\)/.test(cleanCode);
        updatedCriteria[0].passed = hasComputed;
        updatedCriteria[1].passed = vitestPassed;
        allRegexPassed = hasComputed && vitestPassed;
        break;
      }
      case 'ex-3-4': {
        const hasRejected = /mockRepo\.getAll\.mockRejectedValue/.test(cleanCode);
        const hasRejectsAssert = /await\s+expect\s*\(\s*service\.recharger\s*\(\s*\)\s*\)\.rejects\.toThrow/.test(cleanCode);
        updatedCriteria[0].passed = hasRejected;
        updatedCriteria[1].passed = hasRejectsAssert;
        updatedCriteria[2].passed = vitestPassed;
        allRegexPassed = hasRejected && hasRejectsAssert && vitestPassed;
        break;
      }

      // LABO 4
      case 'ex-4-1': {
        const hasTimes = /expect\s*\(\s*mockRepo\.getAll\s*\)\.toHaveBeenCalledTimes\s*\(\s*1\s*\)/.test(cleanCode);
        updatedCriteria[0].passed = hasTimes;
        updatedCriteria[1].passed = vitestPassed;
        allRegexPassed = hasTimes && vitestPassed;
        break;
      }
      case 'ex-4-2': {
        const hasWith = /expect\s*\(\s*mockRepo\.save\s*\)\.toHaveBeenCalledWith\s*\(\s*nouveauLivre\s*\)/.test(cleanCode);
        updatedCriteria[0].passed = hasWith;
        updatedCriteria[1].passed = vitestPassed;
        allRegexPassed = hasWith && vitestPassed;
        break;
      }
      case 'ex-4-3': {
        const hasNotCalled = /expect\s*\(\s*mockRepo\.save\s*\)\.not\.toHaveBeenCalled\s*\(/.test(cleanCode);
        updatedCriteria[0].passed = hasNotCalled;
        updatedCriteria[1].passed = vitestPassed;
        allRegexPassed = hasNotCalled && vitestPassed;
        break;
      }
      case 'ex-4-4': {
        const noMockTest = !/expect\s*\(\s*await\s+mockRepo\.getAll\s*\(/.test(cleanCode);
        const hasCall = /await\s+service\.recharger\s*\(/.test(cleanCode);
        const hasAssert = /expect\s*\(\s*service\.livres\s*\(\s*\)\s*\)\.toEqual\s*\(\s*fauxLivres\s*\)/.test(cleanCode);
        updatedCriteria[0].passed = noMockTest;
        updatedCriteria[1].passed = hasCall && hasAssert;
        updatedCriteria[2].passed = vitestPassed;
        allRegexPassed = noMockTest && hasCall && hasAssert && vitestPassed;
        break;
      }

      // LABO 5
      case 'ex-5-1': {
        const hasMock = /mockStorage\s*=\s*\{\s*sauvegarder\s*:\s*vi\.fn\s*\(/.test(cleanCode);
        const hasCalc = /expect\s*\(\s*totalTTC\s*\)\.toBe\s*\(\s*121\s*\)/.test(cleanCode) || /expect\s*\(\s*service\.facturer\s*\(\s*100\s*\)\s*\)\.toBe\s*\(\s*121\s*\)/.test(cleanCode);
        updatedCriteria[0].passed = hasMock;
        updatedCriteria[1].passed = hasCalc;
        updatedCriteria[2].passed = vitestPassed;
        allRegexPassed = hasMock && hasCalc && vitestPassed;
        break;
      }
      case 'ex-5-2': {
        const hasWith = /expect\s*\(\s*mockStorage\.sauvegarder\s*\)\.toHaveBeenCalledWith\s*\(\s*\{\s*total\s*:\s*121\s*\}\s*\)/.test(cleanCode);
        updatedCriteria[0].passed = hasWith;
        updatedCriteria[1].passed = vitestPassed;
        allRegexPassed = hasWith && vitestPassed;
        break;
      }
      case 'ex-5-3': {
        const hasThrow = /expect\s*\(\s*\(\s*\)\s*=>\s*service\.facturer\s*\(\s*-50\s*\)\s*\)\.toThrow/.test(cleanCode);
        const hasNotCalled = /expect\s*\(\s*mockStorage\.sauvegarder\s*\)\.not\.toHaveBeenCalled\s*\(/.test(cleanCode);
        updatedCriteria[0].passed = hasThrow;
        updatedCriteria[1].passed = hasNotCalled;
        updatedCriteria[2].passed = vitestPassed;
        allRegexPassed = hasThrow && hasNotCalled && vitestPassed;
        break;
      }
      case 'ex-5-4': {
        const noAsAny = !/\bas\s+any\b/.test(cleanCode) && !/\(service\s+as\s+any\)/.test(cleanCode);
        const hasPublicCall = /service\.facturer\s*\(\s*200\s*\)/.test(cleanCode) && /toBe\s*\(\s*242\s*\)/.test(cleanCode);
        updatedCriteria[0].passed = noAsAny;
        updatedCriteria[1].passed = hasPublicCall;
        updatedCriteria[2].passed = vitestPassed;
        allRegexPassed = noAsAny && hasPublicCall && vitestPassed;
        break;
      }
    }

    const finalSuccess = allRegexPassed;

    this.exercises.update(list =>
      list.map(e => {
        if (e.id === exerciseId) {
          return {
            ...e,
            currentCode: rawCode,
            isCompleted: finalSuccess,
            criteria: updatedCriteria
          };
        }
        return e;
      })
    );

    this.persistCodes();
    this.persistCompleted();

    return {
      success: finalSuccess,
      report,
      error: report.syntaxError,
      criteria: updatedCriteria
    };
  }

  private persistCodes(): void {
    if (typeof localStorage === 'undefined') return;
    try {
      const map: Record<string, string> = {};
      for (const e of this.exercises()) {
        map[e.id] = e.currentCode;
      }
      localStorage.setItem(`${this.STORAGE_KEY}_codes`, JSON.stringify(map));
    } catch {}
  }

  private persistCompleted(): void {
    if (typeof localStorage === 'undefined') return;
    try {
      const map: Record<string, boolean> = {};
      for (const e of this.exercises()) {
        map[e.id] = e.isCompleted;
      }
      localStorage.setItem(`${this.STORAGE_KEY}_completed`, JSON.stringify(map));
    } catch {}
  }
}
