# Séance 15 — Signal Forms & Routing : Formulaires Déclaratifs & Navigation d'Entreprise

**Cours de programmation orientée objet — Bachelier en informatique (EAFC)**  
**Stack technique : TypeScript 5+, Angular 22 (approche signal-first)**

---

## Objectifs pédagogiques

À l'issue de cette séance, l'étudiant est en mesure de :

1. **Comprendre la rupture de paradigme des Signal Forms (`@angular/forms/signals`)** : identifier les limites historiques des formulaires réactifs basés sur RxJS (`FormGroup`, `FormControl`, souscriptions manuelles, typage lâche) et appréhender le modèle déclaratif natif en signaux d'Angular 22 où le formulaire est une projection réactive directe du modèle d'état.
2. **Maîtriser la création et la configuration des formulaires réactifs avec `form()`** : initialiser un arbre de champs réactifs (`FieldTree<T>`) à partir d'un signal mutable modèle (`WritableSignal<T>`), comprendre la synchronisation bidirectionnelle sans duplication d'état en mémoire et piloter l'arborescence des données saisies.
3. **Appliquer la validation déclarative et concevoir des validateurs sur mesure** : exploiter les validateurs intégrés (`required`, `email`, `minLength`, `maxLength`, `min`, `max`, `pattern`), concevoir des fonctions de validation pures pour protéger les invariants métier avec `validate()`, mettre en œuvre la validation croisée inter-champs (*cross-field validation*) et la validation asynchrone (`validateAsync()`).
4. **Exploiter l'état réactif granulaire des champs (`FieldState`) dans l'IHM** : piloter l'interface utilisateur à partir des signaux d'état atomiques (`valid()`, `invalid()`, `dirty()`, `touched()`, `errors()`, `pending()`, `submitting()`), conditionner l'affichage des erreurs avec le flux de contrôle moderne (`@if`, `@let`) et orchestrer la soumission sécurisée via `submit()`.
5. **Architecturer une Single Page Application (SPA) avec le Routeur Angular Moderne** : configurer les tables de routage déclaratives (`Routes`) avec `provideRouter()`, exploiter le chargement différé de composants standalone (*lazy loading* via `loadComponent`), orchestrer la navigation déclarative (`routerLink`, `routerLinkActive`) et la navigation programmatique (`inject(Router)`).
6. **Maîtriser la liaison automatique d'URL avec `withComponentInputBinding()`** : éliminer définitivement la verbosité historique de `ActivatedRoute` au profit de l'injection directe des paramètres de route dynamiques (`:id`) et paramètres de requête (`queryParams`) dans les signaux d'entrée des composants (`input()`, `input.required()`).
7. **Sécuriser la navigation par Gardes Fonctionnels et intégrer les services métier (POO)** : concevoir des gardes d'activation fonctionnels (`canActivateFn`) tirant parti de `inject()`, articuler le formulaire comme un sas de validation et une fabrique (*Factory / Builder*) produisant des entités métier encapsulées (Séances 05 et 12) confiées aux services injectables (Séance 14).

---

## Partie 00 — Le cheminement : d'où venons-nous ?

Cette quinzième séance constitue l'aboutissement et le couronnement du **Bloc C**, consacré à l'architecture réactive avancée sous **Angular 22** :

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                    PROGRESSION PÉDAGOGIQUE DU CURSUS POO                    │
├─────────────────────────────────────────────────────────────────────────────┤
│ 🧱 BLOC A — Les Fondamentaux du Paradigme Objet (Séances 05 à 09)          │
│    • S05 — Encapsulation & Invariants (private, accesseurs contrôlés)       │
│    • S06 — Héritage & Spécialisation (extends, super, factorisation)        │
│    • S07 — Polymorphisme Dynamique (liaison tardive, élimination des if)    │
│    • S08 — Abstraction & Contrats Purs (abstract, interfaces, typage)       │
│    • S09 — Composition vs Héritage (relations a-un, délégation, souplesse)  │
├─────────────────────────────────────────────────────────────────────────────┤
│ 🛡️ BLOC B — Qualité, Robustesse & Maîtrise des Objets (Séances 10 à 12)     │
│    • S10 — Exceptions Métier & Robustesse (throw, try/catch/finally)       │
│    • S11 — Principes SOLID (S : Responsabilité, O : Extensibilité, D : DIP) │
│    • S12 — Les Objets eux-mêmes : Identité, Clonage & Immutabilité          │
├─────────────────────────────────────────────────────────────────────────────┤
│ ⚡ BLOC C — Angular en Signal-First, Approfondissement (Séances 13 à 15)     │
│    • S13 — Composants & Signals (Primitives atomiques & Communication)      │
│    • S14 — Services Métier, Génériques avancés & Injection (DI)             │
│    • S15 — Aujourd'hui : Signal Forms, Validation Déclarative & Routing     │
├─────────────────────────────────────────────────────────────────────────────┤
│ 💾 BLOC D — Persistance des Données (Séances 16 à 19)                       │
│    • S16 — Formats de Données, Sérialisation & Typage JSON / XML            │
│    • S17 — Consommation d'APIs REST avec httpResource() & Asynchronisme     │
│    • S18 — Stockage Local & Introduction à Dexie.js (IndexedDB)             │
│    • S19 — Dexie.js Approfondi : Transactions, Index & Persistance CRUD     │
└─────────────────────────────────────────────────────────────────────────────┘
```

Rappelons les acquis fondamentaux qui nous ont menés jusqu'ici :
- En **Séances 05 et 12**, nous avons compris qu'un objet métier doit être imperméable aux données corrompues : il protège ses invariants internes et préserve son intégrité mémoire.
- En **Séance 11**, nous avons appris à découper notre logiciel en modules à responsabilité unique (SRP) et à découpler l'IHM de la logique via l'inversion de dépendance (DIP).
- En **Séance 13**, nous avons découvert la réactivité fine par signaux (`signal`, `computed`, `input`, `output`, `model`), éliminant l'obsolète Zone.js au profit d'un rafraîchissement chirurgical du DOM.
- En **Séance 14**, nous avons extrait l'état et les algorithmes métier vers des services injectables singleton (`@Injectable({ providedIn: 'root' })`, `inject()`), en nous appuyant sur des classes génériques (`Repository<T>`).

Pourtant, dans un logiciel d'entreprise, les données ne naissent pas par magie dans le code : **elles sont saisies par des utilisateurs humains faillibles** (qui oublient des champs obligatoires, saisissent des adresses email invalides ou tentent de créer des mots de passe trop faibles). De plus, une application réelle ne se résume pas à un écran unique : elle guide l'utilisateur à travers des vues interconnectées (accueil, inscription, tableau de bord, consultation de détail).

C'est ici que se rejoignent deux pièces maîtresses de l'ingénierie logicielle web moderne :
1. **Les Signal Forms (stabilisés dans Angular 22)** : le mécanisme déclaratif qui fait office de sas de décontamination, garantissant qu'aucune donnée invalide ne pénètre le domaine métier.
2. **Le Routeur Angular Moderne** : le chef d'orchestre qui organise la navigation sans jamais recharger la page, en synchronisant l'URL du navigateur avec l'état réactif de l'application grâce à la liaison automatique par signaux (`withComponentInputBinding`).

---

## Partie 01 — La Révolution des Formulaires : Des Reactive Forms aux Signal Forms

### 1.1 La Crise historique des formulaires web : Template-Driven et Reactive Forms

Pour apprécier la puissance des **Signal Forms**, il convient d'analyser les écueils des deux approches historiques proposées par Angular depuis ses débuts :

```
┌──────────────────────────────────────────────────────────────────────────────────┐
│                   HISTOIRE ET LIMITES DES FORMULAIRES SOUS ANGULAR               │
├──────────────────────────────────────────────────────────────────────────────────┤
│ 1. Formulaires basés sur les Templates (Template-Driven Forms / [(ngModel)])      │
│    • Logique de formulaire dissimulée dans les balises HTML.                     │
│    • Asynchronisme difficile à prédire, tests unitaires complexes.               │
│    • Manque total de contrôle programmatique sur les flux complexes.             │
│                                                                                  │
│ 2. Formulaires Réactifs Patrimoniaux (Reactive Forms / FormGroup & FormControl)  │
│    • Lourdeur syntaxique et duplication d'état en mémoire.                       │
│    • Fondés sur RxJS (observables valueChanges, statusChanges).                  │
│    • Risques constants de fuites mémoire (nécessité de se désabonner).           │
│    • Typage strict arrivé tardivement (Angular 14) et encore rigide.             │
│    • Complètement déconnectés du modèle réactif moderne basé sur les Signaux.    │
└──────────────────────────────────────────────────────────────────────────────────┘
```

Dans l'ancien monde des *Reactive Forms*, un développeur devait créer une instance de `FormGroup`, contenant des instances de `FormControl`, et synchroniser manuellement cette structure avec ses propres objets métier. Chaque modification de valeur émettait un événement dans un flux RxJS qu'il fallait écouter avec `.subscribe()`, créant une barrière technique entre l'état de l'IHM et l'état réactif de l'application.

```typescript
// ❌ ANCIEN MONDE (Angular patrimonial) : Reactive Forms verbeux et liés à RxJS
@Component({ ... })
export class AncienFormulaireComponent implements OnDestroy {
  private fb = inject(FormBuilder);
  private sub?: Subscription;

