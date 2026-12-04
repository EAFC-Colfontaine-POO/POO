import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LabRunnerComponent } from '../../shared/components/lab-runner/lab-runner.component';

@Component({
  selector: 'app-assertions-exceptions',
  standalone: true,
  imports: [CommonModule, LabRunnerComponent],
  template: `
    <div class="module-container">
      <header class="module-header">
        <span class="module-tag">Chapitre 4 &middot; Bloc F</span>
        <h2>Assertions Essentielles (toBe vs toEqual) &amp; Gestion des Erreurs</h2>
        <p class="module-desc">
          Maîtriser la distinction critique entre égalité de référence (<code>toBe</code>) et égalité structurelle (<code>toEqual</code>),
          et éprouver les cas d'erreur synchrones (<code>toThrow</code>) et asynchrones (<code>.rejects</code>).
        </p>
      </header>

      <div class="module-tabs-nav">
        <button class="tab-pill" [class.active]="activeSubTab() === 'theory'" (click)="activeSubTab.set('theory')">
          📘 Théorie &amp; Laboratoire Mémoire
        </button>
        <button class="tab-pill" [class.active]="activeSubTab() === 'lab'" (click)="activeSubTab.set('lab')">
          💻 Labo Pratique 2 (5 exercices)
        </button>
      </div>

      @if (activeSubTab() === 'theory') {
        <!-- 1. Laboratoire Mémoire : toBe() vs toEqual() -->
        <section class="card-panel mem-section">
          <div class="section-badge">Démonstrateur Mémoire Vive</div>
          <h3 class="section-title">Laboratoire toBe() vs toEqual() sur des Objets POO</h3>
          <p class="section-sub">
            Deux instances créées avec <code>new Livre(...)</code> possèdent des contenus identiques mais deux adresses distinctes en RAM.
          </p>

          <div class="mem-visualizer-grid">
            <!-- Bloc Mémoire Instance A -->
            <div class="mem-block-card">
              <div class="card-header-row">
                <span class="obj-var">const livreA</span>
                <span class="mem-addr">RAM 0x7FFE_A104</span>
              </div>
              <div class="mem-props">
                <div class="prop-row"><span class="k">id:</span> <span class="v">'1'</span></div>
                <div class="prop-row"><span class="k">isbn:</span> <span class="v">'978-2'</span></div>
                <div class="prop-row"><span class="k">titre:</span> <span class="v">'Clean Code'</span></div>
              </div>
            </div>

            <!-- Opérateur de comparaison -->
            <div class="operator-column">
              <button 
                class="btn-secondary btn-sm" 
                [class.active-op]="testedOp() === 'toBe'"
                (click)="testComparison('toBe')"
              >
                Tester .toBe() (===)
              </button>
              <button 
                class="btn-primary btn-sm" 
                [class.active-op]="testedOp() === 'toEqual'"
                (click)="testComparison('toEqual')"
              >
                Tester .toEqual() (deep)
              </button>
            </div>

            <!-- Bloc Mémoire Instance B -->
            <div class="mem-block-card">
              <div class="card-header-row">
                <span class="obj-var">const livreB</span>
                <span class="mem-addr">RAM 0x7FFE_B920</span>
              </div>
              <div class="mem-props">
                <div class="prop-row"><span class="k">id:</span> <span class="v">'1'</span></div>
                <div class="prop-row"><span class="k">isbn:</span> <span class="v">'978-2'</span></div>
                <div class="prop-row"><span class="k">titre:</span> <span class="v">'Clean Code'</span></div>
              </div>
            </div>
          </div>

          <!-- Résultat du test interactif -->
          <div class="comparison-result-box card-panel" [class.pass]="comparisonResult().passed" [class.fail]="!comparisonResult().passed">
            <div class="res-badge">
              <span>{{ comparisonResult().passed ? '✔ TEST RÉUSSI (VERT)' : '× TEST ÉCHOUÉ (ROUGE)' }}</span>
            </div>
            <div class="res-msg">{{ comparisonResult().message }}</div>
            <div class="res-expl">{{ comparisonResult().explanation }}</div>
          </div>
        </section>

        <!-- 2. Démonstrateur d'Exceptions : Synchrone & Asynchrone -->
        <section class="card-panel exceptions-section">
          <div class="section-badge">Gestion des Invariants</div>
          <h3 class="section-title">Démonstrateur d'Exceptions : toThrow() &amp; .rejects</h3>
          <p class="section-sub">
            Prouver qu'une opération interdite échoue sans faire crasher la suite de tests, et garantir qu'aucun état corrompu n'est laissé en mémoire.
          </p>

          <div class="exceptions-grid">
            <!-- Cas Synchrone -->
            <div class="ex-card card-panel">
              <div class="card-bar">
                <span class="badge badge-ts">Cas Synchrone : Fonction Fléchée Obligatoire</span>
              </div>

              <div class="pitfall-box">
                <div class="pf-title">❌ Le Piège Mortel :</div>
                <pre class="code-box"><code>// 💥 L'erreur explose AVANT l'appel de expect !
expect(compte.retirer(500)).toThrow();</code></pre>
              </div>

              <div class="solution-box">
                <div class="sol-title">✅ La Bonne Syntaxe :</div>
                <pre class="code-box"><code>// ✅ Vitest intercepte l'appel dans son try/catch interne :
expect(() => compte.retirer(500)).toThrow(SoldeInsuffisantError);

// ⭐ Preuve d'invariant : le solde est resté intact à 100€ !
expect(compte.solde).toBe(100);</code></pre>
              </div>

              <div class="card-footer-tip">
                Toujours vérifier l'invariant après l'erreur : cela prouve que le débit n'a pas eu lieu.
              </div>
            </div>

            <!-- Cas Asynchrone -->
            <div class="ex-card card-panel">
              <div class="card-bar">
                <span class="badge badge-purple">Cas Asynchrone : .rejects &amp; await</span>
              </div>

              <div class="pitfall-box">
                <div class="pf-title">❌ Le Piège Asynchrone :</div>
                <pre class="code-box"><code>// 💥 Sans await ni .rejects, la Promise rejetée
// provoque un UnhandledPromiseRejection dans Vitest !
expect(service.ajouterLivre(doublon)).toThrow();</code></pre>
              </div>

              <div class="solution-box">
                <div class="sol-title">✅ La Bonne Syntaxe :</div>
                <pre class="code-box"><code>// 1. await devant expect(...)
// 2. .rejects pour écouter la Promesse rejetée
// 3. .toThrow(/regex/) pour tester le message d'erreur
await expect(service.ajouterLivre(doublon))
  .rejects.toThrow(/existe déjà/);

// ⭐ Preuve de sécurité : aucune sauvegarde en base !
expect(mockRepo.save).not.toHaveBeenCalled();</code></pre>
              </div>

              <div class="card-footer-tip">
                Combinez toujours <code>.rejects.toThrow()</code> avec <code>not.toHaveBeenCalled()</code>.
              </div>
            </div>
          </div>
        </section>
      } @else {
        <app-lab-runner [labFilter]="2"></app-lab-runner>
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

    .mem-visualizer-grid {
      display: grid;
      grid-template-columns: 1fr 180px 1fr;
      gap: 16px;
      align-items: center;
      margin-bottom: 16px;

      .mem-block-card {
        padding: 16px;
        border-radius: 8px;
        background: var(--bg-subtle);
        border: 1px solid var(--border-color);
        display: flex;
        flex-direction: column;
        gap: 10px;

        .card-header-row {
          display: flex;
          justify-content: space-between;
          align-items: center;

          .obj-var {
            font-family: var(--font-mono);
            font-weight: 700;
            color: var(--ts-blue-light);
            font-size: 0.84rem;
          }

          .mem-addr {
            font-family: var(--font-mono);
            font-size: 0.74rem;
            color: #fbbf24;
            background: rgba(245, 158, 11, 0.15);
            padding: 2px 6px;
            border-radius: 4px;
          }
        }

        .mem-props {
          display: flex;
          flex-direction: column;
          gap: 4px;
          font-family: var(--font-mono);
          font-size: 0.8rem;

          .prop-row {
            display: flex;
            gap: 8px;

            .k { color: var(--text-dim); }
            .v { color: #86efac; }
          }
        }
      }

      .operator-column {
        display: flex;
        flex-direction: column;
        gap: 8px;
        align-items: center;

        button {
          width: 100%;
        }

        .active-op {
          box-shadow: 0 0 10px rgba(59, 130, 246, 0.5);
        }
      }
    }

    .comparison-result-box {
      display: flex;
      flex-direction: column;
      gap: 6px;
      padding: 14px 18px;

      &.pass {
        background: rgba(16, 185, 129, 0.1);
        border: 1px solid rgba(16, 185, 129, 0.35);

        .res-badge { color: #34d399; font-weight: 800; font-size: 0.82rem; }
        .res-msg { color: #a7f3d0; font-size: 0.85rem; font-family: var(--font-mono); }
        .res-expl { color: var(--text-main); font-size: 0.8rem; line-height: 1.45; }
      }

      &.fail {
        background: rgba(221, 0, 49, 0.1);
        border: 1px solid rgba(221, 0, 49, 0.35);

        .res-badge { color: #f87171; font-weight: 800; font-size: 0.82rem; }
        .res-msg { color: #fca5a5; font-size: 0.85rem; font-family: var(--font-mono); }
        .res-expl { color: var(--text-main); font-size: 0.8rem; line-height: 1.45; }
      }
    }

    .exceptions-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;

      .ex-card {
        background: var(--bg-subtle);
        display: flex;
        flex-direction: column;
        gap: 12px;

        .pitfall-box, .solution-box {
          display: flex;
          flex-direction: column;
          gap: 6px;

          .pf-title { font-size: 0.75rem; font-weight: 700; color: #f87171; }
          .sol-title { font-size: 0.75rem; font-weight: 700; color: #34d399; }
        }

        .card-footer-tip {
          font-size: 0.75rem;
          color: var(--text-muted);
          border-top: 1px solid var(--border-color);
          padding-top: 8px;
          margin-top: auto;
        }
      }
    }
  `]
})
export class AssertionsExceptionsComponent {
  readonly activeSubTab = signal<'theory' | 'lab'>('theory');
  readonly testedOp = signal<'toBe' | 'toEqual'>('toEqual');

  readonly comparisonResult = signal<{ passed: boolean; message: string; explanation: string }>({
    passed: true,
    message: 'expect(livreA).toEqual(livreB) === TRUE',
    explanation: 'toEqual() parcourt les propriétés en profondeur : { id: "1", isbn: "978-2", titre: "Clean Code" } est structurellement équivalent.'
  });

  testComparison(op: 'toBe' | 'toEqual'): void {
    this.testedOp.set(op);
    if (op === 'toBe') {
      this.comparisonResult.set({
        passed: false,
        message: 'FAIL : expected 0x7FFE_A104 to be 0x7FFE_B920 (Object.is)',
        explanation: 'toBe() vérifie la stricte identité d\'adresse mémoire (===). Comme livreA et livreB ont été créés avec deux "new Livre()", leurs adresses diffèrent.'
      });
    } else {
      this.comparisonResult.set({
        passed: true,
        message: 'PASS : expect(livreA).toEqual(livreB)',
        explanation: 'toEqual() effectue une égalité profonde récursive : il compare les valeurs de chaque attribut sans se soucier de l\'adresse RAM.'
      });
    }
  }
}
