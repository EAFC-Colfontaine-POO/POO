import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LabRunnerComponent } from '../../shared/components/lab-runner/lab-runner.component';

@Component({
  selector: 'app-anti-patterns',
  standalone: true,
  imports: [CommonModule, LabRunnerComponent],
  template: `
    <div class="module-container">
      <header class="module-header">
        <span class="module-tag">Chapitre 7 &middot; Bloc F</span>
        <h2>Les 5 Anti-Patterns du Test Unitaire</h2>
        <p class="module-desc">
          Reconnaître les erreurs classiques des premières semaines de tests unitaires... et apprendre à les corriger
          avant qu'elles ne deviennent de mauvaises habitudes dans vos projets d'entreprise.
        </p>
      </header>

      <div class="module-tabs-nav">
        <button class="tab-pill" [class.active]="activeSubTab() === 'theory'" (click)="activeSubTab.set('theory')">
          📘 Galerie « Diagnostic &amp; Réparation »
        </button>
        <button class="tab-pill" [class.active]="activeSubTab() === 'lab'" (click)="activeSubTab.set('lab')">
          💻 Labo Pratique 5 (Anti-Patterns &amp; DIP)
        </button>
      </div>

      @if (activeSubTab() === 'theory') {
        <!-- Galerie interactive des 5 anti-patterns -->
        <div class="patterns-selector card-panel">
          <div class="selector-pills">
            @for (p of patterns; track p.id) {
              <button 
                class="pattern-pill" 
                [class.active]="selectedId() === p.id"
                (click)="selectedId.set(p.id)"
              >
                <span class="p-num">#{{ p.id }}</span>
                <span class="p-name">{{ p.name }}</span>
              </button>
            }
          </div>
        </div>

        <!-- Fiche Diagnostic & Réparation -->
        <section class="card-panel detail-section">
          <div class="pattern-header">
            <div class="pattern-title-row">
              <span class="badge badge-red">Anti-Pattern #{{ currentPattern().id }}</span>
              <h3>{{ currentPattern().name }}</h3>
            </div>
            <p class="pattern-hook">{{ currentPattern().hook }}</p>
          </div>

          <!-- Grille Avant / Après -->
          <div class="diff-grid">
            <!-- Code défectueux -->
            <div class="diff-card bad-card">
              <div class="diff-bar">
                <span class="badge badge-red">❌ Code Défectueux (Le Piège)</span>
              </div>
              <pre class="code-box"><code>{{ currentPattern().badCode }}</code></pre>

              <div class="trap-box">
                <div class="trap-label">⚠️ Pourquoi c'est un piège mortel :</div>
                <p>{{ currentPattern().whyTrap }}</p>
              </div>
            </div>

            <!-- Code propre -->
            <div class="diff-card good-card">
              <div class="diff-bar">
                <span class="badge badge-success">✅ La Bonne Pratique POO</span>
              </div>
              <pre class="code-box"><code>{{ currentPattern().goodCode }}</code></pre>

              <div class="fix-box">
                <div class="fix-label">💡 La Réparation recommandée :</div>
                <p>{{ currentPattern().fix }}</p>
              </div>
            </div>
          </div>

          <!-- Règle de relecture -->
          <div class="golden-rule card-panel">
            <span class="icon">🔍</span>
            <div class="content">
              <strong>Réflexe de Relecture en POO :</strong>
              <span>{{ currentPattern().goldenRule }}</span>
            </div>
          </div>
        </section>
      } @else {
        <app-lab-runner [labFilter]="5"></app-lab-runner>
      }
    </div>
  `,
  styles: [`
    .patterns-selector {
      padding: 10px 14px;

      .selector-pills {
        display: flex;
        gap: 8px;
        overflow-x: auto;

        .pattern-pill {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 8px 14px;
          border-radius: 6px;
          background: var(--bg-subtle);
          border: 1px solid var(--border-color);
          color: var(--text-muted);
          font-size: 0.82rem;
          font-weight: 600;
          white-space: nowrap;

          &:hover {
            color: var(--text-main);
            background: var(--bg-card-hover);
          }

          &.active {
            border-color: #f87171;
            background: rgba(221, 0, 49, 0.12);
            color: #fca5a5;

            .p-num {
              color: #f87171;
            }
          }

          .p-num {
            font-family: var(--font-mono);
            font-size: 0.78rem;
            color: var(--text-dim);
          }
        }
      }
    }

    .detail-section {
      display: flex;
      flex-direction: column;
      gap: 16px;

      .pattern-header {
        display: flex;
        flex-direction: column;
        gap: 6px;

        .pattern-title-row {
          display: flex;
          align-items: center;
          gap: 10px;

          h3 {
            font-size: 1.25rem;
            font-weight: 800;
            color: var(--text-main);
          }
        }

        .pattern-hook {
          font-size: 0.88rem;
          color: var(--text-muted);
        }
      }

      .diff-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 16px;

        .diff-card {
          padding: 16px;
          border-radius: 8px;
          background: var(--bg-subtle);
          border: 1px solid var(--border-color);
          display: flex;
          flex-direction: column;
          gap: 10px;

          &.bad-card { border-color: rgba(221, 0, 49, 0.35); }
          &.good-card { border-color: rgba(16, 185, 129, 0.35); }

          .trap-box, .fix-box {
            padding: 10px 12px;
            border-radius: 6px;
            font-size: 0.8rem;
            line-height: 1.45;
            margin-top: auto;

            .trap-label { font-weight: 700; color: #f87171; margin-bottom: 4px; }
            .fix-label { font-weight: 700; color: #34d399; margin-bottom: 4px; }
          }

          .trap-box {
            background: rgba(221, 0, 49, 0.1);
            color: #fca5a5;
          }

          .fix-box {
            background: rgba(16, 185, 129, 0.1);
            color: #6ee7b7;
          }
        }
      }

      .golden-rule {
        display: flex;
        align-items: center;
        gap: 12px;
        background: rgba(245, 158, 11, 0.1);
        border: 1px solid rgba(245, 158, 11, 0.3);
        padding: 12px 16px;
        border-radius: 8px;
        font-size: 0.84rem;

        .icon { font-size: 1.3rem; }
        .content {
          color: var(--text-main);
          strong { color: #fbbf24; margin-right: 6px; }
        }
      }
    }
  `]
})
export class AntiPatternsComponent {
  readonly activeSubTab = signal<'theory' | 'lab'>('theory');
  readonly selectedId = signal<number>(1);