  // Duplication de structure : un arbre de contrôles parallèle aux données réelles !
  monFormulaire = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    age: [18, [Validators.min(0)]]
  });

  ngOnInit() {
    // Risque de fuite mémoire si non désabonné !
    this.sub = this.monFormulaire.valueChanges.subscribe(val => {
      console.log('Données :', val);
    });
  }

  ngOnDestroy() {
    this.sub?.unsubscribe();
  }
}
```

### 1.2 Le Nouveau Paradigme : Signal Forms dans Angular 22 (`@angular/forms/signals`)

Angular 22 a introduit et stabilisé l'API **Signal Forms** (située dans `@angular/forms/signals`). Ce module redéfinit entièrement la manipulation des formulaires selon une philosophie limpide :

> **« Votre modèle de données en signaux EST la source unique de vérité. Le formulaire n'est qu'une vue déclarative enrichie de règles de validation greffée par-dessus ce modèle. »**

Avec les Signal Forms :
1. **Zéro duplication d'état** : On ne crée plus d'objet `FormGroup` artificiel qui stocke une copie divergente des valeurs. On fournit un signal mutable existant `signal({ email: '', age: 18 })`, et l'arbre de formulaire le pilote directement.
2. **Zéro dépendance obligatoire à RxJS** : Toutes les propriétés du formulaire (`valid`, `invalid`, `dirty`, `touched`, `errors`, `pending`, `submitting`) sont des signaux natifs (`Signal<boolean>`, `Signal<ValidationError[]>`).
3. **Sécurité de typage à 100%** : Les champs de l'arbre de formulaire épousent automatiquement la structure exacte du type TypeScript de vos données, sans risque d'erreur sur les noms de clés.
4. **Validation déclarative et pure** : Les validateurs sont de simples fonctions qui évaluent l'état du champ et retournent un résultat déterministe.

```typescript
//  NOUVEAU MONDE (Angular 22 Signal Forms) : Concis, direct, 100% typé
import { Component, signal } from '@angular/core';
import { form, required, email, min, FormField } from '@angular/forms/signals';

interface InscriptionModel {
  email: string;
  age: number;
}

@Component({
  standalone: true,
  imports: [FormField],
  template: `
    <input [formField]="monFormulaire.email" placeholder="Email" />
    @if (monFormulaire.email().touched() && monFormulaire.email().invalid()) {
      <span class="error">Adresse email invalide</span>
    }
  `
})
export class NouveauFormulaireComponent {
  // 1. Le modèle réactif source :
  readonly donnees = signal<InscriptionModel>({ email: '', age: 18 });

  // 2. Le formulaire déclaratif greffé directement sur le signal :
  readonly monFormulaire = form(this.donnees, (f) => {
    required(f.email, { message: 'L\'email est obligatoire' });
    email(f.email, { message: 'Format d\'email non valide' });
    min(f.age, 18, { message: 'Vous devez être majeur' });
  });
}
```

### 1.3 Les Deux Grandes Analogies pour Tout Comprendre

Pour ancrer ces concepts dans votre esprit, retenez ces deux métaphores fondamentales :

#### 1. L'Analogie du sas de décontamination sanitaire (Les Signal Forms)
Imaginez un laboratoire pharmaceutique de haute sécurité (votre domaine métier, vos entités POO, vos services de stockage). À l'extérieur rôdent la poussière et les bactéries (les saisies erratiques ou malveillantes de l'utilisateur dans l'IHM).  
On ne laisse jamais un individu extérieur pénétrer directement dans la salle blanche : il doit franchir un **sas de décontamination étanche**.  
Le Signal Form joue exactement ce rôle :
- Tant que la personne n'est pas passée par la douche de désinfection (la validation des champs `required`, `email`, etc.), la porte intérieure reste scellée (`valid() === false`).
- Dès que le protocole de décontamination est validé à 100%, le sas s'ouvre : les données sont transformées en une entité métier certifiée et admise dans le système.

#### 2. L'Analogie du poste d'aiguillage ferroviaire (Le Router)
Dans une gare ferroviaire, lorsqu'un train doit changer de destination (l'utilisateur souhaite passer du formulaire d'inscription vers son tableau de bord), on ne détruit pas la motrice pour reconstruire un nouveau train à zéro (rechargement de page d'un site web classique).  
Le train poursuit sa course à pleine vitesse ; le poste d'aiguillage se contente d'incliner un rail (l'URL change sans rechargement). Les passagers restent assis confortablement (l'état de votre application en mémoire vive est préservé), et le train entre instantanément sur le quai d'arrivée (`<router-outlet />`).

---

### 1.4 Tableau comparatif : Évolution des formulaires sous Angular

| Caractéristique | Template-Driven (`[(ngModel)]`) | Reactive Forms classiques (`FormGroup`) | Signal Forms (`@angular/forms/signals`) |
| :--- | :--- | :--- | :--- |
| **Philosophie** | Centrée sur le template HTML | Centrée sur des classes programmatiques | Centrée sur le modèle de données & signaux |
| **Moteur réactif sous-jacent** | Dirty Checking / Zone.js | Observables RxJS (`valueChanges`) | Signaux natifs Angular (`Signal<T>`) |
| **Gestion de la mémoire** | Implicite et opaque | Risque de fuites (abonnements RxJS) | Zéro fuite : mémoire liée au cycle de vie du signal |
| **Source de vérité** | Partagée confusément avec le DOM | Objet `FormGroup` artificiel dupliqué | Le signal mutable applicatif (`WritableSignal`) |
| **Typage TypeScript** | Faible ou inexistant | Partiel / Optionnel | Strict, automatique et garanti par inférence |
| **Déclaration de validation** | Directives dans le HTML (`required`) | Tableau de validateurs dans `FormGroup` | Schéma déclaratif pur (`schema` / fonction) |
| **Performance d'exécution** | Modérée (cycles de détection larges) | Bonne mais surcoût événementiel RxJS | Optimale (réactivité chirurgicale Zoneless) |

---

## Partie 02 — Anatomie des Signal Forms & Validation Déclarative

### 2.1 Déclaration d'un formulaire réactif avec `form()`

La fonction `form()` constitue le point d'entrée de la bibliothèque `@angular/forms/signals`. Elle prend en paramètre obligatoire un signal mutable (`WritableSignal<T>`) contenant vos données, et renvoie un arbre de champs (`FieldTree<T>`).

```typescript
import { signal } from '@angular/core';
import { form } from '@angular/forms/signals';

// Définition de l'interface décrivant les données brutes saisies
export interface ProfilUtilisateurDTO {
  nom: string;
  email: string;
  newsletter: boolean;
}

// 1. Création du conteneur réactif d'état initial
const donneesInitiales = signal<ProfilUtilisateurDTO>({
  nom: 'Alice',
  email: 'alice@example.com',
  newsletter: true
});

// 2. Création de l'arbre de formulaire
const profilForm = form(donneesInitiales);

// 3. Lecture et écriture directes
console.log(profilForm.nom().value()); // Affiche 'Alice'
console.log(profilForm.newsletter().value()); // Affiche true

// Modifier le signal source met immédiatement à jour le formulaire :
donneesInitiales.update(d => ({ ...d, nom: 'Bob' }));
console.log(profilForm.nom().value()); // Affiche 'Bob'

// Modifier le champ du formulaire met immédiatement à jour le signal source :
profilForm.email().value.set('bob@work.org');
console.log(donneesInitiales().email); // Affiche 'bob@work.org'
```

Remarquez la pureté de cette architecture : **il n'existe aucun décalage temporel ni synchronisation manuelle entre vos signaux et votre formulaire**.

---

### 2.2 Schéma de validation déclarative (`schema` & validateurs intégrés)

Pour attacher des règles de validation, on passe une fonction de schéma en second argument de `form()`. Cette fonction reçoit la structure des champs et permet de leur associer des contraintes :

```typescript
import { signal } from '@angular/core';
import { form, required, email, minLength, maxLength, pattern } from '@angular/forms/signals';

export interface InscriptionFormDTO {
  pseudo: string;
  email: string;
  codePostal: string;
}

const modeleInscription = signal<InscriptionFormDTO>({
  pseudo: '',
  email: '',
  codePostal: ''
});

export const inscriptionForm = form(modeleInscription, (f) => {
  // Règle 1 : Pseudo requis, entre 3 et 20 caractères
  required(f.pseudo, { message: 'Le pseudonyme est requis.' });
  minLength(f.pseudo, 3, { message: 'Minimum 3 caractères.' });
  maxLength(f.pseudo, 20, { message: 'Maximum 20 caractères.' });

  // Règle 2 : Email requis et conforme au standard
  required(f.email, { message: 'L\'adresse email est requise.' });
  email(f.email, { message: 'Format d\'adresse email invalide.' });

  // Règle 3 : Code postal (exactement 4 chiffres pour la Belgique)
  required(f.codePostal, { message: 'Le code postal est requis.' });
  pattern(f.codePostal, /^[1-9][0-9]{3}$/, { 
    message: 'Le code postal doit être composé de 4 chiffres valides (ex: 1000).' 
  });
});
```

#### Les validateurs déclaratifs standards fournis par Angular 22 :
- `required(path, config?)` : impose une valeur non vide (rejette `''`, `null`, `undefined`, `false` sur les cases à cocher).
- `email(path, config?)` : valide le format syntaxique de l'adresse email.
- `minLength(path, length, config?)` : impose une longueur minimale sur une chaîne ou un tableau.
- `maxLength(path, length, config?)` : impose une longueur maximale.
- `min(path, minValue, config?)` : impose une valeur numérique minimale.
- `max(path, maxValue, config?)` : impose une valeur numérique maximale.
- `minDate(path, date, config?)` / `maxDate(path, date, config?)` : contraintes temporelles sur des objets `Date`.
- `pattern(path, regex, config?)` : validation par expression régulière.

---

### 2.3 Validateurs Métier Personnalisés avec `validate()`

Lorsque les règles métier dépassent les contraintes courantes, la fonction `validate()` permet d'exécuter une logique arbitraire.

#### 1. Validation d'un champ unitaire (ex : complexité de mot de passe)
Un validateur personnalisé reçoit le contexte du champ et renvoie un objet d'erreur ou `undefined` si la valeur est conforme :

```typescript
import { validate } from '@angular/forms/signals';

