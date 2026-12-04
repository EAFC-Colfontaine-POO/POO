import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LabRunnerComponent } from '../../shared/components/lab-runner/lab-runner.component';

@Component({
  selector: 'app-espionnage-interactions',
  standalone: true,
  imports: [CommonModule, LabRunnerComponent],
  template: `
    <div class="module-container">
      <header class="module-header">
        <span class="module-tag">Chapitre 6 &middot; Bloc F</span>
        <h2>Vérifier les Interactions : Le Mock comme Témoin</h2>
        <p class="module-desc">
          L'espionne <code>vi.fn()</code> enregistre chaque sollicitation. Apprenez à l'interroger dans la phase Assert
          et à construire des <strong>preuves de sécurité</strong> prouvant qu'aucune donnée invalide n'a fuité vers l'extérieur.
        </p>
      </header>

      <div class="module-tabs-nav">
        <button class="tab-pill" [class.active]="activeSubTab() === 'theory'" (click)="activeSubTab.set('theory')">
          📘 Théorie &amp; Tableau de Bord d'Espionnage
        </button>
        <button class="tab-pill" [class.active]="activeSubTab() === 'lab'" (click)="activeSubTab.set('lab')">
          💻 Labo Pratique 4 (4 exercices)
        </button>
      </div>

      @if (activeSubTab() === 'theory') {
        <!-- 1. Tableau de bord des 4 assertions d'espionnage -->
        <section class="card-panel table-section">
          <div class="section-badge">Boîte à Outils Vitest</div>
          <h3 class="section-title">Tableau de Bord des Assertions d'Espionnage</h3>
          <p class="section-sub">
            Cliquez sur chaque assertion pour comprendre la question exacte posée à l'espionne.
          </p>

          <div class="spies-table-wrap">
            <table class="spies-table">
              <thead>
                <tr>
                  <th>Assertion Vitest</th>
                  <th>Question posée à l'espionne</th>
                  <th>Exemple d'usage concret</th>
                </tr>
              </thead>
              <tbody>
                <tr [class.selected]="selectedSpy() === 'called'" (click)="selectedSpy.set('called')">
                  <td><code>expect(spy).toHaveBeenCalled()</code></td>
                  <td>« La dépendance a-t-elle été sollicitée au moins une fois ? »</td>
                  <td>Le <code>save</code> a bien suivi l'ajout d'un livre valide.</td>
                </tr>
                <tr [class.selected]="selectedSpy() === 'with'" (click)="selectedSpy.set('with')">
                  <td><code>expect(spy).toHaveBeenCalledWith(args)</code></td>
                  <td>« Avec <strong>quels arguments précis</strong> a-t-elle été appelée ? »</td>
                  <td>Le bon objet Livre (et pas un autre) a été transmis au stockage.</td>
                </tr>
                <tr [class.selected]="selectedSpy() === 'times'" (click)="selectedSpy.set('times')">
                  <td><code>expect(spy).toHaveBeenCalledTimes(n)</code></td>
                  <td>« Combien de fois exactement a-t-elle été appelée ? »</td>
                  <td>Une seule écriture, pas deux (protection contre boucles infinies).</td>
                </tr>
                <tr [class.selected]="selectedSpy() === 'not'" (click)="selectedSpy.set('not')">
                  <td><code>expect(spy).not.toHaveBeenCalled()</code></td>
                  <td>« N'a-t-elle <strong>JAMAIS</strong> été appelée ? »</td>
                  <td>⭐ Erreur métier détectée ➔ <strong>aucune écriture</strong> n'a eu lieu !</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <!-- 2. La Preuve de Sécurité Métier -->
        <section class="card-panel security-section">
          <div class="section-badge">Pattern Senior</div>
          <h3 class="section-title">La Preuve de Sécurité : Exception + Zéro Écriture</h3>
          <p class="section-sub">
            Pourquoi tester l'exception seule ne suffit jamais pour certifier un code de production.
          </p>

          <div class="security-layout">
            <div class="scenario-steps">
              <div class="step-card" [class.active-step]="securityStep() >= 1" (click)="securityStep.set(1)">
                <span class="step-n">1</span>
                <div>
                  <strong>Le catalogue contient déjà le livre '1'</strong>
                  <p>L'état initial est sain et chargé en RAM.</p>
                </div>
              </div>

              <div class="step-card" [class.active-step]="securityStep() >= 2" (click)="securityStep.set(2)">
                <span class="step-n">2</span>
                <div>
                  <strong>Tentative d'ajout d'un doublon avec id '1'</strong>
                  <p>L'utilisateur ou l'API tente d'injecter une copie.</p>
                </div>
              </div>

              <div class="step-card" [class.active-step]="securityStep() >= 3" (click)="securityStep.set(3)">
                <span class="step-n">3</span>
                <div>
                  <strong>L'opération échoue avec l'erreur attendue</strong>
                  <p><code>await expect(service.ajouterLivre(doublon)).rejects.toThrow(/existe déjà/)</code></p>
                </div>
              </div>

              <div class="step-card star-step" [class.active-step]="securityStep() >= 4" (click)="securityStep.set(4)">
                <span class="step-n">⭐</span>
                <div>
                  <strong>Preuve de sécurité : mockRepo.save n'a JAMAIS été appelée !</strong>
                  <p><code>expect(mockRepo.save).not.toHaveBeenCalled();</code></p>
                </div>
              </div>
            </div>

            <!-- Explication du drame évité -->
            <div class="danger-explanation card-panel">
              <div class="danger-title">🛡️ Pourquoi cette seconde assertion est vitale :</div>
              <p>
                Imaginons qu'un développeur distrait écrive par erreur l'appel à la base <strong>AVANT</strong> la validation métier :
              </p>
              <pre class="code-box"><code>// ❌ CODE BUGUÉ :
async ajouterLivre(livre: Livre) &#123;
  await this.repository.save(livre); // 💥 Donnée corrompue écrite !
  if (this.livres().some(...)) &#123;
    throw new Error('Existe déjà');
  &#125;
&#125;</code></pre>
              <div class="consequence-alert">
                <strong>Constat tragique :</strong> Si votre test ne vérifie que <code>.rejects.toThrow()</code>,
                <strong>ce test passe au vert</strong> alors que la base de données de production est polluée avec des doublons corrompus !
              </div>
              <div class="solution-alert">
                Seule la présence de <code>expect(mockRepo.save).not.toHaveBeenCalled()</code> fera échouer le test et sauvera la production.
              </div>
            </div>
          </div>
        </section>
      } @else {
        <app-lab-runner [labFilter]="4"></app-lab-runner>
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

    .spies-table-wrap {
      overflow-x: auto;
    }

    .spies-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 0.82rem;

      th, td {
        padding: 12px 14px;
        text-align: left;
        border-bottom: 1px solid var(--border-color);
      }

      th {
        background: var(--bg-subtle);
        color: var(--text-muted);
        font-weight: 700;
        font-size: 0.75rem;
        text-transform: uppercase;
      }

      tbody tr {
        cursor: pointer;
        transition: background 0.15s;

        &:hover, &.selected {
          background: rgba(49, 120, 198, 0.12);
        }

        code {
          color: var(--ts-blue-light);
          font-weight: 600;
        }
      }
    }

    .security-layout {
      display: grid;
      grid-template-columns: 1fr 1.2fr;
      gap: 20px;

      .scenario-steps {
        display: flex;
        flex-direction: column;
        gap: 8px;

        .step-card {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          padding: 10px 14px;
          border-radius: 8px;
          background: var(--bg-subtle);
          border: 1px solid var(--border-color);
          cursor: pointer;
          transition: all 0.2s;

          &.active-step {
            border-color: var(--ts-blue);
            background: rgba(49, 120, 198, 0.15);
          }

          &.star-step.active-step {
            border-color: #10b981;
            background: rgba(16, 185, 129, 0.15);

            .step-n { color: #34d399; }
          }

          .step-n {
            font-weight: 900;
            font-size: 1rem;
            color: var(--text-dim);
          }

          strong {
            font-size: 0.82rem;
            color: var(--text-main);
          }

          p {
            font-size: 0.75rem;
            color: var(--text-muted);
            margin-top: 2px;
          }
        }
      }

      .danger-explanation {
        background: var(--bg-subtle);
        display: flex;
        flex-direction: column;
        gap: 10px;

        .danger-title {
          font-weight: 700;
          font-size: 0.9rem;
          color: #fbbf24;
        }

        p {
          font-size: 0.8rem;
          color: var(--text-muted);
          line-height: 1.4;
        }

        .consequence-alert {
          padding: 10px;
          border-radius: 6px;
          background: rgba(221, 0, 49, 0.15);
          border: 1px solid rgba(221, 0, 49, 0.35);
          color: #fca5a5;
          font-size: 0.78rem;
          line-height: 1.4;
        }

        .solution-alert {
          padding: 10px;
          border-radius: 6px;
          background: rgba(16, 185, 129, 0.15);
          border: 1px solid rgba(16, 185, 129, 0.35);
          color: #6ee7b7;
          font-size: 0.78rem;
          font-weight: 600;
        }
      }
    }
  `]
})
export class EspionnageInteractionsComponent {
  readonly activeSubTab = signal<'theory' | 'lab'>('theory');
  readonly selectedSpy = signal<string>('not');
  readonly securityStep = signal<number>(4);
}
