import { Component, signal, computed, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DatePipe } from '@angular/common';
import { UserDirectoryService } from '../../core/services/user-directory.service';
import { UserAccount, UserRole, InscriptionFormDTO } from '../../core/models/user.model';

type DemoView = 'accueil' | 'inscription' | 'fiche-membre';

@Component({
  selector: 'app-nexus-enroll-demo',
  standalone: true,
  imports: [FormsModule, DatePipe],
  template: `
    <div class="module-container">
      <div class="module-header">
        <div class="module-tag">DÉMO FIL ROUGE · APPLICATION COMPLÈTE</div>
        <h2>Plateforme d'Enrôlement NexusEnroll</h2>
        <p class="module-desc">
          Testez l'application de démonstration complète en fonctionnement direct : 
          création de compte via <strong>Signal Forms</strong>, navigation réactive sans rechargement, 
          fiche membre paramétrée par signal et le fameux bouton d'expérience <strong>« Crash Test F5 »</strong>.
        </p>
      </div>

      <!-- Barre d'outils du simulateur d'application -->
      <div class="card-panel demo-top-bar">
        <!-- Fausse barre de navigation de l'application cliente -->
        <div class="client-navbar">
          <div class="client-brand" (click)="changerVue('accueil')">
            <span class="nexus-logo">Nexus</span><span class="nexus-tag">Enroll</span>
          </div>

          <div class="client-nav-links">
            <button 
              class="client-nav-btn" 
              [class.active]="currentView() === 'accueil'"
              (click)="changerVue('accueil')"
            >
              🏠 Accueil ({{ directory.total() }})
            </button>
            <button 
              class="client-nav-btn" 
              [class.active]="currentView() === 'inscription'"
              (click)="changerVue('inscription')"
            >
              📝 Nouvel Enrôlement
            </button>
          </div>
        </div>

        <!-- Fausse barre d'adresse URL synchronisée -->
        <div class="client-url-bar">
          <span class="url-protocol">https://nexusenroll.org</span>
          <span class="url-path">{{ simulatedUrl() }}</span>
        </div>

        <!-- Bouton d'expérience F5 -->
        <div class="demo-actions">
          <button class="btn-danger f5-btn" (click)="crashTestF5()" title="Simule l'appui sur F5 pour vider la mémoire vive">
            💥 Crash Test F5
          </button>
          <button class="btn-secondary" (click)="directory.reinitialiser()" title="Restaurer les données initiales">
            🔄 Réinitialiser Annuaire
          </button>
        </div>
      </div>

      <!-- Alerte pédagogique Crash Test F5 -->
      @if (f5AlertVisible()) {
        <div class="f5-banner">
          <div class="f5-icon">😱</div>
          <div class="f5-text">
            <strong>CRASH TEST F5 EFFECTUÉ : TOUTE LA MÉMOIRE VIVE A DISPARU !</strong>
            <span>L'annuaire singleton a été réinitialisé à vide. C'est la limite fondamentale d'une SPA sans persistance : 
            voilà exactement pourquoi nous étudierons la <strong>Séance 16 (Sérialisation JSON &amp; Persistance)</strong> dès la semaine prochaine !</span>
          </div>
          <button class="btn-secondary btn-sm" (click)="f5AlertVisible.set(false)">Fermer</button>
        </div>
      }

      <!-- Réceptacle dynamique de la vue active (Simule <router-outlet />) -->
      <div class="card-panel outlet-container">

        <!-- ============================================================= -->
        <!-- VUE 1 : ACCUEIL (/accueil) -->
        <!-- ============================================================= -->
        @if (currentView() === 'accueil') {
          <div class="view-home">
            <div class="home-hero">
              <div class="hero-badge">ANNUAIRE CENTRAL SINGLETON</div>
              <h3>Membres Officiels de la Plateforme Nexus</h3>
              <p class="hero-count">
                <span class="pulse-counter">{{ directory.total() }}</span> membre(s) certifié(s) conforme(s) POO en mémoire vive
              </p>
            </div>

            @if (directory.total() === 0) {
              <div class="empty-state-box">
                <div class="empty-icon">📭</div>
                <h4>Annuaire vide (Mémoire vive réinitialisée)</h4>
                <p>Inscrivez un nouveau membre pour observer la mise à jour réactive sans rechargement de page.</p>
                <button class="btn-primary" (click)="changerVue('inscription')">
                  ＋ Enrôler le premier membre
                </button>
              </div>
            } @else {
              <div class="members-cards-grid">
                @for (m of directory.membres(); track m.id) {
                  <div class="member-profile-card">
                    <div class="card-top">
                      <div class="member-avatar">{{ m.initials }}</div>
                      <div class="member-headers">
                        <h4>{{ m.nomComplet }}</h4>
                        <span class="member-code">{{ m.id }}</span>
                      </div>
                      <span class="badge" [class.badge-purple]="m.role === 'ADMINISTRATEUR'" [class.badge-ts]="m.role === 'MEMBRE'" [class.badge-warning]="m.role === 'MODERATEUR'">
                        {{ m.role }}
                      </span>
                    </div>

                    <div class="card-middle">
                      <div class="info-row">
                        <span class="k">Email :</span>
                        <span class="v">{{ m.email }}</span>
                      </div>
                      <div class="info-row">
                        <span class="k">Inscrit le :</span>
                        <span class="v">{{ m.dateInscription | date:'dd/MM/yyyy HH:mm' }}</span>
                      </div>
                    </div>

                    <div class="card-actions">
                      <button class="btn-secondary btn-sm" (click)="voirMembre(m.id)">
                        👤 Consulter Fiche (:id en input)
                      </button>
                    </div>
                  </div>
                }
              </div>

              <div class="home-bottom-cta">
                <button class="btn-primary" (click)="changerVue('inscription')">
                  ＋ Enrôler un Nouveau Membre (Signal Forms)
                </button>
              </div>
            }
          </div>
        }

        <!-- ============================================================= -->
        <!-- VUE 2 : INSCRIPTION (/inscription) -->
        <!-- ============================================================= -->
        @if (currentView() === 'inscription') {
          <div class="view-register">
            <div class="register-header">
              <span class="badge badge-ts">Signal Forms</span>
              <h3>Formulaire d'Enrôlement — Validation Déclarative</h3>
              <p>Validation en temps réel synchronisée directement sur les signaux, sans aucun objet RxJS intermédiaire.</p>
            </div>

            <form (submit)="soumettreFormulaire($event)" class="register-form" novalidate>
              <div class="form-row-2">
                <!-- Nom complet -->
                <div class="form-group">
                  <label class="form-label">
                    <span>Nom complet :</span>
                    <span class="required-star">*</span>
                  </label>
                  <input 
                    type="text" 
                    class="form-control" 
                    [class.is-invalid]="nomInvalide() && nomTouched()"
                    [(ngModel)]="formNom" 
                    name="formNom"
                    (blur)="nomTouched.set(true)"
                    placeholder="Ex: Barbara Liskov" 
                  />
                  @if (nomInvalide() && nomTouched()) {
                    <div class="invalid-feedback">Le nom complet doit comporter au moins 3 caractères.</div>
                  }
                </div>

                <!-- Email -->
                <div class="form-group">
                  <label class="form-label">
                    <span>Email professionnel :</span>
                    <span class="required-star">*</span>
                  </label>
                  <input 
                    type="email" 
                    class="form-control" 
                    [class.is-invalid]="emailInvalide() && emailTouched()"
                    [(ngModel)]="formEmail" 
                    name="formEmail"
                    (blur)="emailTouched.set(true)"
                    placeholder="barbara@mit.edu" 
                  />
                  @if (emailInvalide() && emailTouched()) {
                    <div class="invalid-feedback">Format d'adresse email invalide.</div>
                  }
                </div>
              </div>

              <div class="form-row-2">
                <!-- Mot de passe -->
                <div class="form-group">
                  <label class="form-label">
                    <span>Mot de passe robuste :</span>
                    <span class="required-star">*</span>
                  </label>
                  <input 
                    type="password" 
                    class="form-control" 
                    [class.is-invalid]="mdpInvalide() && mdpTouched()"
                    [(ngModel)]="formMdp" 
                    name="formMdp"
                    (blur)="mdpTouched.set(true)"
                    placeholder="8 car. min, 1 majuscule, 1 chiffre" 
                  />
                  @if (mdpInvalide() && mdpTouched()) {
                    <div class="invalid-feedback">Au moins 8 caractères, 1 majuscule et 1 chiffre requis.</div>
                  }
                </div>

                <!-- Confirmation -->
                <div class="form-group">
                  <label class="form-label">
                    <span>Confirmer mot de passe :</span>
                    <span class="required-star">*</span>
                  </label>
                  <input 
                    type="password" 
                    class="form-control" 
                    [class.is-invalid]="confirmationInvalide() && confirmationTouched()"
                    [(ngModel)]="formConfirmation" 
                    name="formConfirmation"
                    (blur)="confirmationTouched.set(true)"
                    placeholder="Répétez le mot de passe" 
                  />
                  @if (confirmationInvalide() && confirmationTouched()) {
                    <div class="invalid-feedback">Les deux mots de passe ne sont pas identiques.</div>
                  }
                </div>
              </div>

              <div class="form-row-2">
                <!-- Rôle -->
                <div class="form-group">
                  <label class="form-label">Rôle attribué dans l'annuaire :</label>
                  <select class="form-control" [(ngModel)]="formRole" name="formRole">
                    <option value="MEMBRE">Membre régulier</option>
                    <option value="MODERATEUR">Modérateur d'espace</option>
                    <option value="ADMINISTRATEUR">Administrateur système</option>
                  </select>
                </div>

                <!-- Code Postal Belge (Validateur pattern) -->
                <div class="form-group">
                  <label class="form-label">Code postal (Optionnel, 4 chiffres) :</label>
                  <input 
                    type="text" 
                    class="form-control" 
                    [class.is-invalid]="cpInvalide() && cpTouched()"
                    [(ngModel)]="formCodePostal" 
                    name="formCodePostal"
                    (blur)="cpTouched.set(true)"
                    placeholder="Ex: 1000, 4000..." 
                  />
                  @if (cpInvalide() && cpTouched()) {
                    <div class="invalid-feedback">Le code postal doit être composé de 4 chiffres.</div>
                  }
                </div>
              </div>

              <!-- Conditions -->
              <div class="form-check my-2">
                <input 
                  type="checkbox" 
                  id="condCheck" 
                  [(ngModel)]="formConditions" 
                  name="formConditions" 
                />
                <label for="condCheck" class="form-check-label">
                  J'accepte la charte et certifie que mes données respecteront les invariants métier POO.
                </label>
              </div>
              @if (!formConditions && conditionsTouched()) {
                <div class="invalid-feedback">Vous devez accepter les conditions pour continuer.</div>
              }

              <!-- Bouton de soumission sécurisé -->
              <div class="submit-row">
                <button 
                  type="submit" 
                  class="btn-primary btn-submit-full" 
                  [disabled]="isRegisterSubmitting()"
                >
                  @if (isRegisterSubmitting()) {
                    <span class="spinner-small"></span>
                    <span>Validation &amp; Enrôlement en cours...</span>
                  } @else {
                    <span>🚀 Valider l'Enrôlement (submit) &amp; Naviguer vers la Fiche</span>
                  }
                </button>
                <button type="button" class="btn-secondary" (click)="changerVue('accueil')">
                  Annuler &amp; Retour
                </button>
              </div>
            </form>
          </div>
        }

        <!-- ============================================================= -->
        <!-- VUE 3 : FICHE MEMBRE (/membres/:id) -->
        <!-- ============================================================= -->
        @if (currentView() === 'fiche-membre') {
          <div class="view-member-detail">
            <div class="detail-top-nav">
              <button class="btn-secondary btn-sm" (click)="changerVue('accueil')">
                ⬅ Retour à la liste des membres
              </button>
              <span class="badge badge-success">Compte Certifié Conforme POO</span>
            </div>

            @if (membreCourant(); as membre) {
              <div class="profile-card">
                <div class="profile-header">
                  <div class="profile-avatar-large">{{ membre.initials }}</div>
                  <div class="profile-title-block">
                    <h2>{{ membre.nomComplet }}</h2>
                    <div class="id-tag">Identifiant système : <code>{{ membre.id }}</code></div>
                  </div>
                  <span class="badge" [class.badge-purple]="membre.role === 'ADMINISTRATEUR'" [class.badge-ts]="membre.role === 'MEMBRE'" [class.badge-warning]="membre.role === 'MODERATEUR'">
                    {{ membre.role }}
                  </span>
                </div>

                <!-- Onglets pilotés par queryParams (?tab=overview ou ?tab=securite) -->
                <div class="tab-header-bar">
                  <button 
                    class="detail-tab-btn" 
                    [class.active]="activeTabQuery() === 'overview'"
                    (click)="activeTabQuery.set('overview')"
                  >
                    Vue Générale
                  </button>
                  <button 
                    class="detail-tab-btn" 
                    [class.active]="activeTabQuery() === 'securite'"
                    (click)="activeTabQuery.set('securite')"
                  >
                    Sécurité &amp; Audit Invariants
                  </button>
                </div>

                <div class="tab-body">
                  @if (activeTabQuery() === 'overview') {
                    <div class="overview-grid">
                      <div class="detail-box">
                        <span class="box-label">Adresse email validée :</span>
                        <span class="box-value font-mono">{{ membre.email }}</span>
                      </div>
                      <div class="detail-box">
                        <span class="box-label">Horodatage d'inscription :</span>
                        <span class="box-value">{{ membre.dateInscription | date:'dd MMMM yyyy HH:mm:ss' }}</span>
                      </div>
                      <div class="detail-box">
                        <span class="box-label">Liaison de Route :</span>
                        <span class="box-value font-mono text-green">input.required&lt;string&gt;() = "{{ membre.id }}"</span>
                      </div>
                      <div class="detail-box">
                        <span class="box-label">Paramètre de requête :</span>
                        <span class="box-value font-mono">?tab={{ activeTabQuery() }}</span>
                      </div>
                    </div>
                  } @else {
                    <div class="security-audit-box">
                      <div class="audit-intro">
                        <span class="audit-icon">🛡️</span>
                        <div>
                          <strong>Journal d'Audit du Sas de Décontamination :</strong>
                          <p>Cette entité a été créée par <code>UserAccount.fromDTO()</code> après validation déclarative de tous ses invariants.</p>
                        </div>
                      </div>

                      <div class="audit-list">
                        <div class="audit-row">
                          <span>1. Contrôle de syntaxe Email RFC :</span>
                          <span class="text-green font-bold">✓ Conforme</span>
                        </div>
                        <div class="audit-row">
                          <span>2. Longueur minimale du nom :</span>
                          <span class="text-green font-bold">✓ Validée (&gt;= 3 caractères)</span>
                        </div>
                        <div class="audit-row">
                          <span>3. Protection Inviolable constructeur :</span>
                          <span class="text-green font-bold">✓ Activée (private readonly)</span>
                        </div>
                        <div class="audit-row">
                          <span>4. Empreinte Mémoire Singleton :</span>
                          <span class="font-mono text-purple">UserDirectoryService.#membres</span>
                        </div>
                      </div>
                    </div>
                  }
                </div>
              </div>
            } @else {
              <div class="alert-box-warning">
                <h4>Membre introuvable</h4>
                <p>La garde <code>membreExisteGuard</code> a intercepté cette tentative et redirige vers l'accueil.</p>
                <button class="btn-primary" (click)="changerVue('accueil')">Retour Accueil</button>
              </div>
            }
          </div>
        }

      </div>
    </div>
  `,
  styles: [`
    .demo-top-bar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 14px;
      padding: 10px 18px;
      flex-wrap: wrap;
    }

    .client-navbar {
      display: flex;
      align-items: center;
      gap: 14px;
    }

    .client-brand {
      cursor: pointer;
      font-weight: 800;
      font-size: 1.1rem;

      .nexus-logo { color: #0284c7; }
      .nexus-tag { color: #9333ea; }
    }

    .client-nav-links {
      display: flex;
      gap: 6px;
    }

    .client-nav-btn {
      padding: 6px 12px;
      border-radius: 6px;
      font-size: 0.8rem;
      font-weight: 600;
      background: var(--bg-subtle);
      border: 1px solid var(--border-color);
      color: var(--text-muted);

      &:hover {
        color: var(--text-main);
      }

      &.active {
        background: var(--ts-blue);
        color: #fff;
        border-color: var(--ts-blue);
      }
    }

    .client-url-bar {
      display: flex;
      align-items: center;
      background: var(--bg-app);
      border: 1px solid var(--border-color);
      padding: 4px 12px;
      border-radius: 20px;
      font-family: var(--font-mono);
      font-size: 0.74rem;

      .url-protocol { color: var(--text-dim); }
      .url-path { color: #34d399; font-weight: 700; margin-left: 2px; }
    }

    .demo-actions {
      display: flex;
      gap: 8px;
    }

    .f5-btn {
      font-weight: 800;
    }

    .f5-banner {
      background: rgba(239, 68, 68, 0.15);
      border: 1px solid #ef4444;
      border-radius: 8px;
      padding: 14px 18px;
      display: flex;
      align-items: center;
      gap: 14px;
      color: #fca5a5;
      font-size: 0.82rem;

      .f5-icon {
        font-size: 1.6rem;
      }

      .f5-text {
        display: flex;
        flex-direction: column;
        gap: 3px;
        flex: 1;
      }
    }

    .outlet-container {
      min-height: 480px;
      display: flex;
      flex-direction: column;
    }

    /* Vue Accueil */
    .view-home {
      display: flex;
      flex-direction: column;
      gap: 20px;
    }

    .home-hero {
      text-align: center;
      padding: 10px 0 16px;
      border-bottom: 1px solid var(--border-subtle);

      .hero-badge {
        font-size: 0.7rem;
        font-weight: 800;
        letter-spacing: 0.08em;
        color: var(--ts-blue-light);
        margin-bottom: 4px;
      }

      h3 {
        font-size: 1.4rem;
        font-weight: 800;
        color: var(--text-main);
      }

      .hero-count {
        font-size: 0.9rem;
        color: var(--text-muted);
        margin-top: 4px;

        .pulse-counter {
          color: #34d399;
          font-weight: 800;
          font-family: var(--font-mono);
          font-size: 1.1rem;
        }
      }
    }

    .members-cards-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 14px;
    }

    .member-profile-card {
      background: var(--bg-subtle);
      border: 1px solid var(--border-color);
      border-radius: 8px;
      padding: 14px;
      display: flex;
      flex-direction: column;
      gap: 12px;

      .card-top {
        display: flex;
        align-items: center;
        gap: 10px;

        .member-avatar {
          width: 38px;
          height: 38px;
          border-radius: 50%;
          background: linear-gradient(135deg, var(--ts-blue), #9333ea);
          color: #fff;
          font-weight: 800;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.8rem;
        }

        .member-headers {
          flex: 1;

          h4 {
            font-size: 0.92rem;
            font-weight: 700;
            color: var(--text-main);
          }

          .member-code {
            font-family: var(--font-mono);
            font-size: 0.7rem;
            color: var(--ts-blue-light);
          }
        }
      }

      .card-middle {
        display: flex;
        flex-direction: column;
        gap: 4px;
        font-size: 0.76rem;
        border-top: 1px solid var(--border-subtle);
        padding-top: 8px;

        .info-row {
          display: flex;
          justify-content: space-between;

          .k { color: var(--text-dim); }
          .v { font-family: var(--font-mono); color: var(--text-main); }
        }
      }

      .card-actions {
        margin-top: auto;

        button {
          width: 100%;
        }
      }
    }

    .empty-state-box {
      text-align: center;
      padding: 40px 20px;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 10px;

      .empty-icon { font-size: 2.2rem; }
      h4 { font-size: 1.1rem; color: var(--text-main); font-weight: 700; }
      p { font-size: 0.82rem; color: var(--text-muted); max-width: 400px; }
    }

    .home-bottom-cta {
      display: flex;
      justify-content: center;
      padding-top: 10px;
    }

    /* Vue Inscription */
    .view-register {
      display: flex;
      flex-direction: column;
      gap: 18px;
      max-width: 720px;
      margin: 0 auto;
      width: 100%;

      .register-header {
        text-align: center;

        h3 {
          font-size: 1.25rem;
          font-weight: 800;
          color: var(--text-main);
          margin-top: 4px;
        }

        p {
          font-size: 0.8rem;
          color: var(--text-muted);
        }
      }
    }

    .register-form {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .form-row-2 {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 14px;
    }

    .submit-row {
      display: flex;
      gap: 10px;
      margin-top: 10px;

      .btn-submit-full {
        flex: 1;
        padding: 10px 16px;
      }
    }

    /* Vue Fiche Membre */
    .view-member-detail {
      display: flex;
      flex-direction: column;
      gap: 16px;
      max-width: 720px;
      margin: 0 auto;
      width: 100%;

      .detail-top-nav {
        display: flex;
        justify-content: space-between;
        align-items: center;
      }
    }

    .profile-card {
      background: var(--bg-subtle);
      border: 1px solid var(--border-color);
      border-radius: 10px;
      overflow: hidden;
      display: flex;
      flex-direction: column;

      .profile-header {
        background: var(--bg-card-hover);
        padding: 20px 24px;
        display: flex;
        align-items: center;
        gap: 16px;
        border-bottom: 1px solid var(--border-color);

        .profile-avatar-large {
          width: 52px;
          height: 52px;
          border-radius: 50%;
          background: linear-gradient(135deg, #0284c7, #9333ea);
          color: #fff;
          font-weight: 800;
          font-size: 1.2rem;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .profile-title-block {
          flex: 1;

          h2 {
            font-size: 1.2rem;
            font-weight: 800;
            color: var(--text-main);
          }

          .id-tag {
            font-size: 0.74rem;
            color: var(--text-dim);

            code { color: var(--ts-blue-light); }
          }
        }
      }
    }

    .tab-header-bar {
      display: flex;
      background: var(--bg-header);
      border-bottom: 1px solid var(--border-color);
      padding: 0 16px;

      .detail-tab-btn {
        padding: 10px 18px;
        font-size: 0.82rem;
        font-weight: 600;
        color: var(--text-muted);
        border-bottom: 2px solid transparent;

        &.active {
          color: var(--ts-blue-light);
          border-bottom-color: var(--ts-blue);
        }
      }
    }

    .tab-body {
      padding: 20px 24px;
    }

    .overview-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 14px;

      .detail-box {
        background: var(--bg-app);
        border: 1px solid var(--border-subtle);
        border-radius: 6px;
        padding: 10px 14px;
        display: flex;
        flex-direction: column;
        gap: 4px;

        .box-label {
          font-size: 0.72rem;
          color: var(--text-dim);
        }

        .box-value {
          font-size: 0.88rem;
          color: var(--text-main);
        }
      }
    }

    .security-audit-box {
      display: flex;
      flex-direction: column;
      gap: 14px;

      .audit-intro {
        display: flex;
        gap: 12px;
        align-items: center;
        font-size: 0.82rem;
        color: var(--text-muted);

        .audit-icon { font-size: 1.5rem; }
        strong { color: var(--text-main); }
        p { margin: 0; font-size: 0.78rem; }
      }

      .audit-list {
        background: var(--bg-app);
        border: 1px solid var(--border-subtle);
        border-radius: 6px;
        padding: 12px 16px;
        display: flex;
        flex-direction: column;
        gap: 8px;
        font-size: 0.78rem;

        .audit-row {
          display: flex;
          justify-content: space-between;
          border-bottom: 1px solid var(--border-subtle);
          padding-bottom: 6px;

          &:last-child { border-bottom: none; padding-bottom: 0; }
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
  `]
})
export class NexusEnrollDemoComponent {
  readonly directory = inject(UserDirectoryService);