// Définition de la règle de robustesse du mot de passe
validate(f.motDePasse, ({ value }) => {
  const pwd = value();
  if (!pwd) return undefined; // La présence est gérée par required()

  const contientMajuscule = /[A-Z]/.test(pwd);
  const contientChiffre = /[0-9]/.test(pwd);
  const contientSymbole = /[^A-Za-z0-9]/.test(pwd);

  if (!contientMajuscule || !contientChiffre || !contientSymbole) {
    return {
      kind: 'motDePasseFaible',
      message: 'Le mot de passe doit comporter au moins une majuscule, un chiffre et un symbole.'
    };
  }

  return undefined; // Règle respectée !
});
```

#### 2. Validation croisée multi-champs (*Cross-Field Validation*)
Un cas d'école en entreprise réside dans la concordance de deux champs distincts, par exemple la confirmation du mot de passe :

```typescript
// Validation croisée : la confirmation doit être strictement identique au mot de passe
validate(f.confirmationMotDePasse, ({ value }) => {
  const confirmation = value();
  const motDePasse = f.motDePasse().value();

  if (confirmation && motDePasse && confirmation !== motDePasse) {
    return {
      kind: 'motsDePasseDifferents',
      message: 'La confirmation ne correspond pas au mot de passe saisi.'
    };
  }

  return undefined;
});
```

Puisque les Signal Forms sont réactifs par nature, si l'utilisateur modifie la valeur de `motDePasse` après avoir saisi sa confirmation, la validation de `confirmationMotDePasse` est **automatiquement réévaluée en temps réel** !

---

### 2.4 Validation Asynchrone avec `validateAsync()`

Dans de nombreuses architectures, la validité d'une donnée dépend d'une vérification distante (par exemple : vérifier si un pseudonyme ou une adresse email est déjà réservé en base de données).  
La fonction `validateAsync()` prend en charge cette asynchronie sans bloquer le fil d'exécution :

```typescript
import { validateAsync } from '@angular/forms/signals';

// Vérification de la disponibilité du nom d'utilisateur auprès du serveur
validateAsync(f.pseudo, {
  params: ({ value }) => value(),
  resource: (pseudo, { abortSignal }) => verifierDisponibilitePseudo(pseudo, abortSignal),
  mapToErrors: (estDisponible) => {
    if (!estDisponible) {
      return {
        kind: 'pseudoIndisponible',
        message: 'Ce pseudonyme est déjà utilisé par un autre membre.'
      };
    }
    return undefined;
  }
});
```

Tant que la requête asynchrone est en transit sur le réseau, le signal `f.pseudo().pending()` vaut `true`, ce qui permet d'afficher un indicateur de chargement à côté du champ.

---

### 2.5 États réactifs d'un champ (`FieldState`)

Chaque nœud de l'arbre renvoyé par `form()` expose un ensemble de signaux d'état en lecture seule :

```
┌────────────────────────────────────────────────────────────────────────┐
│             ANATOMIE DU SIGNAL STATE D'UN CHAMP (FieldState)           │
├────────────────────────────────────────────────────────────────────────┤
│ • value()        : Signal<T>       ➔ Valeur actuelle du champ          │
│ • valid()        : Signal<boolean> ➔ Est-il exempt d'erreur ?          │
│ • invalid()      : Signal<boolean> ➔ Présente-t-il des anomalies ?     │
│ • touched()      : Signal<boolean> ➔ A-t-il perdu le focus (blur) ?    │
│ • dirty()        : Signal<boolean> ➔ La valeur a-t-elle été tapée ?    │
│ • pending()      : Signal<boolean> ➔ Validateur asynchrone en cours ?  │
│ • submitting()   : Signal<boolean> ➔ Soumission globale en cours ?     │
│ • errors()       : Signal<Error[]> ➔ Liste détaillée des erreurs       │
└────────────────────────────────────────────────────────────────────────┘
```

#### La Règle d'Or de l'Expérience Utilisateur (UX) : `touched() && invalid()`
Ne jamais afficher de message d'erreur rouge agressif sur un formulaire vierge dès son ouverture !  
L'étiquette d'erreur ne doit devenir visible que lorsque l'utilisateur a interagi avec le champ et l'a quitté, ou lors d'une tentative de soumission globale :

```html
<!-- Affichage conditionnel moderne avec @if et @let -->
@let champNom = inscriptionForm.pseudo();

<div class="form-group">
  <label for="pseudo">Pseudonyme :</label>
  <input 
    id="pseudo" 
    type="text" 
    [formField]="champNom" 
    class="form-control"
    [class.is-invalid]="champNom.touched() && champNom.invalid()"
  />

  @if (champNom.touched() && champNom.invalid()) {
    <div class="text-danger small mt-1">
      @for (err of champNom.errors(); track err.kind) {
        <span>{{ err.message }}</span>
      }
    </div>
  }
</div>
```

---

### 2.6 La Soumission Sécurisée avec `submit()`

Pour traiter la validation globale d'un formulaire, on utilise la fonction `submit()` :

```typescript
import { submit } from '@angular/forms/signals';

async soumettre(): Promise<void> {
  const succes = await submit(this.inscriptionForm, async () => {
    // Ce bloc ne s'exécute QUE SI l'ensemble des validateurs sont valides !
    const donneesValides = this.donnees();
    await this.userService.enregistrerUtilisateur(donneesValides);
  });

  if (!succes) {
    console.warn('Le formulaire comporte des erreurs. Tous les champs ont été marqués comme touched.');
  }
}
```

Lorsque `submit()` est appelé :
1. Si des champs sont invalides, Angular appelle automatiquement `markAsTouched()` sur tous les champs fautifs, provoquant l'apparition instantanée des messages d'erreur à l'écran.
2. Si le formulaire est valide, le callback fourni est exécuté, et le signal `submitting()` passe à `true` pendant la promesse, permettant de désactiver le bouton d'envoi.

---

## Partie 03 — Le Routage Moderne sous Angular 22 (Router Signal-First)

### 3.1 Principes du Routage en Architecture Single Page Application (SPA)

Dans une application web traditionnelle multipage (MPA) :
- Chaque clic sur un lien `<a>` provoque une requête HTTP `GET` vers le serveur.
- Le serveur renvoie un document HTML complet.
- Le navigateur détruit l'ancien document, vide la mémoire JavaScript et réanalyse la nouvelle page (apparition d'un « flash blanc »).

Dans une **Single Page Application (SPA)** sous Angular :
- L'application est chargée une seule fois en mémoire.
- Lorsque l'utilisateur navigue, Angular intercepte l'action, modifie l'URL du navigateur via l'API HTML5 `history.pushState()`, détruit le composant actuel et insère le composant de destination à l'intérieur de la balise `<router-outlet />`.
- **L'application ne se recharge jamais.** L'état global conservé dans vos services singleton (Séance 14) reste vivant en mémoire vive !

```
┌────────────────────────────────────────────────────────────────────────┐
│                   MÉCANIQUE DU ROUTEUR DANS UNE SPA                    │
├────────────────────────────────────────────────────────────────────────┤
│ URL Navigateur : /membres/42                                           │
│       │                                                                │
│       ▼                                                                │
│ [ Table des Routes (Routes) ] ──▶ Trouve la correspondance :           │
│                                   path: 'membres/:id'                  │
│                                   component: MemberDetailComponent     │
│       │                                                                │
│       ▼                                                                │
│ [ Shell Applicatif (AppComponent) ]                                    │
│       ├── <header> (Barre de navigation permanente)                   │
│       ├── <main>                                                       │
│       │     └── <router-outlet> ──▶ [ Monte MemberDetailComponent ]    │
│       └── <footer> (Pied de page permanent)                            │
└────────────────────────────────────────────────────────────────────────┘
```

---

### 3.2 Configuration Déclarative des Routes (`Routes`)

Sous Angular 22, nous n'utilisons plus les antiques modules `RouterModule.forRoot()`. La configuration s'effectue directement via un tableau typé `Routes` alimenté dans `provideRouter` :

```typescript
// src/app/app.routes.ts
import { Routes } from '@angular/router';

