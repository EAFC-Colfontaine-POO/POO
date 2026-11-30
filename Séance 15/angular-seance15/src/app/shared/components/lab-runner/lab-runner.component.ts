import { Component, input, inject, signal, computed, effect } from '@angular/core';
import { UpperCasePipe } from '@angular/common';
import { ExerciseService } from '../../../core/services/exercise.service';
import { MonacoEditorComponent } from '../monaco-editor/monaco-editor.component';
import { Exercise, ConsoleLogEntry } from '../../../core/models/app.models';

@Component({
  selector: 'app-lab-runner',
  standalone: true,
  imports: [MonacoEditorComponent, UpperCasePipe],
  template: `
    <div class="lab-runner-container">
      <!-- Barre supérieure de sélection d'exercices -->
      <div class="exercise-selector-bar card-panel">
        <div class="selector-tabs">
          @for (ex of displayedExercises(); track ex.id; let idx = $index) {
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
        <!-- Panneau Énoncé & Critères -->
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

          <div class="statement-box">
            <div class="statement-label">🎯 Consigne :</div>
            <p class="statement-text">{{ activeEx().statement }}</p>
          </div>

          <!-- Critères d'évaluation automatique -->
          <div class="criteria-box">
            <div class="criteria-title">Vérifications automatiques :</div>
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

          <!-- Indice dépliable -->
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

        <!-- Panneau Éditeur Monaco & Console Virtuelle -->
        <div class="editor-col">
          <!-- Barre d'outils de l'éditeur -->
          <div class="editor-toolbar card-panel">
            <div class="file-name-indicator">
              <span class="dot"></span>
              <span>exercice-{{ activeEx().number.replace('.', '-') }}.ts</span>
            </div>

            <div class="editor-actions">
              <button class="btn-ghost" (click)="toggleHints()" [title]="showHints() ? 'Masquer indices' : 'Afficher indices'">
                💡 {{ showHints() ? 'Cacher Indice' : 'Besoin d\'un Indice' }}
              </button>

              <button class="btn-ghost" (click)="toggleSolution()" title="Afficher l'explication de la solution">
                📖 {{ showSolution() ? 'Masquer Solution' : 'Voir Solution' }}
              </button>

              <button class="btn-secondary" (click)="onResetCode()" title="Réinitialiser le code d'origine">
                🔄 Réinitialiser
              </button>

              <button class="btn-secondary" (click)="onApplySolution()" title="Copier la solution dans l'éditeur">
                ✨ Charger Solution
              </button>

              <button class="btn-primary" (click)="onValidate()" [disabled]="isValidating()">
                @if (isValidating()) {
                  <span class="spinner-small"></span>
                  <span>Validation...</span>
                } @else {
                  <span>⚡ Valider &amp; Tester</span>
                }
              </button>
            </div>
          </div>

          <!-- Monaco Editor Wrapper -->
          <div class="monaco-slot">
            <app-monaco-editor 
              [code]="editorContent()" 
              (codeChange)="onCodeChange($event)"
            ></app-monaco-editor>
          </div>

          <!-- Terminal Virtuel / Sortie Console -->
          <div class="terminal-panel">
            <div class="terminal-header">
              <div class="term-title">
                <span class="term-dot green"></span>
                <span class="term-dot yellow"></span>
                <span class="term-dot red"></span>
                <span class="term-label">Terminal Virtuel &amp; Assertions (Bac à Sable TypeScript)</span>
              </div>
              <div class="term-actions">
                <button class="term-clear-btn" (click)="clearLogs()">Effacer logs</button>
              </div>
            </div>

            <div class="terminal-body">
              @if (logs().length === 0) {
                <div class="term-empty">
                  Cliquez sur « ⚡ Valider &amp; Tester » pour transpiler et exécuter votre code dans le bac à sable.
                </div>
              } @else {
                <div class="logs-stream">
                  @for (log of logs(); track $index) {
                    <div class="log-entry" [class]="'log-' + log.type">
                      <span class="log-time">[{{ log.timestamp }}]</span>
                      <span class="log-prefix">{{ log.type | uppercase }} &gt;</span>
                      <span class="log-text">{{ log.text }}</span>
                    </div>
                  }
                </div>
              }

              @if (validationFeedback()) {
                <div class="validation-banner" [class.success]="validationFeedback()?.success">
                  <div class="banner-icon">{{ validationFeedback()?.success ? '🎉' : '⚠️' }}</div>
                  <div class="banner-text">
                    <strong>{{ validationFeedback()?.success ? 'Félicitations !' : 'Des critères ne sont pas encore satisfaits.' }}</strong>
                    <span>{{ validationFeedback()?.message }}</span>
                  </div>
                </div>
              }
            </div>
          </div>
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
      justify-content: space-between;
      align-items: center;
      padding: 8px 14px;
      gap: 12px;
      overflow-x: auto;
    }

    .selector-tabs {
      display: flex;
      gap: 6px;
      flex-wrap: nowrap;
      overflow-x: auto;
      padding-bottom: 2px;
    }

    .ex-pill-btn {
      display: flex;
      align-items: center;
      gap: 6px;
      padding: 6px 12px;
      border-radius: 6px;
      background: var(--bg-subtle);
      border: 1px solid var(--border-color);
      color: var(--text-muted);
      font-size: 0.78rem;
      font-weight: 600;
      white-space: nowrap;
      transition: all 0.15s;

      &:hover {
        color: var(--text-main);
        background: var(--bg-card-hover);
      }

      &.active {
        background: var(--ts-blue);
        color: #ffffff;
        border-color: var(--ts-blue);
      }

      &.completed {
        border-color: rgba(16, 185, 129, 0.4);

        .status-icon {
          color: #10b981;
          font-weight: 800;
        }

        &.active .status-icon {
          color: #ffffff;
        }
      }

      .status-icon {
        font-family: var(--font-mono);
      }
    }

    .lab-grid {
      display: grid;
      grid-template-columns: 380px 1fr;
      gap: 14px;
      flex: 1;
      min-height: 550px;
    }

    .brief-panel {
      display: flex;
      flex-direction: column;
      gap: 14px;
      overflow-y: auto;
      max-height: calc(100vh - 190px);
    }

    .badges-row {
      display: flex;
      gap: 6px;
      flex-wrap: wrap;
      align-items: center;
    }

    .brief-title {
      font-size: 1.15rem;
      font-weight: 700;
      color: var(--text-main);
      margin-top: 4px;
    }

    .brief-sub {
      font-size: 0.8rem;
      color: var(--text-dim);
      margin-top: 2px;
    }

    .statement-box {
      background: var(--bg-subtle);
      border: 1px solid var(--border-subtle);
      border-radius: 8px;
      padding: 12px;

      .statement-label {
        font-size: 0.76rem;
        font-weight: 700;
        color: var(--ts-blue-light);
        margin-bottom: 4px;
      }

      .statement-text {
        font-size: 0.84rem;
        color: var(--text-main);
        line-height: 1.5;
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
        gap: 10px;
        padding: 8px 10px;
        border-radius: 6px;
        background: var(--bg-app);
        border: 1px solid var(--border-subtle);
        font-size: 0.8rem;
        transition: all 0.18s;

        &.passed {
          border-color: rgba(16, 185, 129, 0.35);
          background: rgba(16, 185, 129, 0.06);

          .c-icon {
            color: #10b981;
            font-weight: 800;
          }
        }

        .c-icon {
          color: var(--text-dim);
          font-family: var(--font-mono);
          flex-shrink: 0;
        }

        .c-info {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .c-label {
          font-weight: 600;
          color: var(--text-main);
        }

        .c-desc {
          font-size: 0.74rem;
          color: var(--text-muted);
        }

        .c-hint {
          font-size: 0.72rem;
          color: #fbbf24;
          margin-top: 2px;
          font-family: var(--font-mono);
        }
      }
    }

    .hint-card, .solution-card {
      border-radius: 8px;
      padding: 12px;
      font-size: 0.8rem;
      line-height: 1.5;
    }

    .hint-card {
      background: rgba(245, 158, 11, 0.1);
      border: 1px solid rgba(245, 158, 11, 0.25);
      color: #fef3c7;

      .hint-title {
        font-weight: 700;
        color: #fbbf24;
        margin-bottom: 4px;
      }
    }

    .solution-card {
      background: rgba(147, 51, 234, 0.1);
      border: 1px solid rgba(147, 51, 234, 0.25);
      color: #f3e8ff;

      .sol-title {
        font-weight: 700;
        color: #c084fc;
        margin-bottom: 6px;
      }

      ul {
        margin-left: 16px;
        display: flex;
        flex-direction: column;
        gap: 4px;
      }
    }

    .editor-col {
      display: flex;
      flex-direction: column;
      gap: 10px;
      height: 100%;
    }

    .editor-toolbar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 8px 14px;
      gap: 12px;
      flex-wrap: wrap;
    }

    .file-name-indicator {
      display: flex;
      align-items: center;
      gap: 8px;
      font-family: var(--font-mono);
      font-size: 0.8rem;
      color: var(--text-muted);

      .dot {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: #3b82f6;
      }
    }

    .editor-actions {
      display: flex;
      gap: 8px;
      align-items: center;
      flex-wrap: wrap;
    }

    .monaco-slot {
      flex: 1;
      min-height: 320px;
      border-radius: 8px;
      overflow: hidden;
      border: 1px solid var(--border-color);
    }

    .terminal-panel {
      background: var(--terminal-bg);
      border: 1px solid var(--border-color);
      border-radius: 8px;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      max-height: 220px;
    }

    .terminal-header {
      background: var(--terminal-header);
      padding: 6px 12px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 1px solid var(--border-subtle);
    }

    .term-title {
      display: flex;
      align-items: center;
      gap: 6px;
    }

    .term-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;

      &.red { background: #ef4444; }
      &.yellow { background: #f59e0b; }
      &.green { background: #10b981; }
    }

    .term-label {
      font-size: 0.72rem;
      font-family: var(--font-mono);
      color: var(--text-muted);
      margin-left: 4px;
    }

    .term-clear-btn {
      font-size: 0.7rem;
      color: var(--text-dim);
      background: transparent;

      &:hover {
        color: var(--text-main);
      }
    }

    .terminal-body {
      padding: 10px 14px;
      overflow-y: auto;
      font-family: var(--font-mono);
      font-size: 0.78rem;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .term-empty {
      color: var(--text-dim);
      font-style: italic;
    }

    .logs-stream {
      display: flex;
      flex-direction: column;
      gap: 3px;
    }

    .log-entry {
      display: flex;
      gap: 6px;
      line-height: 1.4;

      .log-time { color: var(--text-dim); }
      .log-prefix { font-weight: 700; }

      &.log-log {
        color: var(--text-main);
        .log-prefix { color: var(--ts-blue-light); }
      }
      &.log-error {
        color: #f87171;
        .log-prefix { color: #ef4444; }
      }
      &.log-warn {
        color: #fbbf24;
        .log-prefix { color: #f59e0b; }
      }
      &.log-info {
        color: #38bdf8;
        .log-prefix { color: #0284c7; }
      }
    }

    .validation-banner {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 10px 14px;
      border-radius: 6px;
      background: rgba(239, 68, 68, 0.12);
      border: 1px solid rgba(239, 68, 68, 0.3);
      color: #fca5a5;
      margin-top: 6px;

      &.success {
        background: rgba(16, 185, 129, 0.12);
        border-color: rgba(16, 185, 129, 0.3);
        color: #6ee7b7;
      }

      .banner-icon {
        font-size: 1.2rem;
      }

      .banner-text {
        display: flex;
        flex-direction: column;
        font-size: 0.78rem;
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
  `]
})
export class LabRunnerComponent {
  readonly defaultLabNumber = input<number | null>(null);
  readonly exerciseService = inject(ExerciseService);

