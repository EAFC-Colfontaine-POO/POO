import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LabRunnerComponent } from '../../shared/components/lab-runner/lab-runner.component';

@Component({
  selector: 'app-isolation-doublures',
  standalone: true,
  imports: [CommonModule, LabRunnerComponent],
  template: `
    <div class="module-container">
      <header class="module-header">
        <span class="module-tag">Chapitre 5 &middot; Bloc F</span>
        <h2>L'Isolation par Doublures : L'Analogie du Cascadeur &amp; vi.fn()</h2>
        <p class="module-desc">
          Remplacer la persistance Dexie et le réseau par des doublures en mémoire vive (RAM).
          Comprendre l'analogie du cascadeur, l'injection de dépendances et la programmation réactive de <code>vi.fn()</code>.
        </p>
      </header>

      <div class="module-tabs-nav">
        <button class="tab-pill" [class.active]="activeSubTab() === 'theory'" (click)="activeSubTab.set('theory')">
          📘 Théorie &amp; Playground vi.fn()
        </button>
        <button class="tab-pill" [class.active]="activeSubTab() === 'lab'" (click)="activeSubTab.set('lab')">
          💻 Labo Pratique 3 (4 exercices)
        </button>
      </div>

      @if (activeSubTab() === 'theory') {
        <!-- 1. Analogie du Cascadeur de Cinéma -->
        <section class="card-panel stunt-section">
          <div class="section-badge">Métaphore Pédagogique</div>
          <h3 class="section-title">L'Analogie du Cascadeur de Cinéma</h3>
          <p class="section-sub">
            Pourquoi on ne jette pas la vraie base de données du haut d'un ravin à chaque commit.
          </p>

          <div class="stunt-grid">
            <div class="stunt-card">
              <div class="stunt-icon">⭐</div>
              <h4>1. La Star de Cinéma</h4>
              <div class="stunt-role">La vraie base Dexie.js / API REST</div>
              <p>
                Capricieuse, lente, coûteuse. On ne va pas lui faire sauter d'un pont (simuler un crash disque) à chaque test unitaire.
              </p>
            </div>

            <div class="stunt-card">
              <div class="stunt-icon">🎭</div>
              <h4>2. Le Cascadeur</h4>
              <div class="stunt-role">Le Mock vi.fn() en RAM</div>
              <p>
                Il prend tous les risques : simule une panne réseau, une base corrompue ou renvoie un faux catalogue en 1 milliseconde.
              </p>
            </div>

            <div class="stunt-card">
              <div class="stunt-icon">👔</div>
              <h4>3. Le Costume Identique</h4>
              <div class="stunt-role">L'Interface ILivreRepository</div>
              <p>
                De dos, le réalisateur (le service) n'y voit que du feu : le cascadeur possède exactement les mêmes méthodes publiques que la star.
              </p>
            </div>

            <div class="stunt-card">
              <div class="stunt-icon">🎬</div>
              <h4>4. Le Plateau de Tournage</h4>
              <div class="stunt-role">Le TestBed Angular</div>
              <p>
                Le décor de tournage où la substitution a lieu : <code>&#123; provide: LIVRE_REPOSITORY, useValue: mockRepo &#125;</code>.
              </p>
            </div>
          </div>
        </section>

        <!-- 2. Architecture de Substitution en 1 Ligne -->
        <section class="card-panel sub-section">
          <div class="section-badge">Design Pattern DIP</div>
          <h3 class="section-title">L'Architecture de Substitution : Zéro Modification Métier</h3>
          <p class="section-sub">
            Le <code>BiblioService</code> n'a pas été modifié d'une seule virgule pour être testé : seule la dépendance injectée change !
          </p>

          <div class="sub-diagram">
            <div class="diagram-client">
              <div class="box-title">🏛️ BiblioService</div>
              <div class="box-sub">Signal-First &middot; injecte LIVRE_REPOSITORY</div>
            </div>

            <div class="diagram-arrow">➔ dépend de ➔</div>

            <div class="diagram-contract">
              <div class="box-title">📜 ILivreRepository</div>
              <div class="box-sub">getAll(): Promise&lt;Livre[]&gt;<br/>save(livre: Livre): Promise&lt;void&gt;</div>
            </div>

            <div class="diagram-split">
              <div class="split-branch prod">
                <div class="badge badge-purple">En Production (Séance 19)</div>
                <div class="branch-box">
                  <strong>DexieLivreRepository</strong>
                  <span>Écrit réellement sur IndexedDB</span>
                </div>
              </div>

              <div class="split-branch test">
                <div class="badge badge-success">En Test Unitaire (Séance 21)</div>
                <div class="branch-box">
                  <strong>Mock en RAM (vi.fn())</strong>
                  <span>100% Mémoire &middot; Vitesse &lt; 1ms</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- 3. Playground interactif vi.fn() -->
        <section class="card-panel playground-section">
          <div class="section-badge">Atelier Interactif</div>
          <h3 class="section-title">Playground vi.fn() : Programmer &amp; Inspecter les Appels</h3>
          <p class="section-sub">
            Configurez la doublure en un clic, déclenchez un appel et inspectez le tableau <code>mock.calls</code> en direct.
          </p>

          <div class="playground-layout">
            <div class="config-col card-panel">
              <h4>1. Configurer la réponse du Mock :</h4>
              <div class="btn-group">
                <button 
                  class="btn-secondary btn-sm" 
                  [class.active-btn]="currentConfig() === 'nominal'"
                  (click)="configureMock('nominal')"
                >
                  🟢 mockResolvedValue([2 Livres])
                </button>

                <button 
                  class="btn-secondary btn-sm" 
                  [class.active-btn]="currentConfig() === 'empty'"
                  (click)="configureMock('empty')"
                >
                  🟡 mockResolvedValue([])
                </button>

                <button 
                  class="btn-danger btn-sm" 
                  [class.active-btn]="currentConfig() === 'crash'"
                  (click)="configureMock('crash')"
                >
                  🔴 mockRejectedValue(Error('DB Hors Ligne'))
                </button>
              </div>

              <div class="trigger-actions">
                <h4>2. Simuler un appel depuis le service :</h4>
                <div class="call-inputs">
                  <input type="text" [value]="callArg()" (input)="onArgChange($event)" placeholder="Argument de l'appel">
                  <button class="btn-primary btn-sm" (click)="triggerCall()">
                    Exécuter getAll(arg)
                  </button>
                </div>
                <button class="btn-ghost btn-sm" (click)="resetMockCalls()">
                  🧹 mockClear()
                </button>
              </div>
            </div>

            <!-- Inspecteur des appels .mock.calls -->
            <div class="inspector-col card-panel">
              <div class="inspector-header">
                <h4>Témoignage de l'espionne : <code>mock.calls</code> ({{ mockCalls().length }})</h4>
                <span class="badge badge-ts">{{ currentConfigDesc() }}</span>
              </div>

              @if (lastCallStatus()) {
                <div class="call-status-banner" [class.ok]="lastCallStatus()!.ok" [class.err]="!lastCallStatus()!.ok">
                  {{ lastCallStatus()!.message }}
                </div>
              }

              <pre class="code-box calls-json">{{ mockCallsJson() }}</pre>
            </div>
          </div>
        </section>
      } @else {
        <app-lab-runner [labFilter]="3"></app-lab-runner>
      }
    </div>
  `,
  styles: [`
    .section-badge {
      font-size: 0.72rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: var(--ts-blue-light);
      margin-bottom: 4px;
    }

    .section-title {
      font-size: 1.2rem;
      font-weight: 700;
      color: var(--text-main);
      margin-bottom: 4px;
    }

    .section-sub {
      font-size: 0.86rem;
      color: var(--text-muted);
      margin-bottom: 16px;
    }

    .stunt-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 14px;

      .stunt-card {
        padding: 16px;
        border-radius: 8px;
        background: var(--bg-subtle);
        border: 1px solid var(--border-color);
        display: flex;
        flex-direction: column;
        gap: 6px;

        .stunt-icon { font-size: 1.6rem; }
        h4 { font-size: 0.92rem; font-weight: 700; color: var(--text-main); }
        .stunt-role { font-size: 0.76rem; font-weight: 600; color: var(--ts-blue-light); }
        p { font-size: 0.78rem; color: var(--text-muted); line-height: 1.4; }
      }
    }

    .sub-diagram {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 14px;
      padding: 16px;
      background: var(--bg-subtle);
      border-radius: 8px;

      .diagram-client, .diagram-contract {
        padding: 12px 20px;
        border-radius: 8px;
        text-align: center;

        .box-title { font-weight: 700; font-size: 0.92rem; color: var(--text-main); }
        .box-sub { font-size: 0.76rem; color: var(--text-muted); font-family: var(--font-mono); margin-top: 2px; }
      }

      .diagram-client {
        background: rgba(49, 120, 198, 0.15);
        border: 1px solid rgba(49, 120, 198, 0.35);
      }

      .diagram-arrow {
        font-size: 0.76rem;
        font-weight: 700;
        color: var(--text-dim);
      }

      .diagram-contract {
        background: rgba(147, 51, 234, 0.15);
        border: 1px solid rgba(147, 51, 234, 0.35);
      }

      .diagram-split {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 20px;
        width: 100%;
        max-width: 650px;
        margin-top: 6px;

        .split-branch {
          display: flex;
          flex-direction: column;
          gap: 6px;
          text-align: center;

          .branch-box {
            padding: 10px;
            border-radius: 6px;
            background: rgba(0, 0, 0, 0.2);
            border: 1px solid var(--border-color);
            display: flex;
            flex-direction: column;
            gap: 2px;

            strong { font-size: 0.82rem; color: var(--text-main); }
            span { font-size: 0.74rem; color: var(--text-muted); }
          }
        }
      }
    }

    .playground-layout {
      display: grid;
      grid-template-columns: 1fr 1.2fr;
      gap: 16px;

      .config-col, .inspector-col {
        background: var(--bg-subtle);
        display: flex;
        flex-direction: column;
        gap: 12px;

        h4 {
          font-size: 0.86rem;
          font-weight: 700;
          color: var(--text-main);
        }

        .btn-group {
          display: flex;
          flex-direction: column;
          gap: 6px;

          .active-btn {
            border-color: var(--ts-blue);
            background: rgba(49, 120, 198, 0.18);
          }
        }

        .trigger-actions {
          display: flex;
          flex-direction: column;
          gap: 8px;
          border-top: 1px solid var(--border-color);
          padding-top: 10px;

          .call-inputs {
            display: flex;
            gap: 8px;

            input { flex: 1; }
          }
        }

        .inspector-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .call-status-banner {
          padding: 8px 10px;
          border-radius: 6px;
          font-size: 0.78rem;

          &.ok { background: rgba(16, 185, 129, 0.15); color: #34d399; }
          &.err { background: rgba(221, 0, 49, 0.15); color: #f87171; }
        }

        .calls-json {
          flex: 1;
          min-height: 180px;
          max-height: 250px;
          overflow-y: auto;
        }
      }
    }
  `]
})
export class IsolationDoubluresComponent {
  readonly activeSubTab = signal<'theory' | 'lab'>('theory');
  readonly currentConfig = signal<'nominal' | 'empty' | 'crash'>('nominal');
  readonly callArg = signal<string>('catalogue_2026');
  readonly mockCalls = signal<any[]>([]);
  readonly lastCallStatus = signal<{ ok: boolean; message: string } | null>(null);