export const routes: Routes = [
  // 1. Redirection de la racine vers la page d'accueil
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'accueil'
  },

  // 2. Chargement immédiat du composant d'accueil
  {
    path: 'accueil',
    loadComponent: () => import('./views/home/home.component')
      .then(m => m.HomeComponent),
    title: 'NexusEnroll — Accueil'
  },

  // 3. Formulaire d'inscription (chargé à la demande - Lazy Loading)
  {
    path: 'inscription',
    loadComponent: () => import('./views/register/register.component')
      .then(m => m.RegisterComponent),
    title: 'NexusEnroll — Inscription'
  },

  // 4. Route dynamique avec paramètre :id
  {
    path: 'membres/:id',
    loadComponent: () => import('./views/member-detail/member-detail.component')
      .then(m => m.MemberDetailComponent),
    title: 'NexusEnroll — Fiche Membre'
  },

  // 5. Route Joker (Wildcard) pour intercepter les URL inexistantes (Erreur 404)
  {
    path: '**',
    loadComponent: () => import('./views/not-found/not-found.component')
      .then(m => m.NotFoundComponent),
    title: 'Page non trouvée'
  }
];
```

#### Enregistrement dans `app.config.ts` :
Pour activer le routage, nous fournissons les routes dans la configuration globale de l'application :

```typescript
// src/app/app.config.ts
import { ApplicationConfig } from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    // Activation du routeur avec liaison automatique des paramètres dans les signaux :
    provideRouter(routes, withComponentInputBinding())
  ]
};
```

---

### 3.3 Navigation et directives IHM : `routerLink`, `routerLinkActive` & `inject(Router)`

#### 1. Navigation déclarative dans les templates HTML
Pour permettre à l'utilisateur de cliquer sur des liens sans recharger la page, nous utilisons la directive `routerLink` :

```html
<nav class="navbar navbar-expand-lg navbar-dark bg-dark px-3">
  <a class="navbar-brand font-weight-bold" routerLink="/accueil">NexusEnroll</a>
  
  <div class="navbar-nav">
    <!-- routerLinkActive applique la classe CSS 'active' quand la route correspond -->
    <a 
      class="nav-link" 
      routerLink="/accueil" 
      routerLinkActive="active" 
      [routerLinkActiveOptions]="{ exact: true }">
      Accueil
    </a>
    
    <a 
      class="nav-link" 
      routerLink="/inscription" 
      routerLinkActive="active">
      S'inscrire
    </a>
  </div>
</nav>
```

#### 2. Navigation programmatique via `inject(Router)`
Lorsqu'une navigation doit survenir à la suite d'un traitement logique (par exemple après la soumission réussie d'un formulaire), on injecte le service `Router` :

```typescript
import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';

@Component({ ... })
export class MonComposant {
  private readonly router = inject(Router);

  naviguerVersProfil(identifiantMembre: string): void {
    // Redirection programmatique avec passage de paramètre :
    this.router.navigate(['/membres', identifiantMembre]);
  }
}
```

---

### 3.4 La Révolution `withComponentInputBinding()` : Les paramètres d'URL en Signaux purs

Dans les versions patrimoniales d'Angular, la récupération d'un paramètre d'URL (comme `:id`) imposait d'injecter `ActivatedRoute`, d'accéder à son `snapshot` (qui n'était pas réactif en cas de navigation interne), ou de souscrire à un observable RxJS :

```typescript
// ❌ ANCIEN MONDE (Angular patrimonial) : Verbeux et asynchrone
@Component({ ... })
export class AncienDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  userId?: string;

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      this.userId = params.get('id') ?? undefined;
    });
  }
}
```

#### Le Nouveau Standard Angular 22 : `withComponentInputBinding()`
En configurant `provideRouter(routes, withComponentInputBinding())`, **Angular convertit automatiquement les paramètres de route en signaux `input()` ou `input.required()`** du composant cible !

```typescript
//  NOUVEAU MONDE (Angular 22) : Élégance absolue avec input()
import { Component, input, computed } from '@angular/core';

@Component({
  standalone: true,
  template: `
    <h2>Fiche du membre #{{ id() }}</h2>
    <p>Onglet actif : {{ tab() }}</p>
  `
})
export class MemberDetailComponent {
  // 1. Paramètre de chemin obligatoire issu de path: 'membres/:id'
  readonly id = input.required<string>();

  // 2. Paramètre optionnel de requête (Query Param) issu de ?tab=securite
  readonly tab = input<string>('general');

  // 3. Projection réactive dérivée instantanée :
  readonly titreVue = computed(() => `Profil utilisateur [ID: ${this.id()}]`);
}
```

Si l'utilisateur consulte `/membres/101?tab=securite`, Angular injecte instantanément `id() === '101'` et `tab() === 'securite'`. Si l'URL bascule ensuite vers `/membres/102`, le composant n'est pas détruit : **le signal `id()` est simplement mis à jour**, entraînant le recalcul immédiat de tous les signaux `computed()` dépendants !

---

### 3.5 Protection des accès par Gardes Fonctionnels (*Functional Route Guards*)

Un logiciel d'entreprise doit interdire l'accès à certaines vues si des prérequis ne sont pas satisfaits (par exemple : empêcher l'accès au tableau de bord privé si l'utilisateur n'est pas authentifié).  
Depuis Angular 15+, les interfaces lourdes de type `class AuthGuard implements CanActivate` sont obsolètes. Nous utilisons des **Gardes Fonctionnels (`CanActivateFn`)** :

```typescript
// src/app/guards/auth.guard.ts
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { UserDirectoryService } from '../services/user-directory.service';

export const authGuard: CanActivateFn = (route, state) => {
  const userDirectory = inject(UserDirectoryService);
  const router = inject(Router);

  // Vérification de l'état réactif dans le service
  if (userDirectory.estAuthentifie()) {
    return true; // Accès autorisé !
  }

  console.warn(`Accès refusé à ${state.url} : redirection vers /inscription`);
  // Redirection immédiate sous forme de UrlTree
  return router.createUrlTree(['/inscription']);
};
```

Il suffit ensuite de déclarer ce garde sur la route protégée :

```typescript
{
  path: 'espace-prive',
  loadComponent: () => import('./views/dashboard/dashboard.component'),
  canActivate: [authGuard]
}
```

---

## Partie 04 — POO, Invariants & Architecture Métier dans les Formulaires

### 4.1 Le Formulaire comme Fabrique (*Builder / Factory*) d'Entités Métier

L'erreur la plus fréquente chez les développeurs consiste à confondre deux concepts fondamentaux :
1. **L'Objet de Transfert de Données (DTO / Form Model)** : une structure de données permissive, mutable et transitoire, capable d'héberger des chaînes vides ou incomplètes pendant que l'utilisateur est en train de taper son texte.
2. **L'Entité Métier du Domaine (Domain Entity)** : une classe POO rigoureuse (Séances 05 et 12), aux attributs privés protégés par des invariants stricts, dont l'existence ne peut être corrompue.

```
┌────────────────────────────────────────────────────────────────────────┐
│             LE FORMULAIRE COMME SAS DE TRANSFORMATION POO             │
├────────────────────────────────────────────────────────────────────────┤
│ 1. Saisie Utilisateur        ➔ Données brutes incertaines (IHM)       │
│                                                                        │
│ 2. Signal Forms              ➔ Validation déclarative stricte         │
│                                (required, email, validate)             │
│                                                                        │
│ 3. Méthode Fabrique / DTO    ➔ toDomainEntity()                        │
│                                                                        │
│ 4. Entité POO Métier         ➔ new UserAccount(...)                    │
│                                Invariants validés, état scellé         │
│                                                                        │
│ 5. Service Métier Singleton  ➔ userService.enregistrer(entity)         │
└────────────────────────────────────────────────────────────────────────┘
```

En respectant ce flux :
- Votre composant formulaire manipule l'objet transitoire `InscriptionFormDTO`.
- À la validation réussie, il invoque une fabrique ou une méthode de conversion instanciant la classe métier `UserAccount`.
- Le reste de l'application (les services du Bloc C et la persistance du Bloc D) ne manipulera **que des objets certifiés et impeccables**.

---

### 4.2 Collaboration entre Composant Formulaire et Service Injectable (SRP & DIP)

Rappelons les principes architecturaux des Séances 11 et 14 :
- **Principe de Responsabilité Unique (SRP)** : Le composant de formulaire est responsable de l'affichage, de la capture de l'interaction et du retour visuel d'erreur. Il **ne doit en aucun cas** gérer le stockage, la cryptographie des mots de passe ou les appels réseau distants.
- **Principe d'Inversion de Dépendance (DIP)** : Le composant reçoit un service métier via `inject(UserDirectoryService)`. C'est au service que le formulaire confie la nouvelle entité.

---

### 4.3 Le Patron Post-Redirect-Get (PRG) en Single Page Application

Sur le Web classique, le patron *Post-Redirect-Get* évite qu'un utilisateur rafraîchissant son navigateur ne soumette une deuxième fois son formulaire bancaire ou de commande.  
Dans une SPA moderne, nous appliquons une variante élégante de ce patron :
1. L'utilisateur clique sur **« Créer mon compte »**.
2. Le formulaire valide les champs (`submit()`).
3. Le composant transmet l'entité au service métier qui l'ajoute à son store réactif (`#utilisateurs.update(...)`).
4. Le composant invoque immédiatement `router.navigate(['/membres', nouvelUtilisateur.id])`.
5. Le composant de formulaire est détruit proprement ; la vue de consultation s'affiche avec les données du nouvel utilisateur sans aucun risque de double soumission.