  readonly selectedExerciseId = signal<string>('ex-1-1');
  readonly editorContent = signal<string>('');
  readonly showHints = signal<boolean>(false);
  readonly showSolution = signal<boolean>(false);
  readonly isValidating = signal<boolean>(false);
  readonly logs = signal<ConsoleLogEntry[]>([]);
  readonly validationFeedback = signal<{ success: boolean; message: string } | null>(null);

  readonly displayedExercises = computed(() => {
    const lab = this.defaultLabNumber();
    const all = this.exerciseService.exercises();
    if (lab === null || lab === undefined) {
      return all;
    }
    return all.filter(e => e.labNumber === lab);
  });

  readonly activeEx = computed(() => {
    const list = this.displayedExercises();
    const currentId = this.selectedExerciseId();
    return list.find(e => e.id === currentId) || list[0] || this.exerciseService.exercises()[0];
  });

  readonly labCompletedCount = computed(() => {
    return this.displayedExercises().filter(e => e.isCompleted).length;
  });

  constructor() {
    effect(() => {
      const active = this.activeEx();
      if (active) {
        this.editorContent.set(active.currentCode);
        this.showHints.set(false);
        this.showSolution.set(false);
        this.validationFeedback.set(null);
      }
    });

    effect(() => {
      const displayed = this.displayedExercises();
      if (displayed.length > 0) {
        const found = displayed.find(e => e.id === this.selectedExerciseId());
        if (!found) {
          this.selectedExerciseId.set(displayed[0].id);
        }
      }
    });
  }

