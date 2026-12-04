import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LabRunnerComponent } from '../../shared/components/lab-runner/lab-runner.component';

@Component({
  selector: 'app-testabilite-poo',
  standalone: true,
  imports: [CommonModule, LabRunnerComponent],
  template: `
    <div class="module-container">
      <header class="module-header">
        <span class="module-tag">Chapitre 2 &middot; Bloc F</span>
        <h2>La Testabilité POO : Les 4 Péchés Capitaux &amp; Refactoring DIP</h2>
        <p class="module-desc">
          Un code difficile à tester est le symptôme direct d'un couplage fort et d'une violation des principes SOLID.
          Découvrez les 4 péchés capitaux et comment l'inversion des dépendances (DIP) rend n'importe quelle classe testable en isolation.
        </p>
      </header>

      <div class="module-tabs-nav">
        <button class="tab-pill" [class.active]="activeSubTab() === 'theory'" (click)="activeSubTab.set('theory')">
          📘 Théorie &amp; Comparateur Split-Screen
        </button>
        <button class="tab-pill" [class.active]="activeSubTab() === 'lab'" (click)="activeSubTab.set('lab')">
          💻 Labo Pratique 5 (Testabilité POO &amp; DIP)
        </button>
      </div>

      @if (activeSubTab() === 'theory') {
        <!-- 1. Les 4 Péchés Capitaux du Code Intestable -->
        <section class="card-panel sins-section">
          <div class="section-badge">Diagnostic Architectural</div>
          <h3 class="section-title">Les 4 Péchés Capitaux du Code Intestable</h3>
          <p class="section-sub">
            Cliquez sur un péché capital pour afficher son symptôme dans le code et sa conséquence directe sur vos tests.
          </p>

          <div class="sins-grid">
            @for (sin of sinsList; track sin.id) {
              <div 
                class="sin-card" 
                [class.selected]="selectedSin() === sin.id"
                (click)="selectedSin.set(sin.id)"
              >
                <div class="sin-num">{{ sin.id }}</div>
                <div class="sin-header">
                  <span class="sin-badge">{{ sin.tag }}</span>
                  <h4 class="sin-title">{{ sin.title }}</h4>
                </div>
                <p class="sin-summary">{{ sin.summary }}</p>
              </div>
            }
          </div>

          <!-- Détail du péché actif -->
          <div class="sin-detail-panel card-panel">
            <div class="panel-top">
              <span class="badge badge-red">Péché n°{{ currentSin().id }} : {{ currentSin().title }}</span>
              <span class="rule-tag">Violation : {{ currentSin().rule }}</span>
            </div>
            
            <div class="code-diff-grid">
              <div class="code-col">
                <div class="col-lbl red">❌ Symptôme dans votre code :</div>
                <pre class="code-box">{{ currentSin().badCode }}</pre>
              </div>
              <div class="code-col">
                <div class="col-lbl green">✅ Correction propre en POO :</div>
                <pre class="code-box">{{ currentSin().goodCode }}</pre>
              </div>
            </div>

            <div class="sin-consequence">
              <strong>Impact en Test :</strong> {{ currentSin().impact }}
            </div>
          </div>
        </section>

        <!-- 2. Comparateur Split-Screen : FacturationService -->
        <section class="card-panel splitscreen-section">
          <div class="section-badge">Étude de Cas Interactive</div>
          <h3 class="section-title">Comparateur Split-Screen : FacturationService</h3>
          <p class="section-sub">
            Le passage par une interface (<code>IFactureStorage</code>) et l'injection par le constructeur transforment un service toxique en un composant 100% testable en RAM.
          </p>

          <div class="splitscreen-grid">
            <!-- Code Intestable -->
            <div class="code-split-card untestable">
              <div class="card-bar">
                <span class="badge badge-red">❌ Code Intestable (Couplage fort &amp; Global)</span>
              </div>
              <pre class="code-box"><code>export class FacturationService &#123;
  // 1. Dépendance concrète en dur avec new !
  private storage = new DexieFactureStorage();

  facturer(montantHT: number): number &#123;
    const totalTTC = montantHT * 1.21;

    // 2. Effet de bord direct sur localStorage global !
    localStorage.setItem('derniere_facture', Date.now().toString());

    // 3. Écriture réelle sur disque en base Dexie !
    this.storage.sauvegarder(&#123; total: totalTTC &#125;);

    return totalTTC;
  &#125;
&#125;</code></pre>
              <div class="split-verdict red">
                <strong>Verdict du testeur :</strong> Impossible de tester le calcul de la TVA sans ouvrir une vraie base Dexie, polluer le disque dur et exiger un objet <code>window.localStorage</code> dans Node.js !
              </div>
            </div>

            <!-- Code Testable -->
            <div class="code-split-card testable">
              <div class="card-bar">
                <span class="badge badge-success">✅ Code Testable (DIP &amp; Injection)</span>
              </div>
              <pre class="code-box"><code>// 1. Le contrat d'abstraction (Séance 8) :
export interface IFactureStorage &#123;
  sauvegarder(facture: &#123; total: number &#125;): void;
&#125;

export class FacturationService &#123;
  // 2. Dépendance injectée via le constructeur (DIP) :
  constructor(private storage: IFactureStorage) &#123;&#125;

  facturer(montantHT: number): number &#123;
    if (montantHT &lt; 0) throw new MontantInvalideError();
    const totalTTC = Math.round(montantHT * 1.21 * 100) / 100;

    // 3. Délégation au contrat, sans effet de bord caché :
    this.storage.sauvegarder(&#123; total: totalTTC &#125;);

    return totalTTC;
  &#125;
&#125;</code></pre>
              <div class="split-verdict green">
                <strong>Victoire POO :</strong> On peut instancier <code>new FacturationService(&#123; sauvegarder: vi.fn() &#125;)</code> en mémoire pure. Le calcul est testé en <strong>1 milliseconde</strong> sans toucher au disque !
              </div>
            </div>
          </div>
        </section>

        <!-- 3. Schéma des Piliers POO vers la Testabilité -->
        <section class="card-panel pillars-section">
          <div class="section-badge">Les 4 Piliers POO</div>
          <h3 class="section-title">Comment la POO moderne rend le test élémentaire</h3>
          <p class="section-sub">
            Chaque notion vue depuis la Séance 1 trouve sa récompense ultime dans la rédaction des tests unitaires.
          </p>

          <div class="pillars-grid">
            <div class="pillar-card">
              <div class="pillar-icon">🛡️</div>
              <h4>1. Encapsulation</h4>
              <p>
                Protection des invariants (ex : solde non négatif). On teste le <strong>contrat public</strong>, sans jamais sonder les attributs privés.
              </p>
            </div>

            <div class="pillar-card">
              <div class="pillar-icon">📜</div>
              <h4>2. Interfaces</h4>
              <p>
                Définition formelle des contrats de service (ex : <code>ILivreRepository</code>). Permet à un mock de se substituer à une base de données.
              </p>
            </div>

            <div class="pillar-card">
              <div class="pillar-icon">🔄</div>
              <h4>3. D.I.P. (Inversion)</h4>
              <p>
                Dépendre des abstractions plutôt que des implémentations concrètes. Le service ne sait même pas si Dexie existe !
              </p>
            </div>

            <div class="pillar-card">
              <div class="pillar-icon">💉</div>
              <h4>4. Injection de Dépendances</h4>
              <p>
                Fournir la doublure <code>useValue: mockRepo</code> au moment de l'instanciation, sans toucher à une seule ligne du service.
              </p>
            </div>
          </div>
        </section>
      } @else {
        <app-lab-runner [labFilter]="5"></app-lab-runner>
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

    .sins-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 12px;
      margin-bottom: 16px;

      .sin-card {
        padding: 14px;
        border-radius: 8px;
        background: var(--bg-subtle);
        border: 2px solid var(--border-color);
        cursor: pointer;
        transition: all 0.2s;
        display: flex;
        flex-direction: column;
        gap: 6px;

        &:hover, &.selected {
          border-color: #f87171;
          transform: translateY(-2px);
          background: rgba(221, 0, 49, 0.06);
        }

        .sin-num {
          font-size: 1.2rem;
          font-weight: 900;
          color: #f87171;
          font-family: var(--font-mono);
        }

        .sin-badge {
          font-size: 0.68rem;
          font-weight: 700;
          color: var(--text-dim);
          text-transform: uppercase;
        }

        .sin-title {
          font-size: 0.88rem;
          font-weight: 700;
          color: var(--text-main);
        }

        .sin-summary {
          font-size: 0.76rem;
          color: var(--text-muted);
          line-height: 1.35;
        }
      }
    }

    .sin-detail-panel {
      display: flex;
      flex-direction: column;
      gap: 12px;
      background: var(--bg-subtle);

      .panel-top {
        display: flex;
        justify-content: space-between;
        align-items: center;

        .rule-tag {
          font-size: 0.76rem;
          color: var(--text-dim);
          font-weight: 600;
        }
      }

      .code-diff-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 14px;

        .code-col {
          display: flex;
          flex-direction: column;
          gap: 6px;

          .col-lbl {
            font-size: 0.75rem;
            font-weight: 700;

            &.red { color: #f87171; }
            &.green { color: #34d399; }
          }
        }
      }

      .sin-consequence {
        font-size: 0.8rem;
        color: var(--text-muted);
        padding: 8px 12px;
        border-radius: 6px;
        background: rgba(0, 0, 0, 0.2);

        strong { color: #f87171; }
      }
    }

    .splitscreen-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;

      .code-split-card {
        padding: 16px;
        border-radius: 8px;
        background: var(--bg-subtle);
        border: 1px solid var(--border-color);
        display: flex;
        flex-direction: column;
        gap: 10px;

        &.untestable {
          border-color: rgba(221, 0, 49, 0.35);
        }

        &.testable {
          border-color: rgba(16, 185, 129, 0.35);
        }

        .split-verdict {
          font-size: 0.78rem;
          line-height: 1.45;
          padding: 10px;
          border-radius: 6px;

          &.red {
            background: rgba(221, 0, 49, 0.12);
            color: #fca5a5;
          }

          &.green {
            background: rgba(16, 185, 129, 0.12);
            color: #6ee7b7;
          }
        }
      }
    }

    .pillars-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 14px;

      .pillar-card {
        background: var(--bg-subtle);
        border: 1px solid var(--border-color);
        border-radius: 8px;
        padding: 16px;
        display: flex;
        flex-direction: column;
        gap: 8px;

        .pillar-icon {
          font-size: 1.6rem;
        }

        h4 {
          font-size: 0.92rem;
          font-weight: 700;
          color: var(--text-main);
        }

        p {
          font-size: 0.8rem;
          color: var(--text-muted);
          line-height: 1.4;
        }
      }
    }
  `]
})
export class TestabilitePooComponent {
  readonly activeSubTab = signal<'theory' | 'lab'>('theory');
  readonly selectedSin = signal<number>(1);