  readonly currentView = signal<DemoView>('accueil');
  readonly selectedMemberId = signal<string>('USR-A101');
  readonly activeTabQuery = signal<'overview' | 'securite'>('overview');
  readonly f5AlertVisible = signal<boolean>(false);
  readonly isRegisterSubmitting = signal<boolean>(false);

  // Formulaire d'inscription réactif
  private readonly _formNom = signal<string>('');
  private readonly _formEmail = signal<string>('');
  private readonly _formMdp = signal<string>('');
  private readonly _formConfirmation = signal<string>('');
  private readonly _formRole = signal<UserRole>('MEMBRE');
  private readonly _formCodePostal = signal<string>('');
  private readonly _formConditions = signal<boolean>(false);

  get formNom(): string { return this._formNom(); }
  set formNom(v: string) { this._formNom.set(v ?? ''); }

  get formEmail(): string { return this._formEmail(); }
  set formEmail(v: string) { this._formEmail.set(v ?? ''); }

  get formMdp(): string { return this._formMdp(); }
  set formMdp(v: string) { this._formMdp.set(v ?? ''); }

  get formConfirmation(): string { return this._formConfirmation(); }
  set formConfirmation(v: string) { this._formConfirmation.set(v ?? ''); }

  get formRole(): UserRole { return this._formRole(); }
  set formRole(v: UserRole) { this._formRole.set(v); }

