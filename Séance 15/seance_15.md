---
theme: penguin
class: text-center
highlighter: shiki
lineNumbers: true
drawings:
  persist: false
transition: slide-left
title: "Séance 15 — Formulaires & Navigation : ngModel, Signal Forms & Routing"
info: |
  ## Séance 15 — Formulaires & Navigation : ngModel, Signal Forms & Routing
  Cours de programmation orientée objet — Bachelier en informatique (EAFC).
  Stack technique : TypeScript 5+, Angular 22 (approche signal-first).
---

<style>
.slidev-code, .slidev-code pre { font-size: 0.72rem !important; line-height: 1.3 !important; }
.slidev-code pre { padding: 0.45rem 0.65rem !important; }
.slidev-code-wrapper, .slidev-code { width: 100% !important; max-width: 100% !important; }
</style>

<div class="h-full flex flex-col justify-center items-center">
  <div class="inline-flex items-center gap-2 px-3.5 py-1 mb-4 text-xs font-bold rounded-full bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 border-2 border-blue-300 dark:border-blue-700">
    <span class="w-2.5 h-2.5 rounded-full bg-blue-600 animate-pulse"></span>
    Programmation Orientée Objet · EAFC
  </div>

  <h1 class="text-4xl font-extrabold tracking-tight mb-3 bg-gradient-to-r from-blue-700 via-indigo-600 to-purple-700 bg-clip-text text-transparent">
    Séance 15 — Formulaires & Navigation
  </h1>

  <p class="text-base text-slate-800 dark:text-slate-100 max-w-2xl mx-auto mb-5 font-semibold">
    <code>ngModel</code> · Signal Forms <code>form()</code> · Validation · Routing SPA · Paramètres <code>:id</code> en <code>input()</code> · Gardes
  </p>

  <div class="flex items-center justify-center gap-2 text-xs font-mono font-bold">
    <span class="px-2.5 py-1 rounded bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-300 dark:border-slate-600">TypeScript 5+</span>
    <span class="px-2.5 py-1 rounded bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-300 dark:border-slate-600">Angular 22</span>
    <span class="px-2.5 py-1 rounded bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-300 dark:border-slate-600">Signal-First</span>
    <span class="px-2.5 py-1 rounded bg-purple-100 dark:bg-purple-900/40 text-purple-700 dark:text-purple-300 border border-purple-300 dark:border-purple-700">Fin Bloc C</span>
  </div>
</div>

<!--
Bienvenue en séance 15 : on clôture le Bloc C.
Deux missions : capter la saisie d'un humain faillible sans corrompre nos objets,
et naviguer entre écrans sans jamais vider la mémoire de nos singletons (S14).
-->

---
layout: default
---

# 🎯 Objectifs de la séance

<div class="grid grid-cols-2 gap-3.5 mt-4 text-xs">
  <div class="p-2.5 rounded-xl bg-slate-500/5 border border-slate-500/15 flex items-start gap-3">
    <span class="w-7 h-7 rounded-lg bg-blue-500/10 text-blue-500 flex items-center justify-center font-bold text-xs flex-shrink-0">01</span>
    <div>
      <h4 class="font-bold text-sm mb-0.5">Situer les trois générations de formulaires</h4>
      <p class="opacity-75">Histoire en bref — et savoir utiliser <code>[(ngModel)]</code> immédiatement, pour les petits cas du quotidien.</p>
    </div>
  </div>

  <div class="p-2.5 rounded-xl bg-slate-500/5 border border-slate-500/15 flex items-start gap-3">
    <span class="w-7 h-7 rounded-lg bg-indigo-500/10 text-indigo-500 flex items-center justify-center font-bold text-xs flex-shrink-0">02</span>
    <div>
      <h4 class="font-bold text-sm mb-0.5">Construire un formulaire Signal Forms</h4>
      <p class="opacity-75"><code>form()</code> greffé sur un signal, validateurs déclaratifs (<code>required</code>, <code>email</code>…), champ lié via <code>[formField]</code>.</p>
    </div>
  </div>

  <div class="p-2.5 rounded-xl bg-slate-500/5 border border-slate-500/15 flex items-start gap-3">
    <span class="w-7 h-7 rounded-lg bg-purple-500/10 text-purple-500 flex items-center justify-center font-bold text-xs flex-shrink-0">03</span>
    <div>
      <h4 class="font-bold text-sm mb-0.5">Afficher les erreurs au bon moment &amp; soumettre</h4>
      <p class="opacity-75">La règle <code>touched() &amp;&amp; invalid()</code>, un validateur maison <code>validate()</code>, et la soumission sécurisée <code>submit()</code>.</p>
    </div>
  </div>

  <div class="p-2.5 rounded-xl bg-slate-500/5 border border-slate-500/15 flex items-start gap-3">
    <span class="w-7 h-7 rounded-lg bg-teal-500/10 text-teal-500 flex items-center justify-center font-bold text-xs flex-shrink-0">04</span>
    <div>
      <h4 class="font-bold text-sm mb-0.5">Naviguer en SPA &amp; sécuriser les routes</h4>
      <p class="opacity-75">Routes + <code>routerLink</code>, paramètre <code>:id</code> reçu en <code>input()</code>, et garde fonctionnelle <code>CanActivateFn</code>.</p>
    </div>
  </div>
</div>

<div class="mt-4 p-2.5 rounded-xl bg-slate-500/10 border border-slate-500/15 text-xs text-center font-semibold">
  🧱 La POO n'est jamais loin : le formulaire est le <strong>filtre</strong> qui protège les invariants de nos entités, et le routeur est le <strong>gardien</strong> de nos singletons.
</div>

<!--
Présentez les 4 objectifs.
Insistez sur la phrase du bas : c'est un cours de POO, pas un cours de web design.
-->

---
layout: center
class: text-center
---

<div class="inline-flex items-center gap-2 px-3 py-1 mb-3 text-xs font-mono font-semibold rounded-full bg-blue-500/10 text-blue-500 border border-blue-500/20">
  PARTIE 01
</div>

# Les formulaires : d'abord, pourquoi ?
## L'humain est faillible — nos objets, non

<p class="opacity-70 text-sm max-w-lg mx-auto">
  Trois générations d'outils, et LE réflexe du quotidien : ngModel.
</p>