  onSelectExercise(id: string): void {
    this.selectedExerciseId.set(id);
    this.clearLogs();
  }

  onCodeChange(newCode: string): void {
    this.editorContent.set(newCode);
    this.exerciseService.updateCode(this.activeEx().id, newCode);
  }

  toggleHints(): void {
    this.showHints.update(v => !v);
  }

  toggleSolution(): void {
    this.showSolution.update(v => !v);
  }

  onResetCode(): void {
    const id = this.activeEx().id;
    this.exerciseService.resetCurrentExercise(id);
    const ex = this.exerciseService.exercises().find(e => e.id === id);
    if (ex) {
      this.editorContent.set(ex.initialCode);
    }
    this.clearLogs();
    this.validationFeedback.set(null);
  }

  onApplySolution(): void {
    const id = this.activeEx().id;
    this.exerciseService.loadSolution(id);
    const ex = this.exerciseService.exercises().find(e => e.id === id);
    if (ex) {
      this.editorContent.set(ex.solutionCode);
    }
  }

  clearLogs(): void {
    this.logs.set([]);
  }

  onValidate(): void {
    this.isValidating.set(true);
    const currentCode = this.editorContent();
    const targetId = this.activeEx().id;

    setTimeout(() => {
      const result = this.exerciseService.validateExercise(targetId, currentCode);
      this.logs.set(result.logs);
      this.isValidating.set(false);

      if (result.success) {
        this.validationFeedback.set({
          success: true,
          message: 'Toutes les assertions ont réussi ! Le micro-exercice est certifié validé.'
        });
      } else {
        const failCount = this.activeEx().criteria.filter(c => !c.passed).length;
        this.validationFeedback.set({
          success: false,
          message: `${failCount} vérification(s) sur ${this.activeEx().criteria.length} ont échoué. Consultez les indices ci-dessus.`
        });
      }
    }, 150);
  }
}