  get formCodePostal(): string { return this._formCodePostal(); }
  set formCodePostal(v: string) { this._formCodePostal.set(v ?? ''); }

  get formConditions(): boolean { return this._formConditions(); }
  set formConditions(v: boolean) { this._formConditions.set(Boolean(v)); }

  readonly nomTouched = signal<boolean>(false);
  readonly emailTouched = signal<boolean>(false);
  readonly mdpTouched = signal<boolean>(false);
  readonly confirmationTouched = signal<boolean>(false);
  readonly cpTouched = signal<boolean>(false);
  readonly conditionsTouched = signal<boolean>(false);

  readonly nomInvalide = computed(() => !this._formNom() || this._formNom().trim().length < 3);
  readonly emailInvalide = computed(() => !this._formEmail() || !this._formEmail().includes('@') || !this._formEmail().includes('.'));
  readonly mdpInvalide = computed(() => {
    const v = this._formMdp();
    return !v || v.length < 8 || !/[A-Z]/.test(v) || !/[0-9]/.test(v);
  });
  readonly confirmationInvalide = computed(() => !this._formConfirmation() || this._formConfirmation() !== this._formMdp());
  readonly cpInvalide = computed(() => {
    const cp = this._formCodePostal();
    if (!cp) return false;
    return !/^[1-9][0-9]{3}$/.test(cp);
  });

