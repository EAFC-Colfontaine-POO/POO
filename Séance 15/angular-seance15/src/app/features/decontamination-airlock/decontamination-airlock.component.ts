import { Component, signal, computed, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DatePipe, JsonPipe } from '@angular/common';
import { InscriptionDTO, UserAccount, UserRole } from '../../core/models/user.model';
import { NavigationService } from '../../core/services/navigation.service';

@Component({
  selector: 'app-decontamination-airlock',
  standalone: true,
  imports: [FormsModule, DatePipe, JsonPipe],
  template: `
    <div class="module-container">
      <div class="module-header">
        <div class="module-tag">MODULE 01 · POURQUOI LES FORMULAIRES EN POO ?</div>
        <h2>Le Sas de Décontamination : DTO vs Entité Métier POO</h2>
        <p class="module-desc">
          En programmation orientée objet, un objet métier ne doit <strong>JAMAIS</strong> recevoir de données corrompues.
          Le formulaire agit comme un <strong>sas sanitaire</strong> : il filtre, valide et assainit la saisie humaine faillible avant d'instancier l'entité inviolable.
        </p>
      </div>

      <!-- Presets de test rapide -->
      <div class="card-panel presets-bar">
        <span class="preset-label">Scénarios de test rapide :</span>
        <div class="preset-buttons">
          <button class="btn-secondary" (click)="chargerScenario('valide')">
            🧪 1. Données Propres (Ada Lovelace)
          </button>
          <button class="btn-secondary" (click)="chargerScenario('nom-vide')">
            ⚠️ 2. Nom Vide (Invariant Rompu)
          </button>
          <button class="btn-secondary" (click)="chargerScenario('email-invalide')">
            ☣️ 3. Email sans @ (Invalide)
          </button>
          <button class="btn-danger" (click)="forcerCrashDirect()">
            💥 4. Crash Test Invariant (new direct)
          </button>
        </div>
      </div>

      <!-- Alerte de crash d'invariant si test direct forcé -->
      @if (crashDirectMessage()) {
        <div class="crash-alert-card">
          <div class="crash-header">
            <span class="crash-icon">🚨</span>
            <span class="crash-title">EXCEPTION METIER LEVÉE DANS LE CONSTRUCTEUR POO</span>
          </div>
          <div class="crash-body">
            <code>{{ crashDirectMessage() }}</code>
          </div>
          <p class="crash-desc">
            <strong>Conclusion pédagogique :</strong> Vous avez tenté de contourner le formulaire en faisant un <code>new UserAccount(...)</code> direct. L'entité s'est défendue immédiatement en levant une exception. C'est la preuve que <strong>le formulaire est indispensable</strong> pour protéger nos objets !
          </p>
        </div>
      }

      <!-- Visualiseur 3 Colonnes : Jungle -> Sas -> Laboratoire -->
      <div class="airlock-stage">
        <!-- 1. Jungle (DTO de saisie) -->
        <div class="stage-col jungle-col card-panel">
          <div class="col-header">
            <span class="zone-badge jungle">⚠️ DEHORS : LA JUNGLE</span>
            <h3>1. InscriptionDTO (Données Brutes)</h3>
            <p>Données saisies par un humain faillible (tolère le doute et l'incomplet).</p>
          </div>

          <div class="form-group">
            <label class="form-label">
              <span>Nom complet de l'utilisateur :</span>
              <span class="status-indicator" [class.ok]="isNomOk()">
                {{ isNomOk() ? '✓ Conforme (>= 3 car.)' : '✗ Trop court' }}
              </span>
            </label>
            <input 
              type="text" 
              class="form-control" 
              [(ngModel)]="dto.nomComplet" 
              placeholder="Ex: Hedy Lamarr" 
            />
          </div>

          <div class="form-group">
            <label class="form-label">
              <span>Adresse email :</span>
              <span class="status-indicator" [class.ok]="isEmailOk()">
                {{ isEmailOk() ? '✓ Conforme' : '✗ Email invalide' }}
              </span>
            </label>
            <input 
              type="email" 
              class="form-control" 
              [(ngModel)]="dto.email" 
              placeholder="hedy@nexus.org" 
            />
          </div>

          <div class="form-group">
            <label class="form-label">Rôle sollicité :</label>
            <select class="form-control" [(ngModel)]="dto.role">
              <option value="MEMBRE">Membre régulier</option>
              <option value="MODERATEUR">Modérateur d'espace</option>
              <option value="ADMINISTRATEUR">Administrateur système</option>
            </select>
          </div>

          <div class="dto-preview">
            <div class="preview-title">État mémoire InscriptionDTO :</div>
            <pre>{{ dto | json }}</pre>
          </div>
        </div>

        <!-- 2. La Porte du Sas (fromDTO) -->
        <div class="stage-col airlock-door-col">
          <div class="door-mechanism" [class.unlocked]="isAirlockPassable()">
            <div class="door-status-badge">
              @if (isAirlockPassable()) {
                <span class="badge badge-success">✓ Sas Déverrouillé</span>
              } @else {
                <span class="badge badge-red">🔒 Sas Verrouillé (Alerte Sanitaire)</span>
              }
            </div>

            <div class="door-icon-box">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
              </svg>
            </div>

            <div class="door-label">
              <strong>UserAccount.fromDTO(dto)</strong>
              <small>La seule porte d'usine autorisée</small>
            </div>

            <button 
              class="btn-primary airlock-btn" 
              [disabled]="!isAirlockPassable()"
              (click)="traverserSas()"
            >
              🚀 Franchir le Sas &amp; Créer l'Entité
            </button>

            @if (!isAirlockPassable()) {
              <div class="reasons-list">
                @if (!isNomOk()) { <span>• Nom >= 3 caractères requis</span> }
                @if (!isEmailOk()) { <span>• Email valide requis</span> }
              </div>
            }
          </div>
        </div>

        <!-- 3. Laboratoire (Entité POO) -->
        <div class="stage-col lab-col card-panel">
          <div class="col-header">
            <span class="zone-badge lab">🚿 DEDANS : LE LABORATOIRE</span>
            <h3>2. Instance UserAccount (Entité POO)</h3>
            <p>Objet métier inviolable, doté d'invariants et de comportements.</p>
          </div>

          @if (compteCree(); as compte) {
            <div class="entity-card">
              <div class="entity-header">
                <div class="entity-avatar">{{ compte.initials }}</div>
                <div class="entity-info">
                  <div class="entity-name">{{ compte.nomComplet }}</div>
                  <div class="entity-id">{{ compte.id }}</div>
                </div>
                <span class="badge badge-purple">{{ compte.role }}</span>
              </div>

              <div class="entity-details">
                <div class="detail-row">
                  <span class="detail-key">Email vérifié :</span>
                  <span class="detail-val">{{ compte.email }}</span>
                </div>
                <div class="detail-row">
                  <span class="detail-key">Date de création :</span>
                  <span class="detail-val">{{ compte.dateInscription | date:'dd/MM/yyyy HH:mm:ss' }}</span>
                </div>
                <div class="detail-row">
                  <span class="detail-key">Statut invariant :</span>
                  <span class="badge badge-success">100% Intègre &amp; Protégé</span>
                </div>
              </div>
            </div>
          } @else {
            <div class="empty-lab-placeholder">
              <div class="placeholder-icon">🔬</div>
              <div class="placeholder-title">Aucune entité créée pour l'instant</div>
              <p>Renseignez des données valides dans la Jungle et cliquez sur « Franchir le Sas ».</p>
            </div>
          }

          <div class="lab-quote">
            💡 <strong>Règle d'or :</strong> « Le DTO accepte le doute ; l'entité exige la perfection. »
          </div>
        </div>
      </div>

      <!-- Passerelle vers les exercices -->
      <div class="card-panel practice-callout">
        <div class="callout-content">
          <div class="callout-icon">💻</div>
          <div class="callout-text">
            <h4>Mettez ce principe en pratique dans Monaco Editor</h4>
            <p>L'exercice <strong>4.2</strong> vous entraîne à instancier <code>UserAccount.fromDTO()</code> exclusivement à l'intérieur du callback sécurisé de <code>submit()</code>.</p>
          </div>
        </div>
        <button class="btn-primary" (click)="nav.setTab('workshops-lab')">
          Ouvrir l'Atelier 4.2
        </button>
      </div>
    </div>
  `,
  styles: [`
    .presets-bar {
      display: flex;
      align-items: center;
      gap: 12px;
      flex-wrap: wrap;
      padding: 12px 18px;

      .preset-label {
        font-size: 0.82rem;
        font-weight: 700;
        color: var(--text-muted);
      }

      .preset-buttons {
        display: flex;
        gap: 8px;
        flex-wrap: wrap;
      }
    }

    .crash-alert-card {
      background: rgba(239, 68, 68, 0.15);
      border: 1px solid #ef4444;
      border-radius: 10px;
      padding: 16px 20px;
      display: flex;
      flex-direction: column;
      gap: 8px;
      animation: shake 0.3s ease;

      .crash-header {
        display: flex;
        align-items: center;
        gap: 8px;
        font-weight: 800;
        color: #f87171;
        font-size: 0.9rem;
      }

      code {
        background: #18090d;
        color: #fca5a5;
        padding: 8px 12px;
        border-radius: 6px;
        display: block;
        font-size: 0.85rem;
      }

      .crash-desc {
        font-size: 0.82rem;
        color: #fecaca;
        margin: 0;
      }
    }

    @keyframes shake {
      0%, 100% { transform: translateX(0); }
      20%, 60% { transform: translateX(-6px); }
      40%, 80% { transform: translateX(6px); }
    }

    .airlock-stage {
      display: grid;
      grid-template-columns: 1fr 220px 1fr;
      gap: 16px;
      align-items: stretch;
    }

    .stage-col {
      display: flex;
      flex-direction: column;
      gap: 14px;
    }

    .col-header {
      display: flex;
      flex-direction: column;
      gap: 4px;

      h3 {
        font-size: 1.05rem;
        font-weight: 700;
        color: var(--text-main);
      }

      p {
        font-size: 0.78rem;
        color: var(--text-dim);
      }
    }

    .zone-badge {
      font-size: 0.68rem;
      font-weight: 800;
      letter-spacing: 0.08em;
      padding: 3px 8px;
      border-radius: 4px;
      width: fit-content;

      &.jungle {
        background: rgba(245, 158, 11, 0.15);
        color: #fbbf24;
        border: 1px solid rgba(245, 158, 11, 0.3);
      }

      &.lab {
        background: rgba(16, 185, 129, 0.15);
        color: #34d399;
        border: 1px solid rgba(16, 185, 129, 0.3);
      }
    }

    .status-indicator {
      font-size: 0.72rem;
      font-weight: 600;
      color: #f87171;

      &.ok {
        color: #34d399;
      }
    }

    .dto-preview {
      background: var(--bg-code);
      border: 1px solid var(--border-color);
      border-radius: 6px;
      padding: 10px;

      .preview-title {
        font-size: 0.7rem;
        font-family: var(--font-mono);
        color: var(--text-dim);
        margin-bottom: 4px;
      }

      pre {
        margin: 0;
        font-size: 0.75rem;
        color: var(--ts-blue-light);
      }
    }

    /* Porte centrale du Sas */
    .airlock-door-col {
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .door-mechanism {
      background: var(--bg-card);
      border: 2px dashed rgba(239, 68, 68, 0.4);
      border-radius: 12px;
      padding: 20px 14px;
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      gap: 12px;
      width: 100%;
      transition: all 0.25s;

      &.unlocked {
        border: 2px solid rgba(16, 185, 129, 0.6);
        background: rgba(16, 185, 129, 0.05);

        .door-icon-box {
          color: #10b981;
          transform: scale(1.1);
        }
      }

      .door-icon-box {
        color: #ef4444;
        transition: transform 0.25s;
      }

      .door-label {
        font-size: 0.78rem;
        display: flex;
        flex-direction: column;
        gap: 2px;
        color: var(--text-main);

        small {
          color: var(--text-dim);
          font-size: 0.7rem;
        }
      }

      .airlock-btn {
        width: 100%;
        font-size: 0.8rem;
        padding: 8px 10px;
      }

      .reasons-list {
        display: flex;
        flex-direction: column;
        gap: 2px;
        font-size: 0.7rem;
        color: #f87171;
      }
    }

    /* Entité Card dans le labo */
    .entity-card {
      background: var(--bg-subtle);
      border: 1px solid rgba(16, 185, 129, 0.3);
      border-radius: 8px;
      padding: 14px;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .entity-header {
      display: flex;
      align-items: center;
      gap: 10px;

      .entity-avatar {
        width: 40px;
        height: 40px;
        border-radius: 50%;
        background: linear-gradient(135deg, #0284c7, #10b981);
        color: #ffffff;
        font-weight: 800;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 0.85rem;
      }

      .entity-info {
        flex: 1;

        .entity-name {
          font-weight: 700;
          font-size: 0.95rem;
          color: var(--text-main);
        }

        .entity-id {
          font-family: var(--font-mono);
          font-size: 0.72rem;
          color: var(--ts-blue-light);
        }
      }
    }

    .entity-details {
      display: flex;
      flex-direction: column;
      gap: 6px;
      border-top: 1px solid var(--border-subtle);
      padding-top: 10px;

      .detail-row {
        display: flex;
        justify-content: space-between;
        align-items: center;
        font-size: 0.78rem;

        .detail-key {
          color: var(--text-dim);
        }

        .detail-val {
          color: var(--text-main);
          font-family: var(--font-mono);
        }
      }
    }

    .empty-lab-placeholder {
      padding: 30px 16px;
      text-align: center;
      background: var(--bg-subtle);
      border-radius: 8px;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 8px;

      .placeholder-icon {
        font-size: 2rem;
      }

      .placeholder-title {
        font-size: 0.9rem;
        font-weight: 700;
        color: var(--text-muted);
      }

      p {
        font-size: 0.76rem;
        color: var(--text-dim);
        max-width: 280px;
      }
    }

    .lab-quote {
      font-size: 0.78rem;
      color: var(--text-dim);
      font-style: italic;
      padding: 8px 12px;
      background: var(--bg-app);
      border-radius: 6px;
      border-left: 3px solid #10b981;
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
export class DecontaminationAirlockComponent {
  readonly nav = inject(NavigationService);

  private readonly _nomComplet = signal<string>('Ada Lovelace');
  private readonly _email = signal<string>('ada@nexus.org');
  private readonly _role = signal<UserRole>('ADMINISTRATEUR');

  readonly dto: InscriptionDTO & { role: UserRole };

  readonly compteCree = signal<UserAccount | null>(null);
  readonly crashDirectMessage = signal<string | null>(null);

  readonly isNomOk = computed(() => {
    const val = this._nomComplet();
    return Boolean(val && val.trim().length >= 3);
  });

  readonly isEmailOk = computed(() => {
    const val = this._email();
    return Boolean(val && val.includes('@') && val.includes('.'));
  });

  readonly isAirlockPassable = computed(() => {
    return this.isNomOk() && this.isEmailOk();
  });

  constructor() {
    const parent = this;
    this.dto = {
      get nomComplet() { return parent._nomComplet(); },
      set nomComplet(v: string) { parent._nomComplet.set(v ?? ''); },
      get email() { return parent._email(); },
      set email(v: string) { parent._email.set(v ?? ''); },
      get role() { return parent._role(); },
      set role(v: UserRole) { parent._role.set(v); }
    };
  }

  chargerScenario(mode: 'valide' | 'nom-vide' | 'email-invalide'): void {
    this.crashDirectMessage.set(null);
    if (mode === 'valide') {
      this.dto.nomComplet = 'Ada Lovelace';
      this.dto.email = 'ada@nexus.org';
      this.dto.role = 'ADMINISTRATEUR';
    } else if (mode === 'nom-vide') {
      this.dto.nomComplet = '';
      this.dto.email = 'inconnu@nexus.org';
    } else if (mode === 'email-invalide') {
      this.dto.nomComplet = 'Jean Sans-Arobase';
      this.dto.email = 'jean-sans-arobase';
    }
  }

  traverserSas(): void {
    this.crashDirectMessage.set(null);
    if (!this.isAirlockPassable()) {
      return;
    }
    const nouvelleEntite = UserAccount.fromDTO(this.dto);
    this.compteCree.set(nouvelleEntite);
  }

  forcerCrashDirect(): void {
    try {
      // Tentative illicite de créer une entité directement avec données corrompues
      new UserAccount('USR-CRASH', '', 'pas-un-email');
      this.crashDirectMessage.set(null);
    } catch (err: any) {
      this.crashDirectMessage.set(err.message);
    }
  }
}
