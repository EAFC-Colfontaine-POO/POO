import { Component, signal, computed, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NavigationService } from '../../core/services/navigation.service';

@Component({
  selector: 'app-ngmodel-laboratory',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="module-container">
      <div class="module-header">
        <div class="module-tag">MODULE 02 · HISTOIRE &amp; USAGES DU QUOTIDIEN</div>
        <h2>Les 3 Époques des Formulaires &amp; Le Laboratoire [(ngModel)]</h2>
        <p class="module-desc">
          Angular a traversé trois révolutions pour capter la saisie de l'utilisateur. 
          Découvrez la chronologie comparative et testez en direct la « banane dans une boîte » <code>[()]</code> pour vos filtres et prototypes rapides.
        </p>
      </div>

      <!-- Frise Chronologique des 3 Époques -->
      <div class="card-panel timeline-container">
        <div class="timeline-header">
          <span class="timeline-title">Frise Chronologique des Formulaires Angular (2016 ➔ 2026)</span>
        </div>

        <div class="timeline-grid">
          <!-- Époque 1 : Template-Driven -->
          <div 
            class="timeline-card epoch-1" 
            [class.selected]="selectedEpoch() === 1"
            (click)="selectedEpoch.set(1)"
          >
            <div class="epoch-badge">ÉPOQUE 1 · 2016+</div>
            <h4>Template-Driven Forms</h4>
            <div class="syntax-tag">[(ngModel)]</div>
            <p>La logique vit dans le template HTML. Simple, direct, bidirectionnel.</p>
            <div class="epoch-verdict good">
              🟢 Parfait pour 1-2 champs isolés (barre de recherche, filtre, toggle).
            </div>
          </div>

          <!-- Époque 2 : Reactive Forms -->
          <div 
            class="timeline-card epoch-2" 
            [class.selected]="selectedEpoch() === 2"
            (click)="selectedEpoch.set(2)"
          >
            <div class="epoch-badge">ÉPOQUE 2 · PATRIMOINE</div>
            <h4>Reactive Forms (RxJS)</h4>
            <div class="syntax-tag">FormGroup &amp; FormControl</div>
            <p>Arborescence impérative lourde, flux <code>valueChanges</code>, risque constant de fuite mémoire.</p>
            <div class="epoch-verdict warn">
              🟠 À reconnaître en entreprise, mais verbeux et déconnecté des Signaux.
            </div>
          </div>

          <!-- Époque 3 : Signal Forms -->
          <div 
            class="timeline-card epoch-3" 
            [class.selected]="selectedEpoch() === 3"
            (click)="selectedEpoch.set(3)"
          >
            <div class="epoch-badge">ÉPOQUE 3 · STANDARD MODERNE</div>
            <h4>Signal Forms (Angular 22)</h4>
            <div class="syntax-tag">form(signal, rules)</div>
            <p>Votre signal <strong>EST</strong> le formulaire. Zéro duplication, zéro RxJS, validation déclarative pure.</p>
            <div class="epoch-verdict pro">
              ⭐ Le standard universel pour tous vos formulaires métier.
            </div>
          </div>
        </div>
      </div>

      <!-- Explication de la "Banane dans une Boîte" [()] -->
      <div class="card-panel banana-panel">
        <div class="banana-header">
          <div class="banana-title">
            <span class="banana-icon">🍌📦</span>
            <h3>Anatomie de la « Banane dans une Boîte » <code>[(ngModel)]</code></h3>
          </div>
          <span class="badge badge-warning">Rappel Fondamental S13-S15</span>
        </div>

        <div class="banana-diagram">
          <div class="diagram-step in">
            <div class="step-symbol">[ ] (Boîte / Property Binding)</div>
            <div class="step-desc">Sens : <strong>Composant ➔ HTML</strong>. Alimente la propriété <code>[value]</code> de l'input.</div>
          </div>
          <div class="plus-sign">+</div>
          <div class="diagram-step out">
            <div class="step-symbol">( ) (Banane / Event Binding)</div>
            <div class="step-desc">Sens : <strong>HTML ➔ Composant</strong>. Écoute l'événement <code>(input)</code> et met à jour la variable.</div>
          </div>
          <div class="equals-sign">=</div>
          <div class="diagram-step total">
            <div class="step-symbol">[ ( ) ] (Liaison Bidirectionnelle)</div>
            <div class="step-desc">Synchronisation automatique continue entre la variable TypeScript et le DOM.</div>
          </div>
        </div>
      </div>

      <!-- Playground Interactif ngModel -->
      <div class="card-panel playground-panel">
        <div class="playground-header">
          <h3>Laboratoire Interactif : Barre de Recherche &amp; Filtre Réactif</h3>
          <p>Tapez un prénom ou une technologie pour observer la mise à jour réactive du filtre en temps réel.</p>
        </div>

        <div class="playground-body">
          <div class="input-row">
            <div class="input-wrapper">
              <span class="input-icon">🔍</span>
              <input 
                type="text" 
                class="form-control filter-input" 
                [(ngModel)]="recherche" 
                placeholder="Filtrer parmi les membres (ex: Ada, Alan, TypeScript...)" 
              />
            </div>
            <button class="btn-secondary" (click)="reinitialiser()" [disabled]="!recherche">
              Effacer le filtre
            </button>
          </div>

          <!-- Panneau d'inspection en temps réel -->
          <div class="telemetry-bar">
            <div class="telemetry-item">
              <span class="tele-label">Propriété TypeScript (this.recherche) :</span>
              <span class="tele-val">"{{ recherche }}"</span>
            </div>
            <div class="telemetry-item">
              <span class="tele-label">Longueur de la chaîne :</span>
              <span class="tele-val">{{ recherche.length }} caractère(s)</span>
            </div>
            <div class="telemetry-item">
              <span class="tele-label">Résultats trouvés :</span>
              <span class="tele-val font-bold" [class.text-green]="membresFiltres().length > 0">
                {{ membresFiltres().length }} / {{ tousLesMembres.length }}
              </span>
            </div>
          </div>

          <!-- Liste des cartes filtrées -->
          <div class="results-grid">
            @for (m of membresFiltres(); track m.id) {
              <div class="member-chip">
                <div class="chip-avatar">{{ m.initials }}</div>
                <div class="chip-content">
                  <div class="chip-name">{{ m.nom }}</div>
                  <div class="chip-skill">{{ m.specialite }}</div>
                </div>
              </div>
            } @empty {
              <div class="empty-filter">
                <span>Aucun membre ne correspond à votre recherche "{{ recherche }}".</span>
                <button class="btn-ghost" (click)="reinitialiser()">Réinitialiser le filtre</button>
              </div>
            }
          </div>
        </div>
      </div>

      <!-- Passerelle vers les exercices Labo 1 -->
      <div class="card-panel practice-callout">
        <div class="callout-content">
          <div class="callout-icon">💻</div>
          <div class="callout-text">
            <h4>Pratiquez sur les exercices du Labo 1</h4>
            <p>Les exercices <strong>1.1, 1.2 et 1.3</strong> vous entraînent sur la liaison <code>[(ngModel)]</code>, le bouton de remise à zéro et la case à cocher booléenne.</p>
          </div>
        </div>
        <button class="btn-primary" (click)="nav.setTab('workshops-lab')">
          Accéder aux Exercices 1.1 - 1.3
        </button>
      </div>
    </div>
  `,
  styles: [`
    .timeline-container {
      display: flex;
      flex-direction: column;
      gap: 14px;

      .timeline-title {
        font-size: 0.82rem;
        font-weight: 700;
        color: var(--text-dim);
        text-transform: uppercase;
        letter-spacing: 0.06em;
      }
    }

    .timeline-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 14px;
    }

    .timeline-card {
      background: var(--bg-subtle);
      border: 1px solid var(--border-color);
      border-radius: 8px;
      padding: 16px;
      display: flex;
      flex-direction: column;
      gap: 8px;
      cursor: pointer;
      transition: all 0.2s;

      &:hover {
        transform: translateY(-2px);
      }

      &.selected {
        border-color: var(--ts-blue);
        box-shadow: 0 0 0 1px var(--ts-blue);
      }

      .epoch-badge {
        font-size: 0.68rem;
        font-weight: 800;
        letter-spacing: 0.06em;
        color: var(--text-dim);
      }

      h4 {
        font-size: 1rem;
        font-weight: 700;
        color: var(--text-main);
      }

      .syntax-tag {
        font-family: var(--font-mono);
        font-size: 0.76rem;
        padding: 3px 8px;
        background: var(--bg-code);
        border-radius: 4px;
        width: fit-content;
        color: var(--ts-blue-light);
      }

      p {
        font-size: 0.8rem;
        color: var(--text-muted);
        line-height: 1.45;
        flex: 1;
      }

      .epoch-verdict {
        font-size: 0.74rem;
        padding: 6px 10px;
        border-radius: 6px;
        font-weight: 600;

        &.good {
          background: rgba(16, 185, 129, 0.1);
          color: #34d399;
        }

        &.warn {
          background: rgba(245, 158, 11, 0.1);
          color: #fbbf24;
        }

        &.pro {
          background: rgba(147, 51, 234, 0.12);
          color: #c084fc;
        }
      }
    }

    .banana-panel {
      display: flex;
      flex-direction: column;
      gap: 14px;

      .banana-header {
        display: flex;
        justify-content: space-between;
        align-items: center;

        .banana-title {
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
    }

    .banana-diagram {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      flex-wrap: wrap;

      .diagram-step {
        background: var(--bg-subtle);
        border: 1px solid var(--border-color);
        border-radius: 8px;
        padding: 12px 14px;
        flex: 1;
        min-width: 180px;

        .step-symbol {
          font-family: var(--font-mono);
          font-weight: 700;
          font-size: 0.86rem;
          color: #fbbf24;
          margin-bottom: 4px;
        }

        .step-desc {
          font-size: 0.78rem;
          color: var(--text-muted);
          line-height: 1.4;
        }

        &.total {
          background: rgba(49, 120, 198, 0.1);
          border-color: rgba(49, 120, 198, 0.4);

          .step-symbol {
            color: var(--ts-blue-light);
          }
        }
      }

      .plus-sign, .equals-sign {
        font-size: 1.3rem;
        font-weight: 800;
        color: var(--text-dim);
        padding: 0 4px;
      }
    }

    .playground-panel {
      display: flex;
      flex-direction: column;
      gap: 16px;

      .playground-header {
        h3 {
          font-size: 1.1rem;
          font-weight: 700;
          color: var(--text-main);
          margin-bottom: 2px;
        }

        p {
          font-size: 0.82rem;
          color: var(--text-dim);
        }
      }
    }

    .input-row {
      display: flex;
      gap: 10px;

      .input-wrapper {
        position: relative;
        flex: 1;

        .input-icon {
          position: absolute;
          left: 12px;
          top: 50%;
          transform: translateY(-50%);
          font-size: 0.85rem;
        }

        .filter-input {
          padding-left: 36px;
        }
      }
    }

    .telemetry-bar {
      display: flex;
      gap: 16px;
      background: var(--bg-subtle);
      border: 1px solid var(--border-subtle);
      border-radius: 8px;
      padding: 10px 14px;
      flex-wrap: wrap;

      .telemetry-item {
        display: flex;
        gap: 6px;
        align-items: center;
        font-size: 0.78rem;

        .tele-label {
          color: var(--text-dim);
        }

        .tele-val {
          color: var(--text-main);
          font-family: var(--font-mono);

          &.text-green {
            color: #34d399;
          }
        }
      }
    }

    .results-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
      gap: 10px;
    }

    .member-chip {
      background: var(--bg-card-hover);
      border: 1px solid var(--border-color);
      border-radius: 8px;
      padding: 10px 12px;
      display: flex;
      align-items: center;
      gap: 10px;

      .chip-avatar {
        width: 32px;
        height: 32px;
        border-radius: 50%;
        background: linear-gradient(135deg, var(--ts-blue), #9333ea);
        color: #fff;
        font-weight: 700;
        font-size: 0.75rem;
        display: flex;
        align-items: center;
        justify-content: center;
      }

      .chip-content {
        .chip-name {
          font-size: 0.84rem;
          font-weight: 600;
          color: var(--text-main);
        }
        .chip-skill {
          font-size: 0.72rem;
          color: var(--text-dim);
        }
      }
    }

    .empty-filter {
      grid-column: 1 / -1;
      padding: 24px;
      text-align: center;
      color: var(--text-muted);
      font-size: 0.85rem;
      background: var(--bg-subtle);
      border-radius: 8px;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 8px;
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
export class NgmodelLaboratoryComponent {
  readonly nav = inject(NavigationService);
  readonly selectedEpoch = signal<number>(1);

  private readonly _recherche = signal('');

  get recherche(): string {
    return this._recherche();
  }

  set recherche(val: string) {
    this._recherche.set(val ?? '');
  }

  readonly tousLesMembres = [
    { id: '1', nom: 'Ada Lovelace', initials: 'AL', specialite: 'Mathématiques & Architecture' },
    { id: '2', nom: 'Alan Turing', initials: 'AT', specialite: 'Cryptographie & Machines' },
    { id: '3', nom: 'Grace Hopper', initials: 'GH', specialite: 'Compilateurs & COBOL' },
    { id: '4', nom: 'Margaret Hamilton', initials: 'MH', specialite: 'Apollo Guidance Software' },
    { id: '5', nom: 'Linus Torvalds', initials: 'LT', specialite: 'Noyau Linux & Git' },
    { id: '6', nom: 'Barbara Liskov', initials: 'BL', specialite: 'Principe LSP & Abstraction' }
  ];

  readonly membresFiltres = computed(() => {
    const q = this.recherche.trim().toLowerCase();
    if (!q) return this.tousLesMembres;
    return this.tousLesMembres.filter(m => 
      m.nom.toLowerCase().includes(q) || 
      m.specialite.toLowerCase().includes(q)
    );
  });

  reinitialiser(): void {
    this.recherche = '';
  }
}
