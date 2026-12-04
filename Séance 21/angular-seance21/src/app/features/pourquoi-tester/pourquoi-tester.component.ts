import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LabRunnerComponent } from '../../shared/components/lab-runner/lab-runner.component';

@Component({
  selector: 'app-pourquoi-tester',
  standalone: true,
  imports: [CommonModule, LabRunnerComponent],
  template: `
    <div class="module-container">
      <header class="module-header">
        <span class="module-tag">Chapitre 1 &middot; Bloc F</span>
        <h2>Pourquoi Tester ? Philosophie, Pyramide &amp; Coût d'un Bug</h2>
        <p class="module-desc">
          Comprendre pourquoi l'industrie logicielle investit massivement dans les tests unitaires automatisés :
          le coût exponentiel d'un bug (Barry Boehm), l'analogie du banc d'essai automobile et la pyramide des tests.
        </p>
      </header>

      <!-- Navigation sous-onglets Théorie / Labo -->
      <div class="module-tabs-nav">
        <button class="tab-pill" [class.active]="activeSubTab() === 'theory'" (click)="activeSubTab.set('theory')">
          📘 Théorie &amp; Simulateurs Interactifs
        </button>
        <button class="tab-pill" [class.active]="activeSubTab() === 'lab'" (click)="activeSubTab.set('lab')">
          💻 Labo Pratique 1 (Anatomie &amp; AAA)
        </button>
      </div>

      @if (activeSubTab() === 'theory') {
        <!-- 1. Comparateur Interactif : Cycle Manuel vs Cercle Vertueux -->
        <section class="card-panel comp-section">
          <div class="section-badge">Comparateur Chronométré</div>
          <h3 class="section-title">Cycle Manuel vs Cercle Vertueux Vitest</h3>
          <p class="section-sub">
            Comparez le temps perdu lors d'une vérification manuelle répétée face à l'immédiateté d'une suite Vitest en mode watch.
          </p>

          <div class="comp-grid">
            <!-- Cycle Manuel -->
            <div class="comp-card manual-card">
              <div class="card-top">
                <span class="badge badge-red">❌ Test Manuel Humain</span>
                <span class="duration-tag">~ 3 minutes par essai</span>
              </div>
              <ul class="steps-list">
                <li [class.active-step]="manualStep() >= 1">1. Modifier le code dans l'éditeur (10s)</li>
                <li [class.active-step]="manualStep() >= 2">2. Attendre la recompilation Angular (15s)</li>
                <li [class.active-step]="manualStep() >= 3">3. Basculer sur le navigateur &amp; F5 (5s)</li>
                <li [class.active-step]="manualStep() >= 4">4. Re-saisir identifiants de connexion (20s)</li>
                <li [class.active-step]="manualStep() >= 5">5. Naviguer dans 4 menus et remplir le formulaire (60s)</li>
                <li [class.active-step]="manualStep() >= 6">6. Constater un bug... et TOUT RECOMMENCER ! 😫</li>
              </ul>
              <div class="card-footer">
                <span class="fatigue-stat">Fatigue mentale élevée &middot; Non reproductible</span>
              </div>
            </div>

            <!-- Cercle Vertueux Vitest -->
            <div class="comp-card vitest-card">
              <div class="card-top">
                <span class="badge badge-success">⚡ Cercle Vertueux Vitest</span>
                <span class="duration-tag">~ 120 millisecondes !</span>
              </div>
              <ul class="steps-list">
                <li class="active-step">1. Écrire le code métier ou le refactor</li>
                <li class="active-step">2. Sauvegarder avec <kbd>Ctrl+S</kbd></li>
                <li class="active-step">3. <strong>Vitest watch rejoue 80 tests en 120 ms</strong> en RAM</li>
                <li class="active-step">4. Console verte : le contrat métier est prouvé !</li>
              </ul>
              <div class="card-footer">
                <span class="speedup-badge">🚀 1500x plus rapide &middot; 100% automatisé</span>
              </div>
            </div>
          </div>

          <div class="sim-actions">
            <button class="btn-primary" (click)="runSimulation()">
              ▶ Lancer la simulation interactive du comparateur
            </button>
          </div>
        </section>

        <!-- 2. Analogie du Banc d'Essai Automobile -->
        <section class="card-panel analogy-section">
          <div class="section-badge">Analogie Ingénierie</div>
          <h3 class="section-title">L'Analogie du Banc d'Essai Automobile</h3>
          <p class="section-sub">
            Pourquoi monter toute une voiture pour vérifier si l'alternateur produit du 14V ?
          </p>

          <div class="analogy-grid">
            <div class="analogy-card" [class.highlight]="selectedAnalogy() === 'car'" (click)="selectedAnalogy.set('car')">
              <div class="card-icon">🚗</div>
              <h4>L'Approche « Tout-ou-Rien » (Sans isolation)</h4>
              <p>
                Monter l'alternateur dans le bloc moteur, brancher la batterie, installer le châssis, remplir le réservoir et rouler à 120 km/h sur l'autoroute.
              </p>
              <div class="consequence-box bad">
                Si la voiture s'arrête : est-ce l'alternateur ? la bougie ? la pompe à essence ? Impossible à diagnostiquer sans tout démonter !
              </div>
            </div>

            <div class="analogy-card" [class.highlight]="selectedAnalogy() === 'bench'" (click)="selectedAnalogy.set('bench')">
              <div class="card-icon">🔬</div>
              <h4>L'Approche « Banc d'Essai » (Test Unitaire)</h4>
              <p>
                Poser l'alternateur <strong>seul sur un établi</strong>. Un petit moteur électrique simulé (<strong>Mock</strong>) le fait tourner. Un voltmètre (<strong>Assert / expect</strong>) mesure instantanément 14.2V.
              </p>
              <div class="consequence-box good">
                Résultat en <strong>2 secondes</strong> : le composant fonctionne à 100% de manière autonome. Diagnostic chirurgical et indiscutable.
              </div>
            </div>
          </div>
        </section>

        <!-- 3. La Pyramide des Tests Interactive -->
        <section class="card-panel pyramid-section">
          <div class="section-badge">Architecture de Test</div>
          <h3 class="section-title">La Pyramide des Tests (Martin Fowler)</h3>
          <p class="section-sub">
            Cliquez sur chaque strate pour découvrir sa vitesse, son coût et sa responsabilité en entreprise.
          </p>

          <div class="pyramid-interactive-layout">
            <div class="pyramid-graphic">
              <!-- Strate E2E -->
              <div 
                class="pyramid-level level-e2e" 
                [class.active]="selectedLevel() === 'e2e'"
                (click)="selectedLevel.set('e2e')"
              >
                <div class="lvl-title">10% &middot; Tests E2E (End-to-End)</div>
                <div class="lvl-meta">Lents (5s à 60s) &middot; Fragiles (Navigateur réel)</div>
              </div>

              <!-- Strate Intégration -->
              <div 
                class="pyramid-level level-int" 
                [class.active]="selectedLevel() === 'int'"
                (click)="selectedLevel.set('int')"
              >
                <div class="lvl-title">20% &middot; Tests d'Intégration</div>
                <div class="lvl-meta">Moyens (50ms - 500ms) &middot; Dexie / HTTP / DOM</div>
              </div>

              <!-- Strate Unitaire -->
              <div 
                class="pyramid-level level-unit" 
                [class.active]="selectedLevel() === 'unit'"
                (click)="selectedLevel.set('unit')"
              >
                <div class="lvl-title">70% &middot; Tests Unitaires en Isolation (Vitest)</div>
                <div class="lvl-meta">Ultra-rapides (&lt; 5ms) &middot; 100% RAM &middot; Filet de Sécurité</div>
              </div>
            </div>

            <!-- Panneau détail de la strate sélectionnée -->
            <div class="pyramid-details card-panel">
              @switch (selectedLevel()) {
                @case ('unit') {
                  <span class="badge badge-success">Strate Fondamentale (70%)</span>
                  <h4>Tests Unitaires en Isolation</h4>
                  <p class="p-desc">
                    Ils éprouvent <strong>une seule classe ou un seul service</strong> à la fois.
                    Toutes les dépendances (base Dexie, réseau, APIs) sont remplacées par des doublures (<code>vi.fn()</code>).
                  </p>
                  <div class="stats-row">
                    <div class="stat-item"><span class="k">Vitesse :</span> <span class="v">&lt; 5 ms</span></div>
                    <div class="stat-item"><span class="k">Coût :</span> <span class="v">Quasi nul</span></div>
                    <div class="stat-item"><span class="k">Stabilité :</span> <span class="v">100% Déterministe</span></div>
                  </div>
                }
                @case ('int') {
                  <span class="badge badge-warning">Strate Intermédiaire (20%)</span>
                  <h4>Tests d'Intégration</h4>
                  <p class="p-desc">
                    Ils vérifient la <strong>collaboration réelle</strong> entre deux modules (par exemple : un Repository branché sur une vraie base IndexedDB / Dexie).
                  </p>
                  <div class="stats-row">
                    <div class="stat-item"><span class="k">Vitesse :</span> <span class="v">50ms - 500ms</span></div>
                    <div class="stat-item"><span class="k">Coût :</span> <span class="v">Moyen</span></div>
                    <div class="stat-item"><span class="k">Usage :</span> <span class="v">Vérifier les requêtes réelles</span></div>
                  </div>
                }
                @case ('e2e') {
                  <span class="badge badge-red">Strate Sommitale (10%)</span>
                  <h4>Tests de Bout-en-Bout (E2E)</h4>
                  <p class="p-desc">
                    Ils simulent un utilisateur humain cliquant dans Google Chrome via Playwright ou Cypress.
                    Indispensables mais très lents et sensibles aux changements de sélecteurs CSS.
                  </p>
                  <div class="stats-row">
                    <div class="stat-item"><span class="k">Vitesse :</span> <span class="v">5s à 60s par scénario</span></div>
                    <div class="stat-item"><span class="k">Coût :</span> <span class="v">Élevé en maintenance</span></div>
                    <div class="stat-item"><span class="k">Attention :</span> <span class="v">Éviter le « cornet de glace inversé »</span></div>
                  </div>
                }
              }
            </div>
          </div>
        </section>

        <!-- 4. Simulateur du Coût Exponentiel d'un Bug (Barry Boehm) -->
        <section class="card-panel boehm-section">
          <div class="section-badge">Règle de Barry Boehm</div>
          <h3 class="section-title">Simulateur du Coût Exponentiel d'un Bug</h3>
          <p class="section-sub">
            Déplacez le curseur pour observer comment le coût financier et humain d'une anomalie explose selon le moment où elle est découverte.
          </p>

          <div class="slider-box">
            <div class="slider-labels">
              <span [class.active-lbl]="boehmStage() === 1">1. Codage (Vitest)</span>
              <span [class.active-lbl]="boehmStage() === 2">2. CI (Build PR)</span>
              <span [class.active-lbl]="boehmStage() === 3">3. Recette (QA)</span>
              <span [class.active-lbl]="boehmStage() === 4">4. Production (Clients)</span>
            </div>
            <input 
              type="range" 
              min="1" 
              max="4" 
              step="1" 
              [value]="boehmStage()" 
              (input)="onBoehmChange($event)"
              class="boehm-slider"
            >
          </div>

          <!-- Affichage du coût calculé -->
          <div class="boehm-impact-grid">
            <div class="impact-metric-box">
              <div class="metric-lbl">Multiplicateur de Coût :</div>
              <div class="metric-val" [class.red-val]="boehmStage() >= 3">{{ currentBoehm().multiplier }}x</div>
            </div>

            <div class="impact-metric-box">
              <div class="metric-lbl">Délai moyen de détection :</div>
              <div class="metric-val">{{ currentBoehm().delay }}</div>
            </div>

            <div class="impact-metric-box">
              <div class="metric-lbl">Impact Financier estimé :</div>
              <div class="metric-val" [class.red-val]="boehmStage() === 4">{{ currentBoehm().cost }}</div>
            </div>
          </div>

          <div class="boehm-scenario-card">
            <div class="scen-title">Scénario au stade : <strong>{{ currentBoehm().name }}</strong></div>
            <p class="scen-desc">{{ currentBoehm().description }}</p>
            <div class="scen-action">
              <span class="label">Rôle du Filet de Sécurité :</span>
              <span>{{ currentBoehm().safetyNet }}</span>
            </div>
          </div>
        </section>
      } @else {
        <!-- Vue Labo Pratique 1 -->
        <app-lab-runner [labFilter]="1"></app-lab-runner>
      }
    </div>
  `,
  styles: [`
    .section-badge {
      font-size: 0.72rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: var(--ts-blue-light);
      margin-bottom: 4px;
    }

    .section-title {
      font-size: 1.2rem;
      font-weight: 700;
      color: var(--text-main);
      margin-bottom: 4px;
    }

    .section-sub {
      font-size: 0.86rem;
      color: var(--text-muted);
      margin-bottom: 16px;
    }

    .comp-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;
      margin-bottom: 16px;
    }

    .comp-card {
      border-radius: 8px;
      padding: 16px;
      background: var(--bg-subtle);
      border: 1px solid var(--border-color);
      display: flex;
      flex-direction: column;
      gap: 12px;

      .card-top {
        display: flex;
        align-items: center;
        justify-content: space-between;

        .duration-tag {
          font-size: 0.76rem;
          font-weight: 700;
          color: var(--text-muted);
          font-family: var(--font-mono);
        }
      }

      .steps-list {
        list-style: none;
        display: flex;
        flex-direction: column;
        gap: 8px;
        font-size: 0.82rem;

        li {
          padding: 6px 10px;
          border-radius: 4px;
          background: rgba(0, 0, 0, 0.15);
          color: var(--text-dim);
          transition: all 0.2s;

          &.active-step {
            background: rgba(49, 120, 198, 0.15);
            color: var(--text-main);
            border-left: 3px solid var(--ts-blue);
          }
        }
      }

      &.vitest-card {
        border-color: rgba(16, 185, 129, 0.4);
        background: rgba(16, 185, 129, 0.05);

        .steps-list li.active-step {
          border-left-color: #10b981;
          background: rgba(16, 185, 129, 0.15);
        }
      }

      .card-footer {
        font-size: 0.75rem;
        font-weight: 600;
        color: var(--text-muted);
        margin-top: auto;
      }
    }

    .sim-actions {
      display: flex;
      justify-content: center;
    }

    .analogy-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;

      .analogy-card {
        padding: 16px;
        border-radius: 8px;
        background: var(--bg-subtle);
        border: 2px solid var(--border-color);
        cursor: pointer;
        transition: all 0.2s;
        display: flex;
        flex-direction: column;
        gap: 8px;

        &:hover, &.highlight {
          border-color: var(--ts-blue);
          transform: translateY(-2px);
        }

        .card-icon {
          font-size: 1.8rem;
        }

        h4 {
          font-size: 0.95rem;
          font-weight: 700;
          color: var(--text-main);
        }

        p {
          font-size: 0.82rem;
          line-height: 1.45;
          color: var(--text-muted);
        }

        .consequence-box {
          margin-top: auto;
          padding: 10px;
          border-radius: 6px;
          font-size: 0.78rem;
          line-height: 1.4;

          &.bad {
            background: rgba(221, 0, 49, 0.12);
            color: #fca5a5;
            border: 1px solid rgba(221, 0, 49, 0.3);
          }

          &.good {
            background: rgba(16, 185, 129, 0.12);
            color: #6ee7b7;
            border: 1px solid rgba(16, 185, 129, 0.3);
          }
        }
      }
    }

    .pyramid-interactive-layout {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 20px;
      align-items: center;

      .pyramid-graphic {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 8px;

        .pyramid-level {
          border-radius: 8px;
          padding: 12px 16px;
          text-align: center;
          cursor: pointer;
          transition: all 0.2s;
          border: 2px solid transparent;

          .lvl-title {
            font-weight: 700;
            font-size: 0.85rem;
          }

          .lvl-meta {
            font-size: 0.72rem;
            opacity: 0.85;
            margin-top: 2px;
          }

          &:hover {
            transform: scale(1.02);
          }

          &.level-e2e {
            width: 55%;
            background: rgba(221, 0, 49, 0.2);
            color: #fca5a5;
            border-color: rgba(221, 0, 49, 0.4);

            &.active {
              border-color: #ef4444;
              box-shadow: 0 0 14px rgba(239, 68, 68, 0.4);
            }
          }

          &.level-int {
            width: 78%;
            background: rgba(245, 158, 11, 0.2);
            color: #fcd34d;
            border-color: rgba(245, 158, 11, 0.4);

            &.active {
              border-color: #f59e0b;
              box-shadow: 0 0 14px rgba(245, 158, 11, 0.4);
            }
          }

          &.level-unit {
            width: 100%;
            background: rgba(16, 185, 129, 0.2);
            color: #6ee7b7;
            border-color: rgba(16, 185, 129, 0.4);

            &.active {
              border-color: #10b981;
              box-shadow: 0 0 14px rgba(16, 185, 129, 0.4);
            }
          }
        }
      }

      .pyramid-details {
        display: flex;
        flex-direction: column;
        gap: 10px;

        h4 {
          font-size: 1.1rem;
          font-weight: 700;
          color: var(--text-main);
        }

        .p-desc {
          font-size: 0.84rem;
          line-height: 1.5;
          color: var(--text-muted);
        }

        .stats-row {
          display: flex;
          flex-direction: column;
          gap: 6px;
          font-size: 0.8rem;
          border-top: 1px solid var(--border-color);
          padding-top: 10px;

          .k { color: var(--text-dim); }
          .v { color: var(--text-main); font-weight: 600; margin-left: 6px; }
        }
      }
    }

    .boehm-section {
      .slider-box {
        margin: 16px 0;
        display: flex;
        flex-direction: column;
        gap: 8px;

        .slider-labels {
          display: flex;
          justify-content: space-between;
          font-size: 0.78rem;
          font-weight: 600;
          color: var(--text-dim);

          .active-lbl {
            color: var(--ts-blue-light);
            font-weight: 700;
          }
        }

        .boehm-slider {
          width: 100%;
          cursor: pointer;
        }
      }

      .boehm-impact-grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 14px;
        margin-bottom: 16px;

        .impact-metric-box {
          background: var(--bg-subtle);
          border: 1px solid var(--border-color);
          border-radius: 8px;
          padding: 12px;
          text-align: center;

          .metric-lbl {
            font-size: 0.75rem;
            color: var(--text-muted);
            margin-bottom: 4px;
          }

          .metric-val {
            font-size: 1.3rem;
            font-weight: 800;
            color: var(--ts-blue-light);
            font-family: var(--font-mono);

            &.red-val {
              color: #f87171;
            }
          }
        }
      }

      .boehm-scenario-card {
        background: var(--bg-subtle);
        border: 1px solid var(--border-color);
        border-radius: 8px;
        padding: 14px;
        display: flex;
        flex-direction: column;
        gap: 6px;

        .scen-title {
          font-size: 0.88rem;
          color: var(--text-main);
        }

        .scen-desc {
          font-size: 0.82rem;
          line-height: 1.45;
          color: var(--text-muted);
        }

        .scen-action {
          font-size: 0.8rem;
          color: #34d399;
          font-weight: 600;
          margin-top: 4px;

          .label {
            color: var(--text-dim);
            margin-right: 6px;
          }
        }
      }
    }
  `]
})
export class PourquoiTesterComponent {
  readonly activeSubTab = signal<'theory' | 'lab'>('theory');
  readonly manualStep = signal<number>(1);
  readonly selectedAnalogy = signal<'car' | 'bench'>('bench');
  readonly selectedLevel = signal<'unit' | 'int' | 'e2e'>('unit');
  readonly boehmStage = signal<number>(1);