---

## Partie 05 — Pièges Fréquents & Anti-Patterns des Développeurs Juniors

### 5.1 Piège 1 : Importer aveuglément les anciens modules patrimoniaux
**Erreur :** Importer `ReactiveFormsModule` ou `FormsModule` dans votre composant Angular 22 et tenter d'utiliser `formControlName` ou `[formControl]`.  
**Conséquence :** Conflit de directives, instabilité de l'arbre et incapacité de profiter des signaux.  
**Solution :** Avec les Signal Forms d'Angular 22, importez uniquement `FormField` depuis `@angular/forms/signals` et utilisez la liaison `[formField]="monForm.monChamp"`.

### 5.2 Piège 2 : Modifier l'objet sous-jacent sans passer par le modèle réactif
**Erreur :** Tenter de muter une propriété d'objet JavaScript directement : `monObjet.pseudo = 'Nouveau'`.  
**Conséquence :** Comme nous l'avons démontré en Séance 12, les signaux Angular reposent sur la comparaison de référence (`Object.is`). Une mutation en place n'est pas détectée et l'interface reste figée.  
**Solution :** Utiliser `form.pseudo().value.set('Nouveau')` ou `donneesSignal.update(d => ({ ...d, pseudo: 'Nouveau' }))`.

### 5.3 Piège 3 : Oublier `withComponentInputBinding()`
**Erreur :** Configurer `provideRouter(routes)` sans l'option de liaison, puis s'étonner que les signaux `input()` du composant restent vides ou indéfinis.  
**Solution :** Toujours déclarer `provideRouter(routes, withComponentInputBinding())` dans la configuration racine `app.config.ts`.

### 5.4 Piège 4 : Afficher les erreurs immédiatement sur un formulaire vierge
**Erreur :** Écrire `@if (champ.invalid())` dans le template sans vérifier l'état d'interaction de l'utilisateur.  
**Conséquence :** Dès que la page s'affiche, tous les champs requis s'allument en rouge avec des messages d'erreur agressifs, produisant une expérience utilisateur désastreuse.  
**Solution :** Toujours conditionner l'alerte par `@if (champ.touched() && champ.invalid())`.

### 5.5 Piège 5 : Confondre DTO de formulaire et Entité métier
**Erreur :** Utiliser directement l'instance de classe métier du domaine comme modèle de formulaire, avec le risque que des attributs obligatoires soient vidés par l'utilisateur sans passer par les invariants du constructeur.  
**Solution :** Définir une interface DTO spécifique au formulaire (`InscriptionFormDTO`), puis assembler l'entité métier `UserAccount` via une méthode de fabrique après validation complète.

---

### 5.6 Les 5 Commandements des Signal Forms & du Routing

```
┌────────────────────────────────────────────────────────────────────────┐
│        LES 5 COMMANDEMENTS DES SIGNAL FORMS & DU ROUTING ANGULAR       │
├────────────────────────────────────────────────────────────────────────┤
│ I.   Ton modèle réactif en signaux tu considéreras comme unique vérité.│
│ II.  Point n'agresseras l'utilisateur avant qu'un champ ne soit        │
│      touched() ou le formulaire soumis.                                │
│ III. Les paramètres d'URL en inputs réactifs purs tu injecteras via    │
│      withComponentInputBinding().                                      │
│ IV.  Les composants d'affichage de la logique de stockage tu sépareras │
│      en déléguant aux services injectables.                            │
│ V.   Toujours tes routes à la demande tu chargeras avec loadComponent. │
└────────────────────────────────────────────────────────────────────────┘
```

---

## Partie 06 — Démonstration Angular Complète : Plateforme d'Enrôlement & Espace Membres (*NexusEnroll*)

Pour illustrer l'ensemble de ces concepts dans une architecture d'entreprise élégante et réaliste, nous allons construire l'application **NexusEnroll**.

### Vue d'ensemble de l'architecture

L'application comporte trois vues principales navigables :
1. **Vue 1 — Accueil (`HomeComponent`)** : vitrine de bienvenue affichant les indicateurs clés (nombre de membres inscrits, statut global).
2. **Vue 2 — Enrôlement (`RegisterComponent`)** : formulaire d'inscription complet piloté par **Signal Forms**, doté de validateurs intégrés, personnalisés et croisés, avec gestion des états d'erreur et redirection programmatique.
3. **Vue 3 — Fiche Membre (`MemberDetailComponent`)** : vue de détail protégée, récupérant son paramètre dynamique `:id` et son paramètre de requête `?tab=securite` directement sous forme de signaux réactifs `input()` grâce à `withComponentInputBinding()`.

```
src/app/
├── models/
│   └── user.model.ts               # Entité Métier POO & DTO de formulaire
├── services/
│   └── user-directory.service.ts   # Service Singleton : Store réactif d'utilisateurs
├── guards/
│   └── member.guard.ts             # Garde fonctionnel protégeant l'accès aux fiches
├── views/
│   ├── home/
│   │   └── home.component.ts       # Vue 1 : Accueil public
│   ├── register/
│   │   └── register.component.ts   # Vue 2 : Formulaire Signal Forms
│   └── member-detail/
│       └── member-detail.component.ts # Vue 3 : Profil avec paramètre d'URL réactif
├── app.routes.ts                   # Table déclarative des routes
├── app.config.ts                   # Fournisseurs d'infrastructure
└── app.component.ts                # Shell racine & barre de navigation
```

---

### 6.1 Étape 1 : Le Modèle Métier POO & le DTO de Formulaire (`user.model.ts`)

Conformément aux principes de la POO (Séances 05 et 12), nous séparons rigoureusement le contrat de saisie du formulaire (DTO) et l'entité métier garantie cohérente (`UserAccount`).

```typescript
// src/app/models/user.model.ts

/**
 * Rôles applicatifs autorisés au sein de la plateforme.
 */
export type RoleUtilisateur = 'MEMBRE' | 'MODERATEUR' | 'ADMINISTRATEUR';

/**
 * 1. DTO de Formulaire : Représente l'état brut et mutable saisi par l'utilisateur.
 * Permet des chaînes vides et des valeurs non encore validées.
 */
export interface InscriptionFormDTO {
  nomComplet: string;
  email: string;
  motDePasse: string;
  confirmationMotDePasse: string;
  role: RoleUtilisateur;
  conditionsAcceptees: boolean;
}

/**
 * 2. Entité Métier du Domaine (Domain Entity) :
 * Classe POO stricte, encapsulée et garantie conforme aux invariants métier.
 */
export class UserAccount {
  readonly #id: string;
  readonly #nomComplet: string;
  readonly #email: string;
  readonly #role: RoleUtilisateur;
  readonly #dateInscription: Date;

  constructor(id: string, nomComplet: string, email: string, role: RoleUtilisateur) {
    if (!id || id.trim().length === 0) {
      throw new Error('[UserAccount] L\'identifiant ne peut être vide.');
    }
    if (!nomComplet || nomComplet.trim().length < 3) {
      throw new Error('[UserAccount] Le nom complet doit comporter au moins 3 caractères.');
    }
    if (!email || !email.includes('@')) {
      throw new Error('[UserAccount] L\'adresse email fournie est invalide.');
    }

    this.#id = id;
    this.#nomComplet = nomComplet.trim();
    this.#email = email.trim().toLowerCase();
    this.#role = role;
    this.#dateInscription = new Date();
  }

  // Accesseurs contrôlés en lecture seule (Encapsulation Séance 05)
  get id(): string { return this.#id; }
  get nomComplet(): string { return this.#nomComplet; }
  get email(): string { return this.#email; }
  get role(): RoleUtilisateur { return this.#role; }
  get dateInscription(): Date { return this.#dateInscription; }

  /**
   * Fabrique statique transformant un DTO validé en Entité Métier officielle.
   */
  static fromDTO(dto: InscriptionFormDTO): UserAccount {
    const identifiantGenere = 'USR-' + Math.random().toString(36).substring(2, 8).toUpperCase();
    return new UserAccount(
      identifiantGenere,
      dto.nomComplet,
      dto.email,
      dto.role
    );
  }
}
```

---

### 6.2 Étape 2 : Le Service Métier Réactif Singleton (`user-directory.service.ts`)

Ce service assure le rôle de *Single Source of Truth* (Séance 14). Il encapsule la liste des utilisateurs dans un signal privé et expose des projections calculées en lecture seule.