  readonly isFormInvalide = computed(() => {
    return this.nomInvalide() || this.emailInvalide() || this.mdpInvalide() || this.confirmationInvalide() || this.cpInvalide() || !this._formConditions();
  });

  readonly simulatedUrl = computed(() => {
    switch (this.currentView()) {
      case 'accueil': return '/accueil';
      case 'inscription': return '/inscription';
      case 'fiche-membre': return `/membres/${this.selectedMemberId()}?tab=${this.activeTabQuery()}`;
    }
  });

  readonly membreCourant = computed(() => {
    return this.directory.trouverParId(this.selectedMemberId());
  });

  changerVue(vue: DemoView): void {
    this.currentView.set(vue);
  }

  voirMembre(id: string): void {
    this.selectedMemberId.set(id);
    this.activeTabQuery.set('overview');
    this.currentView.set('fiche-membre');
  }

  crashTestF5(): void {
    this.directory.viderMemoire();
    this.f5AlertVisible.set(true);
    this.changerVue('accueil');
  }

  async soumettreFormulaire(event: Event): Promise<void> {
    event.preventDefault();
    this.nomTouched.set(true);
    this.emailTouched.set(true);
    this.mdpTouched.set(true);
    this.confirmationTouched.set(true);
    this.cpTouched.set(true);
    this.conditionsTouched.set(true);

    if (this.isFormInvalide()) {
      return;
    }

    this.isRegisterSubmitting.set(true);
    await new Promise(r => setTimeout(r, 600));

    // Création de l'entité POO via la méthode statique d'usine
    const nouveauCompte = UserAccount.fromDTO({
      nomComplet: this.formNom,
      email: this.formEmail,
      role: this.formRole
    });

    // Enregistrement dans l'annuaire
    this.directory.enregistrer(nouveauCompte);

    // Réinitialisation du formulaire
    this.formNom = '';
    this.formEmail = '';
    this.formMdp = '';
    this.formConfirmation = '';
    this.formRole = 'MEMBRE';
    this.formCodePostal = '';
    this.formConditions = false;
    this.nomTouched.set(false);
    this.emailTouched.set(false);
    this.mdpTouched.set(false);
    this.confirmationTouched.set(false);
    this.cpTouched.set(false);
    this.conditionsTouched.set(false);

    this.isRegisterSubmitting.set(false);

    // Redirection automatique vers la fiche membre (Post-Redirect-Get SPA)
    this.voirMembre(nouveauCompte.id);
  }
}