<!--
Partie courte : motiver le formulaire (protecteur d'invariants),
situer l'histoire en un slide, puis montrer ngModel concrètement.
-->

---
layout: default
---

# Pourquoi un formulaire, en POO ?

<div class="grid grid-cols-2 gap-4 mt-4 text-xs">
  <div class="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/20 min-h-[12rem]">
    <div class="font-bold text-sm text-rose-600 dark:text-rose-400 mb-2">⚠️ Dehors : la jungle</div>
    <ul class="space-y-1.5 opacity-85 leading-relaxed">
      <li>Champs oubliés, formats invalides (« jean-sans-arobase »).</li>
      <li>Mot de passe trop faible, confirmation différente.</li>
      <li>L'utilisateur tape ce qu'il veut, quand il veut.</li>
    </ul>
    <div class="mt-2.5 p-2 rounded bg-rose-500/15 font-semibold">
      Un objet métier ne doit <strong>JAMAIS</strong> recevoir de données corrompues.
    </div>
  </div>

  <div class="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 min-h-[12rem]">
    <div class="font-bold text-sm text-emerald-600 dark:text-emerald-400 mb-2">🚿 Dedans : le laboratoire</div>
    <ul class="space-y-1.5 opacity-85 leading-relaxed">
      <li>Le formulaire <strong>vérifie</strong> chaque frappe (required, email…).</li>
      <li>Il ne laisse passer que des données <strong>assainies</strong>.</li>
      <li>Seulement alors : <code>new UserAccount(...)</code> — l'entité POO reste pure.</li>
    </ul>
    <div class="mt-2.5 p-2 rounded bg-emerald-500/15 font-semibold">
      Le formulaire est un <strong>sas de décontamination</strong> pour nos objets.
    </div>
  </div>
</div>

<!--
L'analogie du sas est la seule métaphore nécessaire ici.
Elle resservira dans la démo (fromDTO = la porte du laboratoire).
-->

---
layout: default
---

# Les trois époques des formulaires Angular

Pas besoin de connaître les deux premières par cœur : sachez juste les **reconnaître** en entreprise.

<div class="grid grid-cols-3 gap-3.5 mt-4 text-xs">
  <div class="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 min-h-[11rem]">
    <div class="font-bold text-amber-600 dark:text-amber-400 mb-1.5">1️⃣ Template-Driven — <code>[(ngModel)]</code></div>
    <p class="opacity-85 leading-relaxed">La logique vit dans le HTML. Rapide, parfait pour 1-2 champs. Toujours utile — on le voit juste après.</p>
    <div class="mt-2 p-1.5 rounded bg-amber-500/15 font-mono text-[10px]">L'outil du quotidien</div>
  </div>

  <div class="p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 min-h-[11rem]">
    <div class="font-bold text-rose-600 dark:text-rose-400 mb-1.5">2️⃣ Reactive Forms — <code>FormGroup</code></div>
    <p class="opacity-85 leading-relaxed">L'ancien standard d'entreprise : verbeux, fondé sur RxJS, souscriptions à nettoyer, risque de fuite mémoire.</p>
    <div class="mt-2 p-1.5 rounded bg-rose-500/15 font-mono text-[10px]">À reconnaître dans les vieux projets</div>
  </div>

  <div class="p-3 rounded-xl bg-emerald-500/10 border-2 border-emerald-500/30 min-h-[11rem]">
    <div class="font-bold text-emerald-600 dark:text-emerald-400 mb-1.5">3️⃣ Signal Forms — <code>form()</code></div>
    <p class="opacity-85 leading-relaxed">Angular 22 : votre signal <strong>EST</strong> le formulaire. Zéro duplication d'état, zéro RxJS, validation déclarative.</p>
    <div class="mt-2 p-1.5 rounded bg-emerald-500/15 font-mono text-[10px]">Notre standard</div>
  </div>
</div>

<div class="mt-4 p-2.5 rounded-xl bg-slate-500/10 text-center text-xs font-mono">
  Réflexe 2026 : un champ isolé → ngModel · un vrai formulaire → Signal Forms.
</div>

<!--
Un slide d'histoire, volontairement bref.
Le message à retenir est la ligne du bas : deux outils, deux usages.
-->

---
layout: default
---

# ngModel en pratique : le réflexe du quotidien

<div class="grid grid-cols-3 gap-4 mt-3 items-start">
  <div class="col-span-2 min-h-[21rem]">

```ts
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-barre-recherche',
  imports: [FormsModule],              // 👈 le module dédié
  template: `
    <input
      type="text"
      name="recherche"
      [(ngModel)]="recherche"           // 👈 "banane dans une boîte"
      (keyup.enter)="lancerRecherche()"
      placeholder="Rechercher un membre..." />
    <p>Vous cherchez : {{ recherche }}</p>
    <button (click)="recherche = ''">Effacer</button>
  `
})
export class BarreRechercheComponent {
  recherche = '';   // une simple propriété du composant

  lancerRecherche(): void {
    console.log('Recherche lancée :', this.recherche);
  }
}
```

  </div>

  <div class="text-xs space-y-2.5 min-h-[21rem]">
    <div class="p-2.5 rounded-lg bg-blue-500/10 border border-blue-500/20">
      <strong class="text-blue-600 dark:text-blue-400">Quand l'utiliser ?</strong><br>
      Un champ isolé : barre de recherche, filtre, toggle, petit prototype. Pas besoin d'un « vrai » formulaire.
    </div>
    <div class="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
      <strong class="text-emerald-600 dark:text-emerald-400">La « banane dans une boîte »</strong><br>
      <code>[()]</code> = <code>[value]</code> (entrée) + <code>(change)</code> (sortie) : l'aller-retour clavier → composant → écran en une seule syntaxe.
    </div>
    <div class="p-2.5 rounded-lg bg-amber-500/10 border border-amber-500/20">
      <strong class="text-amber-600 dark:text-amber-400">Sa limite</strong><br>
      Logique de validation dispersée dans le HTML, difficile à tester. Dès qu'il faut valider sérieusement → Signal Forms.
    </div>
  </div>
</div>

<!--
Ce slide est un geste pratique : ils doivent pouvoir le refaire en TP cette semaine.
Faites remarquer que la propriété reste la source de vérité — ngModel la lit et l'écrit.
-->


<style>
  pre code {
    font-size: 12px !important;
  }
</style>

---
layout: center
class: text-center
---

<div class="inline-flex items-center gap-2 px-3 py-1 mb-3 text-xs font-mono font-semibold rounded-full bg-indigo-500/10 text-indigo-500 border border-indigo-500/20">
  PARTIE 02
</div>

# Signal Forms en pratique
## Le formulaire qui lit vos signaux

<p class="opacity-70 text-sm max-w-lg mx-auto">
  Un signal, des règles déclaratives, des erreurs au bon moment, une soumission sécurisée.
</p>

<!--
On entre dans le vif du sujet.
Rassurez-les : si la S13 (signaux) est acquise, il n'y a presque rien de nouveau à apprendre ici.
-->

---
layout: default
---

# Le principe : `form()` greffé sur un signal

<div class="grid grid-cols-3 gap-4 mt-3 items-start">
  <div class="col-span-2 min-h-[24rem]">

```ts {maxHeight: '400px'}
import { Component, signal } from '@angular/core';
import { form, required, email, FormField } from '@angular/forms/signals';

export interface ContactDTO {
  nom: string;
  email: string;
}

@Component({
  selector: 'app-contact',
  imports: [FormField],   // 👈 la directive des champs
  template: `
    <input [formField]="formulaire.nom" placeholder="Nom" />
    <input [formField]="formulaire.email" placeholder="Email" />
  `
})
export class ContactComponent {
  // 1. LE modèle : un simple signal, comme en S13
  readonly donnees = signal<ContactDTO>({ nom: '', email: '' });

  // 2. Le formulaire : greffé sur le signal + règles
  readonly formulaire = form(this.donnees, (f) => {
    required(f.nom, { message: 'Le nom est requis.' });
    required(f.email, { message: 'L\'email est requis.' });
    email(f.email, { message: 'Format email invalide.' });
  });
}
```

  </div>

  <div class="text-xs space-y-2.5 min-h-[24rem]">
    <div class="p-2.5 rounded-lg bg-blue-500/10 border border-blue-500/20">
      <strong class="text-blue-600 dark:text-blue-400">Un seul état en mémoire</strong><br>
      Pas d'objet <code>FormGroup</code> parallèle : le formulaire pilote <strong>directement</strong> le signal. Zéro duplication, zéro désynchronisation.
    </div>
    <div class="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
      <strong class="text-emerald-600 dark:text-emerald-400"><code>[formField]</code></strong><br>
      Remplace <code>formControlName</code> : le champ HTML est branché sur <code>formulaire.nom</code>, typé par inférence.
    </div>
    <div class="p-2.5 rounded-lg bg-purple-500/10 border border-purple-500/20">
      <strong class="text-purple-600 dark:text-purple-400"><code>f.nom</code> typé</strong><br>
      Tapez <code>f.nomm</code> par erreur : erreur de compilation immédiate. TypeScript veille.
    </div>
  </div>
</div>

<!--
Faites lire le code à voix haute dans l'ordre 1-2 :
"le signal existe déjà, on greffe juste des règles par-dessus".
C'est tout le génie de l'API : rien de nouveau à maintenir.
-->

<style>
  pre code {
    font-size: 12px !important;
  }
</style>

---
layout: default
---

# Les validateurs prêts à l'emploi

<div class="grid grid-cols-3 gap-4 mt-3 items-start">
  <div class="col-span-2 min-h-[22rem]">

```ts {maxHeight: '400px'}
export interface InscriptionDTO {
  pseudo: string;
  email: string;
  codePostal: string;
  age: number;
}

readonly donnees = signal<InscriptionDTO>({
  pseudo: '', email: '', codePostal: '', age: 18
});

readonly formulaire = form(this.donnees, (f) => {
  // pseudo : obligatoire, 3 caractères minimum
  required(f.pseudo, { message: 'Le pseudo est requis.' });
  minLength(f.pseudo, 3, { message: '3 caractères minimum.' });

  // email : obligatoire et bien formé
  required(f.email, { message: 'Email requis.' });
  email(f.email, { message: 'Format invalide.' });

  // code postal belge : 4 chiffres (ex: 1000)
  required(f.codePostal, { message: 'Code postal requis.' });
  pattern(f.codePostal, /^[1-9][0-9]{3}$/,
    { message: '4 chiffres attendus (ex: 1000).' });

  // âge : borne inférieure
  min(f.age, 18, { message: 'Vous devez avoir 18 ans.' });
});
```

  </div>

  <div class="text-xs space-y-2.5 min-h-[22rem]">
    <div class="p-2.5 rounded-lg bg-slate-500/5 border border-slate-500/15">
      <strong>Le catalogue utile :</strong><br>
      <code>required</code> — champ obligatoire<br>
      <code>email</code> — syntaxe d'adresse<br>
      <code>minLength</code> / <code>maxLength</code> — longueur<br>
      <code>min</code> / <code>max</code> — bornes numériques<br>
      <code>pattern</code> — expression régulière
    </div>
    <div class="p-2.5 rounded-lg bg-blue-500/10 border border-blue-500/20">
      Chaque validateur accepte <code>{ message: '...' }</code> : le texte affiché à l'utilisateur est <strong>sous votre contrôle</strong>.
    </div>
    <div class="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
      Ces cinq-là couvrent l'essentiel des besoins d'un TP — et du quotidien en entreprise.
    </div>
  </div>
</div>

<!--
Parcourez les 3 blocs de règles : obligation, format, borne.
Faites-leur noter le catalogue de droite : c'est leur fiche TP.
-->

<style>
  pre code {
    font-size: 12px !important;
  }
</style>

---
layout: default
---

# L'état d'un champ : tout est signal

Chaque champ (ex. `formulaire.email()`) expose des signaux d'état en lecture seule :

<div class="mt-3 text-xs">

| Signal | La question à laquelle il répond |
|---|---|
| `value()` | Quelle est la valeur actuelle du champ ? |
| `valid()` / `invalid()` | Respecte-t-il toutes les règles ? |
| `touched()` | L'utilisateur a-t-il quitté le champ (blur) ? |
| `dirty()` | A-t-il déjà modifié la valeur ? |
| `errors()` | Quelles erreurs sont actives, avec leurs messages ? |

</div>

<div class="grid grid-cols-2 gap-3 mt-4 text-xs">
  <div class="p-2.5 rounded-lg bg-slate-500/5 border border-slate-500/15">
    <strong class="text-blue-500">Tout est réactif :</strong> dès qu'une touche change la valeur, <code>invalid()</code> et <code>errors()</code> se recalculent tout seuls — rien à rafraîchir à la main.
  </div>
  <div class="p-2.5 rounded-lg bg-slate-500/5 border border-slate-500/15">
    <strong class="text-indigo-500">touched vs dirty :</strong> <em>touched</em> = le champ a été visité puis quitté ; <em>dirty</em> = la valeur a changé. Le premier sert pour l'affichage des erreurs.
  </div>
</div>

<!--
Un slide « fiche technique » rapide.
Faites répéter la distinction touched/dirty avec un exemple : tab dans un champ vide → touched, pas dirty.
-->

---
layout: default
---

# La règle d'or UX : `touched() && invalid()`

<div class="grid grid-cols-3 gap-4 mt-3 items-start">
  <div class="col-span-2 min-h-[19rem]">

```html
@let champEmail = formulaire.email();

<label for="email">Adresse email</label>
<input
  id="email"
  type="email"
  [formField]="champEmail"
  [class.is-invalid]="champEmail.touched() && champEmail.invalid()"
/>

<!-- 🛡️ Les erreurs n'apparaissent QU'APRÈS le blur du champ -->
@if (champEmail.touched() && champEmail.invalid()) {
  <div class="error">
    @for (err of champEmail.errors(); track err.kind) {
      <div>{{ err.message }}</div>
    }
  </div>
}
```

  </div>

  <div class="text-xs space-y-2.5 min-h-[19rem]">
    <div class="p-2.5 rounded-lg bg-rose-500/10 border border-rose-500/20">
      <strong class="text-rose-600 dark:text-rose-400">❌ Si on teste <code>invalid()</code> seul :</strong><br>
      À l'ouverture, le formulaire est vide donc invalide : écran tout rouge avant même la première frappe. L'utilisateur se sent accusé.
    </div>
    <div class="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
      <strong class="text-emerald-600 dark:text-emerald-400">✅ Avec <code>touched() &&</code> :</strong><br>
      Le message n'apparaît que si l'utilisateur quitte le champ en erreur. Accueillant, professionnel.
    </div>
    <div class="p-2.5 rounded-lg bg-slate-500/10 border border-slate-500/15">
      <code>@let</code> crée un alias local propre dans le template — évite de répéter <code>formulaire.email()</code> cinq fois.
    </div>
  </div>
</div>

<!--
Le slide UX le plus rentable de l'année : à copier tel quel dans tous leurs TP.
Testez en direct : ouvrez le formulaire (rien de rouge), tabulez (rouge apparaît).
-->


<style>
  pre code {
    font-size: 12px !important;
  }
</style>

---
layout: default
---

# Un validateur maison : `validate()`

Pour une règle métier qui n'est pas dans le catalogue : une fonction pure.

<div class="grid grid-cols-3 gap-4 mt-3 items-start">
  <div class="col-span-2 min-h-[18rem]">

```ts
// Règle maison : 1 majuscule + 1 chiffre minimum
validate(f.motDePasse, ({ value }) => {
  const v = value();   // lecture réactive du champ

  // Champ vide ou trop court ? On laisse
  // required/minLength gérer leur rôle.
  if (!v || v.length < 8) return undefined;

  if (!/[A-Z]/.test(v) || !/[0-9]/.test(v)) {
    return {
      kind: 'tropFaible',
      message: 'Ajoutez au moins 1 majuscule et 1 chiffre.'
    };
  }

  return undefined;   // ✅ règle respectée
});
```

  </div>

  <div class="text-xs space-y-2.5 min-h-[18rem]">
    <div class="p-2.5 rounded-lg bg-blue-500/10 border border-blue-500/20">
      <strong class="text-blue-600 dark:text-blue-400">Le contrat de retour</strong><br>
      Invalide → <code>{ kind, message }</code><br>
      Valide → <code>undefined</code><br>
      Simple comme bonjour.
    </div>
    <div class="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
      <strong class="text-emerald-600 dark:text-emerald-400">Une fonction pure</strong><br>
      Elle lit, elle juge, elle ne modifie rien. Comme <code>value()</code> est un signal, Angular sait exactement quand la réévaluer.
    </div>
    <div class="p-2.5 rounded-lg bg-slate-500/10 border border-slate-500/15">
      <strong>Bonus :</strong> on peut aussi lire un <em>autre</em> champ (ex. confirmer le mot de passe) : Angular suit les deux dépendances.
    </div>
  </div>
</div>

<!--
Une seule règle maison suffit en bachelor : la complexité du mot de passe.
Mentionnez le bonus en une phrase — les curieux iront voir, les autres retiennent l'essentiel.
-->

---
layout: default
---

# Soumettre en sécurité : `submit()`

<div class="grid grid-cols-3 gap-4 mt-3 items-start">
  <div class="col-span-2 min-h-[19rem]">

```ts
async soumettre(): Promise<void> {
  const valide = await submit(this.formulaire, async () => {
    // 🔒 Ce bloc ne s'exécute QUE SI tout est valide !
    const dto = this.donnees();               // 1. données validées
    const membre = UserAccount.fromDTO(dto);  // 2. entité POO
    this.annuaire.enregistrer(membre);        // 3. service
    await this.router.navigate(['/membres', membre.id]); // 4. redirect
  });

  if (!valide) {
    // Les champs en erreur sont marqués touched → tout s'allume
    console.warn('Soumission bloquée : formulaire invalide.');
  }
}
```

  </div>

  <div class="text-xs space-y-2.5 min-h-[19rem]">
    <div class="p-2.5 rounded-lg bg-blue-500/10 border border-blue-500/20">
      <strong class="text-blue-600 dark:text-blue-400">Ce que fait <code>submit()</code></strong><br>
      1. Valide <strong>tous</strong> les champs de l'arbre.<br>
      2. Si erreur : marque tout <code>touched</code> → les messages cachés s'affichent d'un coup.<br>
      3. Le callback ne part <strong>jamais</strong> avec des données invalides.
    </div>
    <div class="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
      <strong class="text-emerald-600 dark:text-emerald-400">Le flux en 4 lignes</strong><br>
      DTO → entité → service → navigation. C'est le standard de l'industrie, à recopier tel quel.
    </div>
  </div>
</div>

<!--
Insistez sur la garantie : même un clic sauvage sur Entrée ne peut pas faire passer
des données invalides. C'est LE réflexe de sécurité du formulaire.
-->

<style>
  pre code {
    font-size: 12px !important;
  }
</style>

---
layout: center
class: text-center
---

<div class="inline-flex items-center gap-2 px-3 py-1 mb-3 text-xs font-mono font-semibold rounded-full bg-teal-500/10 text-teal-500 border border-teal-500/20">
  PARTIE 03
</div>

# Le routage : naviguer sans tout détruire
## Routes, `routerLink`, paramètres `:id` et gardes

<p class="opacity-70 text-sm max-w-lg mx-auto">
  Changer d'écran sans recharger la page.
</p>

<!--
Deuxième volet : le routeur.
Question d'accroche : "Que se passe-t-il pour nos services si on recharge la page ?"
Réponse : ils sont détruits et recréés — le routeur SPA évite justement le rechargement.
-->

---
layout: default
---

# MPA vs SPA : pourquoi le routeur existe

<div class="grid grid-cols-2 gap-4 mt-4 text-xs">
  <div class="p-3.5 rounded-xl bg-slate-500/5 border border-slate-500/15 min-h-[12rem]">
    <div class="font-bold text-sm text-slate-700 dark:text-slate-300 mb-2">🌍 Site classique (MPA)</div>
    <ul class="space-y-1.5 opacity-80 leading-relaxed">
      <li>Chaque lien = une requête HTTP vers le serveur.</li>
      <li>Le navigateur <strong>détruit la page entière</strong> et en reconstruit une autre (flash blanc).</li>
      <li>Toute la mémoire JavaScript — services, paniers, sessions — est <strong>vidée</strong>.</li>
    </ul>
  </div>

  <div class="p-3.5 rounded-xl bg-indigo-500/10 border border-indigo-500/20 min-h-[12rem]">
    <div class="font-bold text-sm text-indigo-600 dark:text-indigo-400 mb-2">⚡ Application Angular (SPA)</div>
    <ul class="space-y-1.5 opacity-85 leading-relaxed">
      <li>L'application est chargée <strong>une seule fois</strong>.</li>
      <li>Le routeur remplace juste la vue dans <code>&lt;router-outlet /&gt;</code> et met l'URL à jour.</li>
      <li>Les singletons et leurs données <strong>restent vivants</strong> d'un écran à l'autre.</li>
    </ul>
  </div>
</div>

<div class="mt-4 p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-center text-xs font-semibold text-emerald-700 dark:text-emerald-300">
  🔀 Le routeur est un poste d'aiguillage : il change l'orientation des rails (l'URL), sans jamais stopper le train (la mémoire vive).
</div>

<!--
L'analogie de l'aiguillage ferroviaire suffit — inutile d'aller plus loin sur pushState().
Le point POO : sans SPA, chaque clic détruirait nos singletons !
-->

---
layout: default
---

# Déclarer les routes : `app.routes.ts`

<div class="grid grid-cols-3 gap-4 mt-3 items-start">
  <div class="col-span-2 min-h-[26rem]">

```ts {maxHeight:'400px'}
// src/app/app.routes.ts
import { Routes } from '@angular/router';

export const routes: Routes = [
  // La racine renvoie vers /accueil
  { path: '', pathMatch: 'full', redirectTo: 'accueil' },

  // Chargement à la demande : le code de la page
  // n'est téléchargé QUE si on la visite
  { path: 'accueil',
    loadComponent: () => import('./views/home/home.component')
      .then(m => m.HomeComponent),
    title: 'NexusEnroll — Accueil' },

  { path: 'inscription',
    loadComponent: () => import('./views/register/register.component')
      .then(m => m.RegisterComponent) },

  // Segment variable :id + garde de sécurité
  { path: 'membres/:id',
    canActivate: [membreExisteGuard],
    loadComponent: () => import('./views/member-detail/member-detail.component')
      .then(m => m.MemberDetailComponent) },

  // Toute URL inconnue → accueil
  { path: '**', redirectTo: 'accueil' }
];

// src/app/app.config.ts — activer le routeur :
provideRouter(
  routes,
  withComponentInputBinding()  // ⚠️ à ne JAMAIS oublier !
);
```

  </div>

  <div class="text-xs space-y-2.5 min-h-[26rem]">
    <div class="p-2.5 rounded-lg bg-blue-500/10 border border-blue-500/20">
      <strong class="text-blue-600 dark:text-blue-400"><code>path</code> = morceau d'URL</strong><br>
      <code>membres/:id</code> : le <code>:id</code> est un segment variable qui attrape <code>/membres/USR-A101</code>.
    </div>
    <div class="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
      <strong class="text-emerald-600 dark:text-emerald-400"><code>loadComponent</code> = lazy</strong><br>
      Chaque page est un fichier séparé, téléchargé seulement au premier passage. Économie de bande passante garantie.
    </div>
    <div class="p-2.5 rounded-lg bg-rose-500/10 border border-rose-500/20">
      <strong class="text-rose-600 dark:text-rose-400"><code>withComponentInputBinding()</code></strong><br>
      Sans cette option, les <code>input()</code> de route restent <code>undefined</code> — <strong>sans message d'erreur clair</strong>.
    </div>
  </div>
</div>

<!--
Lisez le tableau de haut en bas comme un plan d'étage.
Le panneau rouge de droite est LE piège de la séance : répétez-le deux fois.
-->

<style>
  pre code {
    font-size: 12px !important;
  }
</style>

---
layout: default
---

# Dans le template : `routerLink` & `router-outlet`

<div class="grid grid-cols-3 gap-4 mt-3 items-start">
  <div class="col-span-2 min-h-[19rem]">

```html
<!-- app.component.ts : le "shell" permanent de l'application -->
<header>
  <a routerLink="/accueil"
     routerLinkActive="actif">Accueil</a>
  <a routerLink="/inscription"
     routerLinkActive="actif">Inscription</a>
</header>

<main>
  <!-- 🎯 La vue active vient s'insérer ICI -->
  <router-outlet />
</main>
```

```ts
// Côté classe : rien à écrire !
export class AppComponent {}
```

  </div>

  <div class="text-xs space-y-2.5 min-h-[19rem]">
    <div class="p-2.5 rounded-lg bg-blue-500/10 border border-blue-500/20">
      <strong class="text-blue-600 dark:text-blue-400"><code>routerLink</code> ≠ <code>href</code></strong><br>
      <code>href</code> recharge la page (mémoire vidée). <code>routerLink</code> intercepte le clic et navigue <strong>sans rechargement</strong>.
    </div>
    <div class="p-2.5 rounded-lg bg-indigo-500/10 border border-indigo-500/20">
      <strong class="text-indigo-600 dark:text-indigo-400"><code>routerLinkActive</code></strong><br>
      Applique automatiquement une classe CSS quand l'URL courante correspond au lien (menu actif).
    </div>
    <div class="p-2.5 rounded-lg bg-purple-500/10 border border-purple-500/20">
      <strong class="text-purple-600 dark:text-purple-400"><code>&lt;router-outlet /&gt;</code></strong><br>
      Un cadre photo : le header et le footer restent en place, seule la vue centrale est permutée.
    </div>
  </div>
</div>

<!--
Démonstration éclair en direct : naviguez entre les deux liens,
montrez que le header ne clignote jamais.
-->

---
layout: default
---

# Lire `:id` sans effort : `input()`

<div class="grid grid-cols-3 gap-4 mt-3 items-start">
  <div class="col-span-2 min-h-[22rem]">

```ts
@Component({
  selector: 'app-member-detail',
  template: `
    @if (membre(); as m) {
      <h2>{{ m.nomComplet }}</h2>
      <p>{{ m.email }}</p>
    } @else {
      <p>Membre introuvable...</p>
    }
  `
})
export class MemberDetailComponent {
  private readonly annuaire = inject(UserDirectoryService);

  // ✨ Le :id de l'URL arrive DIRECTEMENT ici (signal !)
  readonly id = input.required<string>();

  // Le membre correspondant, recalculé tout seul
  readonly membre = computed(() =>
    this.annuaire.trouverParId(this.id())
  );
}
```

  </div>

  <div class="text-xs space-y-2.5 min-h-[22rem]">
    <div class="p-2.5 rounded-lg bg-rose-500/10 border border-rose-500/20">
      <strong class="text-rose-600 dark:text-rose-400">Avant (à reconnaître, pas à écrire)</strong><br>
      <code>ActivatedRoute</code> + <code>paramMap.subscribe(...)</code> : souscription RxJS verbeuse, à nettoyer à la main.
    </div>
    <div class="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
      <strong class="text-emerald-600 dark:text-emerald-400">Maintenant</strong><br>
      <code>input.required&lt;string&gt;()</code> : le paramètre d'URL devient un <strong>signal</strong>. Si l'URL passe de <code>/membres/A1</code> à <code>/membres/B2</code>, tout se recalcule — sans détruire le composant.
    </div>
    <div class="p-2.5 rounded-lg bg-amber-500/10 border border-amber-500/20">
      Rappel : ça ne marche que si <code>withComponentInputBinding()</code> est actif dans <code>provideRouter</code>.
    </div>
  </div>
</div>

<!--
Le contraste avant/après doit marquer : 10 lignes de souscription RxJS
remplacées par une seule déclaration de signal input().
-->

---
layout: default
---

# Protéger une route : la garde fonctionnelle

<div class="grid grid-cols-3 gap-4 mt-3 items-start">
  <div class="col-span-2 min-h-[19rem]">

```ts
// src/app/guards/membre-existe.guard.ts
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const membreExisteGuard: CanActivateFn = (route) => {
  const annuaire = inject(UserDirectoryService);
  const router = inject(Router);

  const id = route.paramMap.get('id');

  if (id && annuaire.trouverParId(id)) {
    return true;   // ✅ le membre existe : on passe
  }
  // 🛑 sinon : retour immédiat à l'accueil
  return router.createUrlTree(['/accueil']);
};
```

  </div>

  <div class="text-xs space-y-2.5 min-h-[19rem]">
    <div class="p-2.5 rounded-lg bg-blue-500/10 border border-blue-500/20">
      <strong class="text-blue-600 dark:text-blue-400">Une simple fonction</strong><br>
      Plus besoin d'une lourde classe <code>implements CanActivate</code> : une fonction typée <code>CanActivateFn</code>, avec <code>inject()</code> disponible.
    </div>
    <div class="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
      <strong class="text-emerald-600 dark:text-emerald-400">Le retour décide</strong><br>
      <code>true</code> = accès autorisé · <code>createUrlTree([...])</code> = redirection propre.
    </div>
    <div class="p-2.5 rounded-lg bg-slate-500/10 border border-slate-500/15">
      Branchement dans <code>app.routes.ts</code> : <code>canActivate: [membreExisteGuard]</code>. La garde interroge <strong>le service métier</strong> — pas de règle dupliquée.
    </div>
  </div>
</div>

<!--
Cas d'usage parlant : taper /membres/NIMPORTE_QUOI dans la barre d'URL.
Le garde consulte l'annuaire et renvoie à l'accueil. Une règle métier au bon endroit.
-->

---
layout: center
class: text-center
---

<div class="inline-flex items-center gap-2 px-3 py-1 mb-3 text-xs font-mono font-semibold rounded-full bg-purple-500/10 text-purple-500 border border-purple-500/20">
  PARTIE 04
</div>

# Démo fil rouge : NexusEnroll
## Inscription validée, fiche membre protégée

<p class="opacity-70 text-sm max-w-lg mx-auto">
  Elle assemble tout ce qu'on vient de voir.
</p>

<!--
La démo est le moment où tout s'emboîte.
Elle reprend exactement les snippets des parties 02 et 03 : aucun concept nouveau ici.
-->

---
layout: default
---

# L'architecture du projet

```
src/app/
├── models/
│   └── user.model.ts            # 🧱 DTO de saisie + entité UserAccount
├── services/
│   └── user-directory.service.ts # ⚡ Annuaire singleton
├── guards/
│   └── membre-existe.guard.ts   # 🛡️ Garde : /membres/:id vérifié
├── views/
│   ├── home/                    # 🏠 Accueil : compteurs en direct
│   ├── register/                 # 📝 Formulaire Signal Forms
│   └── member-detail/            # 👤 Fiche :id reçue en input()
├── app.routes.ts                # 🗺️ La table des routes
└── app.component.ts             # 🖥️ Shell + <router-outlet />
```

<div class="mt-4 grid grid-cols-3 gap-3 text-xs">
  <div class="p-2.5 rounded-lg bg-slate-500/5 border border-slate-500/15">
    <strong>3 vues</strong> : accueil, inscription, fiche membre.
  </div>
  <div class="p-2.5 rounded-lg bg-slate-500/5 border border-slate-500/15">
    <strong>1 service</strong> : l'annuaire, source unique de vérité.
  </div>
  <div class="p-2.5 rounded-lg bg-slate-500/5 border border-slate-500/15">
    <strong>0 nouveau concept</strong> : que des briques des parties 01-03.
  </div>
</div>

<!--
Faites remarquer la structure de dossiers : models / services / guards / views.
C'est l'ossature qu'ils retrouveront dans tout projet Angular professionnel.
-->

<style>
  pre code {
    font-size: 12px !important;
  }
</style>

---
layout: default
---

# Étape 1 — Du DTO à l'entité (`user.model.ts`)

<div class="grid grid-cols-3 gap-4 mt-3 items-start">
  <div class="col-span-2 min-h-[24rem]">

```ts {maxHeight:'400px'}
// 1. Le DTO : tolérant, le temps de la saisie
export interface InscriptionDTO {
  nomComplet: string;
  email: string;
}

// 2. L'entité : inviolable, pour toujours
export class UserAccount {
  constructor(
    public readonly id: string,
    public readonly nomComplet: string,
    public readonly email: string
  ) {
    if (nomComplet.trim().length < 3) throw new Error('Nom trop court');
    if (!email.includes('@')) throw new Error('Email invalide');
  }

  // 🏭 La SEULE porte d'entrée vers l'entité :
  // appelée uniquement quand le formulaire est 100% valide
  static fromDTO(dto: InscriptionDTO): UserAccount {
    const id = 'USR-' +
      Math.random().toString(36).slice(2, 7).toUpperCase();
    return new UserAccount(id, dto.nomComplet, dto.email);
  }
}
```

  </div>

  <div class="text-xs space-y-2.5 min-h-[24rem]">
    <div class="p-2.5 rounded-lg bg-amber-500/10 border border-amber-500/20">
      <strong class="text-amber-600 dark:text-amber-400">Le DTO accepte le doute</strong><br>
      Pendant la frappe, il est vide, incomplet, invalide — et c'est normal : c'est un simple <code>interface</code> de passage.
    </div>
    <div class="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
      <strong class="text-emerald-600 dark:text-emerald-400">L'entité exige la perfection</strong><br>
      Ses invariants sont vérifiés dans le constructeur. Elle n'existe jamais dans un état corrompu.
    </div>
    <div class="p-2.5 rounded-lg bg-blue-500/10 border border-blue-500/20">
      <strong class="text-blue-600 dark:text-blue-400"><code>fromDTO</code> = la porte du sas</strong><br>
      On ne fabrique l'entité qu'à la toute fin, quand <code>submit()</code> a tout validé.
    </div>
  </div>
</div>

<!--
La distinction DTO / entité est LE point POO de la séance.
"Le DTO accepte le doute ; l'entité exige la perfection."
-->


<style>
  pre code {
    font-size: 12px !important;
  }
</style>

---
layout: default
---

# Étape 2 — Le service annuaire (`user-directory.service.ts`)

<div class="grid grid-cols-3 gap-4 mt-3 items-start">
  <div class="col-span-2 min-h-[22rem]">

```ts
@Injectable({ providedIn: 'root' })
export class UserDirectoryService {
  // 1. État privé — le pattern S14, exactement
  readonly #membres = signal<UserAccount[]>([
    new UserAccount('USR-A101', 'Ada Lovelace', 'ada@nexus.org'),
    new UserAccount('USR-B202', 'Alan Turing', 'alan@nexus.org')
  ]);

  // 2. Projections publiques en lecture seule
  readonly membres = this.#membres.asReadonly();
  readonly total = computed(() => this.#membres().length);

  // 3. Portes d'entrée (mutations immutables, S12)
  enregistrer(m: UserAccount): void {
    this.#membres.update(liste => [...liste, m]);
  }

  trouverParId(id: string): UserAccount | undefined {
    return this.#membres().find(m => m.id === id);
  }
}
```

  </div>

  <div class="text-xs space-y-2.5 min-h-[22rem]">
    <div class="p-2.5 rounded-lg bg-blue-500/10 border border-blue-500/20">
      <strong class="text-blue-600 dark:text-blue-400">Vous savez déjà lire ce code</strong><br>
      C'est le squelette de la S14 : privé, <code>asReadonly()</code>, <code>update()</code> immuable. Rien de nouveau.
    </div>
    <div class="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
      <strong class="text-emerald-600 dark:text-emerald-400">Tout le monde s'appuie dessus</strong><br>
      L'accueil affiche <code>total()</code>, le garde vérifie <code>trouverParId()</code>, la fiche membre lit l'annuaire. <strong>Une seule source de vérité.</strong>
    </div>
    <div class="p-2.5 rounded-lg bg-slate-500/10 border border-slate-500/15">
      Grâce à la SPA, il survit à toutes les navigations : le panier ne se vide jamais en changeant d'écran.
    </div>
  </div>
</div>

<!--
Ce slide rassure : le service est du déjà-vu.
Montrez qui le consomme : 3 vues, un service, zéro duplication.
-->

---
layout: default
---

# Étape 2 (suite) — L'accueil (`home.component.ts`)

<div class="grid grid-cols-3 gap-4 mt-3 items-start">
  <div class="col-span-2 min-h-[20rem]">

```ts {maxHeight:'400px'}
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { UserDirectoryService } from '../../services/user-directory.service';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  template: `
    <h1>🏠 Accueil NexusEnroll</h1>

    <!-- Compteur réactif : se met à jour TOUT SEUL -->
    <p class="total">{{ annuaire.total() }} membres inscrits</p>

    @if (annuaire.total() === 0) {
      <p>Aucun membre pour l'instant...</p>
    } @else {
      <ul>
        @for (m of annuaire.membres(); track m.id) {
          <li>
            <!-- Lien dynamique vers la fiche protégée -->
            <a [routerLink]="['/membres', m.id]">{{ m.nomComplet }}</a>
          </li>
        }
      </ul>
    }

    <a routerLink="/inscription">＋ Inscrire un membre</a>
  `
})
export class HomeComponent {
  // Le singleton consommé, exactement comme en S14
  readonly annuaire = inject(UserDirectoryService);
}
```

  </div>

  <div class="text-xs space-y-2.5 min-h-[20rem]">
    <div class="p-2.5 rounded-lg bg-blue-500/10 border border-blue-500/20">
      <strong class="text-blue-600 dark:text-blue-400">Rien de nouveau</strong><br>
      <code>inject()</code> + signaux + <code>@if</code>/<code>@for</code> : l'accueil est un <strong>pur consommateur</strong> du service pur jus.
    </div>
    <div class="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
      <strong class="text-emerald-600 dark:text-emerald-400">Le compteur vit</strong><br>
      Après une inscription et un retour accueil, <code>total()</code> passe de 2 à 3 <strong>sans rien rafraîchir à la main</strong> : l'annuaire a survécu à la navigation.
    </div>
    <div class="p-2.5 rounded-lg bg-purple-500/10 border border-purple-500/20">
      <strong class="text-purple-600 dark:text-purple-400">Le lien dynamique</strong><br>
      <code>[routerLink]="['/membres', m.id]"</code> : chaque membre mène à sa fiche — que la garde <code>membreExisteGuard</code> filtrera à l'arrivée.
    </div>
  </div>
</div>

<!--
L'accueil est volontairement le composant le plus simple de la démo :
il ne calcule rien, il lit le service et affiche.
Le compteur 2 → 3 après inscription est l'indice VISIBLE que le singleton
a survécu à la navigation — rejouez-le en direct pendant le scénario final.
-->

<style>
  pre code {
    font-size: 12px !important;
  }
</style>

---
layout: default
---

# Étape 3 — Le formulaire d'inscription (la classe)

<div class="grid grid-cols-3 gap-4 mt-3 items-start">
  <div class="col-span-2 min-h-[26rem]">

```ts {maxHeight:'400px'}
export class RegisterComponent {
  private readonly annuaire = inject(UserDirectoryService);
  private readonly router = inject(Router);

  // 1. Modèle source unique
  readonly donnees = signal<InscriptionDTO>({
    nomComplet: '', email: ''
  });

  // 2. Règles déclaratives
  readonly formulaire = form(this.donnees, (f) => {
    required(f.nomComplet, { message: 'Le nom est requis.' });
    minLength(f.nomComplet, 3, { message: '3 caractères minimum.' });
    required(f.email, { message: 'L\'email est requis.' });
    email(f.email, { message: 'Format invalide.' });
  });

  // 3. Soumission sécurisée : les 4 lignes du flux
  async soumettre(): Promise<void> {
    await submit(this.formulaire, async () => {
      const membre = UserAccount.fromDTO(this.donnees());
      this.annuaire.enregistrer(membre);
      await this.router.navigate(['/membres', membre.id]);
    });
  }
}
```

  </div>

  <div class="text-xs space-y-2.5 min-h-[26rem]">
    <div class="p-2.5 rounded-lg bg-blue-500/10 border border-blue-500/20">
      <strong class="text-blue-600 dark:text-blue-400">Rien de nouveau</strong><br>
      Ce composant est l'assemblage pur des slides « form() », « validateurs » et « submit() ».
    </div>
    <div class="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
      <strong class="text-emerald-600 dark:text-emerald-400">La soumission en 4 lignes</strong><br>
      ① entité créée via <code>fromDTO</code> — ② service enrichi — ③ navigation. Si le formulaire est invalide, <strong>rien</strong> ne s'exécute.
    </div>
    <div class="p-2.5 rounded-lg bg-purple-500/10 border border-purple-500/20">
      Chaque ligne a une seule responsabilité : le composant orchestre, il ne calcule rien.
    </div>
  </div>
</div>

<!--
Faites compter les lignes de soumettre() : 4 lignes, 4 responsabilités distinctes.
C'est le geste professionnel à retenir de la séance.
-->

<style>
  pre code {
    font-size: 12px !important;
  }
</style>



---
layout: default
---

# Étape 3 (suite) — Le template du formulaire

<div class="grid grid-cols-3 gap-4 mt-3 items-start">
  <div class="col-span-2 min-h-[22rem]">

```html
<form (ngSubmit)="soumettre()" novalidate>
  @let champNom = formulaire.nomComplet();

  <label for="nom">Nom complet</label>
  <input id="nom" [formField]="champNom"
         [class.is-invalid]="champNom.touched() && champNom.invalid()" />

  @if (champNom.touched() && champNom.invalid()) {
    @for (err of champNom.errors(); track err.kind) {
      <div class="error">{{ err.message }}</div>
    }
  }

  <button type="submit"
          [disabled]="formulaire().submitting()">
    Valider l'inscription
  </button>
</form>
```

  </div>

  <div class="text-xs space-y-2.5 min-h-[22rem]">
    <div class="p-2.5 rounded-lg bg-blue-500/10 border border-blue-500/20">
      <strong class="text-blue-600 dark:text-blue-400">La recette par champ</strong><br>
      ① <code>@let</code> un alias · ② <code>[formField]</code> le branchement · ③ <code>touched &amp;&amp; invalid</code> le rouge · ④ <code>errors()</code> les messages.
    </div>
    <div class="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
      <strong class="text-emerald-600 dark:text-emerald-400"><code>submitting()</code></strong><br>
      Vaut <code>true</code> pendant la soumission : le bouton se désactive tout seul, impossible de soumettre deux fois.
    </div>
    <div class="p-2.5 rounded-lg bg-slate-500/10 border border-slate-500/15">
      Ajouter un champ email ? Recopiez la recette 4 fois — aucune logique à réécrire.
    </div>
  </div>
</div>

<!--
La « recette par champ » est conçue pour être recopiée en TP.
Montrez qu'un deuxième champ se fait en 30 secondes, par copie.
-->

<style>
  pre code {
    font-size: 12px !important;
  }
</style>

---
layout: default
---

# Étape 4 — La fiche membre & le scénario complet

<div class="grid grid-cols-3 gap-4 mt-3 items-start">
  <div class="col-span-2 min-h-[24rem]">

```
LE SCÉNARIO DE BOUT EN BOUT :

1. /accueil : l'annuaire affiche « 2 membres » (total() = 2)

2. Clic sur « Inscription » → routerLink : l'URL devient
   /inscription, la vue se monte dans <router-outlet />,
   le header ne clignote pas, l'annuaire reste en mémoire.

3. Saisie : on tape « Al » puis on tabule → touched() passe
   à true, minLength refuse → « 3 caractères minimum » s'affiche.

4. On corrige (« Ada Byron »), email valide, submit() certifie
   tout → fromDTO() crée l'entité → l'annuaire passe à 3 membres.

5. Redirection vers /membres/USR-X4F2K : la garde vérifie l'id
   dans l'annuaire → input() l'injecte → la fiche s'affiche.

6. Et si on appuie sur F5 ? TOUT disparaît... 😱
   → C'est exactement le sujet du Bloc D (persistance) !
```

  </div>

</div>

<!--
Déroulez ce scénario en machine, en direct, étape par étape.
Terminez SUR le F5 : la déception des étudiants qui voient tout disparaître
est le meilleur tremplin vers le Bloc D.
-->

---
layout: default
---

# Fiche de dépannage TP : les 5 pièges du jour

<div class="mt-3 text-xs">

| Symptôme | Cause | Le réflexe |
|---|---|---|
| `id()` reste `undefined` sur la fiche | `withComponentInputBinding()` oublié dans `provideRouter` | L'ajouter — et vérifier `app.config.ts` en premier |
| Formulaire tout rouge à l'ouverture | Affichage basé sur `invalid()` seul | `touched() && invalid()` |
| L'écran ne se met pas à jour | Mutation directe de l'objet (rappel S12) | Passer par le signal : `.set()` / `.update()` |
| `[formField]` non reconnu | Import de `FormsModule` / `ReactiveFormsModule` (vieux tuto) | Importer `FormField` depuis `@angular/forms/signals` |
| Le membre ajouté « disparaît » | Un `new UserDirectoryService()` quelque part | `inject()` — sinon, ce n'est pas le même singleton |

</div>

<div class="mt-4 p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-center text-xs font-semibold text-amber-700 dark:text-amber-300">
  💡 Les deux premières lignes couvrent 80% des coups de fil de dépannage en séance machine. Gardez ce tableau sous les yeux !
</div>

<!--
Ce tableau est votre fiche de réponse rapide pendant le TP.
La ligne 4 arrive très souvent : les étudiants copient des tutos Angular 12 sur le web.
-->

---
layout: default
---

# Synthèse — la boîte à outils de la séance

<div class="mt-3 text-xs">

| Mécanisme | À quoi ça sert | En une phrase |
|---|---|---|
| `[(ngModel)]` | Lier 1-2 champs isolés | La « banane dans une boîte » — le réflexe du quotidien. |
| `form(signal, règles)` | Construire un vrai formulaire | Greffé sur votre signal : zéro duplication d'état. |
| `required`, `email`, `pattern`… | Valider déclarativement | Des règles pures, réévaluées à chaque frappe. |
| `touched() && invalid()` | Afficher au bon moment | Pas de rouge avant que l'utilisateur n'ait visité le champ. |
| `submit(form, fn)` | Soumettre en sécurité | Le callback ne part jamais avec des données invalides. |
| `routerLink` + `router-outlet` | Naviguer en SPA | L'URL change, la mémoire survit. |
| `input.required<string>()` | Lire `:id` | Le paramètre d'URL devient un signal — plus de `subscribe`. |
| `CanActivateFn` | Protéger une route | Une fonction + `inject()` qui consulte le service métier. |

</div>

<div class="mt-4 p-2.5 rounded-xl bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-indigo-500/20 text-center text-xs font-semibold text-indigo-700 dark:text-indigo-300">
  👑 Le formulaire filtre, l'entité garantit, le service retient, le routeur navigue — chacun son métier (SRP, S11).
</div>

<!--
Parcourez le tableau : chaque ligne = un slide de la séance.
La phrase du bas relie la séance 15 au fil POO de l'année.
-->

---
layout: default
---

# 🚀 Clôture du Bloc C & pont vers le Bloc D

Le **Bloc C est terminé** :
- ✅ S13 : composants & signaux — l'affichage réactif.
- ✅ S14 : services, injection & généricité — le métier centralisé et factorisé.
- ✅ S15 : formulaires & navigation — la saisie sécurisée et les écrans reliés.

<div class="mt-4 p-4 rounded-xl bg-purple-500/10 border border-purple-500/20 text-xs">
  <div class="font-bold text-sm text-purple-600 dark:text-purple-400 mb-1 flex items-center gap-1.5">
    <span>💾</span> Bloc D (S16) : la persistance — parce que F5 ne pardonne pas
  </div>
  <p class="opacity-85 leading-relaxed">
    Vous l'avez constaté en démo : <strong>actualiser la page (F5) efface toute la mémoire vive</strong> — services, annuaire, tout.
  </p>
  <ul class="list-disc list-inside mt-2 space-y-1 opacity-80">
    <li><strong>JSON &amp; sérialisation</strong> : <code>JSON.stringify()</code>, <code>JSON.parse()</code>… et le piège de la <strong>perte des méthodes de classe</strong>.</li>
    <li><strong>Résurrection d'objets POO</strong> : reconstituer de vraies entités avec leurs comportements à partir d'une chaîne brute.</li>
    <li><strong>Survie hors mémoire</strong> : LocalStorage, APIs, et la promesse d'un F5 enfin indolore.</li>
  </ul>
</div>

<div class="mt-5 text-center text-xs font-mono opacity-60">
  Séance 15 terminée · Fin du Bloc C · Rendez-vous en Séance 16 ! 💻
</div>

<!--
Félicitez chaleureusement : le Bloc C est une étape majeure.
Ouvrez les questions avant le TP — et montrez la démo une dernière fois si le temps le permet.
-->