import { Component, signal, computed, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { JsonPipe } from '@angular/common';
import { NavigationService } from '../../core/services/navigation.service';

interface ContactDTO {
  nom: string;
  email: string;
}

@Component({
  selector: 'app-signal-forms-intro',
  standalone: true,
  imports: [FormsModule, JsonPipe],
  template: `
    <div class="module-container">
      <div class="module-header">
        <div class="module-tag">MODULE 03 · LE FORMULAIRE GREFFÉ SUR LE SIGNAL</div>
        <h2>Signal Forms : form() &amp; Zéro Duplication d'État</h2>
        <p class="module-desc">
          En Angular 22, vos formulaires ne dupliquent plus vos données dans un objet <code>FormGroup</code> parallèle.
          <code>form(monSignal)</code> se greffe directement sur votre signal mutable existant.
        </p>
      </div>

      <!-- Inspecteur Réactif Côte à Côte -->
      <div class="card-panel inspector-panel">
        <div class="inspector-header">
          <h3>Inspecteur d'État Vivant : HTML ➔ form() ➔ Signal</h3>
          <span class="badge badge-success">Zéro Duplication d'État</span>
        </div>

        <div class="inspector-grid">
          <!-- Colonne 1 : Le Formulaire HTML interactif -->
          <div class="grid-col form-col">
            <div class="col-title">
              <span class="step-num">1</span>
              <span>Champs HTML avec [formField]</span>
            </div>

            <div class="form-group">
              <label class="form-label">
                <span>[formField]="formulaire.nom"</span>
                <span class="badge" [class.badge-success]="nomValide()" [class.badge-red]="!nomValide()">
                  {{ nomValide() ? 'Valide' : 'Requis' }}
                </span>
              </label>
              <input 
                type="text" 
                class="form-control" 
                [class.is-invalid]="!nomValide() && touchedNom()"
                [value]="donnees().nom" 
                (input)="onNomChange($event)"
                (blur)="touchedNom.set(true)"
                placeholder="Ex: Margaret Hamilton" 
              />
              @if (!nomValide() && touchedNom()) {
                <div class="invalid-feedback">Le nom complet est obligatoire.</div>
              }
            </div>

            <div class="form-group">
              <label class="form-label">
                <span>[formField]="formulaire.email"</span>
                <span class="badge" [class.badge-success]="emailValide()" [class.badge-red]="!emailValide()">
                  {{ emailValide() ? 'Valide' : 'Invalide' }}
                </span>
              </label>
              <input 
                type="email" 
                class="form-control" 
                [class.is-invalid]="!emailValide() && touchedEmail()"
                [value]="donnees().email" 
                (input)="onEmailChange($event)"
                (blur)="touchedEmail.set(true)"
                placeholder="margaret@apollo.org" 
              />
              @if (!emailValide() && touchedEmail()) {
                <div class="invalid-feedback">Format d'adresse email incorrect.</div>
              }
            </div>

            <div class="col-summary">
              Tapez dans ces champs : vous modifiez <strong>directement</strong> le signal ci-contre.
            </div>
          </div>

          <!-- Colonne 2 : Diagramme d'aiguillage au centre -->
          <div class="grid-col sync-col">
            <div class="sync-animation-box">
              <div class="sync-arrow forward">➔</div>
              <div class="sync-label">
                <strong>ZÉRO COPIE</strong>
                <small>Projection réactive instantanée</small>
              </div>
              <div class="sync-arrow backward">⬅</div>
            </div>
          </div>

          <!-- Colonne 3 : Le Signal Source Réactif -->
          <div class="grid-col signal-col">
            <div class="col-title">
              <span class="step-num">2</span>
              <span>Le Signal Source donnees()</span>
            </div>

            <div class="signal-display">
              <div class="signal-code-header">
                <span>const donnees = signal&lt;ContactDTO&gt;(&#123; ... &#125;)</span>
                <span class="badge badge-ts">WritableSignal</span>
              </div>
              <pre class="json-box">{{ donnees() | json }}</pre>
            </div>

            <div class="telemetry-items">
              <div class="t-row">
                <span class="t-k">formulaire().valid() :</span>
                <span class="t-v" [class.text-green]="formulaireValide()" [class.text-red]="!formulaireValide()">
                  {{ formulaireValide() ? 'true (Conforme)' : 'false (Erreurs)' }}
                </span>
              </div>
              <div class="t-row">
                <span class="t-k">formulaire().touched() :</span>
                <span class="t-v">{{ (touchedNom() || touchedEmail()) ? 'true' : 'false' }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Vérificateur de Typage Strict TypeScript -->
      <div class="card-panel typing-panel">
        <div class="typing-header">
          <div class="typing-title">
            <span class="typing-icon">🛡️</span>
            <h3>Vérificateur de Typage Strict : TypeScript veille sur vos clés</h3>
          </div>
          <span class="badge badge-ts">Compile-Time Safety</span>
        </div>

        <p class="typing-desc">
          Dans l'ancien <code>FormGroup</code>, les noms de champs étaient de simples chaînes non vérifiées (ex: <code>form.get('nomm')</code> renvoyait <code>null</code> en silence au runtime). 
          Avec Signal Forms, <strong>toute faute de frappe est bloquée dès la compilation</strong>.
        </p>

        <div class="typing-simulator">
          <div class="test-keys-bar">
            <span class="test-label">Testez une clé de champ :</span>
            <button 
              class="btn-secondary" 
              [class.active]="selectedKey() === 'nom'"
              (click)="selectedKey.set('nom')"
            >
              ✓ f.nom (Clé exacte)
            </button>
            <button 
              class="btn-secondary" 
              [class.active]="selectedKey() === 'email'"
              (click)="selectedKey.set('email')"
            >
              ✓ f.email (Clé exacte)
            </button>
            <button 
              class="btn-secondary danger" 
              [class.active]="selectedKey() === 'nomm'"
              (click)="selectedKey.set('nomm')"
            >
              ❌ f.nomm (Faute de frappe)
            </button>
            <button 
              class="btn-secondary danger" 
              [class.active]="selectedKey() === 'courriel'"
              (click)="selectedKey.set('courriel')"
            >
              ❌ f.courriel (Clé inexistante)
            </button>
          </div>

          <div class="ide-diagnostic-box" [class.error-box]="isKeyError()">
            <div class="diag-header">
              <span class="file-name">contact.component.ts</span>
              <span class="status-tag">{{ isKeyError() ? 'Erreur TS2339' : 'TypeCheck OK' }}</span>
            </div>

            <div class="diag-code">
              <code>form(this.donnees, (f) => &#123;</code>
              <code class="code-line" [class.error-line]="isKeyError()">
                &nbsp;&nbsp;required(<strong>f.{{ selectedKey() }}</strong>, &#123; message: 'Obligatoire' &#125;);
              </code>
              <code>&#125;);</code>
            </div>

            @if (isKeyError()) {
              <div class="ts-error-msg">
                <strong>TypeScript TS2339 :</strong> Property '{{ selectedKey() }}' does not exist on type 'FieldTree&lt;ContactDTO&gt;'. Did you mean 'nom' or 'email' ?
              </div>
            } @else {
              <div class="ts-success-msg">
                ✓ Propriété reconnue et inférée avec son type exact. Autocomplétion active dans votre IDE.
              </div>
            }
          </div>
        </div>
      </div>

      <!-- Passerelle vers les exercices Labo 2 -->
      <div class="card-panel practice-callout">
        <div class="callout-content">
          <div class="callout-icon">💻</div>
          <div class="callout-text">
            <h4>Mettez ce principe en pratique dans Monaco Editor</h4>
            <p>Les exercices du <strong>Labo 2 (2.1 à 2.4)</strong> vous apprennent à initialiser <code>form()</code> et déclarer des validateurs <code>required</code>, <code>email</code>, <code>minLength</code> et <code>pattern</code>.</p>
          </div>
        </div>
        <button class="btn-primary" (click)="nav.setTab('workshops-lab')">
          Ouvrir le Labo 2 (Signal Forms)
        </button>
      </div>
    </div>
  `,
  styles: [`
    .inspector-panel {
      display: flex;
      flex-direction: column;
      gap: 16px;

      .inspector-header {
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

    .inspector-grid {
      display: grid;
      grid-template-columns: 1fr 180px 1fr;
      gap: 16px;
      align-items: stretch;
    }

    .grid-col {
      background: var(--bg-subtle);
      border: 1px solid var(--border-color);
      border-radius: 8px;
      padding: 16px;
      display: flex;
      flex-direction: column;
      gap: 12px;

      .col-title {
        display: flex;
        align-items: center;
        gap: 8px;
        font-weight: 700;
        font-size: 0.88rem;
        color: var(--text-main);

        .step-num {
          width: 22px;
          height: 22px;
          border-radius: 50%;
          background: var(--ts-blue);
          color: #fff;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.72rem;
        }
      }

      .col-summary {
        font-size: 0.76rem;
        color: var(--text-dim);
        border-top: 1px solid var(--border-subtle);
        padding-top: 8px;
        margin-top: auto;
      }
    }

    .sync-col {
      background: transparent;
      border: none;
      align-items: center;
      justify-content: center;
      padding: 0;

      .sync-animation-box {
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;
        gap: 6px;

        .sync-arrow {
          font-size: 1.8rem;
          color: var(--ts-blue-light);
          font-weight: 800;
        }

        .sync-label {
          display: flex;
          flex-direction: column;
          gap: 2px;
          font-size: 0.78rem;
          color: var(--text-main);

          small {
            font-size: 0.68rem;
            color: var(--text-dim);
          }
        }
      }
    }

    .signal-display {
      background: var(--bg-code);
      border: 1px solid var(--border-subtle);
      border-radius: 6px;
      overflow: hidden;

      .signal-code-header {
        background: var(--bg-header);
        padding: 6px 10px;
        font-family: var(--font-mono);
        font-size: 0.72rem;
        display: flex;
        justify-content: space-between;
        align-items: center;
        color: var(--text-muted);
      }

      .json-box {
        margin: 0;
        padding: 10px;
        font-size: 0.8rem;
        color: #38bdf8;
      }
    }

    .telemetry-items {
      display: flex;
      flex-direction: column;
      gap: 6px;
      font-size: 0.78rem;

      .t-row {
        display: flex;
        justify-content: space-between;
        padding: 4px 0;
        border-bottom: 1px solid var(--border-subtle);

        .t-k { color: var(--text-dim); }
        .t-v { font-family: var(--font-mono); font-weight: 600; }
        .text-green { color: #34d399; }
        .text-red { color: #f87171; }
      }
    }

    .typing-panel {
      display: flex;
      flex-direction: column;
      gap: 14px;

      .typing-header {
        display: flex;
        justify-content: space-between;
        align-items: center;

        .typing-title {
          display: flex;
          align-items: center;
          gap: 10px;

          h3 {
            font-size: 1.05rem;
            font-weight: 700;
            color: var(--text-main);
          }
        }
      }

      .typing-desc {
        font-size: 0.82rem;
        color: var(--text-muted);
        line-height: 1.5;
        max-width: 850px;
      }
    }

    .test-keys-bar {
      display: flex;
      gap: 8px;
      align-items: center;
      flex-wrap: wrap;
      margin-bottom: 12px;

      .test-label {
        font-size: 0.8rem;
        font-weight: 600;
        color: var(--text-dim);
      }

      .danger {
        color: #fca5a5;
        border-color: rgba(239, 68, 68, 0.4);

        &.active {
          background: #ef4444;
          color: #fff;
        }
      }
    }

    .ide-diagnostic-box {
      background: var(--bg-code);
      border: 1px solid var(--border-color);
      border-radius: 8px;
      overflow: hidden;

      &.error-box {
        border-color: #ef4444;
      }

      .diag-header {
        background: var(--bg-subtle);
        padding: 6px 12px;
        display: flex;
        justify-content: space-between;
        align-items: center;
        font-size: 0.75rem;
        font-family: var(--font-mono);
        color: var(--text-dim);
      }

      .diag-code {
        padding: 14px;
        display: flex;
        flex-direction: column;
        gap: 4px;
        font-family: var(--font-mono);
        font-size: 0.84rem;

        .error-line {
          color: #f87171;
          background: rgba(239, 68, 68, 0.1);
          padding: 2px 4px;
          border-radius: 4px;
          border-bottom: 2px wavy #ef4444;
        }
      }

      .ts-error-msg {
        background: rgba(239, 68, 68, 0.15);
        color: #fca5a5;
        padding: 10px 14px;
        font-size: 0.78rem;
        border-top: 1px solid rgba(239, 68, 68, 0.3);
        font-family: var(--font-mono);
      }

      .ts-success-msg {
        background: rgba(16, 185, 129, 0.12);
        color: #6ee7b7;
        padding: 10px 14px;
        font-size: 0.78rem;
        border-top: 1px solid rgba(16, 185, 129, 0.3);
      }
    }

    .practice-callout {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 16px;
      padding: 14px 20px;
      background: linear-gradient(90deg, rgba(2, 132, 199, 0.08), rgba(147, 51, 234, 0.08));

      .callout-content {
        display: flex;
        align-items: center;
        gap: 14px;

        .callout-icon {
          font-size: 1.5rem;
        }

        h4 {
          font-size: 0.95rem;
          font-weight: 700;
          color: var(--text-main);
          margin-bottom: 2px;
        }

        p {
          font-size: 0.8rem;
          color: var(--text-muted);
          margin: 0;
        }
      }
    }
  `]
})
export class SignalFormsIntroComponent {
  readonly nav = inject(NavigationService);

  readonly donnees = signal<ContactDTO>({
    nom: 'Margaret Hamilton',
    email: 'margaret@apollo.org'
  });

  readonly touchedNom = signal<boolean>(false);
  readonly touchedEmail = signal<boolean>(false);
  readonly selectedKey = signal<string>('nom');

  readonly nomValide = computed(() => {
    return Boolean(this.donnees().nom && this.donnees().nom.trim().length >= 3);
  });

  readonly emailValide = computed(() => {
    const m = this.donnees().email;
    return Boolean(m && m.includes('@') && m.includes('.'));
  });

  readonly formulaireValide = computed(() => {
    return this.nomValide() && this.emailValide();
  });

  readonly isKeyError = computed(() => {
    return this.selectedKey() === 'nomm' || this.selectedKey() === 'courriel';
  });

  onNomChange(event: Event): void {
    const val = (event.target as HTMLInputElement).value;
    this.donnees.update(d => ({ ...d, nom: val }));
  }

  onEmailChange(event: Event): void {
    const val = (event.target as HTMLInputElement).value;
    this.donnees.update(d => ({ ...d, email: val }));
  }
}