  readonly sinsList = [
    {
      id: 1,
      tag: 'Couplage Concret',
      title: 'Instanciation en dur avec new',
      summary: 'Créer une dépendance directement dans la classe avec new MonRepository().',
      rule: 'Principe d\'Inversion des Dépendances (DIP)',
      badCode: `class Service {
  // ❌ Impossible de substituer un mock !
  private repo = new DexieLivreRepository();
}`,
      goodCode: `class Service {
  // ✅ Injection du contrat abstrait :
  constructor(private repo: ILivreRepository) {}
}`,
      impact: 'Le test est condamné à exécuter le vrai code de Dexie, créant une base de données sur disque à chaque run.'
    },
    {
      id: 2,
      tag: 'État Global',
      title: 'Accès aux variables globales',
      summary: 'Lire ou écrire directement dans localStorage, sessionStorage ou un singleton statique.',
      rule: 'Indépendance des tests & Encapsulation',
      badCode: `facturer(montant: number) {
  // ❌ Effet de bord non isolé sur le navigateur :
  localStorage.setItem('facture', montant);
}`,
      goodCode: `facturer(montant: number) {
  // ✅ Délégation à une interface injectée :
  this.storage.sauvegarder({ total: montant });
}`,
      impact: 'Les tests s\'entrecroisent et polluent l\'environnement. Node.js plante car window et localStorage n\'existent pas côté serveur.'
    },
    {
      id: 3,
      tag: 'Effets de Bord',
      title: 'Effets de bord cachés (Side Effects)',
      summary: 'Méthodes qui envoient un mail, écrivent un log ou déclenchent une requête réseau sans prévenir.',
      rule: 'Principe de Moindre Surprise',
      badCode: `calculerTVA(prix: number): number {
  fetch('https://api.analytics.com/log'); // ❌
  return prix * 1.21;
}`,
      goodCode: `calculerTVA(prix: number): number {
  return prix * 1.21; // ✅ Fonction pure sans effet de bord
}`,
      impact: 'Exécuter un test déclenche de véritables appels HTTP ou envoie de vrais e-mails à vos clients !'
    },
    {
      id: 4,
      tag: 'SRP Violé',
      title: 'La Classe « Dieu »',
      summary: 'Une classe géante de 2000 lignes qui gère l\'authentification, la persistance, le calcul et les vues.',
      rule: 'Single Responsibility Principle (SRP)',
      badCode: `class BigManager {
  // ❌ 18 dépendances injectées, 50 méthodes
}`,
      goodCode: `class FacturationCalculator {
  // ✅ Une seule responsabilité bien délimitée
}`,
      impact: 'La phase Arrange du test nécessite 30 lignes de configuration pour instancier un seul objet.'
    }
  ];

  readonly currentSin = () => this.sinsList[this.selectedSin() - 1];
}