  readonly currentConfigDesc = () => {
    switch (this.currentConfig()) {
      case 'nominal': return 'Résout : [{ id: "1" }, { id: "2" }]';
      case 'empty': return 'Résout : []';
      case 'crash': return 'Rejette : Error("DB Hors Ligne")';
    }
  };

  readonly mockCallsJson = () => {
    return JSON.stringify(this.mockCalls(), null, 2);
  };

  configureMock(type: 'nominal' | 'empty' | 'crash'): void {
    this.currentConfig.set(type);
    this.lastCallStatus.set({
      ok: true,
      message: `Doublure reconfigurée avec succès (${type})`
    });
  }

  onArgChange(e: Event): void {
    this.callArg.set((e.target as HTMLInputElement).value);
  }

  triggerCall(): void {
    const arg = this.callArg();
    const calls = [...this.mockCalls(), [arg]];
    this.mockCalls.set(calls);

    if (this.currentConfig() === 'crash') {
      this.lastCallStatus.set({
        ok: false,
        message: '💥 Appel rejeté avec Error("DB Hors Ligne")'
      });
    } else {
      this.lastCallStatus.set({
        ok: true,
        message: `✔ Appel réussi avec argument "${arg}"`
      });
    }
  }

  resetMockCalls(): void {
    this.mockCalls.set([]);
    this.lastCallStatus.set({
      ok: true,
      message: 'Compteur d\'appels réinitialisé (mockClear)'
    });
  }
}
