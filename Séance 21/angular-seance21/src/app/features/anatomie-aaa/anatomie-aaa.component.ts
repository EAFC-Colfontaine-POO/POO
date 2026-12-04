import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LabRunnerComponent } from '../../shared/components/lab-runner/lab-runner.component';

@Component({
  selector: 'app-anatomie-aaa',
  standalone: true,
  imports: [CommonModule, LabRunnerComponent],
  template: `
    <div class="module-container">
      <header class="module-header">
        <span class="module-tag">Chapitre 3 &middot; Bloc F</span>
        <h2>Anatomie d'un Test Vitest &amp; Le Pattern AAA</h2>
        <p class="module-desc">
          Comment structurer un fichier <code>.spec.ts</code> professionnel : hiérarchie <code>describe</code> / <code>beforeEach</code> / <code>it</code>
          et organisation stricte en 3 temps <strong>Arrange, Act, Assert</strong>.
        </p>
      </header>

      <div class="module-tabs-nav">
        <button class="tab-pill" [class.active]="activeSubTab() === 'theory'" (click)="activeSubTab.set('theory')">
          📘 Théorie &amp; Visualiseur AAA
        </button>
        <button class="tab-pill" [class.active]="activeSubTab() === 'lab'" (click)="activeSubTab.set('lab')">
          💻 Labo Pratique 1 (4 exercices)
        </button>
      </div>

      @if (activeSubTab() === 'theory') {
        <!-- 1. Dissecteur interactif d'un fichier .spec.ts -->
        <section class="card-panel dissect-section">
          <div class="section-badge">Structure Hiérarchique</div>
          <h3 class="section-title">Dissecteur d'un fichier .spec.ts</h3>
          <p class="section-sub">
            Cliquez sur les éléments du code pour comprendre le rôle précis de chaque bloc fonctionnel dans Vitest.
          </p>

          <div class="dissect-layout">
            <div class="code-view card-panel">
              <pre class="code-box"><code><span class="tok-kw">import</span> &#123; describe, it, expect, beforeEach &#125; <span class="tok-kw">from</span> <span class="tok-str">'vitest'</span>;
<span class="tok-kw">import</span> &#123; CompteBancaire &#125; <span class="tok-kw">from</span> <span class="tok-str">'./compte-bancaire'</span>;

<span class="code-block" [class.active-tok]="selectedTok() === 'describe'" (click)="selectedTok.set('describe')"><span class="tok-fn">describe</span>(<span class="tok-str">'CompteBancaire'</span>, () => &#123;
  <span class="tok-kw">let</span> compte: CompteBancaire;

  <span class="code-block" [class.active-tok]="selectedTok() === 'beforeEach'" (click)="selectedTok.set('beforeEach'); $event.stopPropagation()"><span class="tok-fn">beforeEach</span>(() => &#123;
    <span class="tok-comment">// Remise à neuf avant CHAQUE test :</span>
    compte = <span class="tok-kw">new</span> CompteBancaire(<span class="tok-str">'BE76-1234'</span>, <span class="tok-num">100</span>);
  &#125;);</span>

  <span class="code-block" [class.active-tok]="selectedTok() === 'it'" (click)="selectedTok.set('it'); $event.stopPropagation()"><span class="tok-fn">it</span>(<span class="tok-str">'devrait créditer le solde lors d un dépôt valide'</span>, () => &#123;
    <span class="tok-comment">// ACT :</span>
    compte.deposer(<span class="tok-num">50</span>);

    <span class="code-block" [class.active-tok]="selectedTok() === 'expect'" (click)="selectedTok.set('expect'); $event.stopPropagation()"><span class="tok-fn">expect</span>(compte.solde).<span class="tok-fn">toBe</span>(<span class="tok-num">150</span>);</span>
  &#125;);</span>
&#125;);</span></code></pre>
            </div>

            <div class="explanation-box card-panel">
              <span class="badge badge-ts">{{ currentTokenInfo().badge }}</span>
              <h4>{{ currentTokenInfo().name }}</h4>
              <p class="tok-desc">{{ currentTokenInfo().description }}</p>

              <div class="tok-advice">
                <span class="k">Règle d'or :</span>
                <span class="v">{{ currentTokenInfo().advice }}</span>
              </div>
            </div>
          </div>
        </section>

        <!-- 2. Visualiseur du Pattern AAA (Arrange, Act, Assert) -->
        <section class="card-panel aaa-section">
          <div class="section-badge">Pattern Fondamental</div>
          <h3 class="section-title">Le Pattern A.A.A. (Arrange &middot; Act &middot; Assert)</h3>
          <p class="section-sub">
            Chaque test unitaire doit se lire en 3 temps distincts. Ajustez le curseur de complexité pour observer l'alerte d'architecture.
          </p>

          <div class="aaa-flow-grid">
            <div class="aaa-card arrange-card">
              <div class="card-tag">1. ARRANGE (Préparer)</div>
              <h4>Le Décor</h4>
              <p>Instancier l'objet testé, configurer les retours des mocks en RAM, préparer les jeux de données d'entrée.</p>
              <div class="pill blue">Ex: compte = new Compte(100)</div>
            </div>

            <div class="aaa-arrow">➔</div>

            <div class="aaa-card act-card">
              <div class="card-tag">2. ACT (Agir)</div>
              <h4>L'Action Unique</h4>
              <p>Exécuter <strong>la seule méthode</strong> publique dont on veut éprouver le comportement dans ce test.</p>
              <div class="pill orange">Ex: compte.deposer(50)</div>
            </div>

            <div class="aaa-arrow">➔</div>

            <div class="aaa-card assert-card">
              <div class="card-tag">3. ASSERT (Vérifier)</div>
              <h4>La Preuve</h4>
              <p>Vérifier la mutation d'état (valeur du solde) et interroger les témoins (appels aux espionnes <code>vi.fn()</code>).</p>
              <div class="pill green">Ex: expect(compte.solde).toBe(150)</div>
            </div>
          </div>

          <!-- Simulateur de longueur de phase Arrange (Alerte Couplage) -->
          <div class="arrange-length-tester card-panel">
            <div class="slider-row">
              <label for="arrangeSlider">
                Complexité de la phase <strong>Arrange</strong> : 
                <span class="line-count">{{ arrangeLines() }} lignes de configuration</span>
              </label>
              <input 
                id="arrangeSlider"
                type="range" 
                min="1" 
                max="10" 
                [value]="arrangeLines()" 
                (input)="onArrangeChange($event)"
              >
            </div>

            @if (arrangeLines() <= 4) {
              <div class="alert-box green">
                <div class="alert-icon">✅</div>
                <div class="alert-text">
                  <strong>Architecture Saine :</strong> La classe s'instancie facilement en isolation avec peu de dépendances. Respect du principe de responsabilité unique (SRP).
                </div>
              </div>
            } @else {
              <div class="alert-box red">
                <div class="alert-icon">⚠️</div>
                <div class="alert-text">
                  <strong>Alerte de Couplage :</strong> Votre phase <em>Arrange</em> fait {{ arrangeLines() }} lignes !
                  C'est le symptôme d'une classe « Dieu » trop complexe qui nécessite 6 mocks et 50 paramètres.
                  <strong>Conseil de refactoring :</strong> Découpez la classe en sous-services spécialisés.
                </div>
              </div>
            }
          </div>
        </section>
      } @else {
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

    .dissect-layout {
      display: grid;
      grid-template-columns: 1.2fr 0.8fr;
      gap: 16px;

      .code-view {
        padding: 12px;
        background: var(--bg-code);
      }

      .code-block {
        display: block;
        padding: 4px 6px;
        border-radius: 4px;
        cursor: pointer;
        transition: all 0.15s;
        border-left: 2px solid transparent;

        &:hover, &.active-tok {
          background: rgba(49, 120, 198, 0.18);
          border-left-color: var(--ts-blue);
        }
      }

      .explanation-box {
        display: flex;
        flex-direction: column;
        gap: 10px;
        background: var(--bg-subtle);

        h4 {
          font-size: 1.05rem;
          font-weight: 700;
          color: var(--text-main);
        }

        .tok-desc {
          font-size: 0.84rem;
          color: var(--text-muted);
          line-height: 1.5;
        }

        .tok-advice {
          margin-top: auto;
          padding: 10px;
          border-radius: 6px;
          background: rgba(0, 0, 0, 0.2);
          font-size: 0.78rem;

          .k { color: #fbbf24; font-weight: 700; margin-right: 6px; }
          .v { color: var(--text-main); }
        }
      }
    }

    .aaa-flow-grid {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 20px;

      .aaa-card {
        flex: 1;
        padding: 16px;
        border-radius: 8px;
        background: var(--bg-subtle);
        border: 1px solid var(--border-color);
        display: flex;
        flex-direction: column;
        gap: 8px;

        .card-tag {
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.05em;
        }

        h4 {
          font-size: 0.95rem;
          font-weight: 700;
          color: var(--text-main);
        }

        p {
          font-size: 0.8rem;
          color: var(--text-muted);
          line-height: 1.4;
        }

        .pill {
          padding: 4px 8px;
          border-radius: 4px;
          font-size: 0.72rem;
          font-family: var(--font-mono);
          margin-top: auto;

          &.blue { background: rgba(49, 120, 198, 0.18); color: var(--ts-blue-light); }
          &.orange { background: rgba(245, 158, 11, 0.18); color: #fbbf24; }
          &.green { background: rgba(16, 185, 129, 0.18); color: #34d399; }
        }

        &.arrange-card { border-top: 3px solid var(--ts-blue); .card-tag { color: var(--ts-blue-light); } }
        &.act-card { border-top: 3px solid #f59e0b; .card-tag { color: #fbbf24; } }
        &.assert-card { border-top: 3px solid #10b981; .card-tag { color: #34d399; } }
      }

      .aaa-arrow {
        color: var(--text-dim);
        font-weight: 800;
      }
    }

    .arrange-length-tester {
      background: var(--bg-subtle);
      display: flex;
      flex-direction: column;
      gap: 12px;

      .slider-row {
        display: flex;
        flex-direction: column;
        gap: 6px;

        label {
          font-size: 0.84rem;
          color: var(--text-main);

          .line-count {
            font-family: var(--font-mono);
            color: var(--ts-blue-light);
            font-weight: 700;
          }
        }

        input { width: 100%; cursor: pointer; }
      }

      .alert-box {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 12px;
        border-radius: 8px;
        font-size: 0.82rem;
        line-height: 1.45;

        &.green {
          background: rgba(16, 185, 129, 0.12);
          border: 1px solid rgba(16, 185, 129, 0.3);
          color: #6ee7b7;
        }

        &.red {
          background: rgba(221, 0, 49, 0.12);
          border: 1px solid rgba(221, 0, 49, 0.35);
          color: #fca5a5;
        }
      }
    }

    .tok-kw { color: #c084fc; font-weight: 600; }
    .tok-fn { color: #60a5fa; font-weight: 600; }
    .tok-str { color: #86efac; }
    .tok-num { color: #fde047; }
    .tok-comment { color: #64748b; font-style: italic; }
  `]
})
export class AnatomieAaaComponent {
  readonly activeSubTab = signal<'theory' | 'lab'>('theory');
  readonly selectedTok = signal<string>('beforeEach');
  readonly arrangeLines = signal<number>(2);

