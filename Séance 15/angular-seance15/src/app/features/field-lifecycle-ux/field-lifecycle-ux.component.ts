import { Component, signal, computed, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { JsonPipe } from '@angular/common';
import { NavigationService } from '../../core/services/navigation.service';

@Component({
  selector: 'app-field-lifecycle-ux',
  standalone: true,
  imports: [FormsModule, JsonPipe],
  template: `
    <div class="module-container">
      <div class="module-header">
        <div class="module-tag">MODULE 04 · CYCLE DE VIE D'UN CHAMP &amp; ERGONOMIE</div>
        <h2>Moniteur d'État de Champ &amp; La Règle d'Or UX</h2>
        <p class="module-desc">
          Chaque contrôle de saisie expose des signaux réactifs atomiques (<code>value</code>, <code>touched</code>, <code>dirty</code>, <code>invalid</code>, <code>errors</code>).
          Appliquez la règle d'or UX : <strong>ne jamais agresser l'utilisateur avec du rouge avant qu'il n'ait quitté le champ</strong>.
        </p>
      </div>

      <!-- Moniteur d'État de Champ en Direct -->
      <div class="card-panel monitor-panel">
        <div class="monitor-header">
          <h3>Tableau de Bord des Signaux Réactifs (FieldState)</h3>
          <div class="action-buttons">
            <button class="btn-secondary" (click)="simulerFocus()">1. Focus</button>
            <button class="btn-secondary" (click)="simulerFrappe('a')">2. Frappe 'a'</button>
            <button class="btn-secondary" (click)="simulerBlur()">3. Blur (Sortie)</button>
            <button class="btn-ghost" (click)="reinitialiserTout()">🔄 Remise à zéro</button>
          </div>
        </div>

        <div class="monitor-grid">
          <!-- Le champ interactif -->
          <div class="interactive-field-box">
            <label class="form-label">
              <span>Adresse Email Professionnelle :</span>
              <span class="champ-badge" [class.badge-valid]="valid()" [class.badge-invalid]="invalid()">
                {{ valid() ? 'VALIDE' : 'INVALIDE' }}
              </span>
            </label>

            <input 
              type="email" 
              class="form-control field-input" 
              [class.is-invalid]="invalid() && touched()"
              [class.is-valid]="valid() && dirty()"
              [value]="valeur()" 
              (focus)="onInputFocus()"
              (input)="onInputChange($event)"
              (blur)="onInputBlur()"
              placeholder="Tapez une adresse (ex: ada@nexus.org)..." 
            />

            <!-- Message d'erreur selon la règle d'or -->
            @if (touched() && invalid()) {
              <div class="invalid-feedback">
                @for (err of errors(); track err.kind) {
                  <div>• {{ err.message }}</div>
                }
              </div>
            } @else if (valid() && dirty()) {
              <div class="valid-feedback">✓ Adresse email conforme aux invariants.</div>
            }
          </div>

          <!-- Les Signaux Réactifs en Direct -->
          <div class="signals-radar">
            <div class="radar-card" [class.active]="valeur().length > 0">
              <div class="radar-title">value()</div>
              <div class="radar-value font-mono">"{{ valeur() }}"</div>
              <div class="radar-desc">Valeur actuelle saisie</div>
            </div>

            <div class="radar-card" [class.active]="touched()">
              <div class="radar-title">touched()</div>
              <div class="radar-value" [class.text-green]="touched()">{{ touched() ? 'true' : 'false' }}</div>
              <div class="radar-desc">Champ visité puis quitté (blur)</div>
            </div>

            <div class="radar-card" [class.active]="dirty()">
              <div class="radar-title">dirty()</div>
              <div class="radar-value" [class.text-amber]="dirty()">{{ dirty() ? 'true' : 'false' }}</div>
              <div class="radar-desc">L'utilisateur a tapé une touche</div>
            </div>

            <div class="radar-card" [class.active-valid]="valid()" [class.active-invalid]="invalid()">
              <div class="radar-title">valid() / invalid()</div>
              <div class="radar-value font-mono">
                <span [class.text-green]="valid()">{{ valid() }}</span> / <span [class.text-red]="invalid()">{{ invalid() }}</span>
              </div>
              <div class="radar-desc">Conformité aux règles</div>
            </div>

            <div class="radar-card full-span" [class.active-errors]="errors().length > 0">
              <div class="radar-title">errors()</div>
              <div class="radar-value font-mono">
                @if (errors().length === 0) {
                  <span class="text-green">[] (Zéro erreur active)</span>
                } @else {
                  <span class="text-red">{{ errors() | json }}</span>
                }
              </div>
              <div class="radar-desc">Tableau d'objets &#123; kind, message &#125;</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Comparateur UX : Sans Pitié vs Professionnel -->
      <div class="card-panel comparator-panel">
        <div class="comparator-header">
          <h3>Comparateur UX : « Sans Pitié » vs « Professionnel »</h3>
          <p>Observez la différence d'accueil entre un formulaire junior et un formulaire professionnel.</p>
        </div>

        <div class="comparator-grid">
          <!-- Mode A : Sans Pitié (Erreur classique) -->
          <div class="compare-card pitiless-card">
            <div class="compare-header">
              <span class="badge badge-red">❌ MODE A : SANS PITIÉ</span>
              <h4>Condition : <code>&#64;if (champ.invalid())</code></h4>
            </div>

            <div class="preview-form">
              <div class="form-group">
                <label class="form-label">Email obligatoire :</label>
                <input type="text" class="form-control is-invalid" value="" readonly placeholder="invalide dès l'arrivée !" />
                <div class="invalid-feedback">
                  <div>• L'adresse email est requise !</div>
                  <div>• Format email incorrect !</div>
                </div>
              </div>
            </div>

            <div class="verdict-box red">
              <strong>Constat psychologique :</strong> L'utilisateur arrive sur une page neuve et se fait immédiatement « engueuler » par des bandeaux rouges alors qu'il n'a même pas encore touché son clavier.
            </div>
          </div>

          <!-- Mode B : Professionnel (Règle d'or) -->
          <div class="compare-card pro-card">
            <div class="compare-header">
              <span class="badge badge-success">⭐ MODE B : PROFESSIONNEL (RÈGLE D'OR)</span>
              <h4>Condition : <code>&#64;if (champ.touched() &amp;&amp; champ.invalid())</code></h4>
            </div>

            <div class="preview-form">
              <div class="form-group">
                <label class="form-label">Email obligatoire :</label>
                <input type="text" class="form-control" value="" readonly placeholder="Neutre et accueillant à l'ouverture" />
                <small class="text-dim">Aucune erreur affichée tant que l'utilisateur n'a pas quitté le champ.</small>
              </div>
            </div>

            <div class="verdict-box green">
              <strong>Bénéfice UX :</strong> L'interface est propre et bienveillante. Le rouge n'apparaît que si l'utilisateur visite le champ puis le quitte sans respecter les règles.
            </div>
          </div>
        </div>
      </div>

      <!-- Passerelle vers les exercices Labo 3 -->
      <div class="card-panel practice-callout">
        <div class="callout-content">
          <div class="callout-icon">💻</div>
          <div class="callout-text">
            <h4>Entraînez-vous sur les conditions dans Monaco Editor</h4>
            <p>Les exercices <strong>3.1 et 3.2</strong> vous font coder la fonction <code>doitAfficherErreur(champ)</code> et la boucle d'extraction des messages d'erreurs.</p>
          </div>
        </div>
        <button class="btn-primary" (click)="nav.setTab('workshops-lab')">
          Accéder aux Exercices 3.1 &amp; 3.2
        </button>
      </div>
    </div>
  `,
  styles: [`
    .monitor-panel {
      display: flex;
      flex-direction: column;
      gap: 16px;

      .monitor-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        flex-wrap: wrap;
        gap: 10px;

        h3 {
          font-size: 1.1rem;
          font-weight: 700;
          color: var(--text-main);
        }

        .action-buttons {
          display: flex;
          gap: 6px;
          flex-wrap: wrap;
        }
      }
    }

    .monitor-grid {
      display: grid;
      grid-template-columns: 360px 1fr;
      gap: 16px;
    }

    .interactive-field-box {
      background: var(--bg-subtle);
      border: 1px solid var(--border-color);
      border-radius: 8px;
      padding: 16px;
      display: flex;
      flex-direction: column;
      gap: 10px;

      .champ-badge {
        font-size: 0.68rem;
        font-weight: 800;
        padding: 2px 7px;
        border-radius: 4px;

        &.badge-valid {
          background: rgba(16, 185, 129, 0.15);
          color: #34d399;
          border: 1px solid rgba(16, 185, 129, 0.3);
        }

        &.badge-invalid {
          background: rgba(239, 68, 68, 0.15);
          color: #f87171;
          border: 1px solid rgba(239, 68, 68, 0.3);
        }
      }

      .field-input {
        font-size: 0.95rem;
      }
    }

    .signals-radar {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 10px;

      .radar-card {
        background: var(--bg-subtle);
        border: 1px solid var(--border-color);
        border-radius: 8px;
        padding: 12px 14px;
        display: flex;
        flex-direction: column;
        gap: 3px;
        transition: all 0.2s;

        &.full-span {
          grid-column: 1 / -1;
        }

        .radar-title {
          font-family: var(--font-mono);
          font-size: 0.76rem;
          font-weight: 700;
          color: var(--text-dim);
        }

        .radar-value {
          font-size: 0.95rem;
          font-weight: 700;
          color: var(--text-main);
        }

        .radar-desc {
          font-size: 0.72rem;
          color: var(--text-muted);
        }

        &.active {
          border-color: rgba(49, 120, 198, 0.4);
        }

        &.active-valid {
          border-color: rgba(16, 185, 129, 0.4);
        }

        &.active-invalid {
          border-color: rgba(239, 68, 68, 0.4);
        }

        .text-green { color: #34d399; }
        .text-red { color: #f87171; }
        .text-amber { color: #fbbf24; }
      }
    }

    .comparator-panel {
      display: flex;
      flex-direction: column;
      gap: 14px;

      .comparator-header {
        h3 {
          font-size: 1.05rem;
          font-weight: 700;
          color: var(--text-main);
          margin-bottom: 2px;
        }
        p {
          font-size: 0.8rem;
          color: var(--text-dim);
        }
      }
    }

    .comparator-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;
    }

    .compare-card {
      background: var(--bg-subtle);
      border: 1px solid var(--border-color);
      border-radius: 8px;
      padding: 16px;
      display: flex;
      flex-direction: column;
      gap: 14px;

      .compare-header {
        display: flex;
        flex-direction: column;
        gap: 4px;

        h4 {
          font-size: 0.9rem;
          font-weight: 600;
          color: var(--text-main);

          code {
            color: var(--ts-blue-light);
          }
        }
      }

      .preview-form {
        background: var(--bg-app);
        padding: 12px;
        border-radius: 6px;
        border: 1px solid var(--border-subtle);
      }

      .verdict-box {
        font-size: 0.78rem;
        padding: 10px 12px;
        border-radius: 6px;
        line-height: 1.45;

        &.red {
          background: rgba(239, 68, 68, 0.1);
          color: #fca5a5;
          border-left: 3px solid #ef4444;
        }

        &.green {
          background: rgba(16, 185, 129, 0.1);
          color: #6ee7b7;
          border-left: 3px solid #10b981;
        }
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
export class FieldLifecycleUxComponent {
  readonly nav = inject(NavigationService);

  readonly valeur = signal<string>('');
  readonly touched = signal<boolean>(false);
  readonly dirty = signal<boolean>(false);

  readonly errors = computed(() => {
    const v = this.valeur().trim();
    const list: { kind: string; message: string }[] = [];

    if (!v) {
      list.push({ kind: 'required', message: "L'adresse email est requise." });
    } else {
      if (!v.includes('@') || !v.includes('.')) {
        list.push({ kind: 'email', message: "Format d'adresse email invalide." });
      }
      if (v.length < 5) {
        list.push({ kind: 'minLength', message: "L'adresse doit compter au moins 5 caractères." });
      }
    }

    return list;
  });

  readonly valid = computed(() => this.errors().length === 0);
  readonly invalid = computed(() => !this.valid());

  onInputFocus(): void {
    // Le focus ne passe pas encore touched à true : c'est le blur qui marque la sortie
  }

  onInputChange(event: Event): void {
    const val = (event.target as HTMLInputElement).value;
    this.valeur.set(val);
    this.dirty.set(true);
  }

  onInputBlur(): void {
    this.touched.set(true);
  }

  simulerFocus(): void {
    // Simulation focus
  }

  simulerFrappe(char: string): void {
    this.valeur.update(v => v + char);
    this.dirty.set(true);
  }

  simulerBlur(): void {
    this.touched.set(true);
  }

  reinitialiserTout(): void {
    this.valeur.set('');
    this.touched.set(false);
    this.dirty.set(false);
  }
}
