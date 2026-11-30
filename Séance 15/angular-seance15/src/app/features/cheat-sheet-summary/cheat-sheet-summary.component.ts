import { Component, signal, inject } from '@angular/core';
import { NavigationService } from '../../core/services/navigation.service';

@Component({
  selector: 'app-cheat-sheet-summary',
  standalone: true,
  template: `
    <div class="module-container">
      <div class="module-header">
        <div class="module-tag">MÉMO DU DÉVELOPPEUR · SÉANCE 15</div>
        <h2>Tableau de Synthèse &amp; Fiche Anti-Bugs TP</h2>
        <p class="module-desc">
          Ce tableau récapitule les 5 pièges les plus fréquents en séance machine et la boîte à outils officielle 
          de clôture du <strong>Bloc C</strong> (Architecture Réactive Angular 22).
        </p>
      </div>

      <!-- Matrice de dépannage TP (Les 5 Pièges) -->
      <div class="card-panel troubleshooting-panel">
        <div class="panel-header">
          <h3>🚨 Matrice de Dépannage TP : Les 5 Pièges Fréquents</h3>
          <span class="badge badge-warning">80% des blocages en TP</span>
        </div>

        <div class="table-responsive">
          <table class="cheat-table">
            <thead>
              <tr>
                <th style="width: 25%;">Symptôme observé</th>
                <th style="width: 35%;">Cause racine</th>
                <th style="width: 40%;">Le bon réflexe (Solution)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <span class="symptom-tag text-red">id() reste undefined</span>
                  <div class="symptom-sub">Sur la fiche membre /detail</div>
                </td>
                <td>
                  Oubli de <code>withComponentInputBinding()</code> dans le <code>provideRouter</code> d'<code>app.config.ts</code>.
                </td>
                <td>
                  <div class="fix-code">
                    <code>provideRouter(routes, withComponentInputBinding())</code>
                  </div>
                </td>
              </tr>

              <tr>
                <td>
                  <span class="symptom-tag text-red">Formulaire tout rouge</span>
                  <div class="symptom-sub">Dès l'ouverture de la page</div>
                </td>
                <td>
                  Condition de template basée uniquement sur <code>invalid()</code> au lieu de la règle d'or UX.
                </td>
                <td>
                  <div class="fix-code">
                    <code>&#64;if (champ.touched() &amp;&amp; champ.invalid())</code>
                  </div>
                </td>
              </tr>

              <tr>
                <td>
                  <span class="symptom-tag text-red">[formField] non reconnu</span>
                  <div class="symptom-sub">Erreur NG8002 dans la console</div>
                </td>
                <td>
                  Import d'un ancien module (<code>FormsModule</code> ou <code>ReactiveFormsModule</code> issu de tutos obsolètes).
                </td>
                <td>
                  <div class="fix-code">
                    <code>imports: [FormField] from '&#64;angular/forms/signals'</code>
                  </div>
                </td>
              </tr>

              <tr>
                <td>
                  <span class="symptom-tag text-red">Le membre ajouté disparaît</span>
                  <div class="symptom-sub">Désynchronisation entre deux vues</div>
                </td>
                <td>
                  Un <code>new UserDirectoryService()</code> a été écrit dans l'un des composants au lieu d'utiliser l'injecteur.
                </td>
                <td>
                  <div class="fix-code">
                    <code>private readonly annuaire = inject(UserDirectoryService)</code>
                  </div>
                </td>
              </tr>

              <tr>
                <td>
                  <span class="symptom-tag text-red">L'IHM ne se met pas à jour</span>
                  <div class="symptom-sub">Compteur bloqué après ajout</div>
                </td>
                <td>
                  Mutation directe par <code>.push()</code> sur le tableau sous-jacent (violation de l'immutabilité).
                </td>
                <td>
                  <div class="fix-code">
                    <code>this.#membres.update(liste => [...liste, m])</code>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- La Boîte à Outils Fondamentale -->
      <div class="card-panel toolbox-panel">
        <div class="panel-header">
          <h3>📦 La Boîte à Outils de la Séance 15</h3>
          <span class="badge badge-ts">Angular 22 Signal-First</span>
        </div>

        <div class="tools-grid">
          <div class="tool-card">
            <span class="tool-name">[(ngModel)]</span>
            <div class="tool-desc">La « banane dans une boîte » : parfaite pour 1 ou 2 champs isolés du quotidien (filtre, toggle, recherche).</div>
          </div>
          <div class="tool-card">
            <span class="tool-name">form(signal, rules)</span>
            <div class="tool-desc">Greffé directement sur votre signal source : zéro duplication d'état, typage strict garanti.</div>
          </div>
          <div class="tool-card">
            <span class="tool-name">required, email, pattern...</span>
            <div class="tool-desc">Catalogue déclaratif pur de validation réévalué de manière chirurgicale à chaque frappe de touche.</div>
          </div>
          <div class="tool-card">
            <span class="tool-name">validate(f.champ, fn)</span>
            <div class="tool-desc">Validateur personnalisé pur retournant <code>undefined</code> si conforme ou <code>&#123; kind, message &#125;</code>.</div>
          </div>
          <div class="tool-card">
            <span class="tool-name">submit(form, callback)</span>
            <div class="tool-desc">Soumission protégée : marque tout <code>touched</code> et ne lance JAMAIS le callback avec des données invalides.</div>
          </div>
          <div class="tool-card">
            <span class="tool-name">input.required&lt;string&gt;()</span>
            <div class="tool-desc">Transforme le segment d'URL <code>:id</code> en signal réactif sans aucune souscription manuelle RxJS.</div>
          </div>
          <div class="tool-card">
            <span class="tool-name">CanActivateFn</span>
            <div class="tool-desc">Garde fonctionnelle légère interrogeant le service métier avec <code>inject()</code> pour valider ou rediriger.</div>
          </div>
          <div class="tool-card">
            <span class="tool-name">UserAccount.fromDTO(dto)</span>
            <div class="tool-desc">La porte du sas de décontamination : passage obligatoire pour instancier des entités POO pures et inviolables.</div>
          </div>
        </div>
      </div>

      <!-- Les 5 Commandements de la Séance 15 -->
      <div class="card-panel commandments-panel">
        <div class="panel-header">
          <h3>📜 Les 5 Commandements des Formulaires &amp; du Routing Moderne</h3>
          <span class="badge badge-purple">Bonnes Pratiques Pro</span>
        </div>

        <ol class="commandments-list">
          <li><strong>Ton entité métier jamais ne corrompras :</strong> elle n'accueille que des données filtrées par le sas déclaratif.</li>
          <li><strong>La règle d'or <code>touched() &amp;&amp; invalid()</code> toujours appliqueras :</strong> ton formulaire restera bienveillant et professionnel.</li>
          <li><strong>Le flag <code>withComponentInputBinding()</code> jamais n'oublieras :</strong> tes signaux de route resteront alimentés et vivants.</li>
          <li><strong>Le mot-clé <code>new</code> sur tes services tu banniras :</strong> seul <code>inject()</code> garantit le partage de ton singleton.</li>
          <li><strong>Le formulaire filtre, l'entité garantit, le service retient, le routeur navigue :</strong> à chaque brique sa responsabilité unique (SRP).</li>
        </ol>
      </div>

      <!-- Pont vers le Bloc D (Séance 16) -->
      <div class="card-panel bridge-panel">
        <div class="bridge-header">
          <span class="bridge-icon">🚀</span>
          <div>
            <h3>Clôture du Bloc C &amp; Ouverture du Bloc D (Séance 16)</h3>
            <p>Félicitations ! Vous maîtrisez l'intégralité du socle réactif moderne sous Angular 22.</p>
          </div>
        </div>
        <div class="bridge-content">
          <p>
            Vous l'avez expérimenté dans la démo : <strong>actualiser la page (F5) efface toute la mémoire vive</strong> (RAM).
            En Séance 16, nous ouvrirons le <strong>Bloc D (Persistance des données)</strong> :
          </p>
          <ul>
            <li><strong>JSON &amp; Sérialisation :</strong> <code>JSON.stringify()</code>, <code>JSON.parse()</code> et le piège de la perte des méthodes de classe POO.</li>
            <li><strong>Résurrection d'objets :</strong> Reconstituer de vraies instances de classes avec leurs comportements à partir de chaînes brutes.</li>
            <li><strong>Survie hors mémoire :</strong> LocalStorage, Index &amp; Bases de données client (Dexie.js).</li>
          </ul>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .troubleshooting-panel, .toolbox-panel, .commandments-panel, .bridge-panel {
      display: flex;
      flex-direction: column;
      gap: 16px;

      .panel-header {
        display: flex;
        justify-content: space-between;
        align-items: center;

        h3 {
          font-size: 1.1rem;
          font-weight: 700;
          color: var(--text-main);
        }
      }
    }

    .table-responsive {
      overflow-x: auto;
    }

    .cheat-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 0.82rem;

      th {
        background: var(--bg-header);
        color: var(--text-dim);
        font-weight: 700;
        text-align: left;
        padding: 10px 14px;
        border-bottom: 1px solid var(--border-color);
        font-size: 0.76rem;
        letter-spacing: 0.05em;
        text-transform: uppercase;
      }

      td {
        padding: 12px 14px;
        border-bottom: 1px solid var(--border-subtle);
        vertical-align: middle;
        color: var(--text-muted);
        line-height: 1.45;
      }

      tr:hover td {
        background: var(--bg-card-hover);
      }
    }

    .symptom-tag {
      font-weight: 700;
      font-family: var(--font-mono);
      font-size: 0.82rem;
    }

    .symptom-sub {
      font-size: 0.72rem;
      color: var(--text-dim);
      margin-top: 2px;
    }

    .fix-code {
      code {
        background: var(--bg-code);
        color: #34d399;
        padding: 4px 8px;
        border-radius: 4px;
        border: 1px solid rgba(16, 185, 129, 0.25);
        font-size: 0.76rem;
        display: inline-block;
      }
    }

    .tools-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
      gap: 12px;
    }

    .tool-card {
      background: var(--bg-subtle);
      border: 1px solid var(--border-color);
      border-radius: 8px;
      padding: 12px 14px;
      display: flex;
      flex-direction: column;
      gap: 4px;

      .tool-name {
        font-family: var(--font-mono);
        font-size: 0.84rem;
        font-weight: 700;
        color: var(--ts-blue-light);
      }

      .tool-desc {
        font-size: 0.78rem;
        color: var(--text-muted);
        line-height: 1.4;

        code {
          color: var(--text-main);
        }
      }
    }

    .commandments-list {
      background: var(--bg-subtle);
      border: 1px solid var(--border-color);
      border-radius: 8px;
      padding: 16px 20px 16px 36px;
      display: flex;
      flex-direction: column;
      gap: 8px;
      font-size: 0.84rem;
      color: var(--text-muted);

      li {
        line-height: 1.5;

        strong {
          color: var(--text-main);
        }

        code {
          color: var(--ts-blue-light);
        }
      }
    }

    .bridge-panel {
      background: linear-gradient(135deg, rgba(147, 51, 234, 0.1), rgba(2, 132, 199, 0.1));
      border: 1px solid rgba(147, 51, 234, 0.35);

      .bridge-header {
        display: flex;
        align-items: center;
        gap: 14px;

        .bridge-icon {
          font-size: 2rem;
        }

        h3 {
          font-size: 1.15rem;
          font-weight: 800;
          color: var(--text-main);
          margin-bottom: 2px;
        }

        p {
          font-size: 0.82rem;
          color: var(--text-muted);
          margin: 0;
        }
      }

      .bridge-content {
        font-size: 0.84rem;
        color: var(--text-main);
        line-height: 1.55;

        ul {
          margin: 10px 0 0 20px;
          display: flex;
          flex-direction: column;
          gap: 6px;
          color: var(--text-muted);

          strong {
            color: var(--text-main);
          }
        }
      }
    }
  `]
})
export class CheatSheetSummaryComponent {
  readonly nav = inject(NavigationService);
}
