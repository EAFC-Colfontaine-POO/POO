import { Component, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { VitestRunReport } from '../../../core/models/testing.models';

@Component({
  selector: 'app-vitest-console',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="vitest-terminal card-panel">
      <!-- Barre d'en-tête du terminal -->
      <div class="terminal-bar">
        <div class="term-title">
          <span 
            class="term-dot" 
            [class.green]="report() && report()!.totalFailed === 0 && report()!.totalPassed > 0"
            [class.red]="report() && report()!.totalFailed > 0"
          ></span>
          <span class="term-name">DEV v4.1.12 &middot; Terminal Vitest</span>
          @if (fileName()) {
            <span class="file-tag">{{ fileName() }}</span>
          }
        </div>

        <div class="term-actions">
          <button class="term-clear-btn" (click)="clearClicked.emit()">Effacer</button>
        </div>
      </div>

      <!-- Corps du terminal -->
      <div class="terminal-body">
        @if (isRunning()) {
          <div class="running-indicator">
            <span class="spinner"></span>
            <span>Exécution de la suite Vitest en mémoire...</span>
          </div>
        } @else if (report()) {
          <!-- Erreur de syntaxe / transpilation -->
          @if (report()!.syntaxError) {
            <div class="terminal-error-box">
              <div class="err-header">
                <span class="icon">✗</span>
                <span class="title">Erreur de Transpilation / Runtime</span>
              </div>
              <pre class="err-code">{{ report()!.syntaxError }}</pre>
            </div>
          }

          <!-- Suites de tests -->
          @for (suite of report()!.suites; track suite.name) {
            <div class="suite-block">
              <div class="suite-header" [class.passed]="suite.passed" [class.failed]="!suite.passed">
                <span class="suite-icon">{{ suite.passed ? '✓' : '✗' }}</span>
                <span class="suite-file">|{{ fileName() || suite.name }}|</span>
                <span class="suite-count">({{ suite.tests.length }} {{ suite.tests.length > 1 ? 'tests' : 'test' }}{{ suite.passed ? '' : ' | ' + getFailedCount(suite) + ' failed' }})</span>
                <span class="suite-duration">{{ suite.durationMs }}ms</span>
              </div>

              <div class="tests-list">
                @for (t of suite.tests; track t.name) {
                  <div class="test-line" [class.pass]="t.passed" [class.fail]="!t.passed">
                    <span class="test-symbol">{{ t.passed ? '✔' : '×' }}</span>
                    <span class="test-desc">{{ t.name }}</span>
                    <span class="test-time">{{ t.durationMs }}ms</span>
                  </div>

                  @if (!t.passed && t.error) {
                    <div class="test-failure-diagnostic">
                      <div class="fail-label">FAIL : {{ t.error }}</div>
                      @if (t.expected !== undefined && t.received !== undefined) {
                        <div class="diff-box">
                          <span class="diff-exp">- Expected : {{ formatVal(t.expected) }}</span>
                          <span class="diff-rec">+ Received : {{ formatVal(t.received) }}</span>
                        </div>
                      }
                      <div class="fail-line-loc">❯ {{ fileName() || 'spec.ts' }}:test:4</div>
                    </div>
                  }
                }
              </div>
            </div>
          }

          <!-- Bilan final façon Vitest -->
          <div class="summary-bar" [class.all-pass]="report()!.totalFailed === 0 && report()!.totalPassed > 0" [class.has-fail]="report()!.totalFailed > 0">
            <span class="summary-pill">
              Test Files {{ report()!.totalFailed === 0 ? '1 passed' : '1 failed' }} (1)
            </span>
            <span class="summary-sep">&middot;</span>
            <span class="summary-pill">
              Tests {{ report()!.totalPassed }} passed {{ report()!.totalFailed > 0 ? '| ' + report()!.totalFailed + ' failed' : '' }} ({{ report()!.totalPassed + report()!.totalFailed }})
            </span>
            <span class="summary-sep">&middot;</span>
            <span class="summary-pill">
              Duration {{ report()!.totalDurationMs }}ms
            </span>
          </div>

          <!-- Logs console éventuels -->
          @if (report()!.rawLogs && report()!.rawLogs.length > 0) {
            <div class="console-logs-section">
              <div class="logs-title">Console Outputs ({{ report()!.rawLogs.length }}) :</div>
              @for (log of report()!.rawLogs; track $index) {
                <div class="log-row" [class]="log.type">
                  <span class="log-time">[{{ log.timestamp }}]</span>
                  <span class="log-badge">{{ log.type | uppercase }}</span>
                  <span class="log-msg">{{ log.text }}</span>
                </div>
              }
            </div>
          }
        } @else {
          <div class="empty-state">
            <div class="empty-icon">▶</div>
            <div class="empty-text">Cliquez sur « Lancer ng test » pour exécuter la suite de tests en isolation.</div>
            <div class="empty-sub">Runner Vitest 100% mémoire côté client &middot; Aucune compilation réseau requise</div>
          </div>
        }
      </div>
    </div>
  `,
  styles: [`
    .vitest-terminal {
      display: flex;
      flex-direction: column;
      padding: 0;
      background: var(--terminal-bg, #090d16);
      border: 1px solid var(--border-color);
      border-radius: 8px;
      overflow: hidden;
      font-family: var(--font-mono, monospace);
      font-size: 0.8rem;
    }

    .terminal-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 8px 14px;
      background: var(--terminal-header, #111724);
      border-bottom: 1px solid var(--border-subtle);

      .term-title {
        display: flex;
        align-items: center;
        gap: 8px;
        font-weight: 600;
        font-size: 0.78rem;
        color: var(--text-muted);

        .term-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #64748b;
          transition: background 0.2s;

          &.green {
            background: #10b981;
            box-shadow: 0 0 8px rgba(16, 185, 129, 0.6);
          }

          &.red {
            background: #ef4444;
            box-shadow: 0 0 8px rgba(239, 68, 68, 0.6);
          }
        }

        .file-tag {
          background: rgba(49, 120, 198, 0.2);
          color: var(--ts-blue-light);
          padding: 1px 6px;
          border-radius: 4px;
          font-size: 0.72rem;
        }
      }

      .term-clear-btn {
        font-size: 0.72rem;
        color: var(--text-dim);
        padding: 2px 6px;

        &:hover {
          color: var(--text-main);
        }
      }
    }

    .terminal-body {
      padding: 12px 16px;
      min-height: 140px;
      max-height: 360px;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      gap: 10px;
      line-height: 1.5;
    }

    .running-indicator {
      display: flex;
      align-items: center;
      gap: 10px;
      color: var(--ts-blue-light);
      padding: 12px 0;

      .spinner {
        width: 16px;
        height: 16px;
        border: 2px solid rgba(96, 165, 250, 0.2);
        border-top-color: #60a5fa;
        border-radius: 50%;
        animation: spin 0.8s linear infinite;
      }
    }

    @keyframes spin {
      to { transform: rotate(360deg); }
    }

    .suite-block {
      display: flex;
      flex-direction: column;
      gap: 6px;

      .suite-header {
        display: flex;
        align-items: center;
        gap: 8px;
        font-weight: 700;
        font-size: 0.82rem;

        &.passed {
          color: #34d399;
        }
        &.failed {
          color: #f87171;
        }

        .suite-duration {
          color: var(--text-dim);
          font-size: 0.75rem;
          font-weight: 500;
        }
      }

      .tests-list {
        display: flex;
        flex-direction: column;
        gap: 4px;
        padding-left: 14px;
      }

      .test-line {
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 0.78rem;

        &.pass {
          .test-symbol { color: #34d399; font-weight: 700; }
          .test-desc { color: var(--text-code); }
        }

        &.fail {
          .test-symbol { color: #f87171; font-weight: 800; }
          .test-desc { color: #fca5a5; font-weight: 600; }
        }

        .test-time {
          color: var(--text-dim);
          font-size: 0.72rem;
          margin-left: auto;
        }
      }

      .test-failure-diagnostic {
        margin: 4px 0 8px 18px;
        background: rgba(221, 0, 49, 0.12);
        border: 1px solid rgba(221, 0, 49, 0.35);
        border-radius: 6px;
        padding: 8px 12px;
        font-size: 0.74rem;
        display: flex;
        flex-direction: column;
        gap: 4px;

        .fail-label {
          color: #f87171;
          font-weight: 700;
          white-space: pre-wrap;
        }

        .diff-box {
          display: flex;
          flex-direction: column;
          gap: 2px;
          margin: 4px 0;
          font-family: var(--font-mono);

          .diff-exp {
            color: #4ade80;
          }
          .diff-rec {
            color: #f87171;
          }
        }

        .fail-line-loc {
          color: #94a3b8;
          font-size: 0.7rem;
        }
      }
    }

    .summary-bar {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 8px 12px;
      border-radius: 6px;
      font-size: 0.76rem;
      font-weight: 700;
      margin-top: 4px;

      &.all-pass {
        background: rgba(16, 185, 129, 0.15);
        color: #34d399;
        border: 1px solid rgba(16, 185, 129, 0.35);
      }

      &.has-fail {
        background: rgba(221, 0, 49, 0.15);
        color: #f87171;
        border: 1px solid rgba(221, 0, 49, 0.35);
      }

      .summary-sep {
        opacity: 0.4;
      }
    }

    .console-logs-section {
      margin-top: 8px;
      border-top: 1px dashed var(--border-color);
      padding-top: 8px;
      display: flex;
      flex-direction: column;
      gap: 3px;

      .logs-title {
        font-size: 0.72rem;
        color: var(--text-dim);
        font-weight: 600;
      }

      .log-row {
        display: flex;
        gap: 6px;
        font-size: 0.74rem;

        .log-time { color: var(--text-dim); }
        .log-badge {
          font-weight: 700;
          font-size: 0.65rem;
          padding: 0 3px;
          border-radius: 2px;
          background: rgba(49, 120, 198, 0.2);
          color: var(--ts-blue-light);
        }
        .log-msg { color: var(--text-code); }
      }
    }

    .empty-state {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 24px 0;
      color: var(--text-dim);
      gap: 6px;
      text-align: center;

      .empty-icon {
        font-size: 1.2rem;
        color: #10b981;
        opacity: 0.8;
      }

      .empty-text {
        font-size: 0.82rem;
        color: var(--text-muted);
      }

      .empty-sub {
        font-size: 0.72rem;
        color: var(--text-dim);
      }
    }
  `]
})
export class VitestConsoleComponent {
  readonly report = input<VitestRunReport | null>(null);
  readonly fileName = input<string>('test.spec.ts');
  readonly isRunning = input<boolean>(false);
  readonly clearClicked = output<void>();

  getFailedCount(suite: any): number {
    return suite.tests.filter((t: any) => !t.passed).length;
  }

  formatVal(v: any): string {
    if (typeof v === 'string') return `"${v}"`;
    try {
      return JSON.stringify(v);
    } catch {
      return String(v);
    }
  }
}
