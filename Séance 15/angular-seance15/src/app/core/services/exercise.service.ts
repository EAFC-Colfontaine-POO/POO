import { Injectable, signal, computed, inject } from '@angular/core';
import { Exercise, ValidationCriterion, ConsoleLogEntry, TabId } from '../models/app.models';
import { TypescriptTranspilerService } from './typescript-transpiler.service';
import { stripComments } from './validation-utils';

@Injectable({
  providedIn: 'root'
})
export class ExerciseService {
  private readonly STORAGE_KEY = 'ts_seance15_exercises_v1';
  private readonly transpiler = inject(TypescriptTranspilerService);

  readonly activeExerciseIndex = signal<number>(0);
  readonly filterLab = signal<number | null>(null);

  readonly exercises = signal<Exercise[]>([
    // =========================================================================
    // LABO 1 : [(ngModel)] & Formulaires Simples (3 exercices)
    // =========================================================================
    {
      id: 'ex-1-1',
      labNumber: 1,
      number: '1.1',
      title: 'Liaison bidirectionnelle [(ngModel)]',
      subtitle: "Relier un champ de recherche à une propriété de composant (Banane dans une boîte)",
      sectionId: 'ngmodel-laboratory',
      estimatedTime: '3 min',
      difficulty: 'Débutant',
      statement:
        "Dans le composant `RechercheComponent`, déclarez la propriété `recherche = ''`. Définissez ensuite une méthode `lancerRecherche(): void` qui affiche dans la console `Recherche : ${this.recherche}`. Vérifiez la valeur en simulant la saisie de 'Angular'.",
      hint: "Déclarez `recherche = '';` et dans `lancerRecherche()` utilisez `console.log('Recherche :', this.recherche);`.",
      initialCode: `export class RechercheComponent {\n  // 1. Déclarez la propriété 'recherche' liée au champ [(ngModel)] :\n  \n\n  // 2. Écrivez la méthode lancerRecherche() :\n  \n}\n\n// Test d'exécution :\nconst comp = new RechercheComponent();\ncomp.recherche = 'Angular';\ncomp.lancerRecherche();\n`,
      solutionCode: `export class RechercheComponent {\n  recherche = '';\n\n  lancerRecherche(): void {\n    console.log('Recherche :', this.recherche);\n  }\n}\n\nconst comp = new RechercheComponent();\ncomp.recherche = 'Angular';\ncomp.lancerRecherche();\n`,
      currentCode: `export class RechercheComponent {\n  // 1. Déclarez la propriété 'recherche' liée au champ [(ngModel)] :\n  \n\n  // 2. Écrivez la méthode lancerRecherche() :\n  \n}\n\n// Test d'exécution :\nconst comp = new RechercheComponent();\ncomp.recherche = 'Angular';\ncomp.lancerRecherche();\n`,
      isCompleted: false,
      solutionExplanation: [
        "`[(ngModel)]` assure la synchronisation bidirectionnelle : entrée `[value]` et sortie `(ngModelChange)`.",
        "La propriété `recherche` de la classe reste la source unique de vérité en mémoire.",
        "Parfait pour 1 ou 2 champs isolés comme une barre de recherche rapide."
      ],
      criteria: [
        {
          id: 'c1-recherche-prop',
          label: "Propriété recherche présente",
          description: "La classe doit posséder la propriété recherche de type chaîne.",
          passed: false,
          hint: "recherche = '';"
        },
        {
          id: 'c1-lancer-method',
          label: "Méthode lancerRecherche()",
          description: "La méthode doit être déclarée et afficher la recherche.",
          passed: false,
          hint: "lancerRecherche(): void { console.log('Recherche :', this.recherche); }"
        },
        {
          id: 'c1-log-angular',
          label: "Sortie console 'Angular'",
          description: "La console doit afficher la chaîne 'Angular'.",
          passed: false,
          hint: "Exécutez comp.lancerRecherche() après affectation."
        }
      ]
    },
    {
      id: 'ex-1-2',
      labNumber: 1,
      number: '1.2',
      title: 'Bouton Réinitialiser & Effacement direct',
      subtitle: "Prouver que vider la propriété TypeScript vide le champ HTML instantanément",
      sectionId: 'ngmodel-laboratory',
      estimatedTime: '3 min',
      difficulty: 'Débutant',
      statement:
        "Complétez la méthode `reinitialiser(): void` pour qu'elle remette `this.recherche` à une chaîne vide `''`, puis affiche dans la console `'Champ réinitialisé :'` suivi de la valeur.",
      hint: "Dans `reinitialiser()`, écrivez `this.recherche = '';` et loguez l'état.",
      initialCode: `export class RechercheComponent {\n  recherche = 'Nexus';\n\n  // Implémentez la méthode reinitialiser() :\n  reinitialiser(): void {\n    // À compléter...\n  }\n}\n\n// Test d'exécution :\nconst comp = new RechercheComponent();\nconsole.log('Avant :', comp.recherche);\ncomp.reinitialiser();\nconsole.log('Après :', comp.recherche);\n`,
      solutionCode: `export class RechercheComponent {\n  recherche = 'Nexus';\n\n  reinitialiser(): void {\n    this.recherche = '';\n    console.log('Champ réinitialisé :', this.recherche);\n  }\n}\n\nconst comp = new RechercheComponent();\nconsole.log('Avant :', comp.recherche);\ncomp.reinitialiser();\nconsole.log('Après :', comp.recherche);\n`,
      currentCode: `export class RechercheComponent {\n  recherche = 'Nexus';\n\n  // Implémentez la méthode reinitialiser() :\n  reinitialiser(): void {\n    // À compléter...\n  }\n}\n\n// Test d'exécution :\nconst comp = new RechercheComponent();\nconsole.log('Avant :', comp.recherche);\ncomp.reinitialiser();\nconsole.log('Après :', comp.recherche);\n`,
      isCompleted: false,
      solutionExplanation: [
        "Grâce à `[(ngModel)]`, toute modification de la propriété dans le code se répercute sur l'élément input du DOM.",
        "Un simple `this.recherche = ''` vide instantanément l'affichage sans manipulation du DOM."
      ],
      criteria: [
        {
          id: 'c2-reset-empty',
          label: "Réinitialisation à chaîne vide",
          description: "La méthode doit affecter '' à this.recherche.",
          passed: false,
          hint: "this.recherche = '';"
        },
        {
          id: 'c2-log-after',
          label: "Sortie après réinitialisation vide",
          description: "La console doit confirmer que le champ après réinitialisation est vide.",
          passed: false,
          hint: "comp.reinitialiser(); console.log('Après :', comp.recherche);"
        }
      ]
    },
    {
      id: 'ex-1-3',
      labNumber: 1,
      number: '1.3',
      title: 'Liaison booléenne sur Case à cocher',
      subtitle: "Piloter l'affichage conditionnel d'un panneau avec un toggle [(ngModel)]",
      sectionId: 'ngmodel-laboratory',
      estimatedTime: '3 min',
      difficulty: 'Facile',
      statement:
        "Dans `AideComponent`, déclarez une propriété `aideVisible = false`. Écrivez une méthode `basculerAide(): void` qui inverse la valeur et affiche `'Aide visible :' [true|false]`.",
      hint: "Inversez le booléen avec `this.aideVisible = !this.aideVisible;`.",
      initialCode: `export class AideComponent {\n  // 1. Déclarez aideVisible initialisée à false :\n  \n\n  // 2. Écrivez basculerAide() :\n  \n}\n\n// Test d'exécution :\nconst comp = new AideComponent();\ncomp.basculerAide();\nconsole.log('État final :', comp.aideVisible);\n`,
      solutionCode: `export class AideComponent {\n  aideVisible = false;\n\n  basculerAide(): void {\n    this.aideVisible = !this.aideVisible;\n    console.log('Aide visible :', this.aideVisible);\n  }\n}\n\nconst comp = new AideComponent();\ncomp.basculerAide();\nconsole.log('État final :', comp.aideVisible);\n`,
      currentCode: `export class AideComponent {\n  // 1. Déclarez aideVisible initialisée à false :\n  \n\n  // 2. Écrivez basculerAide() :\n  \n}\n\n// Test d'exécution :\nconst comp = new AideComponent();\ncomp.basculerAide();\nconsole.log('État final :', comp.aideVisible);\n`,
      isCompleted: false,
      solutionExplanation: [
        "`[(ngModel)]` s'adapte automatiquement aux balises `<input type=\"checkbox\">` en se liant à la propriété `checked`.",
        "Le modèle passe instantanément de `false` à `true` et vice-versa."
      ],
      criteria: [
        {
          id: 'c3-bool-prop',
          label: "Propriété aideVisible = false",
          description: "La variable booléenne doit être déclarée à false.",
          passed: false,
          hint: "aideVisible = false;"
        },
        {
          id: 'c3-toggle',
          label: "Méthode basculerAide()",
          description: "La méthode doit inverser l'état booléen.",
          passed: false,
          hint: "this.aideVisible = !this.aideVisible;"
        },
        {
          id: 'c3-final-true',
          label: "État final true vérifié",
          description: "Après appel de basculerAide, l'état doit valoir true.",
          passed: false,
          hint: "Vérifiez comp.basculerAide()."
        }
      ]
    },

    // =========================================================================
    // LABO 2 : Signal Forms & Règles Déclaratives (4 exercices)
    // =========================================================================
    {
      id: 'ex-2-1',
      labNumber: 2,
      number: '2.1',
      title: 'Initialisation de form() sur Signal',
      subtitle: "Greffer un arbre de champs sans duplication d'état",
      sectionId: 'signal-forms-intro',
      estimatedTime: '4 min',
      difficulty: 'Facile',
      statement:
        "Dans `RegisterComponent`, initialisez la propriété `readonly donnees = signal<InscriptionDTO>({ nom: '', email: '' });`. Greffez ensuite la propriété `readonly formulaire = form(this.donnees);`. Affichez dans la console la valeur initiale de `this.donnees().nom`.",
      hint: "Importez `signal` et `form`. Écrivez `form(this.donnees)`.",
      initialCode: `interface InscriptionDTO {\n  nom: string;\n  email: string;\n}\n\nexport class RegisterComponent {\n  // 1. Déclarez le signal source donnees :\n  \n\n  // 2. Greffez le formulaire Signal Forms dessus :\n  \n}\n\n// Test d'exécution :\nconst comp = new RegisterComponent();\nconsole.log('Nom initial :', comp.donnees().nom);\n`,
      solutionCode: `interface InscriptionDTO {\n  nom: string;\n  email: string;\n}\n\nexport class RegisterComponent {\n  readonly donnees = signal<InscriptionDTO>({ nom: '', email: '' });\n  readonly formulaire = form(this.donnees);\n}\n\nconst comp = new RegisterComponent();\nconsole.log('Nom initial :', comp.donnees().nom);\n`,
      currentCode: `interface InscriptionDTO {\n  nom: string;\n  email: string;\n}\n\nexport class RegisterComponent {\n  // 1. Déclarez le signal source donnees :\n  \n\n  // 2. Greffez le formulaire Signal Forms dessus :\n  \n}\n\n// Test d'exécution :\nconst comp = new RegisterComponent();\nconsole.log('Nom initial :', comp.donnees().nom);\n`,
      isCompleted: false,
      solutionExplanation: [
        "Contrairement aux Reactive Forms, `form()` ne crée aucun `FormGroup` parallèle.",
        "Le formulaire pilote directement le signal fourni en argument. Il n'y a qu'un seul état en mémoire."
      ],
      criteria: [
        {
          id: 'c4-signal-donnees',
          label: "Signal donnees déclaré",
          description: "La propriété donnees doit être un signal initialisé avec nom et email vides.",
          passed: false,
          hint: "readonly donnees = signal({ nom: '', email: '' });"
        },
        {
          id: 'c4-form-call',
          label: "Appel à form(this.donnees)",
          description: "La propriété formulaire doit être initialisée avec form(this.donnees).",
          passed: false,
          hint: "readonly formulaire = form(this.donnees);"
        },
        {
          id: 'c4-log-nom',
          label: "Nom initial vide logué",
          description: "La console doit afficher la chaîne du nom initial.",
          passed: false,
          hint: "console.log('Nom initial :', comp.donnees().nom);"
        }
      ]
    },
    {
      id: 'ex-2-2',
      labNumber: 2,
      number: '2.2',
      title: 'Validateurs déclaratifs required & email',
      subtitle: "Attacher des règles intégrées et messages d'erreur personnalisés",
      sectionId: 'signal-forms-intro',
      estimatedTime: '4 min',
      difficulty: 'Facile',
      statement:
        "Dans la fonction de configuration de `form(this.donnees, (f) => { ... })`, ajoutez la règle `required(f.nom, { message: 'Nom requis.' });` et `email(f.email, { message: 'Format invalide.' });`.",
      hint: "Utilisez le paramètre `f` qui représente l'arbre des champs : `required(f.nom, ...)` et `email(f.email, ...)`.",
      initialCode: `interface InscriptionDTO {\n  nom: string;\n  email: string;\n}\n\nexport class RegisterComponent {\n  readonly donnees = signal<InscriptionDTO>({ nom: '', email: '' });\n\n  readonly formulaire = form(this.donnees, (f) => {\n    // 1. Ajoutez required sur f.nom avec le message 'Nom requis.' :\n    \n\n    // 2. Ajoutez email sur f.email avec le message 'Format invalide.' :\n    \n  });\n}\n\n// Test d'exécution :\nconst comp = new RegisterComponent();\nconsole.log('Valide au départ ?', comp.formulaire().valid());\n`,
      solutionCode: `interface InscriptionDTO {\n  nom: string;\n  email: string;\n}\n\nexport class RegisterComponent {\n  readonly donnees = signal<InscriptionDTO>({ nom: '', email: '' });\n\n  readonly formulaire = form(this.donnees, (f) => {\n    required(f.nom, { message: 'Nom requis.' });\n    email(f.email, { message: 'Format invalide.' });\n  });\n}\n\nconst comp = new RegisterComponent();\nconsole.log('Valide au départ ?', comp.formulaire().valid());\n`,
      currentCode: `interface InscriptionDTO {\n  nom: string;\n  email: string;\n}\n\nexport class RegisterComponent {\n  readonly donnees = signal<InscriptionDTO>({ nom: '', email: '' });\n\n  readonly formulaire = form(this.donnees, (f) => {\n    // 1. Ajoutez required sur f.nom avec le message 'Nom requis.' :\n    \n\n    // 2. Ajoutez email sur f.email avec le message 'Format invalide.' :\n    \n  });\n}\n\n// Test d'exécution :\nconst comp = new RegisterComponent();\nconsole.log('Valide au départ ?', comp.formulaire().valid());\n`,
      isCompleted: false,
      solutionExplanation: [
        "Chaque validateur déclaratif prend le champ cible `f.prop` en premier paramètre.",
        "L'option `{ message: '...' }` permet de personnaliser le texte renvoyé par `champ.errors()`."
      ],
      criteria: [
        {
          id: 'c5-required-nom',
          label: "Règle required sur f.nom",
          description: "La règle required doit être attachée à f.nom.",
          passed: false,
          hint: "required(f.nom, { message: 'Nom requis.' });"
        },
        {
          id: 'c5-email-rule',
          label: "Règle email sur f.email",
          description: "La règle email doit être attachée à f.email.",
          passed: false,
          hint: "email(f.email, { message: 'Format invalide.' });"
        },
        {
          id: 'c5-invalid-initial',
          label: "Formulaire initialement invalide (false)",
          description: "Le formulaire vierge doit être invalid() = true / valid() = false.",
          passed: false,
          hint: "comp.formulaire().valid() doit valoir false."
        }
      ]
    },
    {
      id: 'ex-2-3',
      labNumber: 2,
      number: '2.3',
      title: 'Contrainte de longueur minLength()',
      subtitle: "Exiger un nombre minimum de caractères sur un pseudonyme",
      sectionId: 'validators-toolbox',
      estimatedTime: '4 min',
      difficulty: 'Facile',
      statement:
        "Configurez le formulaire pour que le champ `f.pseudo` exige au moins 4 caractères via `minLength(f.pseudo, 4, { message: '4 caractères minimum.' });`.",
      hint: "Syntaxe : `minLength(f.pseudo, 4, { message: '4 caractères minimum.' });`.",
      initialCode: `export class ProfilComponent {\n  readonly data = signal({ pseudo: 'Ada' });\n\n  readonly form = form(this.data, (f) => {\n    // Appliquez minLength de 4 caractères sur f.pseudo :\n    \n  });\n}\n\n// Test d'exécution :\nconst comp = new ProfilComponent();\nconsole.log('Est valide ?', comp.form.pseudo().valid());\n`,
      solutionCode: `export class ProfilComponent {\n  readonly data = signal({ pseudo: 'Ada' });\n\n  readonly form = form(this.data, (f) => {\n    minLength(f.pseudo, 4, { message: '4 caractères minimum.' });\n  });\n}\n\nconst comp = new ProfilComponent();\nconsole.log('Est valide ?', comp.form.pseudo().valid());\n`,
      currentCode: `export class ProfilComponent {\n  readonly data = signal({ pseudo: 'Ada' });\n\n  readonly form = form(this.data, (f) => {\n    // Appliquez minLength de 4 caractères sur f.pseudo :\n    \n  });\n}\n\n// Test d'exécution :\nconst comp = new ProfilComponent();\nconsole.log('Est valide ?', comp.form.pseudo().valid());\n`,
      isCompleted: false,
      solutionExplanation: [
        "`minLength(champ, taille, options)` vérifie la longueur de chaîne à chaque frappe.",
        "Ici, 'Ada' compte 3 caractères (< 4), donc `pseudo().valid()` vaut false."
      ],
      criteria: [
        {
          id: 'c6-minlength',
          label: "Appel minLength(f.pseudo, 4)",
          description: "La règle minLength doit être déclarée avec le seuil 4.",
          passed: false,
          hint: "minLength(f.pseudo, 4, ...)"
        },
        {
          id: 'c6-invalid-state',
          label: "Champ pseudo invalide pour 3 lettres",
          description: "La console doit confirmer que 'Ada' est invalide (false).",
          passed: false,
          hint: "comp.form.pseudo().valid() vaut false."
        }
      ]
    },
    {
      id: 'ex-2-4',
      labNumber: 2,
      number: '2.4',
      title: 'Expression régulière avec pattern()',
      subtitle: "Vérifier la conformité d'un code postal belge à 4 chiffres",
      sectionId: 'validators-toolbox',
      estimatedTime: '4 min',
      difficulty: 'Intermédiaire',
      statement:
        "Ajoutez la règle `pattern` sur `f.codePostal` avec la regex `/^[1-9][0-9]{3}$/` et le message `'4 chiffres attendus (ex: 1000).'`. Testez avec la valeur `'1000'`.",
      hint: "Syntaxe : `pattern(f.codePostal, /^[1-9][0-9]{3}$/, { message: '...' });`.",
      initialCode: `export class AdresseComponent {\n  readonly data = signal({ codePostal: '1000' });\n\n  readonly form = form(this.data, (f) => {\n    // Déclarez la règle pattern sur f.codePostal :\n    \n  });\n}\n\n// Test d'exécution :\nconst comp = new AdresseComponent();\nconsole.log('Code postal 1000 valide ?', comp.form.codePostal().valid());\n`,
      solutionCode: `export class AdresseComponent {\n  readonly data = signal({ codePostal: '1000' });\n\n  readonly form = form(this.data, (f) => {\n    pattern(f.codePostal, /^[1-9][0-9]{3}$/, { message: '4 chiffres attendus (ex: 1000).' });\n  });\n}\n\nconst comp = new AdresseComponent();\nconsole.log('Code postal 1000 valide ?', comp.form.codePostal().valid());\n`,
      currentCode: `export class AdresseComponent {\n  readonly data = signal({ codePostal: '1000' });\n\n  readonly form = form(this.data, (f) => {\n    // Déclarez la règle pattern sur f.codePostal :\n    \n  });\n}\n\n// Test d'exécution :\nconst comp = new AdresseComponent();\nconsole.log('Code postal 1000 valide ?', comp.form.codePostal().valid());\n`,
      isCompleted: false,
      solutionExplanation: [
        "L'expression régulière `/^[1-9][0-9]{3}$/` garantit 4 chiffres ne commençant pas par 0.",
        "`pattern()` teste la chaîne dès que l'utilisateur modifie le champ."
      ],
      criteria: [
        {
          id: 'c7-pattern-rule',
          label: "Validateur pattern(/^[1-9][0-9]{3}$/)",
          description: "La règle pattern doit être configurée sur f.codePostal.",
          passed: false,
          hint: "pattern(f.codePostal, /^[1-9][0-9]{3}$/, ...)"
        },
        {
          id: 'c7-valid-1000',
          label: "1000 est valide (true)",
          description: "La console doit afficher que 1000 est valide.",
          passed: false,
          hint: "comp.form.codePostal().valid() vaut true."
        }
      ]
    },

    // =========================================================================
    // LABO 3 : Règle d'or UX & Validateur Personnalisé (4 exercices)
    // =========================================================================
    {
      id: 'ex-3-1',
      labNumber: 3,
      number: '3.1',
      title: "La Règle d'Or UX : touched() && invalid()",
      subtitle: "Ne jamais afficher d'alerte rouge avant que l'utilisateur n'ait quitté le champ",
      sectionId: 'field-lifecycle-ux',
      estimatedTime: '4 min',
      difficulty: 'Facile',
      statement:
        "Écrivez une fonction d'aide `doitAfficherErreur(champ: any): boolean` qui retourne `champ.touched() && champ.invalid()`. Vérifiez qu'un champ invalide mais non touché retourne `false`.",
      hint: "Retournez simplement `champ.touched() && champ.invalid();`.",
      initialCode: `// 1. Écrivez la fonction doitAfficherErreur :\nexport function doitAfficherErreur(champ: any): boolean {\n  // À compléter...\n  return false;\n}\n\n// Simulation d'un champ non touché mais invalide :\nconst mockChampVierge = {\n  touched: () => false,\n  invalid: () => true\n};\n\nconsole.log('Affiche erreur sur champ vierge ?', doitAfficherErreur(mockChampVierge));\n`,
      solutionCode: `export function doitAfficherErreur(champ: any): boolean {\n  return champ.touched() && champ.invalid();\n}\n\nconst mockChampVierge = {\n  touched: () => false,\n  invalid: () => true\n};\n\nconsole.log('Affiche erreur sur champ vierge ?', doitAfficherErreur(mockChampVierge));\n`,
      currentCode: `// 1. Écrivez la fonction doitAfficherErreur :\nexport function doitAfficherErreur(champ: any): boolean {\n  // À compléter...\n  return false;\n}\n\n// Simulation d'un champ non touché mais invalide :\nconst mockChampVierge = {\n  touched: () => false,\n  invalid: () => true\n};\n\nconsole.log('Affiche erreur sur champ vierge ?', doitAfficherErreur(mockChampVierge));\n`,
      isCompleted: false,
      solutionExplanation: [
        "C'est la règle d'or de l'expérience utilisateur : si on teste seulement `invalid()`, le formulaire neuf s'affiche tout rouge !",
        "En attendant `touched()`, on respecte l'utilisateur en ne le sanctionnant qu'après sa visite."
      ],
      criteria: [
        {
          id: 'c8-touched-and-invalid',
          label: "Condition touched() && invalid()",
          description: "La fonction doit combiner touched() et invalid().",
          passed: false,
          hint: "return champ.touched() && champ.invalid();"
        },
        {
          id: 'c8-false-on-untouched',
          label: "Résultat false sur champ non touché",
          description: "La console doit afficher false sur le champ vierge.",
          passed: false,
          hint: "doitAfficherErreur(mockChampVierge) doit retourner false."
        }
      ]
    },
    {
      id: 'ex-3-2',
      labNumber: 3,
      number: '3.2',
      title: "Extraction des messages d'erreurs",
      subtitle: "Parcourir champ.errors() pour récupérer tous les motifs de refus",
      sectionId: 'field-lifecycle-ux',
      estimatedTime: '4 min',
      difficulty: 'Facile',
      statement:
        "Écrivez une fonction `extraireMessages(champ: any): string[]` qui extrait les textes de `champ.errors()` en retournant un tableau de chaînes `err.message`.",
      hint: "Utilisez `champ.errors().map(err => err.message)`.",
      initialCode: `export function extraireMessages(champ: any): string[] {\n  // Extrayez la propriété .message de chaque erreur dans champ.errors() :\n  return [];\n}\n\n// Simulation d'un champ en double erreur :\nconst mockChamp = {\n  errors: () => [\n    { kind: 'required', message: 'Le nom est obligatoire.' },\n    { kind: 'minLength', message: '3 caractères minimum.' }\n  ]\n};\n\nconst messages = extraireMessages(mockChamp);\nconsole.log('Messages trouvés :', messages.length);\nconsole.log('Premier message :', messages[0]);\n`,
      solutionCode: `export function extraireMessages(champ: any): string[] {\n  return champ.errors().map((err: any) => err.message);\n}\n\nconst mockChamp = {\n  errors: () => [\n    { kind: 'required', message: 'Le nom est obligatoire.' },\n    { kind: 'minLength', message: '3 caractères minimum.' }\n  ]\n};\n\nconst messages = extraireMessages(mockChamp);\nconsole.log('Messages trouvés :', messages.length);\nconsole.log('Premier message :', messages[0]);\n`,
      currentCode: `export function extraireMessages(champ: any): string[] {\n  // Extrayez la propriété .message de chaque erreur dans champ.errors() :\n  return [];\n}\n\n// Simulation d'un champ en double erreur :\nconst mockChamp = {\n  errors: () => [\n    { kind: 'required', message: 'Le nom est obligatoire.' },\n    { kind: 'minLength', message: '3 caractères minimum.' }\n  ]\n};\n\nconst messages = extraireMessages(mockChamp);\nconsole.log('Messages trouvés :', messages.length);\nconsole.log('Premier message :', messages[0]);\n`,
      isCompleted: false,
      solutionExplanation: [
        "`champ.errors()` renvoie un tableau d'objets `{ kind, message }`.",
        "Dans le template, la boucle `@for (err of champ.errors(); track err.kind)` permet d'afficher chaque message à la volée."
      ],
      criteria: [
        {
          id: 'c9-map-messages',
          label: "Mapping des erreurs vers .message",
          description: "La fonction doit renvoyer la liste des chaînes message.",
          passed: false,
          hint: "champ.errors().map((err) => err.message)"
        },
        {
          id: 'c9-two-messages',
          label: "2 messages extraits",
          description: "La console doit indiquer 2 messages trouvés.",
          passed: false,
          hint: "messages.length doit valoir 2."
        }
      ]
    },
    {
      id: 'ex-3-3',
      labNumber: 3,
      number: '3.3',
      title: "Validateur métier personnalisé validate()",
      subtitle: "Exiger un préfixe commercial obligatoire ('PROMO-')",
      sectionId: 'validators-toolbox',
      estimatedTime: '5 min',
      difficulty: 'Intermédiaire',
      statement:
        "Configurez un validateur personnalisé avec `validate(f.codePromo, ({ value }) => { ... })` : si la valeur existe et ne commence pas par `'PROMO-'`, retournez `{ kind: 'codeInvalide', message: 'Le code doit commencer par PROMO-.' }`. Sinon, retournez `undefined`.",
      hint: "Contrat : retournez `{ kind: 'codeInvalide', message: '...' }` si invalide, `undefined` si valide.",
      initialCode: `export class PanierComponent {\n  readonly data = signal({ codePromo: 'REDUCTION' });\n\n  readonly form = form(this.data, (f) => {\n    // Ajoutez le validateur personnalisé sur f.codePromo :\n    validate(f.codePromo, ({ value }) => {\n      const val = value();\n      // Complétez la vérification du préfixe 'PROMO-' :\n      \n      return undefined;\n    });\n  });\n}\n\n// Test d'exécution :\nconst comp = new PanierComponent();\nconsole.log('REDUCTION valide ?', comp.form.codePromo().valid());\n`,
      solutionCode: `export class PanierComponent {\n  readonly data = signal({ codePromo: 'REDUCTION' });\n\n  readonly form = form(this.data, (f) => {\n    validate(f.codePromo, ({ value }) => {\n      const val = value();\n      if (val && !val.startsWith('PROMO-')) {\n        return {\n          kind: 'codeInvalide',\n          message: 'Le code doit commencer par PROMO-.'\n        };\n      }\n      return undefined;\n    });\n  });\n}\n\nconst comp = new PanierComponent();\nconsole.log('REDUCTION valide ?', comp.form.codePromo().valid());\n`,
      currentCode: `export class PanierComponent {\n  readonly data = signal({ codePromo: 'REDUCTION' });\n\n  readonly form = form(this.data, (f) => {\n    // Ajoutez le validateur personnalisé sur f.codePromo :\n    validate(f.codePromo, ({ value }) => {\n      const val = value();\n      // Complétez la vérification du préfixe 'PROMO-' :\n      \n      return undefined;\n    });\n  });\n}\n\n// Test d'exécution :\nconst comp = new PanierComponent();\nconsole.log('REDUCTION valide ?', comp.form.codePromo().valid());\n`,
      isCompleted: false,
      solutionExplanation: [
        "`validate()` prend une fonction pure recevant `{ value }`.",
        "Le contrat est limpide : `undefined` = conforme, un objet `{ kind, message }` = erreur signalée."
      ],
      criteria: [
        {
          id: 'c10-validate-call',
          label: "Appel à validate(f.codePromo, ...)",
          description: "La fonction validate doit être greffée sur le champ.",
          passed: false,
          hint: "validate(f.codePromo, ({ value }) => { ... })"
        },
        {
          id: 'c10-starts-with',
          label: "Vérification startsWith('PROMO-')",
          description: "La fonction doit tester le préfixe.",
          passed: false,
          hint: "val && !val.startsWith('PROMO-')"
        },
        {
          id: 'c10-invalid-reduction',
          label: "REDUCTION rejeté (false)",
          description: "La console doit confirmer que 'REDUCTION' est invalide.",
          passed: false,
          hint: "comp.form.codePromo().valid() doit valoir false."
        }
      ]
    },
    {
      id: 'ex-3-4',
      labNumber: 3,
      number: '3.4',
      title: "Validateur de Mot de Passe Robuste",
      subtitle: "Imposer une majuscule et un chiffre par expression rationnelle",
      sectionId: 'validators-toolbox',
      estimatedTime: '5 min',
      difficulty: 'Intermédiaire',
      statement:
        "Écrivez un validateur `validate(f.motDePasse, ...)` : si la chaîne a une longueur >= 8, vérifiez qu'elle contient au moins un chiffre (`/[0-9]/.test(v)`). Si ce n'est pas le cas, retournez `{ kind: 'tropSimple', message: 'Ajoutez au moins 1 chiffre.' }`.",
      hint: "Si `!/[0-9]/.test(v)` retournez `{ kind: 'tropSimple', message: 'Ajoutez au moins 1 chiffre.' }`.",
      initialCode: `export class SecuriteComponent {\n  readonly data = signal({ motDePasse: 'SecretSansChiffre' });\n\n  readonly form = form(this.data, (f) => {\n    validate(f.motDePasse, ({ value }) => {\n      const v = value();\n      if (!v || v.length < 8) return undefined;\n      // Vérifiez la présence d'au moins 1 chiffre :\n      \n      return undefined;\n    });\n  });\n}\n\n// Test d'exécution :\nconst comp = new SecuriteComponent();\nconsole.log('SecretSansChiffre valide ?', comp.form.motDePasse().valid());\n`,
      solutionCode: `export class SecuriteComponent {\n  readonly data = signal({ motDePasse: 'SecretSansChiffre' });\n\n  readonly form = form(this.data, (f) => {\n    validate(f.motDePasse, ({ value }) => {\n      const v = value();\n      if (!v || v.length < 8) return undefined;\n      if (!/[0-9]/.test(v)) {\n        return {\n          kind: 'tropSimple',\n          message: 'Ajoutez au moins 1 chiffre.'\n        };\n      }\n      return undefined;\n    });\n  });\n}\n\nconst comp = new SecuriteComponent();\nconsole.log('SecretSansChiffre valide ?', comp.form.motDePasse().valid());\n`,
      currentCode: `export class SecuriteComponent {\n  readonly data = signal({ motDePasse: 'SecretSansChiffre' });\n\n  readonly form = form(this.data, (f) => {\n    validate(f.motDePasse, ({ value }) => {\n      const v = value();\n      if (!v || v.length < 8) return undefined;\n      // Vérifiez la présence d'au moins 1 chiffre :\n      \n      return undefined;\n    });\n  });\n}\n\n// Test d'exécution :\nconst comp = new SecuriteComponent();\nconsole.log('SecretSansChiffre valide ?', comp.form.motDePasse().valid());\n`,
      isCompleted: false,
      solutionExplanation: [
        "On sépare la validation de longueur (laissée à `minLength`) de la règle de complexité métier.",
        "Le test regex `/[0-9]/.test(v)` détecte l'absence de chiffre et renvoie l'erreur personnalisée."
      ],
      criteria: [
        {
          id: 'c11-digit-regex',
          label: "Test d'au moins 1 chiffre /[0-9]/",
          description: "La règle doit vérifier la présence d'un chiffre.",
          passed: false,
          hint: "if (!/[0-9]/.test(v)) { return { kind: 'tropSimple', message: '...' }; }"
        },
        {
          id: 'c11-no-digit-rejected',
          label: "Rejet de 'SecretSansChiffre' (false)",
          description: "La console doit afficher que le mot de passe sans chiffre est invalide.",
          passed: false,
          hint: "comp.form.motDePasse().valid() doit valoir false."
        }
      ]
    },

    // =========================================================================
    // LABO 4 : Soumission Sécurisée & Entité POO (3 exercices)
    // =========================================================================
    {
      id: 'ex-4-1',
      labNumber: 4,
      number: '4.1',
      title: "La fonction submit() asynchrone",
      subtitle: "Garantir qu'aucune action métier ne se déclenche si le formulaire est invalide",
      sectionId: 'secure-submit-flow',
      estimatedTime: '4 min',
      difficulty: 'Facile',
      statement:
        "Dans la méthode `soumettre()`, appelez `const valide = await submit(this.formulaire, async () => { console.log('Envoi sécurisé !'); });`. Affichez ensuite `console.log('Succès soumission :', valide);`.",
      hint: "Utilisez `await submit(this.formulaire, async () => { ... });`.",
      initialCode: `export class FormComponent {\n  readonly data = signal({ nom: 'Ada' });\n  readonly formulaire = form(this.data);\n\n  async soumettre(): Promise<void> {\n    // Appelez submit(this.formulaire, callback) :\n    \n  }\n}\n\n// Test d'exécution :\nconst comp = new FormComponent();\ncomp.soumettre();\n`,
      solutionCode: `export class FormComponent {\n  readonly data = signal({ nom: 'Ada' });\n  readonly formulaire = form(this.data);\n\n  async soumettre(): Promise<void> {\n    const valide = await submit(this.formulaire, async () => {\n      console.log('Envoi sécurisé !');\n    });\n    console.log('Succès soumission :', valide);\n  }\n}\n\nconst comp = new FormComponent();\ncomp.soumettre();\n`,
      currentCode: `export class FormComponent {\n  readonly data = signal({ nom: 'Ada' });\n  readonly formulaire = form(this.data);\n\n  async soumettre(): Promise<void> {\n    // Appelez submit(this.formulaire, callback) :\n    \n  }\n}\n\n// Test d'exécution :\nconst comp = new FormComponent();\ncomp.soumettre();\n`,
      isCompleted: false,
      solutionExplanation: [
        "`submit()` est la porte de sortie sécurisée : elle inspecte tout l'arbre de formulaires.",
        "Si au moins un champ est invalide, elle marque tout en `touched = true` et n'exécute JAMAIS le callback."
      ],
      criteria: [
        {
          id: 'c12-submit-call',
          label: "Appel de submit(this.formulaire, ...)",
          description: "La méthode submit doit être invoquée avec await.",
          passed: false,
          hint: "await submit(this.formulaire, async () => { ... })"
        },
        {
          id: 'c12-log-secured',
          label: "Sortie console 'Envoi sécurisé !'",
          description: "La console doit enregistrer l'exécution du callback sécurisé.",
          passed: false,
          hint: "console.log('Envoi sécurisé !');"
        }
      ]
    },
    {
      id: 'ex-4-2',
      labNumber: 4,
      number: '4.2',
      title: "Du DTO à l'Entité POO dans submit()",
      subtitle: "Le formulaire comme sas de décontamination avant l'instanciation",
      sectionId: 'decontamination-airlock',
      estimatedTime: '5 min',
      difficulty: 'Intermédiaire',
      statement:
        "Complétez le callback de `submit()` pour transformer le DTO `this.donnees()` en entité `UserAccount.fromDTO(this.donnees())`, enregistrez-la dans `this.annuaire.enregistrer(compte)`, et affichez `console.log('Compte créé :', compte.id);`.",
      hint: "Dans le callback : `const compte = UserAccount.fromDTO(this.donnees()); this.annuaire.enregistrer(compte);`.",
      initialCode: `class UserAccount {\n  constructor(public readonly id: string, public readonly nom: string) {}\n  static fromDTO(dto: { nom: string }): UserAccount {\n    return new UserAccount('USR-99', dto.nom);\n  }\n}\n\nclass DirectoryService {\n  comptes: UserAccount[] = [];\n  enregistrer(c: UserAccount) { this.comptes.push(c); }\n}\n\nexport class InscriptionComponent {\n  readonly annuaire = new DirectoryService();\n  readonly donnees = signal({ nom: 'Grace Hopper' });\n  readonly form = form(this.donnees);\n\n  async valider(): Promise<void> {\n    await submit(this.form, async () => {\n      // 1. Créez l'entité via UserAccount.fromDTO :\n      \n      // 2. Enregistrez dans l'annuaire :\n      \n      // 3. Loguez 'Compte créé :' suivi de l'id :\n      \n    });\n  }\n}\n\n// Test d'exécution :\nconst comp = new InscriptionComponent();\ncomp.valider();\n`,
      solutionCode: `class UserAccount {\n  constructor(public readonly id: string, public readonly nom: string) {}\n  static fromDTO(dto: { nom: string }): UserAccount {\n    return new UserAccount('USR-99', dto.nom);\n  }\n}\n\nclass DirectoryService {\n  comptes: UserAccount[] = [];\n  enregistrer(c: UserAccount) { this.comptes.push(c); }\n}\n\nexport class InscriptionComponent {\n  readonly annuaire = new DirectoryService();\n  readonly donnees = signal({ nom: 'Grace Hopper' });\n  readonly form = form(this.donnees);\n\n  async valider(): Promise<void> {\n    await submit(this.form, async () => {\n      const compte = UserAccount.fromDTO(this.donnees());\n      this.annuaire.enregistrer(compte);\n      console.log('Compte créé :', compte.id);\n    });\n  }\n}\n\nconst comp = new InscriptionComponent();\ncomp.valider();\n`,
      currentCode: `class UserAccount {\n  constructor(public readonly id: string, public readonly nom: string) {}\n  static fromDTO(dto: { nom: string }): UserAccount {\n    return new UserAccount('USR-99', dto.nom);\n  }\n}\n\nclass DirectoryService {\n  comptes: UserAccount[] = [];\n  enregistrer(c: UserAccount) { this.comptes.push(c); }\n}\n\nexport class InscriptionComponent {\n  readonly annuaire = new DirectoryService();\n  readonly donnees = signal({ nom: 'Grace Hopper' });\n  readonly form = form(this.donnees);\n\n  async valider(): Promise<void> {\n    await submit(this.form, async () => {\n      // 1. Créez l'entité via UserAccount.fromDTO :\n      \n      // 2. Enregistrez dans l'annuaire :\n      \n      // 3. Loguez 'Compte créé :' suivi de l'id :\n      \n    });\n  }\n}\n\n// Test d'exécution :\nconst comp = new InscriptionComponent();\ncomp.valider();\n`,
      isCompleted: false,
      solutionExplanation: [
        "C'est la collaboration reine du Bloc C : DTO -> Signal Forms -> Entité POO (fromDTO) -> Service singleton.",
        "L'objet métier n'est jamais exposé aux données corrompues de l'extérieur."
      ],
      criteria: [
        {
          id: 'c13-fromdto-call',
          label: "Appel de UserAccount.fromDTO()",
          description: "La création de l'entité doit impérativement passer par fromDTO.",
          passed: false,
          hint: "const compte = UserAccount.fromDTO(this.donnees());"
        },
        {
          id: 'c13-directory-save',
          label: "Enregistrement dans l'annuaire",
          description: "this.annuaire.enregistrer(compte) doit être appelé.",
          passed: false,
          hint: "this.annuaire.enregistrer(compte);"
        },
        {
          id: 'c13-log-account',
          label: "Id du compte logué ('USR-99')",
          description: "La console doit afficher l'identifiant du compte créé.",
          passed: false,
          hint: "console.log('Compte créé :', compte.id);"
        }
      ]
    },
    {
      id: 'ex-4-3',
      labNumber: 4,
      number: '4.3',
      title: "Anti Double-Clic avec submitting()",
      subtitle: "Désactiver le bouton de soumission pendant l'enregistrement",
      sectionId: 'secure-submit-flow',
      estimatedTime: '4 min',
      difficulty: 'Facile',
      statement:
        "Écrivez une méthode `boutonDesactive(): boolean` qui retourne la valeur du signal `this.formulaire().submitting()`. Testez l'état avant et après soumission.",
      hint: "Retournez `this.formulaire().submitting()();` (ou `this.formulaire().submitting()` selon l'accès signal).",
      initialCode: `export class FormSubmitComponent {\n  readonly data = signal({ titre: 'Cours' });\n  readonly formulaire = form(this.data);\n\n  boutonDesactive(): boolean {\n    // À compléter : retournez l'état submitting...\n    \n  }\n}\n\n// Test d'exécution :\nconst comp = new FormSubmitComponent();\nconsole.log('Bouton désactivé au repos ?', comp.boutonDesactive());\n`,
      solutionCode: `export class FormSubmitComponent {\n  readonly data = signal({ titre: 'Cours' });\n  readonly formulaire = form(this.data);\n\n  boutonDesactive(): boolean {\n    const sub = this.formulaire().submitting;\n    return typeof sub === 'function' ? sub() : Boolean(sub);\n  }\n}\n\nconst comp = new FormSubmitComponent();\nconsole.log('Bouton désactivé au repos ?', comp.boutonDesactive());\n`,
      currentCode: `export class FormSubmitComponent {\n  readonly data = signal({ titre: 'Cours' });\n  readonly formulaire = form(this.data);\n\n  boutonDesactive(): boolean {\n    // À compléter : retournez l'état submitting...\n    \n  }\n}\n\n// Test d'exécution :\nconst comp = new FormSubmitComponent();\nconsole.log('Bouton désactivé au repos ?', comp.boutonDesactive());\n`,
      isCompleted: false,
      solutionExplanation: [
        "Dans le template, la liaison `[disabled]=\"formulaire().submitting()\"` protège l'application.",
        "Impossible d'envoyer deux requêtes réseau en cliquant frénétiquement sur le bouton."
      ],
      criteria: [
        {
          id: 'c14-submitting-check',
          label: "Lecture de submitting",
          description: "La méthode doit lire l'état submitting.",
          passed: false,
          hint: "return Boolean(this.formulaire().submitting);"
        },
        {
          id: 'c14-false-idle',
          label: "Valeur false au repos",
          description: "La console doit afficher false lorsque le formulaire est au repos.",
          passed: false,
          hint: "comp.boutonDesactive() doit valoir false."
        }
      ]
    },

    // =========================================================================
    // LABO 5 : Routage & Paramètre d'URL en input() (3 exercices)
    // =========================================================================
    {
      id: 'ex-5-1',
      labNumber: 5,
      number: '5.1',
      title: "Déclaration de la Table des Routes",
      subtitle: "Configurer la redirection racine, la route paramétrée et le wildcard",
      sectionId: 'spa-routing-guards',
      estimatedTime: '4 min',
      difficulty: 'Facile',
      statement:
        "Déclarez la constante `routes` contenant les 3 routes : 1) redirection de `''` vers `'accueil'` avec `pathMatch: 'full'`, 2) route `'membres/:id'`, 3) route wildcard `'**'` redirigeant vers `'accueil'`. Affichez le nombre de routes déclarées.",
      hint: "Un tableau d'objets `{ path, redirectTo, pathMatch }`.",
      initialCode: `// Déclarez la table des routes Angular :\nexport const routes = [\n  // 1. Redirection de '' vers 'accueil' (pathMatch full) :\n  \n  // 2. Route paramétrée 'membres/:id' :\n  \n  // 3. Route wildcard '**' vers 'accueil' :\n  \n];\n\nconsole.log('Nombre de routes configurées :', routes.length);\nconsole.log('Première route cible :', routes[0]?.redirectTo);\n`,
      solutionCode: `export const routes = [\n  { path: '', pathMatch: 'full', redirectTo: 'accueil' },\n  { path: 'membres/:id' },\n  { path: '**', redirectTo: 'accueil' }\n];\n\nconsole.log('Nombre de routes configurées :', routes.length);\nconsole.log('Première route cible :', routes[0]?.redirectTo);\n`,
      currentCode: `// Déclarez la table des routes Angular :\nexport const routes = [\n  // 1. Redirection de '' vers 'accueil' (pathMatch full) :\n  \n  // 2. Route paramétrée 'membres/:id' :\n  \n  // 3. Route wildcard '**' vers 'accueil' :\n  \n];\n\nconsole.log('Nombre de routes configurées :', routes.length);\nconsole.log('Première route cible :', routes[0]?.redirectTo);\n`,
      isCompleted: false,
      solutionExplanation: [
        "`{ path: '', pathMatch: 'full', redirectTo: 'accueil' }` gère l'arrivée sur la racine.",
        "`:id` capture dynamiquement les segments de chemin (ex: `/membres/USR-123`).",
        "`**` attrape toutes les URLs inconnues pour éviter une page 404 blanche."
      ],
      criteria: [
        {
          id: 'c15-root-redirect',
          label: "Redirection racine vers accueil",
          description: "La route vide doit rediriger vers accueil avec pathMatch: 'full'.",
          passed: false,
          hint: "{ path: '', pathMatch: 'full', redirectTo: 'accueil' }"
        },
        {
          id: 'c15-param-route',
          label: "Route membres/:id présente",
          description: "La table doit comporter le segment variable :id.",
          passed: false,
          hint: "{ path: 'membres/:id' }"
        },
        {
          id: 'c15-wildcard',
          label: "Wildcard '**' configuré",
          description: "La route catch-all doit être présente.",
          passed: false,
          hint: "{ path: '**', redirectTo: 'accueil' }"
        }
      ]
    },
    {
      id: 'ex-5-2',
      labNumber: 5,
      number: '5.2',
      title: "Activation du flag withComponentInputBinding()",
      subtitle: "Fournir le routeur moderne dans la configuration applicative (app.config.ts)",
      sectionId: 'spa-routing-guards',
      estimatedTime: '4 min',
      difficulty: 'Facile',
      statement:
        "Écrivez une fonction `configurerRouter(mesRoutes: any[])` qui renvoie `provideRouter(mesRoutes, withComponentInputBinding())`. Affichez le résultat de la configuration.",
      hint: "Appelez `provideRouter(mesRoutes, withComponentInputBinding())`.",
      initialCode: `// Configurez le routeur avec la liaison automatique d'inputs :\nexport function configurerRouter(mesRoutes: any[]) {\n  // Utilisez provideRouter et withComponentInputBinding() :\n  \n}\n\n// Test d'exécution :\nconst res = configurerRouter([{ path: 'accueil' }]);\nconsole.log('Binding actif ?', Boolean(res.features[0]?.withComponentInputBinding));\n`,
      solutionCode: `export function configurerRouter(mesRoutes: any[]) {\n  return provideRouter(mesRoutes, withComponentInputBinding());\n}\n\nconst res = configurerRouter([{ path: 'accueil' }]);\nconsole.log('Binding actif ?', Boolean(res.features[0]?.withComponentInputBinding));\n`,
      currentCode: `// Configurez le routeur avec la liaison automatique d'inputs :\nexport function configurerRouter(mesRoutes: any[]) {\n  // Utilisez provideRouter et withComponentInputBinding() :\n  \n}\n\n// Test d'exécution :\nconst res = configurerRouter([{ path: 'accueil' }]);\nconsole.log('Binding actif ?', Boolean(res.features[0]?.withComponentInputBinding));\n`,
      isCompleted: false,
      solutionExplanation: [
        "`withComponentInputBinding()` est LE flag indispensable d'Angular Moderne.",
        "Sans lui, les paramètres d'URL ne sont jamais injectés dans les `input()` des composants cibles."
      ],
      criteria: [
        {
          id: 'c16-provide-router',
          label: "Appel provideRouter()",
          description: "La fonction doit invoquer provideRouter.",
          passed: false,
          hint: "provideRouter(mesRoutes, ...)"
        },
        {
          id: 'c16-input-binding-flag',
          label: "withComponentInputBinding() présent",
          description: "Le flag doit être passé en option.",
          passed: false,
          hint: "withComponentInputBinding()"
        },
        {
          id: 'c16-binding-log',
          label: "Sortie console confirmant le binding actif",
          description: "La console doit afficher true pour le binding.",
          passed: false,
          hint: "Vérifiez l'exécution de configurerRouter."
        }
      ]
    },
    {
      id: 'ex-5-3',
      labNumber: 5,
      number: '5.3',
      title: "Lecture de :id par input.required<string>()",
      subtitle: "Transformer le segment d'URL en signal réactif pur et dériver l'entité",
      sectionId: 'spa-routing-guards',
      estimatedTime: '4 min',
      difficulty: 'Facile',
      statement:
        "Dans `MemberDetailComponent`, déclarez `readonly id = input.required<string>();`. Dérivez ensuite `readonly nomMembre = computed(() => 'Membre #' + this.id());`. Simulez l'arrivée de l'id 'USR-100' et affichez `this.nomMembre()`.",
      hint: "Déclarez `id = input.required<string>();` et `nomMembre = computed(() => 'Membre #' + this.id());`.",
      initialCode: `export class MemberDetailComponent {\n  // 1. Déclarez l'input.required id :\n  \n\n  // 2. Dérivez nomMembre via computed() :\n  \n}\n\n// Test d'exécution :\nconst comp = new MemberDetailComponent();\ncomp.id.set('USR-100');\nconsole.log('Nom calculé :', comp.nomMembre());\n`,
      solutionCode: `export class MemberDetailComponent {\n  readonly id = input.required<string>();\n  readonly nomMembre = computed(() => 'Membre #' + this.id());\n}\n\nconst comp = new MemberDetailComponent();\ncomp.id.set('USR-100');\nconsole.log('Nom calculé :', comp.nomMembre());\n`,
      currentCode: `export class MemberDetailComponent {\n  // 1. Déclarez l'input.required id :\n  \n\n  // 2. Dérivez nomMembre via computed() :\n  \n}\n\n// Test d'exécution :\nconst comp = new MemberDetailComponent();\ncomp.id.set('USR-100');\nconsole.log('Nom calculé :', comp.nomMembre());\n`,
      isCompleted: false,
      solutionExplanation: [
        "Fini le vieux `ActivatedRoute` avec ses souscriptions RxJS à nettoyer !",
        "Le segment `:id` devient directement un signal `input.required<string>()`, réactif et typé."
      ],
      criteria: [
        {
          id: 'c17-input-required',
          label: "Déclaration id = input.required()",
          description: "La propriété id doit être un input.required.",
          passed: false,
          hint: "readonly id = input.required<string>();"
        },
        {
          id: 'c17-computed-nom',
          label: "Calcul dérivé via computed()",
          description: "nomMembre doit être calculé à partir de this.id().",
          passed: false,
          hint: "readonly nomMembre = computed(() => ...);"
        },
        {
          id: 'c17-log-usr100',
          label: "Sortie console 'Membre #USR-100'",
          description: "La console doit afficher la chaîne dérivée.",
          passed: false,
          hint: "comp.nomMembre() doit renvoyer 'Membre #USR-100'."
        }
      ]
    },

    // =========================================================================
    // LABO 6 : Garde de Sécurité Fonctionnelle (3 exercices)
    // =========================================================================
    {
      id: 'ex-6-1',
      labNumber: 6,
      number: '6.1',
      title: "Garde Fonctionnelle CanActivateFn",
      subtitle: "Interroger le service métier avec inject() pour autoriser l'accès",
      sectionId: 'spa-routing-guards',
      estimatedTime: '4 min',
      difficulty: 'Facile',
      statement:
        "Écrivez une fonction garde `membreExisteGuard(id: string, annuaire: any): boolean` qui retourne `true` si `annuaire.trouverParId(id)` renvoie un membre, ou `false` sinon. Testez avec l'identifiant 'USR-A101'.",
      hint: "Retournez `Boolean(annuaire.trouverParId(id));`.",
      initialCode: `// Écrivez la logique de la garde fonctionnelle :\nexport function membreExisteGuard(id: string, annuaire: any): boolean {\n  // À compléter...\n  return false;\n}\n\n// Mock annuaire :\nconst mockAnnuaire = {\n  trouverParId: (targetId: string) => targetId === 'USR-A101' ? { id: 'USR-A101' } : undefined\n};\n\nconsole.log('USR-A101 autorisé ?', membreExisteGuard('USR-A101', mockAnnuaire));\nconsole.log('INCONNU autorisé ?', membreExisteGuard('INCONNU', mockAnnuaire));\n`,
      solutionCode: `export function membreExisteGuard(id: string, annuaire: any): boolean {\n  return Boolean(annuaire.trouverParId(id));\n}\n\nconst mockAnnuaire = {\n  trouverParId: (targetId: string) => targetId === 'USR-A101' ? { id: 'USR-A101' } : undefined\n};\n\nconsole.log('USR-A101 autorisé ?', membreExisteGuard('USR-A101', mockAnnuaire));\nconsole.log('INCONNU autorisé ?', membreExisteGuard('INCONNU', mockAnnuaire));\n`,
      currentCode: `// Écrivez la logique de la garde fonctionnelle :\nexport function membreExisteGuard(id: string, annuaire: any): boolean {\n  // À compléter...\n  return false;\n}\n\n// Mock annuaire :\nconst mockAnnuaire = {\n  trouverParId: (targetId: string) => targetId === 'USR-A101' ? { id: 'USR-A101' } : undefined\n};\n\nconsole.log('USR-A101 autorisé ?', membreExisteGuard('USR-A101', mockAnnuaire));\nconsole.log('INCONNU autorisé ?', membreExisteGuard('INCONNU', mockAnnuaire));\n`,
      isCompleted: false,
      solutionExplanation: [
        "En Angular moderne, les gardes sont de simples fonctions pures `CanActivateFn`.",
        "Plus besoin de classes lourdes `implements CanActivate` : on utilise directement `inject()` à l'intérieur."
      ],
      criteria: [
        {
          id: 'c18-check-id',
          label: "Vérification dans l'annuaire",
          description: "La garde doit interroger trouverParId.",
          passed: false,
          hint: "return Boolean(annuaire.trouverParId(id));"
        },
        {
          id: 'c18-true-for-known',
          label: "USR-A101 renvoie true",
          description: "La console doit afficher true pour USR-A101.",
          passed: false,
          hint: "membreExisteGuard('USR-A101', mockAnnuaire) === true"
        },
        {
          id: 'c18-false-for-unknown',
          label: "INCONNU renvoie false",
          description: "La console doit afficher false pour INCONNU.",
          passed: false,
          hint: "membreExisteGuard('INCONNU', mockAnnuaire) === false"
        }
      ]
    },
    {
      id: 'ex-6-2',
      labNumber: 6,
      number: '6.2',
      title: "Redirection vers router.createUrlTree(['/accueil'])",
      subtitle: "Renvoyer l'utilisateur à l'accueil si la ressource demandée n'existe pas",
      sectionId: 'spa-routing-guards',
      estimatedTime: '4 min',
      difficulty: 'Facile',
      statement:
        "Complétez la fonction `securiserAcces(id: string, annuaire: any, router: any)` : si le membre existe, retournez `true`. Sinon, retournez `router.createUrlTree(['/accueil'])`.",
      hint: "Retournez `true` ou `router.createUrlTree(['/accueil'])`.",
      initialCode: `export function securiserAcces(id: string, annuaire: any, router: any) {\n  if (annuaire.trouverParId(id)) {\n    return true;\n  }\n  // Renvoyez vers l'accueil via router.createUrlTree :\n  \n}\n\n// Mock router & annuaire :\nconst mockRouter = { createUrlTree: (c: string[]) => ({ target: c[0] }) };\nconst mockAnnuaire = { trouverParId: () => undefined };\n\nconst decision = securiserAcces('INCONNU', mockAnnuaire, mockRouter);\nconsole.log('Redirection vers :', (decision as any)?.target);\n`,
      solutionCode: `export function securiserAcces(id: string, annuaire: any, router: any) {\n  if (annuaire.trouverParId(id)) {\n    return true;\n  }\n  return router.createUrlTree(['/accueil']);\n}\n\nconst mockRouter = { createUrlTree: (c: string[]) => ({ target: c[0] }) };\nconst mockAnnuaire = { trouverParId: () => undefined };\n\nconst decision = securiserAcces('INCONNU', mockAnnuaire, mockRouter);\nconsole.log('Redirection vers :', (decision as any)?.target);\n`,
      currentCode: `export function securiserAcces(id: string, annuaire: any, router: any) {\n  if (annuaire.trouverParId(id)) {\n    return true;\n  }\n  // Renvoyez vers l'accueil via router.createUrlTree :\n  \n}\n\n// Mock router & annuaire :\nconst mockRouter = { createUrlTree: (c: string[]) => ({ target: c[0] }) };\nconst mockAnnuaire = { trouverParId: () => undefined };\n\nconst decision = securiserAcces('INCONNU', mockAnnuaire, mockRouter);\nconsole.log('Redirection vers :', (decision as any)?.target);\n`,
      isCompleted: false,
      solutionExplanation: [
        "Renvoyer `false` annulerait la navigation sans explication.",
        "Renvoyer un `UrlTree` via `router.createUrlTree(['/accueil'])` permet une redirection immédiate et propre."
      ],
      criteria: [
        {
          id: 'c19-create-urltree',
          label: "Appel router.createUrlTree(['/accueil'])",
          description: "La redirection doit créer l'UrlTree vers accueil.",
          passed: false,
          hint: "return router.createUrlTree(['/accueil']);"
        },
        {
          id: 'c19-target-accueil',
          label: "Redirection vers '/accueil' loguée",
          description: "La console doit afficher '/accueil'.",
          passed: false,
          hint: "decision.target doit valoir '/accueil'."
        }
      ]
    },
    {
      id: 'ex-6-3',
      labNumber: 6,
      number: '6.3',
      title: "Attachement canActivate: [garde]",
      subtitle: "Déclarer la protection sur le segment de route dans app.routes.ts",
      sectionId: 'spa-routing-guards',
      estimatedTime: '3 min',
      difficulty: 'Facile',
      statement:
        "Dans l'objet de route `routeMembre`, ajoutez la propriété `canActivate: [monGarde]` pour verrouiller le chemin `'membres/:id'`. Affichez la garde attachée.",
      hint: "Ajoutez `canActivate: [monGarde]`.",
      initialCode: `const monGarde = () => true;\n\n// Complétez la définition de route avec canActivate :\nexport const routeMembre = {\n  path: 'membres/:id',\n  // Ajoutez canActivate ici :\n  \n};\n\nconsole.log('Garde configuré ?', Boolean(routeMembre.canActivate?.length));\n`,
      solutionCode: `const monGarde = () => true;\n\nexport const routeMembre = {\n  path: 'membres/:id',\n  canActivate: [monGarde]\n};\n\nconsole.log('Garde configuré ?', Boolean(routeMembre.canActivate?.length));\n`,
      currentCode: `const monGarde = () => true;\n\n// Complétez la définition de route avec canActivate :\nexport const routeMembre = {\n  path: 'membres/:id',\n  // Ajoutez canActivate ici :\n  \n};\n\nconsole.log('Garde configuré ?', Boolean(routeMembre.canActivate?.length));\n`,
      isCompleted: false,
      solutionExplanation: [
        "`canActivate: [garde1, garde2]` spécifie la liste des fonctions de contrôle à exécuter avant d'autoriser l'accès au composant.",
        "Si l'une d'entre elles refuse ou redirige, le composant n'est jamais instancié."
      ],
      criteria: [
        {
          id: 'c20-canactivate-prop',
          label: "Propriété canActivate présente",
          description: "L'objet de route doit comporter la propriété canActivate sous forme de tableau.",
          passed: false,
          hint: "canActivate: [monGarde]"
        },
        {
          id: 'c20-guard-configured',
          label: "Garde configuré (true)",
          description: "La console doit confirmer la présence du garde.",
          passed: false,
          hint: "Boolean(routeMembre.canActivate?.length) doit valoir true."
        }
      ]
    }
  ]);