```typescript
// src/app/services/user-directory.service.ts
import { Injectable, signal, computed } from '@angular/core';
import { UserAccount } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class UserDirectoryService {
  // 1. État interne mutable protégé par encapsulation (#private)
  readonly #membres = signal<UserAccount[]>([
    new UserAccount('USR-A101', 'Professeur Ada Lovelace', 'ada@nexus.org', 'ADMINISTRATEUR'),
    new UserAccount('USR-B202', 'Alan Turing', 'alan@nexus.org', 'MODERATEUR')
  ]);

  // 2. Projections publiques en lecture seule
  readonly membres = this.#membres.asReadonly();
  
  readonly totalMembres = computed(() => this.#membres().length);

  readonly dernierInscrit = computed(() => {
    const liste = this.#membres();
    return liste.length > 0 ? liste[liste.length - 1] : null;
  });

  /**
   * Enregistre un nouvel utilisateur au sein de l'annuaire.
   * Respecte strictement l'immutabilité vue en Séance 12.
   */
  enregistrer(nouvelUtilisateur: UserAccount): void {
    // Création délibérée d'une nouvelle référence de tableau pour notifier les signaux
    this.#membres.update(anciens => [...anciens, nouvelUtilisateur]);
    console.info(`[UserDirectoryService] Membre enregistré : ${nouvelUtilisateur.nomComplet} (${nouvelUtilisateur.id})`);
  }

  /**
   * Recherche un utilisateur par son identifiant unique.
   */
  trouverParId(id: string): UserAccount | undefined {
    return this.#membres().find(m => m.id === id);
  }

  /**
   * Prédicat d'authentification sommaire pour illustrer le garde de route.
   */
  estAuthentifie(): boolean {
    return this.#membres().length > 0;
  }
}
```

---

### 6.3 Étape 3 : Le Garde Fonctionnel & la Configuration des Routes

#### 1. Le Garde Fonctionnel (`member.guard.ts`)
Ce garde s'assure que l'utilisateur demandé existe bel et bien avant d'autoriser l'affichage de la fiche de détail.

```typescript
// src/app/guards/member.guard.ts
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { UserDirectoryService } from '../services/user-directory.service';

export const memberExistsGuard: CanActivateFn = (route) => {
  const directory = inject(UserDirectoryService);
  const router = inject(Router);

  const id = route.paramMap.get('id');
  if (id && directory.trouverParId(id)) {
    return true; // Le membre existe, accès autorisé
  }

  console.warn(`[memberExistsGuard] Membre introuvable pour l'id : ${id}`);
  // Redirection vers l'accueil si l'identifiant est inconnu
  return router.createUrlTree(['/accueil']);
};
```

#### 2. La Table Déclarative des Routes (`app.routes.ts`)

```typescript
// src/app/app.routes.ts
import { Routes } from '@angular/router';
import { memberExistsGuard } from './guards/member.guard';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'accueil'
  },
  {
    path: 'accueil',
    loadComponent: () => import('./views/home/home.component')
      .then(m => m.HomeComponent),
    title: 'NexusEnroll — Accueil'
  },
  {
    path: 'inscription',
    loadComponent: () => import('./views/register/register.component')
      .then(m => m.RegisterComponent),
    title: 'NexusEnroll — Inscription'
  },
  {
    path: 'membres/:id',
    loadComponent: () => import('./views/member-detail/member-detail.component')
      .then(m => m.MemberDetailComponent),
    canActivate: [memberExistsGuard],
    title: 'NexusEnroll — Fiche Membre'
  },
  {
    path: '**',
    redirectTo: 'accueil'
  }
];
```

#### 3. Fourniture dans la Configuration Racine (`app.config.ts`)

```typescript
// src/app/app.config.ts
import { ApplicationConfig } from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    // Indispensable : active la liaison automatique d'URL avec input()
    provideRouter(routes, withComponentInputBinding())
  ]
};
```

---

### 6.4 Étape 4 : Vue 1 — La Page d'Accueil & Vitrine Publique (`home.component.ts`)

Un composant standalone clair consommant le service `UserDirectoryService` pour afficher des statistiques d'adhésion en direct.

```typescript
// src/app/views/home/home.component.ts
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { UserDirectoryService } from '../../services/user-directory.service';

