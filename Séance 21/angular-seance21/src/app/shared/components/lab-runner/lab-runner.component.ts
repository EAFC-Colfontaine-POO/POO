import { Component, input, inject, signal, computed, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ExerciseService } from '../../../core/services/exercise.service';
import { MonacoEditorComponent } from '../monaco-editor/monaco-editor.component';
import { VitestConsoleComponent } from '../vitest-console/vitest-console.component';
import { Exercise } from '../../../core/models/app.models';
import { VitestRunReport } from '../../../core/models/testing.models';

@Component({
  selector: 'app-lab-runner',
  standalone: true,
  imports: [CommonModule, MonacoEditorComponent, VitestConsoleComponent],
  template: `
    <div class="lab-runner-container">
      <!-- Barre supérieure de sélection d'exercices -->
      <div class="exercise-selector-bar card-panel">
        <div class="selector-tabs">
          @for (ex of displayedExercises(); track ex.id) {
            <button 
              class="ex-pill-btn" 
              [class.active]="selectedExerciseId() === ex.id"
              [class.completed]="ex.isCompleted"
              (click)="onSelectExercise(ex.id)"
            >
              <span class="status-icon">{{ ex.isCompleted ? '✓' : ex.number }}</span>
              <span class="ex-short-title">{{ ex.title }}</span>
            </button>
          }
        </div>

        <div class="lab-progress-badge">
          <span class="badge badge-success">{{ labCompletedCount() }} / {{ displayedExercises().length }} Validés</span>
        </div>
      </div>

      <!-- Espace de travail de l'exercice actif -->
      <div class="lab-grid">
        <!-- Panneau Énoncé, Contexte & Critères -->
        <div class="card-panel brief-panel">
          <div class="brief-header">
            <div class="badges-row">
              <span class="badge badge-ts">Exercice {{ activeEx().number }}</span>
              <span class="badge badge-purple">{{ activeEx().difficulty }}</span>
              <span class="badge badge-warning">⏱️ {{ activeEx().estimatedTime }}</span>
              @if (activeEx().isCompleted) {
                <span class="badge badge-success">✓ Validé</span>
              }
            </div>
            <h3 class="brief-title">{{ activeEx().title }}</h3>
            <p class="brief-sub">{{ activeEx().subtitle }}</p>
          </div>

          <!-- Consigne -->
          <div class="statement-box">
            <div class="statement-label">🎯 Consigne :</div>
            <p class="statement-text">{{ activeEx().statement }}</p>
          </div>

          <!-- Code sous test en lecture seule (Contexte métier) -->
          @if (activeEx().contextCode) {
            <div class="context-box">
              <div class="context-header">
                <span class="context-title">📦 Code Métier sous test (Lecture seule) :</span>
              </div>
              <pre class="code-box context-code">{{ activeEx().contextCode }}</pre>
            </div>
          }

          <!-- Critères d'évaluation automatique -->
          <div class="criteria-box">
            <div class="criteria-title">Vérifications automatiques &amp; Vitest :</div>
            <div class="criteria-list">
              @for (c of activeEx().criteria; track c.id) {
                <div class="criterion-item" [class.passed]="c.passed">
                  <div class="c-icon">{{ c.passed ? '✔' : '○' }}</div>
                  <div class="c-info">
                    <div class="c-label">{{ c.label }}</div>
                    <div class="c-desc">{{ c.description }}</div>
                    @if (!c.passed && showHints()) {
                      <div class="c-hint">💡 Indice : {{ c.hint }}</div>
                    }
                  </div>
                </div>
              }
            </div>
          </div>

          <!-- Indice pédagogique dépliable -->
          @if (showHints()) {
            <div class="hint-card">
              <div class="hint-title">💡 Indice pédagogique :</div>
              <p>{{ activeEx().hint }}</p>
            </div>
          }

          <!-- Explication guidée de la solution -->
          @if (showSolution()) {
            <div class="solution-card">
              <div class="sol-title">📖 Explication pas-à-pas de la solution :</div>
              <ul>
                @for (item of activeEx().solutionExplanation; track item) {
                  <li>{{ item }}</li>
                }
              </ul>
            </div>
          }
        </div>

        <!-- Panneau Éditeur Monaco & Console Vitest -->
        <div class="editor-col">
          <!-- Barre d'outils de l'éditeur -->
          <div class="editor-toolbar card-panel">
            <div class="file-name-indicator">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                <polyline points="14 2 14 8 20 8"></polyline>
              </svg>
              <span>exercice_{{ activeEx().number.replace('.', '_') }}.spec.ts</span>
            </div>

            <div class="editor-actions">
              <button class="btn-ghost btn-sm" (click)="toggleHints()" title="Afficher/Masquer les indices">
                <span>{{ showHints() ? 'Masquer indices' : '💡 Indices' }}</span>
              </button>

              <button class="btn-ghost btn-sm" (click)="toggleSolution()" title="Voir la solution officielle">
                <span>{{ showSolution() ? 'Masquer solution' : '👁️ Solution' }}</span>
              </button>

              <button class="btn-ghost btn-sm" (click)="resetExerciseCode()" title="Réinitialiser au code de départ">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path>
                  <path d="M3 3v5h5"></path>
                </svg>
                <span>Reset</span>
              </button>

              <button class="btn-success btn-sm run-btn" (click)="runValidation()" [disabled]="isValidating()">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <polygon points="5 3 19 12 5 21 5 3"></polygon>
                </svg>
                <span>Lancer ng test</span>
              </button>
            </div>
          </div>

          <!-- Zone Monaco Editor -->
          <div class="editor-frame">
            <app-monaco-editor
              [code]="editorCurrentCode()"
              (codeChange)="onCodeChanged($event)"
            ></app-monaco-editor>
          </div>

          <!-- Console Vitest Réaliste -->
          <app-vitest-console
            [report]="currentReport()"
            [fileName]="'exercice_' + activeEx().number.replace('.', '_') + '.spec.ts'"
            [isRunning]="isValidating()"
            (clearClicked)="clearConsole()"
          ></app-vitest-console>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .lab-runner-container {
      display: flex;
      flex-direction: column;
      gap: 14px;
      height: 100%;
    }

    .exercise-selector-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 10px 16px;
      gap: 12px;

      .selector-tabs {
        display: flex;
        gap: 8px;
        overflow-x: auto;
        flex: 1;

        .ex-pill-btn {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 6px 12px;
          border-radius: 6px;
          background: var(--bg-subtle);
          border: 1px solid var(--border-color);
          color: var(--text-muted);
          font-size: 0.8rem;
          font-weight: 500;
          white-space: nowrap;

          &:hover {
            background: var(--bg-card-hover);
            color: var(--text-main);
          }

          &.active {
            background: rgba(49, 120, 198, 0.2);
            border-color: var(--ts-blue);
            color: var(--ts-blue-light);
            font-weight: 600;
          }

          &.completed {
            border-color: rgba(16, 185, 129, 0.4);

            .status-icon {
              color: #34d399;
              font-weight: 700;
            }
          }

          .status-icon {
            font-size: 0.75rem;
            color: var(--text-dim);
          }
        }
      }
    }

    .lab-grid {
      display: grid;
      grid-template-columns: 430px 1fr;
      gap: 16px;
      flex: 1;
      min-height: 640px;
    }

    .brief-panel {
      display: flex;
      flex-direction: column;
      gap: 14px;
      overflow-y: auto;
      max-height: 850px;

      .brief-header {
        display: flex;
        flex-direction: column;
        gap: 6px;

        .badges-row {
          display: flex;
          gap: 6px;
          flex-wrap: wrap;
        }

        .brief-title {
          font-size: 1.15rem;
          font-weight: 700;
          color: var(--text-main);
        }

        .brief-sub {
          font-size: 0.84rem;
          color: var(--text-muted);
        }
      }

      .statement-box {
        background: var(--bg-subtle);
        border: 1px solid var(--border-color);
        border-radius: 8px;
        padding: 12px;

        .statement-label {
          font-size: 0.75rem;
          font-weight: 700;
          color: var(--ts-blue-light);
          margin-bottom: 6px;
          text-transform: uppercase;
        }

        .statement-text {
          font-size: 0.86rem;
          line-height: 1.5;
          color: var(--text-main);
        }
      }

      .context-box {
        display: flex;
        flex-direction: column;
        gap: 6px;

        .context-title {
          font-size: 0.75rem;
          font-weight: 700;
          color: var(--text-muted);
          text-transform: uppercase;
        }

        .context-code {
          padding: 10px;
          font-size: 0.76rem;
          max-height: 180px;
          overflow-y: auto;
        }
      }

      .criteria-box {
        display: flex;
        flex-direction: column;
        gap: 8px;

        .criteria-title {
          font-size: 0.78rem;
          font-weight: 700;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .criteria-list {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .criterion-item {
          display: flex;
          align-items: flex-start;
          gap: 8px;
          padding: 8px 10px;
          background: var(--bg-subtle);
          border: 1px solid var(--border-color);
          border-radius: 6px;
          font-size: 0.8rem;

          &.passed {
            border-color: rgba(16, 185, 129, 0.4);
            background: rgba(16, 185, 129, 0.06);

            .c-icon {
              color: #34d399;
              font-weight: 700;
            }
          }

          .c-icon {
            color: var(--text-dim);
            font-size: 0.85rem;
            line-height: 1.2;
          }

          .c-info {
            display: flex;
            flex-direction: column;
            gap: 2px;
            flex: 1;

            .c-label {
              font-weight: 600;
              color: var(--text-main);
            }

            .c-desc {
              font-size: 0.75rem;
              color: var(--text-muted);
            }

            .c-hint {
              font-size: 0.72rem;
              color: #fbbf24;
              margin-top: 4px;
            }
          }
        }
      }

      .hint-card, .solution-card {
        padding: 12px;
        border-radius: 8px;
        font-size: 0.82rem;
        line-height: 1.45;
      }

      .hint-card {
        background: rgba(245, 158, 11, 0.1);
        border: 1px solid rgba(245, 158, 11, 0.25);
        color: var(--text-main);

        .hint-title {
          font-weight: 700;
          color: #fbbf24;
          margin-bottom: 4px;
        }
      }

      .solution-card {
        background: rgba(147, 51, 234, 0.1);
        border: 1px solid rgba(147, 51, 234, 0.25);
        color: var(--text-main);

        .sol-title {
          font-weight: 700;
          color: #c084fc;
          margin-bottom: 6px;
        }

        ul {
          padding-left: 18px;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
      }
    }

    .editor-col {
      display: flex;
      flex-direction: column;
      gap: 12px;
      min-height: 640px;
    }

    .editor-toolbar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 8px 14px;

      .file-name-indicator {
        display: flex;
        align-items: center;
        gap: 6px;
        font-family: var(--font-mono);
        font-size: 0.8rem;
        color: var(--text-muted);
      }

      .editor-actions {
        display: flex;
        align-items: center;
        gap: 8px;

        .btn-sm {
          padding: 5px 11px;
          font-size: 0.78rem;
        }
      }
    }

    .editor-frame {
      flex: 1;
      min-height: 380px;
      background: var(--bg-code);
      border: 1px solid var(--border-color);
      border-radius: 8px;
      overflow: hidden;
    }
  `]
})
export class LabRunnerComponent {
  readonly labFilter = input<number | null>(null);