  readonly patterns = [
    {
      id: 1,
      name: 'Le Test Fourre-Tout',
      hook: 'Tester 5 opérations différentes dans un seul et même bloc it().',
      whyTrap: 'Quand le test casse, le message d\'erreur indique seulement que la ligne 42 a échoué. Impossible de savoir quelle règle métier est défaillante.',
      fix: '1 it() = 1 comportement métier avec un ACT unique. Le titre du test se lit comme un contrat.',
      goldenRule: 'Si vous avez deux méthodes appelées consécutivement dans votre test, scindez-les en deux it() distincts.',
      badCode: `it('devrait gérer le compte bancaire', () => {
  compte.deposer(50);
  expect(compte.solde).toBe(150);

  compte.retirer(30);
  expect(compte.solde).toBe(120);

  compte.retirer(500); // 💥 Plante au milieu !
  expect(compte.solde).toBe(120);
});`,
      goodCode: `it('devrait créditer le solde lors d un dépôt', () => {
  compte.deposer(50);
  expect(compte.solde).toBe(150);
});

it('devrait débiter le solde lors d un retrait', () => {
  compte.retirer(30);
  expect(compte.solde).toBe(70);
});`
    },
    {
      id: 2,
      name: 'L\'État Partagé',
      hook: 'Réutiliser une même instance mutée sans passer par beforeEach().',
      whyTrap: 'Échecs en cascade : le test 4 plante uniquement parce que le test 2 a muté le solde à 150. L\'ordre d\'exécution devient une loterie aléatoire.',
      fix: 'Toujours instancier un objet flambant neuf à l\'intérieur de beforeEach(() => { ... }).',
      goldenRule: 'Vos tests doivent pouvoir s\'exécuter dans n\'importe quel ordre, ou de manière isolée, avec le même résultat.',
      badCode: `describe('CompteBancaire', () => {
  // ❌ Une seule instance partagée par toute la suite :
  const compte = new CompteBancaire('BE76', 100);

  it('test 1', () => { compte.deposer(50); });
  it('test 2', () => {
    // 💥 Le solde vaut 150 au lieu de 100 !
    expect(compte.solde).toBe(100);
  });
});`,
      goodCode: `describe('CompteBancaire', () => {
  let compte: CompteBancaire;

  // ✅ Remise à neuf automatique avant chaque it :
  beforeEach(() => {
    compte = new CompteBancaire('BE76', 100);
  });

  it('test 1', () => { ... });
  it('test 2', () => { ... });
});`
    },
    {
      id: 3,
      name: 'Tester le Mock',
      hook: 'Asserter la valeur renvoyée par le mock au lieu du service sous test.',
      whyTrap: 'Le test passe au vert à 100%... mais ne teste pas la moindre ligne de votre logique métier ! Le mock est un moyen d\'isolation, pas la cible.',
      fix: 'On teste le sujet (le service). Le mock sert uniquement à lui fournir des données pour qu\'il travaille en RAM.',
      goldenRule: 'Ne faites jamais d\'assertion expect(await mock.method()).toEqual(...). Testez l\'état du service ou son résultat.',
      badCode: `it('devrait charger les livres', async () => {
  mockRepo.getAll.mockResolvedValue(fauxLivres);

  // ❌ Piège : Ce test valide seulement que vi.fn() fonctionne !
  expect(await mockRepo.getAll()).toEqual(fauxLivres);
});`,
      goodCode: `it('devrait charger les livres', async () => {
  mockRepo.getAll.mockResolvedValue(fauxLivres);

  // ✅ On teste le COMPORTEMENT du service sous test :
  await service.recharger();
  expect(service.livres()).toEqual(fauxLivres);
});`
    },
    {
      id: 4,
      name: 'Le try/catch Manuel',
      hook: 'Attraper l\'erreur à la main dans un try/catch pour faire expect(true).toBe(true).',
      whyTrap: 'Si le code bugue et que l\'exception NE SE LÈVE JAMAIS, le catch n\'est pas exécuté, et le test passe quand même au vert !',
      fix: 'Utiliser expect(() => ...).toThrow() ou await expect(...).rejects.toThrow(). Vitest garantit que l\'erreur s\'est bien produite.',
      goldenRule: 'Dans un test unitaire, tout try/catch manuel sans fail() explicite est suspect.',
      badCode: `it('devrait refuser le montant négatif', () => {
  try {
    service.facturer(-50);
    // ❌ Si facturer ne lève rien, ce test reste vert !
    expect(true).toBe(true);
  } catch {
    expect(true).toBe(true);
  }
});`,
      goodCode: `it('devrait refuser le montant négatif', () => {
  // ✅ Vitest échouera immédiatement si aucune exception n'est levée :
  expect(() => service.facturer(-50))
    .toThrow(MontantInvalideError);
});`
    },
    {
      id: 5,
      name: 'Sonder les Tripes',
      hook: 'Accéder aux champs privés ou cast (service as any).storage pour espionner l\'interne.',
      whyTrap: 'Le test est soudé aux détails techniques internes. Le jour où vous renommez une variable privée ou changez l\'algorithme, 20 tests cassent sans qu\'aucun bug n\'existe.',
      fix: 'Tester exclusivement le contrat public (méthodes publiques et getters).',
      goldenRule: 'Respectez l\'encapsulation (Séance 5) : un testeur externe ne doit voir que ce qu\'un utilisateur de la classe voit.',
      badCode: `it('devrait initialiser le stockage', () => {
  // ❌ Violation totale de l'encapsulation POO :
  expect((service as any).storage).toBeDefined();
  expect((service as any)._soldeCache).toBe(0);
});`,
      goodCode: `it('devrait exposer le solde initialisé', () => {
  // ✅ Vérification stricte via l'API publique :
  expect(service.solde).toBe(0);
});`
    }
  ];

  readonly currentPattern = () => this.patterns[this.selectedId() - 1];
}
