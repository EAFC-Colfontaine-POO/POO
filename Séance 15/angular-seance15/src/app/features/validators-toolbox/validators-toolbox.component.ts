import { Component, signal, computed, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { JsonPipe } from '@angular/common';
import { NavigationService } from '../../core/services/navigation.service';

@Component({
  selector: 'app-validators-toolbox',
  standalone: true,
  imports: [FormsModule, JsonPipe],
  template: `
    <div class="module-container">
      <div class="module-header">
        <div class="module-tag">MODULE 05 · RÈGLES DÉCLARATIVES &amp; FONCTIONS PURES</div>
        <h2>Boîte à Outils des Validateurs &amp; Validateur Maison</h2>
        <p class="module-desc">
          Angular 22 fournit un ensemble complet de validateurs prêts à l'emploi.
          Pour toute règle métier complexe, écrivez une fonction pure avec <code>validate()</code> : 
          retournez <code>undefined</code> si conforme, ou un objet <code>&#123; kind, message &#125;</code> en cas d'erreur.
        </p>
      </div>

      <!-- Catalogue interactif des 5 grands validateurs natifs -->
      <div class="card-panel catalog-panel">
        <div class="catalog-header">
          <h3>1. Le Catalogue Prêt à l'Emploi</h3>
          <span class="badge badge-ts">5 Validateurs Essentiels</span>
        </div>

        <div class="validators-grid">
          <!-- 1. required -->
          <div class="validator-tile">
            <div class="tile-top">
              <span class="val-name">required()</span>
              <span class="badge" [class.badge-success]="testRequired()" [class.badge-red]="!testRequired()">
                {{ testRequired() ? 'Valide' : 'Requis' }}
              </span>
            </div>
            <p>Vérifie que le champ n'est ni null, ni vide, ni constitué uniquement d'espaces.</p>
            <input 
              type="text" 
              class="form-control form-control-sm" 
              [(ngModel)]="valRequired" 
              placeholder="Valeur requise..." 
            />
          </div>

          <!-- 2. email -->
          <div class="validator-tile">
            <div class="tile-top">
              <span class="val-name">email()</span>
              <span class="badge" [class.badge-success]="testEmail()" [class.badge-red]="!testEmail()">
                {{ testEmail() ? 'Valide' : 'Format invalide' }}
              </span>
            </div>
            <p>Contrôle la syntaxe d'adresse email standard selon la RFC (arobase et point).</p>
            <input 
              type="text" 
              class="form-control form-control-sm" 
              [(ngModel)]="valEmail" 
              placeholder="hedy@nexus.org" 
            />
          </div>

          <!-- 3. minLength -->
          <div class="validator-tile">
            <div class="tile-top">
              <span class="val-name">minLength(4)</span>
              <span class="badge" [class.badge-success]="testMinLength()" [class.badge-red]="!testMinLength()">
                {{ testMinLength() ? 'Valide' : '< 4 car.' }}
              </span>
            </div>
            <p>Impose une longueur minimale de caractères sur une chaîne (ex: pseudo).</p>
            <input 
              type="text" 
              class="form-control form-control-sm" 
              [(ngModel)]="valMinLength" 
              placeholder="4 caractères min..." 
            />
          </div>

          <!-- 4. pattern (Code Postal Belge) -->
          <div class="validator-tile">
            <div class="tile-top">
              <span class="val-name">pattern(/^[1-9][0-9]&#123;3&#125;$/)</span>
              <span class="badge" [class.badge-success]="testPattern()" [class.badge-red]="!testPattern()">
                {{ testPattern() ? 'Code Postal OK' : '4 Chiffres requis' }}
              </span>
            </div>
            <p>Expression régulière : exemple du code postal belge à 4 chiffres (ex: 1000 Bruxelles).</p>
            <input 
              type="text" 
              class="form-control form-control-sm" 
              [(ngModel)]="valPattern" 
              placeholder="Ex: 1000, 4000..." 
            />
          </div>

          <!-- 5. min / max -->
          <div class="validator-tile full-width">
            <div class="tile-top">
              <span class="val-name">min(18) &amp; max(99)</span>
              <span class="badge" [class.badge-success]="testAge()" [class.badge-red]="!testAge()">
                {{ testAge() ? 'Âge Conforme' : 'Hors bornes (18-99)' }}
              </span>
            </div>
            <p>Bornes numériques strictes sur l'âge ou un montant.</p>
            <div class="d-flex gap-2 align-items-center">
              <input 
                type="number" 
                class="form-control form-control-sm" 
                [(ngModel)]="valAge" 
                min="0" 
                max="120" 
              />
              <span class="text-dim small">Valeur testée : {{ valAge }} an(s)</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Bac à sable validate() - Fonction Pure Métier -->
      <div class="card-panel custom-val-panel">
        <div class="custom-header">
          <div class="custom-title">
            <span class="custom-icon">🔬</span>
            <h3>2. Validateur Maison avec <code>validate()</code> (Fonction Pure)</h3>
          </div>
          <span class="badge badge-purple">Contrat : undefined vs &#123; kind, message &#125;</span>
        </div>

        <p class="custom-desc">
          Testez le validateur de robustesse de mot de passe en direct : 
          au moins <strong>8 caractères</strong>, au moins <strong>1 majuscule</strong> et au moins <strong>1 chiffre</strong>.
        </p>

        <div class="custom-sandbox-grid">
          <!-- Zone de saisie -->
          <div class="sandbox-input-col">
            <div class="form-group">
              <label class="form-label">Mot de passe à tester :</label>
              <input 
                type="text" 
                class="form-control" 
                [(ngModel)]="mdp" 
                placeholder="Tapez un mot de passe..." 
              />
            </div>

            <div class="form-group">
              <label class="form-label">Confirmation du mot de passe :</label>
              <input 
                type="text" 
                class="form-control" 
                [(ngModel)]="mdpConfirmation" 
                placeholder="Répétez le mot de passe..." 
              />
            </div>

            <!-- Liste des critères visuels -->
            <div class="checklist">
              <div class="check-item" [class.done]="mdp().length >= 8">
                <span>{{ mdp().length >= 8 ? '✓' : '○' }}</span>
                <span>Longueur >= 8 caractères (actuel : {{ mdp().length }})</span>
              </div>
              <div class="check-item" [class.done]="hasMajuscule()">
                <span>{{ hasMajuscule() ? '✓' : '○' }}</span>
                <span>Au moins 1 majuscule [A-Z]</span>
              </div>
              <div class="check-item" [class.done]="hasChiffre()">
                <span>{{ hasChiffre() ? '✓' : '○' }}</span>
                <span>Au moins 1 chiffre [0-9]</span>
              </div>
              <div class="check-item" [class.done]="isConformeConfirmation()">
                <span>{{ isConformeConfirmation() ? '✓' : '○' }}</span>
                <span>Confirmation identique au mot de passe</span>
              </div>
            </div>
          </div>

          <!-- Code du Validateur & Contrat de Retour en direct -->
          <div class="sandbox-output-col">
            <div class="code-box">
              <div class="code-header">
                <span>validate(f.motDePasse, (&#123; value &#125;) => &#123; ... &#125;)</span>
                <span class="badge badge-ts">Fonction Pure</span>
              </div>
              <pre>validate(f.motDePasse, (&#123; value &#125;) => &#123;
  const v = value();
  if (!v || v.length &lt; 8) return undefined;

  if (!/[A-Z]/.test(v) || !/[0-9]/.test(v)) &#123;
    return &#123;
      kind: 'tropFaible',
      message: 'Ajoutez au moins 1 majuscule et 1 chiffre.'
    &#125;;
  &#125;

  return undefined; // ✅ Conforme
&#125;);</pre>
            </div>

            <!-- Contrat de retour temps réel -->
            <div class="return-contract-box" [class.valid-contract]="validationMdpResult() === undefined">
              <div class="contract-label">Valeur renvoyée par la fonction validate() en ce moment :</div>
              @if (validationMdpResult() === undefined) {
                <div class="contract-result text-green font-mono">
                  undefined ➔ ✅ Règle respectée avec succès !
                </div>
              } @else {
                <div class="contract-result text-red font-mono">
                  {{ validationMdpResult() | json }}
                </div>
              }
            </div>
          </div>
        </div>
      </div>

      <!-- Passerelle vers les exercices Labo 3 -->
      <div class="card-panel practice-callout">
        <div class="callout-content">
          <div class="callout-icon">💻</div>
          <div class="callout-text">
            <h4>Codez vos validateurs personnalisés dans Monaco Editor</h4>
            <p>Les exercices <strong>3.3 et 3.4</strong> vous entraînent à coder le validateur de code promo <code>PROMO-</code> et le validateur de complexité de mot de passe.</p>
          </div>
        </div>
        <button class="btn-primary" (click)="nav.setTab('workshops-lab')">
          Accéder aux Exercices 3.3 &amp; 3.4
        </button>
      </div>
    </div>
  `,
  styles: [`
    .catalog-panel {
      display: flex;
      flex-direction: column;
      gap: 16px;

      .catalog-header {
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

    .validators-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 14px;
    }

    .validator-tile {
      background: var(--bg-subtle);
      border: 1px solid var(--border-color);
      border-radius: 8px;
      padding: 14px;
      display: flex;
      flex-direction: column;
      gap: 8px;

      &.full-width {
        grid-column: 1 / -1;
      }

      .tile-top {
        display: flex;
        justify-content: space-between;
        align-items: center;

        .val-name {
          font-family: var(--font-mono);
          font-weight: 700;
          font-size: 0.88rem;
          color: var(--ts-blue-light);
        }
      }

      p {
        font-size: 0.78rem;
        color: var(--text-muted);
        line-height: 1.4;
        margin: 0;
      }

      .form-control-sm {
        font-size: 0.82rem;
        padding: 6px 10px;
      }
    }

    .custom-val-panel {
      display: flex;
      flex-direction: column;
      gap: 16px;

      .custom-header {
        display: flex;
        justify-content: space-between;
        align-items: center;

        .custom-title {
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

      .custom-desc {
        font-size: 0.82rem;
        color: var(--text-muted);
        line-height: 1.5;
        max-width: 850px;
      }
    }

    .custom-sandbox-grid {
      display: grid;
      grid-template-columns: 360px 1fr;
      gap: 16px;
    }

    .sandbox-input-col {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .checklist {
      background: var(--bg-subtle);
      border: 1px solid var(--border-subtle);
      border-radius: 8px;
      padding: 12px;
      display: flex;
      flex-direction: column;
      gap: 6px;

      .check-item {
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 0.78rem;
        color: var(--text-dim);

        &.done {
          color: #34d399;
          font-weight: 600;
        }
      }
    }

    .sandbox-output-col {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .return-contract-box {
      background: var(--bg-subtle);
      border: 1px solid rgba(239, 68, 68, 0.35);
      border-radius: 8px;
      padding: 12px 16px;
      display: flex;
      flex-direction: column;
      gap: 4px;

      &.valid-contract {
        border-color: rgba(16, 185, 129, 0.4);
        background: rgba(16, 185, 129, 0.06);
      }

      .contract-label {
        font-size: 0.74rem;
        color: var(--text-dim);
      }

      .contract-result {
        font-size: 0.88rem;
        font-weight: 700;

        &.text-green { color: #34d399; }
        &.text-red { color: #f87171; }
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
export class ValidatorsToolboxComponent {
  readonly nav = inject(NavigationService);

  // Valeurs pour le catalogue
  private readonly _valRequired = signal<string>('NexusEnroll');
  get valRequired(): string { return this._valRequired(); }
  set valRequired(v: string) { this._valRequired.set(v ?? ''); }

  private readonly _valEmail = signal<string>('ada@nexus.org');
  get valEmail(): string { return this._valEmail(); }
  set valEmail(v: string) { this._valEmail.set(v ?? ''); }

  private readonly _valMinLength = signal<string>('Ada');
  get valMinLength(): string { return this._valMinLength(); }
  set valMinLength(v: string) { this._valMinLength.set(v ?? ''); }

  private readonly _valPattern = signal<string>('1000');
  get valPattern(): string { return this._valPattern(); }
  set valPattern(v: string) { this._valPattern.set(v ?? ''); }

  private readonly _valAge = signal<number>(25);
  get valAge(): number { return this._valAge(); }
  set valAge(v: number) { this._valAge.set(Number(v)); }

  // Valeurs pour le bac à sable validate()
  readonly mdp = signal<string>('Secret123');
  readonly mdpConfirmation = signal<string>('Secret123');

  // Tests catalogue
  readonly testRequired = computed(() => Boolean(this.valRequired && this.valRequired.trim().length > 0));
  readonly testEmail = computed(() => Boolean(this.valEmail && this.valEmail.includes('@') && this.valEmail.includes('.')));
  readonly testMinLength = computed(() => this.valMinLength.length >= 4);
  readonly testPattern = computed(() => /^[1-9][0-9]{3}$/.test(this.valPattern));
  readonly testAge = computed(() => this.valAge >= 18 && this.valAge <= 99);

  // Tests validate() maison
  readonly hasMajuscule = computed(() => /[A-Z]/.test(this.mdp()));
  readonly hasChiffre = computed(() => /[0-9]/.test(this.mdp()));
  readonly isConformeConfirmation = computed(() => {
    return Boolean(this.mdp() && this.mdp() === this.mdpConfirmation());
  });

  readonly validationMdpResult = computed(() => {
    const v = this.mdp();
    if (!v || v.length < 8) {
      return { kind: 'tropCourt', message: 'Au moins 8 caractères requis.' };
    }
    if (!/[A-Z]/.test(v) || !/[0-9]/.test(v)) {
      return { kind: 'tropFaible', message: 'Ajoutez au moins 1 majuscule et 1 chiffre.' };
    }
    if (this.mdp() !== this.mdpConfirmation()) {
      return { kind: 'mismatch', message: 'La confirmation ne correspond pas au mot de passe.' };
    }
    return undefined; // ✅ Conforme !
  });
}