  readonly totalCount = computed(() => this.exercises().length);
  readonly completedCount = computed(() => this.exercises().filter(e => e.isCompleted).length);
  readonly progressPercentage = computed(() => {
    const total = this.totalCount();
    if (total === 0) return 0;
    return Math.round((this.completedCount() / total) * 100);
  });

  constructor() {
    this.loadFromStorage();
  }

  private loadFromStorage(): void {
    if (typeof localStorage === 'undefined') return;
    try {
      const raw = localStorage.getItem(this.STORAGE_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw) as Record<string, { currentCode: string; isCompleted: boolean }>;
      this.exercises.update(list => {
        return list.map(ex => {
          if (saved[ex.id]) {
            return {
              ...ex,
              currentCode: saved[ex.id].currentCode,
              isCompleted: saved[ex.id].isCompleted
            };
          }
          return ex;
        });
      });
    } catch {
      // Ignorer si stockage inaccessible
    }
  }

  private saveToStorage(): void {
    if (typeof localStorage === 'undefined') return;
    try {
      const data: Record<string, { currentCode: string; isCompleted: boolean }> = {};
      for (const ex of this.exercises()) {
        data[ex.id] = {
          currentCode: ex.currentCode,
          isCompleted: ex.isCompleted
        };
      }
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(data));
    } catch {
      // Ignorer si stockage inaccessible
    }
  }

  resetProgress(): void {
    this.exercises.update(list => {
      return list.map(ex => ({
        ...ex,
        currentCode: ex.initialCode,
        isCompleted: false,
        criteria: ex.criteria.map(c => ({ ...c, passed: false }))
      }));
    });
    this.saveToStorage();
  }

  updateCode(exerciseId: string, newCode: string): void {
    this.exercises.update(list => {
      return list.map(ex => {
        if (ex.id === exerciseId) {
          return { ...ex, currentCode: newCode };
        }
        return ex;
      });
    });
    this.saveToStorage();
  }

  resetCurrentExercise(exerciseId: string): void {
    this.exercises.update(list => {
      return list.map(ex => {
        if (ex.id === exerciseId) {
          return {
            ...ex,
            currentCode: ex.initialCode,
            isCompleted: false,
            criteria: ex.criteria.map(c => ({ ...c, passed: false }))
          };
        }
        return ex;
      });
    });
    this.saveToStorage();
  }

  loadSolution(exerciseId: string): void {
    this.exercises.update(list => {
      return list.map(ex => {
        if (ex.id === exerciseId) {
          return {
            ...ex,
            currentCode: ex.solutionCode
          };
        }
        return ex;
      });
    });
    this.saveToStorage();
  }

  validateExercise(targetId: string, code: string): { success: boolean; logs: ConsoleLogEntry[]; error?: string } {
    return this.evaluate(targetId, code, 'student');
  }

  /** Critères qui sont déjà verts sur le code de départ NON modifié (mis en cache). */
  private readonly baselineGreenCache = new Map<string, Set<string>>();

  private getBaselineGreen(id: string): Set<string> {
    const cached = this.baselineGreenCache.get(id);
    if (cached) return cached;
    const ex = this.exercises().find(e => e.id === id);
    const green = new Set<string>();
    if (ex) {
      const res = this.evaluate(id, ex.initialCode, 'baseline');
      (res.criteria ?? []).filter(c => c.passed).forEach(c => green.add(c.id));
    }
    this.baselineGreenCache.set(id, green);
    return green;
  }

  private evaluate(targetId: string, rawCode: string, mode: 'baseline' | 'student'): { success: boolean; logs: ConsoleLogEntry[]; error?: string; criteria?: ValidationCriterion[] } {
    const currentList = this.exercises();
    const targetEx = currentList.find(e => e.id === targetId);
    if (!targetEx) {
      return { success: false, logs: [] };
    }

    const code = stripComments(rawCode);
    const exec = this.transpiler.executeCode(rawCode);
    const updatedCriteria: ValidationCriterion[] = targetEx.criteria.map(c => ({ ...c }));
    let allPassed = false;

    switch (targetId) {
      // LABO 1 : [(ngModel)]
      case 'ex-1-1': {
        const hasRechercheProp = /\brecherche\s*[:=]/.test(code);
        const hasLancerMethod = /lancerRecherche\s*\([^)]*\)/.test(code);
        const hasAngularLog = exec.logs.some(l => l.text.includes('Angular'));

        updatedCriteria[0].passed = hasRechercheProp;
        updatedCriteria[1].passed = hasLancerMethod;
        updatedCriteria[2].passed = hasAngularLog && exec.success;
        allPassed = hasRechercheProp && hasLancerMethod && hasAngularLog && exec.success;
        break;
      }

      case 'ex-1-2': {
        const hasResetEmpty = /this\.recherche\s*=\s*['"]['"]/.test(code);
        const hasEmptyAfter = exec.logs.some(l => l.text.includes('Après :') && (l.text.endsWith(': ') || l.text.includes("''") || l.text.includes('Après :')));

        updatedCriteria[0].passed = hasResetEmpty;
        updatedCriteria[1].passed = hasResetEmpty && exec.success;
        allPassed = hasResetEmpty && exec.success;
        break;
      }

      case 'ex-1-3': {
        const hasAideProp = /\baideVisible\s*[:=]\s*false/.test(code);
        const hasToggleMethod = /basculerAide\s*\([^)]*\)[\s\S]*?!\s*this\.aideVisible/.test(code);
        const hasFinalTrue = exec.logs.some(l => l.text.includes('true'));

        updatedCriteria[0].passed = hasAideProp;
        updatedCriteria[1].passed = hasToggleMethod;
        updatedCriteria[2].passed = hasFinalTrue && exec.success;
        allPassed = hasAideProp && hasToggleMethod && hasFinalTrue && exec.success;
        break;
      }

      // LABO 2 : Signal Forms & Règles Déclaratives
      case 'ex-2-1': {
        const hasSignal = /donnees\s*=\s*signal/.test(code);
        const hasForm = /formulaire\s*=\s*form\s*\(\s*this\.donnees\s*\)/.test(code);
        const hasNomLog = exec.logs.some(l => l.text.includes('Nom initial :'));

        updatedCriteria[0].passed = hasSignal;
        updatedCriteria[1].passed = hasForm;
        updatedCriteria[2].passed = hasNomLog && exec.success;
        allPassed = hasSignal && hasForm && hasNomLog && exec.success;
        break;
      }

      case 'ex-2-2': {
        const hasRequired = /required\s*\(\s*f\.nom/.test(code);
        const hasEmail = /email\s*\(\s*f\.email/.test(code);
        const hasInvalidInitial = exec.logs.some(l => l.text.includes('false'));

        updatedCriteria[0].passed = hasRequired;
        updatedCriteria[1].passed = hasEmail;
        updatedCriteria[2].passed = hasInvalidInitial && exec.success;
        allPassed = hasRequired && hasEmail && hasInvalidInitial && exec.success;
        break;
      }

      case 'ex-2-3': {
        const hasMinLength = /minLength\s*\(\s*f\.pseudo\s*,\s*4/.test(code);
        const hasInvalidState = exec.logs.some(l => l.text.includes('false'));

        updatedCriteria[0].passed = hasMinLength;
        updatedCriteria[1].passed = hasInvalidState && exec.success;
        allPassed = hasMinLength && hasInvalidState && exec.success;
        break;
      }

      case 'ex-2-4': {
        const hasPattern = /pattern\s*\(\s*f\.codePostal\s*,\s*\/.*1-9.*[0-9]{3}/.test(code);
        const hasValid1000 = exec.logs.some(l => l.text.includes('true'));

        updatedCriteria[0].passed = hasPattern;
        updatedCriteria[1].passed = hasValid1000 && exec.success;
        allPassed = hasPattern && hasValid1000 && exec.success;
        break;
      }

      // LABO 3 : Règle d'or UX & Validateur Personnalisé
      case 'ex-3-1': {
        const hasCondition = /touched\s*\(\s*\)\s*&&\s*.*invalid\s*\(\s*\)/.test(code);
        const hasFalseLog = exec.logs.some(l => l.text.includes('false'));

        updatedCriteria[0].passed = hasCondition;
        updatedCriteria[1].passed = hasFalseLog && exec.success;
        allPassed = hasCondition && hasFalseLog && exec.success;
        break;
      }

      case 'ex-3-2': {
        const hasMapMessage = /errors\s*\(\s*\)\s*\.map/.test(code) && /=>[\s\S]*message/.test(code);
        const hasCount2 = exec.logs.some(l => l.text.includes('2'));

        updatedCriteria[0].passed = hasMapMessage;
        updatedCriteria[1].passed = hasCount2 && exec.success;
        allPassed = hasMapMessage && hasCount2 && exec.success;
        break;
      }

      case 'ex-3-3': {
        const hasValidateCall = /validate\s*\(\s*f\.codePromo/.test(code);
        const hasStartsWith = /startsWith\s*\(\s*['"]PROMO-['"]\s*\)/.test(code);
        const hasRejected = exec.logs.some(l => l.text.includes('false'));

        updatedCriteria[0].passed = hasValidateCall;
        updatedCriteria[1].passed = hasStartsWith;
        updatedCriteria[2].passed = hasRejected && exec.success;
        allPassed = hasValidateCall && hasStartsWith && hasRejected && exec.success;
        break;
      }

      case 'ex-3-4': {
        const hasDigitRegex = /\[0-9\]/.test(code);
        const hasFalseLog = exec.logs.some(l => l.text.includes('false'));

        updatedCriteria[0].passed = hasDigitRegex;
        updatedCriteria[1].passed = hasFalseLog && exec.success;
        allPassed = hasDigitRegex && hasFalseLog && exec.success;
        break;
      }

      // LABO 4 : Soumission Sécurisée & Entité POO
      case 'ex-4-1': {
        const hasSubmitCall = /await\s+submit\s*\(\s*this\.formulaire/.test(code);
        const hasSecuredLog = exec.logs.some(l => l.text.includes('Envoi sécurisé !'));

        updatedCriteria[0].passed = hasSubmitCall;
        updatedCriteria[1].passed = hasSecuredLog && exec.success;
        allPassed = hasSubmitCall && hasSecuredLog && exec.success;
        break;
      }

      case 'ex-4-2': {
        const hasFromDTO = /UserAccount\.fromDTO\s*\(\s*this\.donnees\s*\(\s*\)\s*\)/.test(code);
        const hasDirectorySave = /this\.annuaire\.enregistrer\s*\(/.test(code);
        const hasAccountLog = exec.logs.some(l => l.text.includes('USR-99'));

        updatedCriteria[0].passed = hasFromDTO;
        updatedCriteria[1].passed = hasDirectorySave;
        updatedCriteria[2].passed = hasAccountLog && exec.success;
        allPassed = hasFromDTO && hasDirectorySave && hasAccountLog && exec.success;
        break;
      }

      case 'ex-4-3': {
        const codeNoComments = code.replace(/\/\/.*$/gm, '');
        const hasSubmittingRead = /submitting/.test(codeNoComments);
        const hasIdleFalse = exec.logs.some(l => l.text.includes('false'));

        updatedCriteria[0].passed = hasSubmittingRead;
        updatedCriteria[1].passed = hasIdleFalse && exec.success;
        allPassed = hasSubmittingRead && hasIdleFalse && exec.success;
        break;
      }

      // LABO 5 : Routage & Paramètre d'URL en input()
      case 'ex-5-1': {
        const hasRootRedirect = /path\s*:\s*['"]['"][\s\S]*?redirectTo\s*:\s*['"]accueil['"]/.test(code);
        const hasParamRoute = /path\s*:\s*['"]membres\/:id['"]/.test(code);
        const hasWildcard = /path\s*:\s*['"]\*\*['"]/.test(code);

        updatedCriteria[0].passed = hasRootRedirect;
        updatedCriteria[1].passed = hasParamRoute;
        updatedCriteria[2].passed = hasWildcard;
        allPassed = hasRootRedirect && hasParamRoute && hasWildcard && exec.success;
        break;
      }

      case 'ex-5-2': {
        const hasProvideRouter = /provideRouter\s*\(/.test(code);
        const hasInputBinding = /withComponentInputBinding\s*\(\s*\)/.test(code);
        const hasBindingActive = exec.logs.some(l => l.text.includes('true'));

        updatedCriteria[0].passed = hasProvideRouter;
        updatedCriteria[1].passed = hasInputBinding;
        updatedCriteria[2].passed = hasBindingActive && exec.success;
        allPassed = hasProvideRouter && hasInputBinding && hasBindingActive && exec.success;
        break;
      }

      case 'ex-5-3': {
        const hasInputReq = /id\s*=\s*input\.required/.test(code);
        const hasComputedNom = /computed\s*\(/.test(code) && /this\.id\(\)/.test(code);
        const hasUsr100Log = exec.logs.some(l => l.text.includes('Membre #USR-100'));

        updatedCriteria[0].passed = hasInputReq;
        updatedCriteria[1].passed = hasComputedNom;
        updatedCriteria[2].passed = hasUsr100Log && exec.success;
        allPassed = hasInputReq && hasComputedNom && hasUsr100Log && exec.success;
        break;
      }

      // LABO 6 : Garde de Sécurité Fonctionnelle
      case 'ex-6-1': {
        const hasCheck = /trouverParId\s*\(\s*id\s*\)/.test(code);
        const hasTrueKnown = exec.logs.some(l => l.text.includes('USR-A101') && l.text.includes('true'));
        const hasFalseUnknown = exec.logs.some(l => l.text.includes('INCONNU') && l.text.includes('false'));

        updatedCriteria[0].passed = hasCheck;
        updatedCriteria[1].passed = hasTrueKnown && exec.success;
        updatedCriteria[2].passed = hasFalseUnknown && exec.success;
        allPassed = hasCheck && hasTrueKnown && hasFalseUnknown && exec.success;
        break;
      }

      case 'ex-6-2': {
        const hasCreateUrlTree = /router\.createUrlTree\s*\(\s*\[\s*['"]\/accueil['"]\s*\]\s*\)/.test(code);
        const hasAccueilTarget = exec.logs.some(l => l.text.includes('/accueil'));

        updatedCriteria[0].passed = hasCreateUrlTree;
        updatedCriteria[1].passed = hasAccueilTarget && exec.success;
        allPassed = hasCreateUrlTree && hasAccueilTarget && exec.success;
        break;
      }

      case 'ex-6-3': {
        const hasCanActivate = /canActivate\s*:\s*\[\s*monGarde\s*\]/.test(code);
        const hasConfigured = exec.logs.some(l => l.text.includes('true'));

        updatedCriteria[0].passed = hasCanActivate;
        updatedCriteria[1].passed = hasConfigured && exec.success;
        allPassed = hasCanActivate && hasConfigured && exec.success;
        break;
      }
    }

    if (mode === 'baseline') {
      return { success: allPassed, logs: exec.logs, error: exec.error, criteria: updatedCriteria };
    }

    // Les critères « gratuits » (déjà verts sur le code de départ non modifié, ex. « aucun new »)
    // ne s'allument qu'une fois tout le travail réel accompli : plus de validation « offerte ».
    const baselineGreen = this.getBaselineGreen(targetId);
    const workDone = updatedCriteria.filter(c => !baselineGreen.has(c.id)).every(c => c.passed);
    if (!workDone) {
      updatedCriteria.forEach(c => {
        if (baselineGreen.has(c.id)) c.passed = false;
      });
      allPassed = false;
    }

    this.exercises.update(list =>
      list.map(e =>
        e.id === targetId
          ? { ...e, currentCode: rawCode, isCompleted: allPassed, criteria: updatedCriteria }
          : e
      )
    );

    this.saveToStorage();

    return { success: allPassed, logs: exec.logs, error: exec.error, criteria: updatedCriteria };
  }
}