  readonly stagesData = [
    {
      id: 1,
      name: 'Codage en direct (Vitest watch)',
      multiplier: 1,
      delay: '30 secondes',
      cost: '5 € (Temps développeur)',
      description: 'L\'erreur est détectée dans l\'éditeur quelques millisecondes après Ctrl+S. Corrigée immédiatement.',
      safetyNet: 'Le filet de sécurité intercepte le bug avant tout commit dans Git.'
    },
    {
      id: 2,
      name: 'Intégration Continue (Pull Request)',
      multiplier: 5,
      delay: '15 minutes',
      cost: '50 € (Pipeline CI + Reviewer)',
      description: 'Le développeur a commité sans tester en local. Le robot CI bloque le merge sur main.',
      safetyNet: 'Empêche la pollution de la branche principale.'
    },
    {
      id: 3,
      name: 'Recette Métier (Testeurs QA)',
      multiplier: 20,
      delay: '0.5 à 2 jours',
      cost: '500 € (Tickets Jira + Allers-retours)',
      description: 'Découvert en environnement de staging. Nécessite ticket d\'anomalie, reproduction et nouveau déploiement.',
      safetyNet: 'Dernier rempart avant livraison aux utilisateurs.'
    },
    {
      id: 4,
      name: 'Production (Clients réels)',
      multiplier: 100,
      delay: 'Plusieurs semaines / Crise',
      cost: '10 000 €+ (Astreinte, Réputation)',
      description: 'Le bug corrompt les données des clients. Hotline saturée, rollback nocturne en urgence et perte de confiance.',
      safetyNet: 'Absence fatale de tests unitaires.'
    }
  ];

  readonly currentBoehm = () => this.stagesData[this.boehmStage() - 1];

  runSimulation(): void {
    this.manualStep.set(1);
    const interval = setInterval(() => {
      this.manualStep.update(s => {
        if (s >= 6) {
          clearInterval(interval);
          return 6;
        }
        return s + 1;
      });
    }, 500);
  }

  onBoehmChange(event: Event): void {
    const val = Number((event.target as HTMLInputElement).value);
    this.boehmStage.set(val);
  }
}
