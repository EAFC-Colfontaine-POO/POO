import { Component, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { VitestRunnerService } from '../../core/services/vitest-runner.service';
import { VitestConsoleComponent } from '../../shared/components/vitest-console/vitest-console.component';
import { VitestRunReport } from '../../core/models/testing.models';

@Component({
  selector: 'app-biblio-test',
  standalone: true,
  imports: [CommonModule, VitestConsoleComponent],
  template: `
    <div class="module-container">
      <header class="module-header">
        <span class="module-tag">Chapitre 8 &middot; Bloc F</span>
        <h2>Démonstration Complète : « BiblioTest » (Signal-First &amp; Filet de Sécurité)</h2>
        <p class="module-desc">
          L'aboutissement du cours : éprouvez la suite complète de <code>BiblioService</code>.
          Introduisez un bug volontaire en un clic pour voir le filet de sécurité passer au rouge avec un diagnostic chirurgical,
          puis réparez-le instantanément.
        </p>
      </header>

      <!-- Panneau de contrôle du filet de sécurité -->
      <section class="card-panel control-section">
        <div class="ctrl-header">
          <div class="status-indicator">
            <span class="pulse-indicator" [class.red-pulse]="isSabotaged()"></span>
            <span class="status-title">
              État du Service Métier : 
              <strong [class.red-text]="isSabotaged()">{{ isSabotaged() ? 'SABOTÉ (Règle anti-doublon désactivée)' : 'SAIN & PROTÉGÉ (Règle anti-doublon active)' }}</strong>
            </span>
          </div>

          <div class="action-buttons">
            @if (!isSabotaged()) {
              <button class="btn-danger btn-sm" (click)="sabotageCode()">
                💣 Saboter le code (Bug volontaire)
              </button>
            } @else {
              <button class="btn-success btn-sm" (click)="repairCode()">
                🔧 Réparer le code (Restaurer la règle)
              </button>
            }

            <button class="btn-primary btn-sm" (click)="runSuite()" [disabled]="isRunning()">
              ▶ Rejouer ng test (Watch)
            </button>
          </div>
        </div>

        <p class="ctrl-desc">
          En mode <code>watch</code>, Vitest rejoue les tests automatiquement à chaque sauvegarde.
          Le filet de sécurité garantit qu'aucune régression n'atteindra jamais la production.
        </p>
      </section>

      <!-- Grille Code Métier / Code Test -->
      <div class="code-compare-grid">
        <!-- Fichier 1 : biblio.service.ts -->
        <div class="code-file-card card-panel">
          <div class="file-card-header">
            <span class="file-name">biblio.service.ts</span>
            <span class="badge badge-ts">Service Signal-First</span>
          </div>
          <pre class="code-box"><code>export class BiblioService &#123;
  private readonly repository = inject(LIVRE_REPOSITORY);
  readonly livres = signal&lt;Livre[]&gt;([]);

  readonly totalExemplaires = computed(() =>
    this.livres().reduce((acc, l) => acc + l.nbExemplaires, 0));

  async recharger(): Promise&lt;void&gt; &#123;
    this.livres.set(await this.repository.getAll());
  &#125;

  async ajouterLivre(livre: Livre): Promise&lt;void&gt; &#123;
<span class="code-sabotage-line" [class.sabotaged]="isSabotaged()">@if (!isSabotaged()) {
    // ✅ Règle métier : rejet strict des doublons d'id
    if (this.livres().some(l => l.id === livre.id)) &#123;
      throw new Error(&#96;Un livre avec l'id $&#123;livre.id&#125; existe déjà&#96;);
    &#125;
} @else {
    // ❌ LIGNE SUPPRIMÉE PAR UN DÉVELOPPEUR PRESSÉ !
    // Le contrôle anti-doublon a disparu...
}</span>
    await this.repository.save(livre);
    this.livres.update(liste => [...liste, livre]);
  &#125;
&#125;</code></pre>
        </div>

        <!-- Fichier 2 : biblio.service.spec.ts -->
        <div class="code-file-card card-panel">
          <div class="file-card-header">
            <span class="file-name">biblio.service.spec.ts</span>
            <span class="badge badge-success">Suite Vitest (3 Scénarios)</span>
          </div>
          <pre class="code-box"><code>describe('BiblioService', () => &#123;
  let service: BiblioService;
  let mockRepo: &#123; getAll: any; save: any &#125;;

  beforeEach(() => &#123;
    mockRepo = &#123; getAll: vi.fn(), save: vi.fn() &#125;;
    TestBed.configureTestingModule(&#123;
      providers: [
        BiblioService,
        &#123; provide: LIVRE_REPOSITORY, useValue: mockRepo &#125;
      ]
    &#125;);
    service = TestBed.inject(BiblioService);
  &#125;);

  // Scénario 1 : État initial sain
  it('devrait démarrer avec un catalogue vide', () => &#123; ... &#125;);

  // Scénario 2 : Chargement + Recalcul du computed
  it('devrait charger les livres et recalculer le computed', async () => &#123; ... &#125;);

  // Scénario 3 : Preuve de sécurité anti-doublon
  it('devrait rejeter un doublon SANS jamais appeler save()', async () => &#123;
    // expect(.rejects.toThrow) ET expect(mockRepo.save).not.toHaveBeenCalled()
  &#125;);
&#125;);</code></pre>
        </div>
      </div>

      <!-- Console Vitest Simulée en direct -->
      <section class="terminal-wrapper">
        <app-vitest-console
          [report]="testReport()"
          [fileName]="'biblio.service.spec.ts'"
          [isRunning]="isRunning()"
          (clearClicked)="clearTerminal()"
        ></app-vitest-console>
      </section>

      <!-- Message pédagogique de conclusion -->
      @if (isSabotaged()) {
        <div class="educational-callout alert-red card-panel">
          <div class="callout-icon">🔴</div>
          <div class="callout-text">
            <strong>Le Filet de Sécurité a fonctionné en 42 millisecondes !</strong>
            <p>
              Deux alertes simultanées : la promesse n'a pas rejeté l'erreur attendue,
              <strong>ET l'espionne a constaté que <code>save()</code> a été appelée 1 fois au lieu de 0</strong>.
              Aucun client ne sera impacté, aucun humain n'a eu à cliquer dans un navigateur.
            </p>
          </div>
        </div>
      } @else {
        <div class="educational-callout alert-green card-panel">
          <div class="callout-icon">🟢</div>
          <div class="callout-text">
            <strong>Suite de Tests au Vert (3/3 validés en &lt; 50ms) :</strong>
            <p>
              Le catalogue vide est prouvé, le signal dérivé computed est validé, et la persistance est protégée contre toute écriture corrompue.
              Votre code métier est certifié pour la mise en production.
            </p>
          </div>
        </div>
      }
    </div>
  `,
  styles: [`
    .control-section {
      background: var(--bg-subtle);
      display: flex;
      flex-direction: column;
      gap: 10px;

      .ctrl-header {
        display: flex;
        align-items: center;
        justify-content: space-between;

        .status-indicator {
          display: flex;
          align-items: center;
          gap: 10px;

          .pulse-indicator {
            width: 10px;
            height: 10px;
            border-radius: 50%;
            background: #10b981;
            box-shadow: 0 0 10px #10b981;
            animation: pulse 2s infinite;

            &.red-pulse {
              background: #ef4444;
              box-shadow: 0 0 10px #ef4444;
            }
          }

          .status-title {
            font-size: 0.9rem;
            color: var(--text-muted);

            strong {
              color: #34d399;
              margin-left: 4px;

              &.red-text {
                color: #f87171;
              }
            }
          }
        }

        .action-buttons {
          display: flex;
          align-items: center;
          gap: 8px;
        }
      }

      .ctrl-desc {
        font-size: 0.82rem;
        color: var(--text-dim);
      }
    }

    @keyframes pulse {
      0%, 100% { opacity: 1; transform: scale(1); }
      50% { opacity: 0.4; transform: scale(0.85); }
    }

    .code-compare-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;

      .code-file-card {
        display: flex;
        flex-direction: column;
        gap: 10px;
        padding: 14px;

        .file-card-header {
          display: flex;
          justify-content: space-between;
          align-items: center;

          .file-name {
            font-family: var(--font-mono);
            font-weight: 700;
            font-size: 0.82rem;
            color: var(--ts-blue-light);
          }
        }

        .code-box {
          font-size: 0.78rem;
          min-height: 240px;
        }

        .code-sabotage-line {
          display: block;
          padding: 4px 6px;
          border-radius: 4px;
          transition: background 0.3s;

          &.sabotaged {
            background: rgba(221, 0, 49, 0.2);
            color: #f87171;
            font-weight: 700;
          }
        }
      }
    }

    .terminal-wrapper {
      margin-top: 4px;
    }

    .educational-callout {
      display: flex;
      align-items: center;
      gap: 14px;
      padding: 14px 18px;

      .callout-icon {
        font-size: 1.6rem;
      }

      .callout-text {
        font-size: 0.84rem;
        line-height: 1.45;

        strong {
          display: block;
          margin-bottom: 2px;
        }
      }

      &.alert-green {
        background: rgba(16, 185, 129, 0.1);
        border: 1px solid rgba(16, 185, 129, 0.35);
        color: #a7f3d0;
        strong { color: #34d399; }
      }

      &.alert-red {
        background: rgba(221, 0, 49, 0.1);
        border: 1px solid rgba(221, 0, 49, 0.35);
        color: #fca5a5;
        strong { color: #f87171; }
      }
    }
  `]
})
export class BiblioTestComponent {
  private readonly runner = inject(VitestRunnerService);

  readonly isSabotaged = signal<boolean>(false);
  readonly isRunning = signal<boolean>(false);
  readonly testReport = signal<VitestRunReport | null>(null);

  constructor() {
    this.runSuite();
  }

  async runSuite(): Promise<void> {
    this.isRunning.set(true);

    const code = this.isSabotaged()
      ? this.getSabotagedCode()
      : this.getHealthyCode();

    try {
      const rep = await this.runner.runSuite(code);
      this.testReport.set(rep);
    } finally {
      this.isRunning.set(false);
    }
  }

  sabotageCode(): void {
    this.isSabotaged.set(true);
    this.runSuite();
  }

  repairCode(): void {
    this.isSabotaged.set(false);
    this.runSuite();
  }

  clearTerminal(): void {
    this.testReport.set(null);
  }

  private getHealthyCode(): string {
    return `
      describe('BiblioService', () => {
        let service;
        let mockRepo;
        const fauxLivres = [
          new Livre('1', '978-2', 'Clean Code', ['Informatique'], 3),
          new Livre('2', '978-0', 'Design Patterns', ['Architecture'], 2)
        ];

        beforeEach(() => {
          mockRepo = { getAll: vi.fn(), save: vi.fn() };
          service = new BiblioService(mockRepo);
        });

        it('devrait démarrer avec un catalogue vide', () => {
          expect(service.livres()).toEqual([]);
          expect(service.totalExemplaires()).toBe(0);
        });

        it('devrait charger les livres et recalculer le computed', async () => {
          mockRepo.getAll.mockResolvedValue(fauxLivres);
          await service.recharger();

          expect(mockRepo.getAll).toHaveBeenCalledTimes(1);
          expect(service.livres()).toEqual(fauxLivres);
          expect(service.totalExemplaires()).toBe(5);
        });

        it('devrait rejeter un doublon SANS jamais appeler save()', async () => {
          mockRepo.getAll.mockResolvedValue(fauxLivres);
          await service.recharger();

          const doublon = new Livre('1', '978-X', 'Titre Copie', [], 1);

          await expect(service.ajouterLivre(doublon))
            .rejects.toThrow(/existe déjà/);

          expect(mockRepo.save).not.toHaveBeenCalled();
        });
      });
    `;
  }

  private getSabotagedCode(): string {
    return `
      // Version avec bug volontaire : le contrôle anti-doublon a été retiré !
      class SabotagedBiblioService {
        livres = signal([]);
        totalExemplaires = computed(() => this.livres().reduce((acc, l) => acc + (l.nbExemplaires ?? 1), 0));
        constructor(repository) { this.repository = repository; }
        async recharger() { this.livres.set(await this.repository.getAll()); }
        async ajouterLivre(livre) {
          // ❌ Règle métier supprimée : pas d'erreur levée !
          await this.repository.save(livre);
          this.livres.update(l => [...l, livre]);
        }
      }

      describe('BiblioService', () => {
        let service;
        let mockRepo;
        const fauxLivres = [
          new Livre('1', '978-2', 'Clean Code', ['Informatique'], 3),
          new Livre('2', '978-0', 'Design Patterns', ['Architecture'], 2)
        ];

        beforeEach(() => {
          mockRepo = { getAll: vi.fn(), save: vi.fn() };
          service = new SabotagedBiblioService(mockRepo);
        });

        it('devrait démarrer avec un catalogue vide', () => {
          expect(service.livres()).toEqual([]);
          expect(service.totalExemplaires()).toBe(0);
        });

        it('devrait charger les livres et recalculer le computed', async () => {
          mockRepo.getAll.mockResolvedValue(fauxLivres);
          await service.recharger();

          expect(mockRepo.getAll).toHaveBeenCalledTimes(1);
          expect(service.livres()).toEqual(fauxLivres);
          expect(service.totalExemplaires()).toBe(5);
        });

        it('devrait rejeter un doublon SANS jamais appeler save()', async () => {
          mockRepo.getAll.mockResolvedValue(fauxLivres);
          await service.recharger();

          const doublon = new Livre('1', '978-X', 'Titre Copie', [], 1);

          await expect(service.ajouterLivre(doublon))
            .rejects.toThrow(/existe déjà/);

          expect(mockRepo.save).not.toHaveBeenCalled();
        });
      });
    `;
  }
}
