import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LabRunnerComponent } from '../../shared/components/lab-runner/lab-runner.component';

@Component({
  selector: 'app-workshops-lab',
  standalone: true,
  imports: [CommonModule, LabRunnerComponent],
  template: `
    <div class="module-container">
      <header class="module-header">
        <span class="module-tag">Espace Ateliers Pratiques &middot; 21 Micro-Exercices</span>
        <h2>Laboratoire Monaco Editor &amp; Console Vitest Interactive</h2>
        <p class="module-desc">
          Entraînez-vous intensivement sur les 5 labos progressifs du cours.
          Complétez les assertions, lancez le runner Vitest en mémoire, analysez les diagnostics d'erreurs et progressez pas à pas.
        </p>
      </header>

      <!-- Sélecteur de Labo -->
      <div class="lab-category-nav card-panel">
        <div class="category-pills">
          @for (tab of labTabs; track tab.id) {
            <button 
              class="cat-pill" 
              [class.active]="selectedLabFilter() === tab.filter"
              (click)="selectedLabFilter.set(tab.filter)"
            >
              <span class="tab-badge">{{ tab.badge }}</span>
              <span class="tab-title">{{ tab.title }}</span>
            </button>
          }
        </div>
      </div>

      <!-- Runner d'exercice -->
      <app-lab-runner [labFilter]="selectedLabFilter()"></app-lab-runner>
    </div>
  `,
  styles: [`
    .lab-category-nav {
      padding: 10px 14px;
      margin-bottom: 6px;

      .category-pills {
        display: flex;
        gap: 8px;
        overflow-x: auto;

        .cat-pill {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 8px 14px;
          border-radius: 6px;
          background: var(--bg-subtle);
          border: 1px solid var(--border-color);
          color: var(--text-muted);
          font-size: 0.8rem;
          font-weight: 600;
          white-space: nowrap;

          &:hover {
            color: var(--text-main);
            background: var(--bg-card-hover);
          }

          &.active {
            border-color: var(--ts-blue);
            background: rgba(49, 120, 198, 0.15);
            color: var(--ts-blue-light);

            .tab-badge {
              background: var(--ts-blue);
              color: #ffffff;
            }
          }

          .tab-badge {
            font-size: 0.7rem;
            padding: 1px 6px;
            border-radius: 4px;
            background: rgba(0, 0, 0, 0.2);
            color: var(--text-dim);
            font-family: var(--font-mono);
          }
        }
      }
    }
  `]
})
export class WorkshopsLabComponent {
  readonly selectedLabFilter = signal<number | null>(null);

  readonly labTabs = [
    { id: 'all', filter: null, badge: '21 Exos', title: 'Tous les Labos' },
    { id: 'l1', filter: 1, badge: 'Labo 1', title: 'Anatomie & AAA (4)' },
    { id: 'l2', filter: 2, badge: 'Labo 2', title: 'toBe vs toEqual & Erreurs (5)' },
    { id: 'l3', filter: 3, badge: 'Labo 3', title: 'Doublures vi.fn() (4)' },
    { id: 'l4', filter: 4, badge: 'Labo 4', title: 'Espionnage des Interactions (4)' },
    { id: 'l5', filter: 5, badge: 'Labo 5', title: 'Testabilité POO & DIP (4)' }
  ];
}