  readonly exerciseService = inject(ExerciseService);

  readonly selectedExerciseId = signal<string>('');
  readonly showHints = signal<boolean>(false);
  readonly showSolution = signal<boolean>(false);
  readonly isValidating = signal<boolean>(false);
  readonly currentReport = signal<VitestRunReport | null>(null);
  readonly editorCurrentCode = signal<string>('');

  readonly displayedExercises = computed(() => {
    const f = this.labFilter();
    const all = this.exerciseService.exercises();
    if (f === null) return all;
    return all.filter(e => e.labNumber === f);
  });

  readonly activeEx = computed<Exercise>(() => {
    const id = this.selectedExerciseId();
    const found = this.exerciseService.exercises().find(e => e.id === id);
    if (found) return found;
    return this.displayedExercises()[0] ?? this.exerciseService.exercises()[0];
  });

  readonly labCompletedCount = computed(() => {
    return this.displayedExercises().filter(e => e.isCompleted).length;
  });

  constructor() {
    effect(() => {
      const list = this.displayedExercises();
      if (list.length > 0) {
        const curId = this.selectedExerciseId();
        if (!curId || !list.some(e => e.id === curId)) {
          this.onSelectExercise(list[0].id);
        }
      }
    });
  }

  onSelectExercise(id: string): void {
    this.selectedExerciseId.set(id);
    this.showHints.set(false);
    this.showSolution.set(false);
    this.currentReport.set(null);

    const ex = this.exerciseService.exercises().find(e => e.id === id);
    if (ex) {
      this.editorCurrentCode.set(ex.currentCode);
    }
  }

  onCodeChanged(newCode: string): void {
    this.editorCurrentCode.set(newCode);
    this.exerciseService.updateCode(this.activeEx().id, newCode);
  }

  resetExerciseCode(): void {
    const ex = this.activeEx();
    this.exerciseService.resetCode(ex.id);
    this.editorCurrentCode.set(ex.initialCode);
    this.showSolution.set(false);
    this.currentReport.set(null);
  }

  toggleHints(): void {
    this.showHints.update(v => !v);
  }

  toggleSolution(): void {
    const next = !this.showSolution();
    this.showSolution.set(next);
    if (next) {
      const ex = this.activeEx();
      this.editorCurrentCode.set(ex.solutionCode);
      this.exerciseService.updateCode(ex.id, ex.solutionCode);
    }
  }

  clearConsole(): void {
    this.currentReport.set(null);
  }

  async runValidation(): Promise<void> {
    const ex = this.activeEx();
    const code = this.editorCurrentCode();
    this.isValidating.set(true);

    try {
      const res = await this.exerciseService.validateExercise(ex.id, code);
      this.currentReport.set(res.report);
    } finally {
      this.isValidating.set(false);
    }
  }
}
