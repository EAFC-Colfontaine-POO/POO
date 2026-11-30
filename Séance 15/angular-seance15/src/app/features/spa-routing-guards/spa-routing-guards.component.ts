import { Component, signal, computed, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UserDirectoryService } from '../../core/services/user-directory.service';
import { NavigationService } from '../../core/services/navigation.service';

@Component({
  selector: 'app-spa-routing-guards',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="module-container">
      <div class="module-header">
        <div class="module-tag">MODULE 07 · ROUTAGE MODERNE &amp; SÉCURITÉ</div>
        <h2>Routing SPA, Paramètres :id en input() &amp; Gardes</h2>
        <p class="module-desc">
          Le Routeur Angular est un poste d'aiguillage : il synchronise l'URL du navigateur et commute la vue dans <code>&lt;router-outlet /&gt;</code> 
          sans jamais recharger la page, préservant ainsi la mémoire vive de vos singletons.
        </p>
      </div>

      <!-- Simulateur Mémoire : MPA vs SPA -->
      <div class="card-panel mpa-vs-spa-panel">
        <div class="panel-top-row">
          <h3>1. Simulateur Mémoire : Lien Classique (&lt;a href&gt;) vs Routeur SPA (&lt;a routerLink&gt;)</h3>
          <span class="badge badge-purple">Survie des Singletons en RAM</span>
        </div>

        <div class="comparison-grid">
          <!-- Colonne MPA -->
          <div class="comp-col mpa-col">
            <div class="comp-header">
              <span class="badge badge-red">🌍 Site Classique (MPA) — &lt;a href&gt;</span>
              <h4>Rechargement HTTP Complet</h4>
            </div>

            <p>Chaque clic détruit la page entière et en télécharge une nouvelle depuis le serveur.</p>

            <button class="btn-secondary btn-full" (click)="simulerRechargementMpa()">
              Simuler clic &lt;a href="/membres"&gt;
            </button>

            <div class="ram-status-box" [class.flashed]="mpaFlash()">
              <div class="ram-title">État de la Mémoire Vive (RAM) :</div>
              @if (mpaFlash()) {
                <div class="ram-alert text-red">
                  💥 FLASH BLANC ! La mémoire JavaScript a été VIDÉE. Tous les singletons et paniers sont anéantis !
                </div>
              } @else {
                <div class="ram-text">
                  Services en mémoire : <code>0 instances (Prêt à être détruit)</code>
                </div>
              }
            </div>
          </div>

          <!-- Colonne SPA -->
          <div class="comp-col spa-col">
            <div class="comp-header">
              <span class="badge badge-success">⚡ Application Angular (SPA) — &lt;a routerLink&gt;</span>
              <h4>Aiguillage Chirurgical en Mémoire</h4>
            </div>

            <p>L'application reste vivante : seul le contenu de <code>&lt;router-outlet /&gt;</code> commute instantanément.</p>

            <button class="btn-primary btn-full" (click)="simulerNavigationSpa()">
              Simuler clic &lt;a routerLink="/membres"&gt;
            </button>

            <div class="ram-status-box live">
              <div class="ram-title">État de la Mémoire Vive (RAM) :</div>
              <div class="ram-text text-green">
                🛡️ Singletons préservés : <code>UserDirectoryService vivace ({{ directory.total() }} membres)</code>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Schéma Explicatif withComponentInputBinding() -->
      <div class="card-panel input-binding-panel">
        <div class="binding-header">
          <div class="binding-title">
            <span class="binding-icon">✨</span>
            <h3>2. L'Aiguillage Moderne : <code>withComponentInputBinding()</code></h3>
          </div>
          <span class="badge badge-ts">Adieu ActivatedRoute &amp; subscribe()</span>
        </div>

        <p class="binding-desc">
          En configurant <code>provideRouter(routes, withComponentInputBinding())</code> dans <code>app.config.ts</code>, 
          le segment dynamique de route <code>path: 'membres/:id'</code> est injecté <strong>directement sous forme de Signal</strong> dans votre composant.
        </p>

        <div class="code-compare-grid">
          <!-- Avant (Obsolète) -->
          <div class="code-box">
            <div class="code-header">
              <span>❌ Ancien Monde (Angular Patrimonial)</span>
              <span class="badge badge-red">Fuites &amp; Verbosité</span>
            </div>
            <pre>// Souscription manuelle RxJS à détruire :
export class MemberDetailComponent implements OnInit, OnDestroy &#123;
  private route = inject(ActivatedRoute);
  private sub?: Subscription;
  membreId?: string;

  ngOnInit() &#123;
    this.sub = this.route.paramMap.subscribe(params => &#123;
      this.membreId = params.get('id')!;
    &#125;);
  &#125;
  ngOnDestroy() &#123; this.sub?.unsubscribe(); &#125;
&#125;</pre>
          </div>

          <!-- Maintenant (Angular 22) -->
          <div class="code-box">
            <div class="code-header">
              <span>⭐ Nouveau Standard (Angular 22 Signal-First)</span>
              <span class="badge badge-success">1 Ligne Pure</span>
            </div>
            <pre>// Le paramètre :id arrive directement en Signal !
export class MemberDetailComponent &#123;
  private readonly directory = inject(UserDirectoryService);

  // ✨ Signal d'entrée obligatoire lié à l'URL :
  readonly id = input.required&lt;string&gt;();

  // 🔄 Membre recalculé tout seul sans subscribe :
  readonly membre = computed(() =>
    this.directory.trouverParId(this.id())
  );
&#125;</pre>
          </div>
        </div>
      </div>

      <!-- Simulateur de Garde Fonctionnelle (CanActivateFn) -->
      <div class="card-panel guard-panel">
        <div class="guard-header">
          <div class="guard-title">
            <span class="guard-icon">🛡️</span>
            <h3>3. Simulateur de Garde Fonctionnelle : <code>membreExisteGuard</code></h3>
          </div>
          <span class="badge badge-purple">CanActivateFn + inject()</span>
        </div>

        <p class="guard-desc">
          Testez le comportement de la garde lorsqu'un utilisateur saisit une URL manuelle dans la barre d'adresse :
        </p>

        <div class="guard-tester">
          <div class="url-input-bar">
            <span class="url-prefix">https://nexusenroll.org/membres/</span>
            <input 
              type="text" 
              class="form-control url-id-input" 
              [(ngModel)]="testedId" 
              placeholder="Ex: USR-A101 ou INCONNU" 
            />
            <button class="btn-primary" (click)="testerGarde()">
              Tester l'accès (Entrée)
            </button>
          </div>

          <div class="guard-decision-card" [class.accepted]="guardVerdict()?.allowed" [class.rejected]="guardVerdict() && !guardVerdict()?.allowed">
            @if (guardVerdict(); as v) {
              <div class="decision-icon">{{ v.allowed ? '✅' : '🛑' }}</div>
              <div class="decision-info">
                <div class="decision-title">
                  @if (v.allowed) {
                    ACCÈS AUTORISÉ (return true)
                  } @else {
                    ACCÈS REFUSÉ (return router.createUrlTree(['/accueil']))
                  }
                </div>
                <div class="decision-reason">{{ v.reason }}</div>
              </div>
            } @else {
              <div class="decision-info text-dim">
                Saisissez un identifiant (ex: <code>USR-A101</code> ou <code>USR-INCONNU</code>) et cliquez sur « Tester l'accès ».
              </div>
            }
          </div>
        </div>
      </div>

      <!-- Passerelle vers les exercices Labo 5 & 6 -->
      <div class="card-panel practice-callout">
        <div class="callout-content">
          <div class="callout-icon">💻</div>
          <div class="callout-text">
            <h4>Codez le Routage et les Gardes dans Monaco Editor</h4>
            <p>Les exercices des <strong>Labos 5 &amp; 6 (5.1 à 6.3)</strong> vous entraînent sur la configuration des routes, <code>input.required</code> et la garde <code>CanActivateFn</code>.</p>
          </div>
        </div>
        <button class="btn-primary" (click)="nav.setTab('workshops-lab')">
          Accéder aux Labos 5 &amp; 6
        </button>
      </div>
    </div>
  `,
  styles: [`
    .mpa-vs-spa-panel {
      display: flex;
      flex-direction: column;
      gap: 16px;

      .panel-top-row {
        display: flex;
        justify-content: space-between;
        align-items: center;

        h3 {
          font-size: 1.05rem;
          font-weight: 700;
          color: var(--text-main);
        }
      }
    }

    .comparison-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;
    }

    .comp-col {
      background: var(--bg-subtle);
      border: 1px solid var(--border-color);
      border-radius: 8px;
      padding: 16px;
      display: flex;
      flex-direction: column;
      gap: 12px;

      .comp-header {
        display: flex;
        flex-direction: column;
        gap: 6px;

        h4 {
          font-size: 0.95rem;
          font-weight: 700;
          color: var(--text-main);
        }
      }

      p {
        font-size: 0.8rem;
        color: var(--text-muted);
        line-height: 1.45;
        margin: 0;
      }

      .btn-full {
        width: 100%;
      }
    }

    .ram-status-box {
      background: var(--bg-app);
      border: 1px solid var(--border-subtle);
      border-radius: 6px;
      padding: 10px 12px;
      display: flex;
      flex-direction: column;
      gap: 4px;
      font-size: 0.76rem;
      transition: background 0.3s;

      &.flashed {
        background: #fff;
        color: #000;
        animation: flash 0.4s ease;
      }

      &.live {
        border-color: rgba(16, 185, 129, 0.3);
      }

      .ram-title {
        font-weight: 700;
        color: var(--text-dim);
      }

      .ram-text {
        font-family: var(--font-mono);
      }

      .ram-alert {
        font-family: var(--font-mono);
        font-weight: 700;
      }
    }

    @keyframes flash {
      0% { opacity: 0.2; }
      100% { opacity: 1; }
    }

    .input-binding-panel {
      display: flex;
      flex-direction: column;
      gap: 14px;

      .binding-header {
        display: flex;
        justify-content: space-between;
        align-items: center;

        .binding-title {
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

      .binding-desc {
        font-size: 0.82rem;
        color: var(--text-muted);
        line-height: 1.5;
        max-width: 850px;
      }
    }

    .code-compare-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;
    }

    .guard-panel {
      display: flex;
      flex-direction: column;
      gap: 14px;

      .guard-header {
        display: flex;
        justify-content: space-between;
        align-items: center;

        .guard-title {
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

      .guard-desc {
        font-size: 0.82rem;
        color: var(--text-muted);
      }
    }

    .guard-tester {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .url-input-bar {
      display: flex;
      align-items: center;
      background: var(--bg-subtle);
      border: 1px solid var(--border-color);
      border-radius: 8px;
      padding: 6px 12px;
      gap: 8px;

      .url-prefix {
        font-family: var(--font-mono);
        font-size: 0.78rem;
        color: var(--text-dim);
      }

      .url-id-input {
        background: transparent;
        border: none;
        box-shadow: none;
        padding: 4px;
        font-family: var(--font-mono);
        font-size: 0.85rem;
        color: var(--text-main);
        flex: 1;

        &:focus {
          border: none;
          box-shadow: none;
        }
      }
    }

    .guard-decision-card {
      background: var(--bg-subtle);
      border: 1px solid var(--border-color);
      border-radius: 8px;
      padding: 14px 18px;
      display: flex;
      align-items: center;
      gap: 14px;

      &.accepted {
        border-color: rgba(16, 185, 129, 0.4);
        background: rgba(16, 185, 129, 0.08);

        .decision-title { color: #34d399; font-weight: 800; }
      }

      &.rejected {
        border-color: rgba(239, 68, 68, 0.4);
        background: rgba(239, 68, 68, 0.08);

        .decision-title { color: #f87171; font-weight: 800; }
      }

      .decision-icon {
        font-size: 1.6rem;
      }

      .decision-info {
        display: flex;
        flex-direction: column;
        gap: 2px;
        font-size: 0.84rem;

        .decision-title {
          font-family: var(--font-mono);
        }

        .decision-reason {
          color: var(--text-muted);
          font-size: 0.78rem;
        }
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
export class SpaRoutingGuardsComponent {
  readonly nav = inject(NavigationService);
  readonly directory = inject(UserDirectoryService);

  readonly mpaFlash = signal<boolean>(false);
  testedId = 'USR-A101';
  readonly guardVerdict = signal<{ allowed: boolean; reason: string } | null>(null);

  simulerRechargementMpa(): void {
    this.mpaFlash.set(true);
    setTimeout(() => {
      this.mpaFlash.set(false);
    }, 1200);
  }

  simulerNavigationSpa(): void {
    // Dans une SPA, la mémoire n'est jamais détruite
  }

  testerGarde(): void {
    const id = this.testedId.trim();
    const membre = this.directory.trouverParId(id);

    if (membre) {
      this.guardVerdict.set({
        allowed: true,
        reason: `Membre trouvé : ${membre.nomComplet} (${membre.email}). La navigation vers /membres/${id} est autorisée.`
      });
    } else {
      this.guardVerdict.set({
        allowed: false,
        reason: `Identifiant '${id}' introuvable dans l'annuaire singleton. Redirection automatique vers /accueil.`
      });
    }
  }
}
