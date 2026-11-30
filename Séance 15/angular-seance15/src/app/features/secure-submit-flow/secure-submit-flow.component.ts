import { Component, signal, computed, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UserAccount } from '../../core/models/user.model';
import { UserDirectoryService } from '../../core/services/user-directory.service';
import { NavigationService } from '../../core/services/navigation.service';

@Component({
  selector: 'app-secure-submit-flow',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="module-container">
      <div class="module-header">
        <div class="module-tag">MODULE 06 · SOUMISSION SÉCURISÉE &amp; ARCHITECTURE</div>
        <h2>Le Flux de Soumission submit() en 4 Étapes</h2>
        <p class="module-desc">
          La fonction <code>submit(formulaire, callback)</code> protège la suite de votre architecture logicielle :
          elle valide l'arbre complet, révèle les erreurs cachées en marquant tout en <code>touched</code>, et ne transmet que des données parfaites au domaine POO.
        </p>
      </div>

      <!-- Les 4 étapes du flux sous forme de stepper visuel -->
      <div class="card-panel stepper-panel">
        <div class="stepper-track">
          <div class="step-node" [class.active]="currentStep() >= 1" [class.current]="currentStep() === 1">
            <div class="node-circle">1</div>
            <div class="node-info">
              <span class="node-title">Clic Déclencheur</span>
              <span class="node-sub">Appel de submit()</span>
            </div>
          </div>
          <div class="step-connector" [class.filled]="currentStep() >= 2"></div>

          <div class="step-node" [class.active]="currentStep() >= 2" [class.current]="currentStep() === 2">
            <div class="node-circle">2</div>
            <div class="node-info">
              <span class="node-title">Validation Globale</span>
              <span class="node-sub">Marquage touched = true</span>
            </div>
          </div>
          <div class="step-connector" [class.filled]="currentStep() >= 3"></div>

          <div class="step-node" [class.active]="currentStep() >= 3" [class.current]="currentStep() === 3">
            <div class="node-circle">3</div>
            <div class="node-info">
              <span class="node-title">Sas POO &amp; Service</span>
              <span class="node-sub">fromDTO ➔ Singleton</span>
            </div>
          </div>
          <div class="step-connector" [class.filled]="currentStep() >= 4"></div>

          <div class="step-node" [class.active]="currentStep() >= 4" [class.current]="currentStep() === 4">
            <div class="node-circle">4</div>
            <div class="node-info">
              <span class="node-title">Anti-Double Clic</span>
              <span class="node-sub">submitting() réactif</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Simulateur Interactif de Soumission -->
      <div class="card-panel submit-sandbox">
        <div class="sandbox-header">
          <h3>Simulateur du Sas de Soumission</h3>
          <div class="preset-triggers">
            <button class="btn-secondary" (click)="chargerFormulaire(true)">Remplir Formulaire Valide</button>
            <button class="btn-secondary" (click)="chargerFormulaire(false)">Remplir Formulaire Invalide</button>
          </div>
        </div>

        <div class="sandbox-layout">
          <!-- Formulaire de test -->
          <div class="form-wrapper">
            <div class="form-group">
              <label class="form-label">Nom complet (>= 3 car.) :</label>
              <input 
                type="text" 
                class="form-control" 
                [class.is-invalid]="nomInvalide() && nomTouched()"
                [(ngModel)]="nom" 
                (blur)="nomTouched.set(true)"
                placeholder="Ex: Alan Turing" 
              />
              @if (nomInvalide() && nomTouched()) {
                <div class="invalid-feedback">Le nom complet doit compter au moins 3 caractères.</div>
              }
            </div>

            <div class="form-group">
              <label class="form-label">Email professionnel :</label>
              <input 
                type="email" 
                class="form-control" 
                [class.is-invalid]="emailInvalide() && emailTouched()"
                [(ngModel)]="email" 
                (blur)="emailTouched.set(true)"
                placeholder="alan@nexus.org" 
              />
              @if (emailInvalide() && emailTouched()) {
                <div class="invalid-feedback">Format d'adresse email invalide.</div>
              }
            </div>

            <div class="submit-action-box">
              <button 
                class="btn-primary btn-submit" 
                [disabled]="isSubmitting()"
                (click)="declencherSoumission()"
              >
                @if (isSubmitting()) {
                  <span class="spinner-small"></span>
                  <span>Enregistrement en cours (submitting)...</span>
                } @else {
                  <span>💾 Valider &amp; Soumettre le Formulaire</span>
                }
              </button>
              <small class="text-dim">
                État submitting() : <code>{{ isSubmitting() ? 'true (bouton verrouillé)' : 'false (au repos)' }}</code>
              </small>
            </div>
          </div>

          <!-- Journal de bord du routeur d'exécution -->
          <div class="execution-log-box">
            <div class="log-box-header">
              <span class="log-title">Journal d'Audit du Callback submit()</span>
              <span class="badge" [class.badge-success]="lastStatus() === 'SUCCES'" [class.badge-red]="lastStatus() === 'BLOQUE'">
                {{ lastStatus() }}
              </span>
            </div>

            <div class="log-entries">
              @for (entry of journal(); track $index) {
                <div class="log-row" [class]="entry.type">
                  <span class="log-time">{{ entry.time }}</span>
                  <span class="log-msg">{{ entry.message }}</span>
                </div>
              }
            </div>
          </div>
        </div>
      </div>

      <!-- Passerelle vers les exercices Labo 4 -->
      <div class="card-panel practice-callout">
        <div class="callout-content">
          <div class="callout-icon">💻</div>
          <div class="callout-text">
            <h4>Codez la fonction soumettre() dans Monaco Editor</h4>
            <p>Les exercices du <strong>Labo 4 (4.1 à 4.3)</strong> vous apprennent à envelopper le callback dans <code>submit()</code>, créer l'entité et verrouiller <code>[disabled]</code> avec <code>submitting()</code>.</p>
          </div>
        </div>
        <button class="btn-primary" (click)="nav.setTab('workshops-lab')">
          Accéder au Labo 4 (submit)
        </button>
      </div>
    </div>
  `,
  styles: [`
    .stepper-panel {
      padding: 20px 24px;
    }

    .stepper-track {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }

    .step-node {
      display: flex;
      align-items: center;
      gap: 12px;
      opacity: 0.5;
      transition: all 0.25s;

      &.active {
        opacity: 1;

        .node-circle {
          background: var(--ts-blue);
          color: #fff;
          border-color: var(--ts-blue);
        }
      }

      &.current {
        .node-circle {
          box-shadow: 0 0 0 4px rgba(49, 120, 198, 0.3);
          transform: scale(1.1);
        }
      }

      .node-circle {
        width: 34px;
        height: 34px;
        border-radius: 50%;
        background: var(--bg-subtle);
        border: 2px solid var(--border-color);
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: 800;
        font-size: 0.88rem;
        color: var(--text-muted);
        transition: all 0.25s;
      }

      .node-info {
        display: flex;
        flex-direction: column;

        .node-title {
          font-weight: 700;
          font-size: 0.85rem;
          color: var(--text-main);
        }

        .node-sub {
          font-size: 0.72rem;
          color: var(--text-dim);
        }
      }
    }

    .step-connector {
      flex: 1;
      height: 2px;
      background: var(--border-color);
      transition: background 0.25s;

      &.filled {
        background: var(--ts-blue);
      }
    }

    .submit-sandbox {
      display: flex;
      flex-direction: column;
      gap: 16px;

      .sandbox-header {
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

        .preset-triggers {
          display: flex;
          gap: 8px;
        }
      }
    }

    .sandbox-layout {
      display: grid;
      grid-template-columns: 380px 1fr;
      gap: 16px;
    }

    .form-wrapper {
      background: var(--bg-subtle);
      border: 1px solid var(--border-color);
      border-radius: 8px;
      padding: 16px;
      display: flex;
      flex-direction: column;
      gap: 12px;

      .submit-action-box {
        display: flex;
        flex-direction: column;
        gap: 6px;
        margin-top: 6px;

        .btn-submit {
          width: 100%;
          padding: 10px 16px;
          font-size: 0.88rem;
        }
      }
    }

    .execution-log-box {
      background: var(--bg-code);
      border: 1px solid var(--border-color);
      border-radius: 8px;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      min-height: 260px;

      .log-box-header {
        background: var(--bg-subtle);
        padding: 8px 14px;
        display: flex;
        justify-content: space-between;
        align-items: center;
        border-bottom: 1px solid var(--border-color);

        .log-title {
          font-family: var(--font-mono);
          font-size: 0.76rem;
          font-weight: 700;
          color: var(--text-muted);
        }
      }

      .log-entries {
        padding: 12px 16px;
        overflow-y: auto;
        display: flex;
        flex-direction: column;
        gap: 6px;
        font-family: var(--font-mono);
        font-size: 0.78rem;

        .log-row {
          display: flex;
          gap: 8px;

          .log-time {
            color: var(--text-dim);
          }

          &.info { color: var(--ts-blue-light); }
          &.success { color: #34d399; font-weight: 700; }
          &.warn { color: #f87171; font-weight: 700; }
        }
      }
    }

    .spinner-small {
      width: 14px;
      height: 14px;
      border: 2px solid rgba(255, 255, 255, 0.3);
      border-top-color: #ffffff;
      border-radius: 50%;
      animation: spin 0.8s linear infinite;
      display: inline-block;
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
export class SecureSubmitFlowComponent {
  readonly nav = inject(NavigationService);
  readonly directory = inject(UserDirectoryService);

  private readonly _nom = signal<string>('Alan Turing');
  private readonly _email = signal<string>('alan@nexus.org');

  get nom(): string {
    return this._nom();
  }

  set nom(v: string) {
    this._nom.set(v ?? '');
  }

  get email(): string {
    return this._email();
  }

  set email(v: string) {
    this._email.set(v ?? '');
  }

  readonly nomTouched = signal<boolean>(false);
  readonly emailTouched = signal<boolean>(false);

  readonly isSubmitting = signal<boolean>(false);
  readonly currentStep = signal<number>(1);
  readonly lastStatus = signal<'EN ATTENTE' | 'SUCCES' | 'BLOQUE'>('EN ATTENTE');

  readonly journal = signal<{ time: string; message: string; type: 'info' | 'success' | 'warn' }[]>([
    { time: '00:00:00', message: 'Système de soumission prêt. Cliquez sur « Valider & Soumettre ».', type: 'info' }
  ]);

  readonly nomInvalide = computed(() => !this._nom() || this._nom().trim().length < 3);
  readonly emailInvalide = computed(() => !this._email() || !this._email().includes('@') || !this._email().includes('.'));
  readonly isFormulaireInvalide = computed(() => this.nomInvalide() || this.emailInvalide());

  chargerFormulaire(valide: boolean): void {
    if (valide) {
      this.nom = 'Alan Turing';
      this.email = 'alan@nexus.org';
    } else {
      this.nom = 'Al'; // trop court
      this.email = 'alan-sans-arobase';
    }
    this.nomTouched.set(false);
    this.emailTouched.set(false);
    this.lastStatus.set('EN ATTENTE');
  }

  async declencherSoumission(): Promise<void> {
    const time = () => new Date().toLocaleTimeString();

    // Étape 1 : Clic
    this.currentStep.set(1);
    this.journal.update(j => [...j, { time: time(), message: 'Étape 1 : Appel déclenché à submit(this.formulaire, callback)', type: 'info' }]);

    // Étape 2 : Marquage automatique de tous les champs comme touched
    this.nomTouched.set(true);
    this.emailTouched.set(true);
    this.currentStep.set(2);
    this.journal.update(j => [...j, { time: time(), message: 'Étape 2 : Inspection de l\'arbre. Tous les champs passent à touched = true pour révéler les erreurs.', type: 'info' }]);

    if (this.isFormulaireInvalide()) {
      this.lastStatus.set('BLOQUE');
      this.journal.update(j => [
        ...j, 
        { time: time(), message: '🛑 ÉCHEC : Au moins une règle n\'est pas respectée. Le callback est ANNULÉ. Zéro donnée transmise au métier.', type: 'warn' }
      ]);
      return;
    }

    // Étape 3 : Exécution sécurisée
    this.currentStep.set(3);
    this.isSubmitting.set(true);
    this.journal.update(j => [...j, { time: time(), message: 'Étape 3 : Formulaire 100% valide. Exécution du callback protégé...', type: 'info' }]);

    try {
      await new Promise(r => setTimeout(r, 600));

      const nouveauCompte = UserAccount.fromDTO({ nomComplet: this.nom, email: this.email });
      this.directory.enregistrer(nouveauCompte);
      this.journal.update(j => [...j, { time: time(), message: `Entité créée avec succès : ${nouveauCompte.id} (${nouveauCompte.nomComplet}) enregistrée dans le singleton.`, type: 'success' }]);

      // Étape 4 : Fin soumission
      this.currentStep.set(4);
      this.lastStatus.set('SUCCES');
      this.journal.update(j => [...j, { time: time(), message: 'Étape 4 : submitting() repasse à false. Soumission terminée avec succès !', type: 'success' }]);
    } catch (err: any) {
      this.lastStatus.set('BLOQUE');
      this.journal.update(j => [...j, { time: time(), message: `🛑 Erreur inattendue : ${err?.message ?? err}`, type: 'warn' }]);
    } finally {
      this.isSubmitting.set(false);
    }
  }
}