  readonly tokensData: Record<string, { badge: string; name: string; description: string; advice: string }> = {
    describe: {
      badge: 'Conteneur de Suite',
      name: 'describe("NomDuModule", () => { ... })',
      description: 'Regroupe l\'ensemble des tests relatifs à une même classe, un service ou une fonctionnalité. Peut s\'imbriquer pour structurer des sous-scénarios.',
      advice: 'Donnez le nom exact de la classe POO testée en premier argument.'
    },
    beforeEach: {
      badge: 'Garant d\'Indépendance',
      name: 'beforeEach(() => { ... })',
      description: 'S\'exécute automatiquement avant CHAQUE test it(). C\'est ici que l\'on réinstancie un objet CompteBancaire ou un BiblioService tout neuf.',
      advice: 'Ne laissez jamais une variable mutée persister d\'un test à l\'autre sans beforeEach.'
    },
    it: {
      badge: 'Cas de Test Unitaire',
      name: 'it("devrait faire X lorsque Y", () => { ... })',
      description: 'Définit une spécification métier unique. Le titre doit se lire comme une phrase en français compréhensible par le client.',
      advice: '1 seul ACT par test it(). Ne mélangez jamais plusieurs opérations dans un même test.'
    },
    expect: {
      badge: 'Assertion & Voltmètre',
      name: 'expect(valeurReelle).toBe(attendu)',
      description: 'L\'assertion finale qui confronte le comportement réel du code à la promesse contractuelle attendue.',
      advice: 'Privilégiez toBe() pour les primitives et toEqual() pour les objets et tableaux.'
    }
  };

  readonly currentTokenInfo = () => this.tokensData[this.selectedTok()] ?? this.tokensData['describe'];

  onArrangeChange(e: Event): void {
    this.arrangeLines.set(Number((e.target as HTMLInputElement).value));
  }
}