@Component({
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="p-5 mb-4 bg-light rounded-3 border shadow-sm">
      <div class="container-fluid py-3">
        <h1 class="display-5 fw-bold text-primary">Plateforme d'Enrôlement NexusEnroll</h1>
        <p class="col-md-8 fs-5 text-muted">
          Démonstration moderne combinant les formulaires réactifs déclaratifs 
          <strong>Signal Forms (Angular 22)</strong> et le routage d'entreprise à liaison de signaux.
        </p>

        <div class="row g-3 my-4">
          <div class="col-sm-6 col-md-4">
            <div class="card border-primary p-3">
              <span class="text-muted small text-uppercase fw-bold">Membres Actifs</span>
              <span class="display-6 fw-bold text-primary">{{ directory.totalMembres() }}</span>
            </div>
          </div>
          <div class="col-sm-6 col-md-8">
            <div class="card p-3">
              <span class="text-muted small text-uppercase fw-bold">Dernier Membre Rejoint</span>
              <span class="fs-5 fw-semibold text-dark">
                @if (directory.dernierInscrit(); as dernier) {
                  {{ dernier.nomComplet }} ({{ dernier.email }}) — 
                  <span class="badge bg-secondary">{{ dernier.role }}</span>
                } @else {
                  Aucun membre pour le moment.
                }
              </span>
            </div>
          </div>
        </div>

        <div class="d-flex gap-2">
          <a routerLink="/inscription" class="btn btn-primary btn-lg px-4">
            ➕ Ouvrir le Formulaire d'Enrôlement
          </a>
        </div>
      </div>
    </div>

    <div class="card shadow-sm">
      <div class="card-header bg-dark text-white fw-bold">
        Membres Répertoire (Navigation Directe)
      </div>
      <ul class="list-group list-group-flush">
        @for (m of directory.membres(); track m.id) {
          <li class="list-group-item d-flex justify-content-between align-items-center">
            <div>
              <strong>{{ m.nomComplet }}</strong> 
              <small class="text-muted ms-2">({{ m.email }})</small>
            </div>
            <a [routerLink]="['/membres', m.id]" class="btn btn-sm btn-outline-primary">
              Consulter la Fiche (ID: {{ m.id }})
            </a>
          </li>
        }
      </ul>
    </div>
  `
})
export class HomeComponent {
  readonly directory = inject(UserDirectoryService);
}
```

---

### 6.5 Étape 5 : Vue 2 — Le Formulaire d'Enrôlement avec Signal Forms (`register.component.ts`)

Voici le cœur de notre démonstration de formulaire réactif :
- Modèle sous forme de signal mutable.
- Schéma déclaratif avec contraintes intégrées (`required`, `email`, `minLength`).
- Validateur sur mesure pour la robustesse du mot de passe.
- Validateur croisé vérifiant la correspondance entre les deux champs de mot de passe.
- Soumission contrôlée avec `submit()` et redirection programmatique vers la fiche du nouveau membre créé.

```typescript
// src/app/views/register/register.component.ts
import { Component, signal, inject } from '@angular/core';
import { Router } from '@angular/router';
import { 
  form, 
  required, 
  email, 
  minLength, 
  validate, 
  submit, 
  FormField 
} from '@angular/forms/signals';
import { InscriptionFormDTO, UserAccount, RoleUtilisateur } from '../../models/user.model';
import { UserDirectoryService } from '../../services/user-directory.service';

@Component({
  standalone: true,
  imports: [FormField],
  template: `
    <div class="row justify-content-center">
      <div class="col-md-8 col-lg-7">
        <div class="card shadow-sm border-0">
          <div class="card-header bg-primary text-white py-3">
            <h4 class="mb-0 fw-bold">Formulaire d'Enrôlement — Signal Forms</h4>
            <small class="text-white-50">Validation déclarative en temps réel synchronisée sur les signaux</small>
          </div>
          
          <div class="card-body p-4">
            <form (ngSubmit)="soumettre()" novalidate>
              
              <!-- 1. Champ Nom Complet -->
              @let champNom = registerForm.nomComplet();
              <div class="mb-3">
                <label for="nomComplet" class="form-label fw-semibold">Nom complet :</label>
                <input 
                  id="nomComplet"
                  type="text" 
                  [formField]="champNom" 
                  class="form-control"
                  [class.is-invalid]="champNom.touched() && champNom.invalid()"
                  placeholder="Ex: Hedy Lamarr"
                />
                @if (champNom.touched() && champNom.invalid()) {
                  <div class="invalid-feedback d-block">
                    @for (err of champNom.errors(); track err.kind) {
                      <div>{{ err.message }}</div>
                    }
                  </div>
                }
              </div>

              <!-- 2. Champ Adresse Email -->
              @let champEmail = registerForm.email();
              <div class="mb-3">
                <label for="email" class="form-label fw-semibold">Adresse email professionnelle :</label>
                <input 
                  id="email"
                  type="email" 
                  [formField]="champEmail" 
                  class="form-control"
                  [class.is-invalid]="champEmail.touched() && champEmail.invalid()"
                  placeholder="hedy@nexus.org"
                />
                @if (champEmail.touched() && champEmail.invalid()) {
                  <div class="invalid-feedback d-block">
                    @for (err of champEmail.errors(); track err.kind) {
                      <div>{{ err.message }}</div>
                    }
                  </div>
                }
              </div>

              <!-- 3. Champ Mot de Passe -->
              @let champPwd = registerForm.motDePasse();
              <div class="mb-3">
                <label for="motDePasse" class="form-label fw-semibold">Mot de passe robuste :</label>
                <input 
                  id="motDePasse"
                  type="password" 
                  [formField]="champPwd" 
                  class="form-control"
                  [class.is-invalid]="champPwd.touched() && champPwd.invalid()"
                  placeholder="Minimum 8 caractères (majuscule, chiffre, symbole)"
                />
                @if (champPwd.touched() && champPwd.invalid()) {
                  <div class="invalid-feedback d-block">
                    @for (err of champPwd.errors(); track err.kind) {
                      <div>{{ err.message }}</div>
                    }
                  </div>
                }
              </div>

              <!-- 4. Champ Confirmation Mot de Passe (Validation croisée) -->
              @let champConf = registerForm.confirmationMotDePasse();
              <div class="mb-3">
                <label for="confirmation" class="form-label fw-semibold">Confirmer le mot de passe :</label>
                <input 
                  id="confirmation"
                  type="password" 
                  [formField]="champConf" 
                  class="form-control"
                  [class.is-invalid]="champConf.touched() && champConf.invalid()"
                  placeholder="Répétez le mot de passe"
                />
                @if (champConf.touched() && champConf.invalid()) {
                  <div class="invalid-feedback d-block">
                    @for (err of champConf.errors(); track err.kind) {
                      <div>{{ err.message }}</div>
                    }
                  </div>
                }
              </div>

              <!-- 5. Sélection du Rôle -->
              @let champRole = registerForm.role();
              <div class="mb-3">
                <label for="role" class="form-label fw-semibold">Rôle attribué :</label>
                <select id="role" [formField]="champRole" class="form-select">
                  <option value="MEMBRE">Membre régulier</option>
                  <option value="MODERATEUR">Modérateur d'espace</option>
                  <option value="ADMINISTRATEUR">Administrateur système</option>
                </select>
              </div>

              <!-- 6. Case à cocher des conditions -->
              @let champCond = registerForm.conditionsAcceptees();
              <div class="mb-4 form-check">
                <input 
                  type="checkbox" 
                  id="conditions" 
                  [formField]="champCond" 
                  class="form-check-input"
                  [class.is-invalid]="champCond.touched() && champCond.invalid()"
                />
                <label for="conditions" class="form-check-label">
                  J'accepte la charte d'utilisation et les invariants de la plateforme.
                </label>
                @if (champCond.touched() && champCond.invalid()) {
                  <div class="invalid-feedback d-block">
                    @for (err of champCond.errors(); track err.kind) {
                      <div>{{ err.message }}</div>
                    }
                  </div>
                }
              </div>

              <!-- Bouton de validation -->
              <div class="d-grid gap-2">
                <button 
                  type="submit" 
                  class="btn btn-primary btn-lg"
                  [disabled]="registerForm().submitting()">
                  @if (registerForm().submitting()) {
                    <span class="spinner-border spinner-border-sm me-2"></span>
                    Création du compte en cours...
                  } @else {
                    Valider l'Enrôlement & Naviguer vers la Fiche
                  }
                </button>
              </div>

            </form>
          </div>
        </div>
      </div>
    </div>
  `
})
export class RegisterComponent {
  private readonly directory = inject(UserDirectoryService);
  private readonly router = inject(Router);

  // 1. Modèle réactif source (Signal mutable initial)
  readonly formData = signal<InscriptionFormDTO>({
    nomComplet: '',
    email: '',
    motDePasse: '',
    confirmationMotDePasse: '',
    role: 'MEMBRE',
    conditionsAcceptees: false
  });

  // 2. Déclaration du schéma Signal Forms avec validateurs déclaratifs
  readonly registerForm = form(this.formData, (f) => {
    // Règle A : Nom requis, 3 caractères min
    required(f.nomComplet, { message: 'Le nom complet est requis.' });
    minLength(f.nomComplet, 3, { message: 'Le nom doit compter au moins 3 caractères.' });

    // Règle B : Email requis et conforme
    required(f.email, { message: 'L\'adresse email est requise.' });
    email(f.email, { message: 'Format d\'adresse email invalide.' });

    // Règle C : Mot de passe requis, longueur minimale
    required(f.motDePasse, { message: 'Le mot de passe est obligatoire.' });
    minLength(f.motDePasse, 8, { message: 'Le mot de passe doit comporter au moins 8 caractères.' });

    // Règle D : Validateur personnalisé de robustesse
    validate(f.motDePasse, ({ value }) => {
      const val = value();
      if (!val || val.length < 8) return undefined;
      const aMajuscule = /[A-Z]/.test(val);
      const aChiffre = /[0-9]/.test(val);
      const aSymbole = /[^A-Za-z0-9]/.test(val);

      if (!aMajuscule || !aChiffre || !aSymbole) {
        return {
          kind: 'complexiteInsuffisante',
          message: 'Le mot de passe doit contenir au moins 1 majuscule, 1 chiffre et 1 symbole.'
        };
      }
      return undefined;
    });

    // Règle E : Validation croisée confirmation == motDePasse
    required(f.confirmationMotDePasse, { message: 'La confirmation est requise.' });
    validate(f.confirmationMotDePasse, ({ value }) => {
      const confirmation = value();
      const motDePasse = f.motDePasse().value();
      if (confirmation && motDePasse && confirmation !== motDePasse) {
        return {
          kind: 'motsDePasseDifferents',
          message: 'Les deux mots de passe saisis ne sont pas identiques.'
        };
      }
      return undefined;
    });

    // Règle F : Conditions obligatoires (doit valoir true)
    required(f.conditionsAcceptees, { 
      message: 'Vous devez obligatoirement accepter la charte pour continuer.' 
    });
  });

  /**
   * Action de soumission du formulaire
   */
  async soumettre(): Promise<void> {
    const valide = await submit(this.registerForm, async () => {
      // 1. Extraction des données validées
      const donneesBrutes = this.formData();

      // 2. Transformation vers l'Entité Métier POO (Sas de sécurité)
      const nouveauCompte = UserAccount.fromDTO(donneesBrutes);

      // 3. Enregistrement dans le service (Single Source of Truth)
      this.directory.enregistrer(nouveauCompte);

      // 4. Redirection programmatique Post-Redirect-Get vers la fiche membre
      await this.router.navigate(['/membres', nouveauCompte.id], {
        queryParams: { tab: 'securite' }
      });
    });

    if (!valide) {
      console.warn('[RegisterComponent] Soumission bloquée : le formulaire contient des erreurs.');
    }
  }
}
```

---

### 6.6 Étape 6 : Vue 3 — L'Espace Membre avec Paramètres par Signaux (`member-detail.component.ts`)

Ce composant démontre la puissance de `withComponentInputBinding()` :
- L'identifiant de la route (`path: 'membres/:id'`) est automatiquement injecté dans le signal `id = input.required<string>()`.
- Le paramètre de requête optionnel (`?tab=securite`) est injecté dans le signal `tab = input<string>('overview')`.
- Si l'utilisateur clique sur un lien vers un autre membre, le composant n'est pas détruit : **les signaux `id()` et `utilisateur()` se recalculent de manière chirurgicale** !

```typescript
// src/app/views/member-detail/member-detail.component.ts
import { Component, input, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DatePipe } from '@angular/common';
import { UserDirectoryService } from '../../services/user-directory.service';

@Component({
  standalone: true,
  imports: [RouterLink, DatePipe],
  template: `
    <div class="row justify-content-center">
      <div class="col-md-9 col-lg-8">
        
        <div class="d-flex justify-content-between align-items-center mb-4">
          <a routerLink="/accueil" class="btn btn-outline-secondary">
            ⬅ Retour à l'accueil
          </a>
          <span class="badge bg-success fs-6 px-3 py-2">
            Compte Certifié Conforme POO
          </span>
        </div>

        @if (utilisateur(); as user) {
          <div class="card shadow-sm border-0">
            <div class="card-header bg-dark text-white p-4">
              <div class="d-flex justify-content-between align-items-center">
                <div>
                  <h3 class="mb-0 fw-bold">{{ user.nomComplet }}</h3>
                  <small class="text-white-50">Identifiant système : {{ user.id }}</small>
                </div>
                <span class="badge" [class]="classeBadgeRole()">
                  {{ user.role }}
                </span>
              </div>
            </div>

            <!-- Onglets pilotés par le paramètre d'URL tab() -->
            <div class="card-header bg-light">
              <ul class="nav nav-tabs card-header-tabs">
                <li class="nav-item">
                  <a 
                    class="nav-link" 
                    [class.active]="tab() === 'overview'"
                    [routerLink]="['/membres', id()]"
                    [queryParams]="{ tab: 'overview' }">
                    Vue Générale
                  </a>
                </li>
                <li class="nav-item">
                  <a 
                    class="nav-link" 
                    [class.active]="tab() === 'securite'"
                    [routerLink]="['/membres', id()]"
                    [queryParams]="{ tab: 'securite' }">
                    Sécurité & Audit
                  </a>
                </li>
              </ul>
            </div>

            <div class="card-body p-4">
              @if (tab() === 'overview') {
                <div class="row g-3">
                  <div class="col-sm-6">
                    <label class="text-muted small fw-bold">Adresse Email :</label>
                    <p class="fs-5 text-dark fw-semibold">{{ user.email }}</p>
                  </div>
                  <div class="col-sm-6">
                    <label class="text-muted small fw-bold">Date de Création :</label>
                    <p class="fs-5 text-dark">{{ user.dateInscription | date:'dd/MM/yyyy HH:mm' }}</p>
                  </div>
                </div>
              } @else if (tab() === 'securite') {
                <div class="alert alert-info border-0 shadow-sm">
                  <h5 class="alert-heading fw-bold">🛡️ Journal de Validation des Invariants</h5>
                  <p class="mb-0 small">
                    Ce compte a été validé avec succès par le sas déclaratif 
                    <strong>Signal Forms</strong> avant d'instancier la classe métier <code>UserAccount</code>.
                  </p>
                </div>
                <ul class="list-group list-group-flush small">
                  <li class="list-group-item d-flex justify-content-between">
                    <span>Validation du format email RFC :</span>
                    <strong class="text-success">Conforme (Vérifié)</strong>
                  </li>
                  <li class="list-group-item d-flex justify-content-between">
                    <span>Complexité cryptographique du mot de passe :</span>
                    <strong class="text-success">Validée (>= 8 car, Maj, Chiffre, Symbole)</strong>
                  </li>
                  <li class="list-group-item d-flex justify-content-between">
                    <span>Signature d'intégrité de l'entité :</span>
                    <code class="text-primary">{{ user.id }}</code>
                  </li>
                </ul>
              }
            </div>

            <div class="card-footer bg-white text-muted text-end small p-3">
              Route dynamique active : <code>/membres/{{ id() }}?tab={{ tab() }}</code>
            </div>
          </div>
        } @else {
          <div class="alert alert-warning">
            Membre introuvable.
          </div>
        }

      </div>
    </div>
  `
})
export class MemberDetailComponent {
  private readonly directory = inject(UserDirectoryService);

  // 1. Paramètre de route dynamique (:id) lié automatiquement en Signal !
  readonly id = input.required<string>();

  // 2. Paramètre de requête (?tab=...) lié automatiquement en Signal !
  readonly tab = input<string>('overview');

  // 3. Projection réactive calculée trouvant l'utilisateur dans l'annuaire
  readonly utilisateur = computed(() => {
    return this.directory.trouverParId(this.id());
  });

  readonly classeBadgeRole = computed(() => {
    const role = this.utilisateur()?.role;
    switch (role) {
      case 'ADMINISTRATEUR': return 'bg-danger';
      case 'MODERATEUR': return 'bg-warning text-dark';
      default: return 'bg-primary';
    }
  });
}
```

---

### 6.7 Étape 7 : Le Shell Applicatif & Barre de Navigation (`app.component.ts`)

Le composant racine assemble la structure de mise en page globale, héberge la barre de navigation avec les directives `routerLink` et fournit le réceptacle dynamique `<router-outlet />`.

```typescript
// src/app/app.component.ts
import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <header class="navbar navbar-expand navbar-dark bg-dark px-4 shadow-sm">
      <a class="navbar-brand fw-bold text-uppercase tracking-wider" routerLink="/accueil">
        <span class="text-primary">Nexus</span>Enroll
      </a>
      
      <div class="navbar-nav me-auto">
        <a 
          class="nav-link px-3" 
          routerLink="/accueil" 
          routerLinkActive="active text-white fw-bold" 
          [routerLinkActiveOptions]="{ exact: true }">
          Accueil
        </a>
        <a 
          class="nav-link px-3" 
          routerLink="/inscription" 
          routerLinkActive="active text-white fw-bold">
          Nouvel Enrôlement
        </a>
      </div>

      <div class="text-white-50 small font-monospace">
        Angular 22 · Signal-First Architecture
      </div>
    </header>

    <main class="container my-5">
      <!-- Réceptacle dynamique de la vue active -->
      <router-outlet />
    </main>

    <footer class="text-center text-muted small py-4 border-top">
      POO Bachelier Informatique · EAFC — Séance 15 : Signal Forms & Routing Moderne
    </footer>
  `
})
export class AppComponent {}
```

---

### 6.8 Scénario d'Exécution Pas à Pas & Analyse Architecturale

Pour observer l'harmonie des mécanismes étudiés, suivons le cheminement d'un utilisateur de bout en bout :

```
┌────────────────────────────────────────────────────────────────────────┐
│                   SCÉNARIO D'EXÉCUTION DU FORMULAIRE                   │
├────────────────────────────────────────────────────────────────────────┤
│ 1. L'utilisateur clique sur « S'inscrire » dans la Navbar.             │
│    ➔ routerLink intercepte le clic, l'URL passe à /inscription.        │
│    ➔ Angular monte RegisterComponent sans recharger la page.           │
│                                                                        │
│ 2. Le formulaire s'affiche vierge.                                     │
│    ➔ touched() vaut false pour tous les champs.                        │
│    ➔ Zéro message d'erreur rouge affiché (UX soignée).                 │
│                                                                        │
│ 3. L'utilisateur saisit un mot de passe trop court et quitte le champ. │
│    ➔ touched() passe à true, invalid() vaut true.                      │
│    ➔ Le message d'alerte apparaît en direct sous le champ !            │
│                                                                        │
│ 4. L'utilisateur corrige ses erreurs et clique sur « Valider ».        │
│    ➔ submit() vérifie l'intégrité de tous les signaux (100% valide).   │
│    ➔ UserAccount.fromDTO() certifie les invariants POO.                │
│    ➔ UserDirectoryService.enregistrer() met à jour son signal privé.   │
│    ➔ Le signal dérivé totalMembres() s'incrémente en mémoire.          │
│                                                                        │
│ 5. Le routeur redirige vers /membres/USR-XXXX?tab=securite.            │
│    ➔ withComponentInputBinding() injecte immédiatement id() et tab()   │
│      dans MemberDetailComponent.                                       │
│    ➔ La fiche profil s'affiche instantanément, scellant le flux !      │
└────────────────────────────────────────────────────────────────────────┘
```

**Bilan architectural :**
- **Zéro fuite mémoire** : Aucun abonnement manuel RxJS `subscribe()` n'a été créé, aucun `unsubscribe()` n'est nécessaire.
- **Séparation des rôles (SRP)** : Le composant ne sait pas comment les données sont stockées ; le service ne sait pas comment le formulaire est rendu.
- **Invariants préservés** : Impossible de faire exister une entité `UserAccount` invalide dans l'application.

---

## Synthèse : ce qu'il faut retenir absolument

### Tableau récapitulatif des mécanismes fondamentaux

| Mécanisme / Syntaxe | Rôle architectural | Avantage clé en ingénierie logicielle |
| :--- | :--- | :--- |
| **`form(modelSignal, schema)`** | Crée un arbre de champs réactifs (`FieldTree<T>`) greffé sur le modèle. | Source unique de vérité, synchronisation automatique sans copie d'état. |
| **`[formField]="form.champ"`** | Directive liant un contrôle HTML à un nœud de formulaire. | Remplace `formControlName`, typage strict des clés garanti à la compilation. |
| **`required`, `email`, `minLength`** | Validateurs déclaratifs intégrés. | Règles de validation pures, réévaluées automatiquement lors des frappes. |
| **`validate(path, fn)`** | Validateur métier personnalisé synchrone. | Permet la validation unitaire et croisée inter-champs (`motDePasse === confirmation`). |
| **`submit(form, handler)`** | Déclencheur de soumission sécurisé. | Marque tous les champs comme `touched` en cas d'erreur, exécute l'action si 100% valide. |
| **`provideRouter(routes, withComponentInputBinding())`** | Initialise le routeur avec liaison de signaux. | Proscrit les souscriptions à `ActivatedRoute`, transforme l'URL en signaux `input()`. |
| **`input.required<string>()`** | Entrée de composant liée au segment d'URL `:id`. | Réactivité fine instantanée en cas de changement d'URL sans détruire la vue. |
| **`canActivate: [guardFn]`** | Garde fonctionnel basé sur `inject()`. | Protège les accès aux pages sensibles en vérifiant l'état des services singleton. |

---

### La Règle d'Or de la Séance 15

> **« Le formulaire est le sas de sécurité qui filtre et assainit les saisies humaines ; l'entité POO est la forteresse qui garantit les invariants métier ; et le routeur est l'aiguillage fluide qui synchronise les vues sans jamais interrompre la course de la mémoire vive. »**

---

## Clôture de la séance & Pont vers le Bloc D (Séance 16)

Toutes nos félicitations ! En franchissant cette quinzième séance, **vous venez de terminer l'intégralité du Bloc C** de notre cursus.

Vous maîtrisez désormais le socle complet d'une application d'entreprise moderne sous **Angular 22** :
- Les composants et signaux atomiques réactifs fins (Séance 13).
- L'injection de dépendances, les services métiers singleton et la généricité TypeScript (Séance 14).
- La validation déclarative avec les Signal Forms et le routage d'entreprise à liaison de signaux (Séance 15).

Cependant, vous avez sans doute remarqué une limite cruciale dans toutes nos réalisations jusqu'ici : **dès que l'on actualise la page du navigateur (F5), toutes nos données en mémoire s'évaporent !**

### Aperçu de la Séance 16 : Formats de Données & Sérialisation (Ouverture du Bloc D)
Dans la prochaine séance, nous ouvrirons le **Bloc D** consacré à la **Persistance des Données** :
- **Formats de données** : Comparaison rigoureuse entre **JSON** (le standard universel du Web) et **XML** (formats hiérarchiques patrimoniaux).
- **Sérialisation & Désérialisation en TypeScript** : Utilisation maîtrisée de `JSON.stringify()` et `JSON.parse()`, pièges de la perte de méthodes et du prototype de classe.
- **Typage strict des données sérialisées** : Comment garantir qu'une chaîne de caractères désérialisée redevient une véritable instance d'entité métier dotée de ses comportements POO.
