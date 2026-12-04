
<style>
.slidev-code, .slidev-code pre { font-size: 0.72rem !important; line-height: 1.3 !important; }
.slidev-code pre { padding: 0.45rem 0.65rem !important; }
</style>

<div class="h-full flex flex-col justify-center items-center">
  <div class="inline-flex items-center gap-2 px-3.5 py-1 mb-4 text-xs font-bold rounded-full bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300 border-2 border-emerald-300 dark:border-emerald-700">
    <span class="w-2.5 h-2.5 rounded-full bg-emerald-600 animate-pulse"></span>
    Programmation Orientée Objet · EAFC
  </div>

  <h1 class="text-4xl font-extrabold tracking-tight mb-3 bg-gradient-to-r from-emerald-700 via-teal-600 to-blue-700 bg-clip-text text-transparent">
    Séance 21 — Tests Unitaires en Isolation
  </h1>

  <p class="text-base text-slate-800 dark:text-slate-100 max-w-2xl mx-auto mb-5 font-semibold">
    Vitest · Pattern AAA · Doublures &amp; Mocks <code>vi.fn()</code> · Le Filet de Sécurité du Développeur
  </p>

  <div class="flex items-center justify-center gap-2 text-xs font-mono font-bold">
    <span class="px-2.5 py-1 rounded bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-300 dark:border-slate-600">TypeScript 5+</span>
    <span class="px-2.5 py-1 rounded bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-300 dark:border-slate-600">Angular 22</span>
    <span class="px-2.5 py-1 rounded bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-300 dark:border-slate-600">Vitest</span>
    <span class="px-2.5 py-1 rounded bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-700">Bloc F · Fiabilité</span>
  </div>
</div>

<!--
Bienvenue à la séance 21 du cours de Programmation Orientée Objet !
Aujourd'hui, nous ouvrons le Bloc F : les tests unitaires.
Jusqu'ici, vous vérifiiez votre code à la main : recompiler, rafraîchir, recliquer, retaper les mêmes données...
À partir de ce jour, votre code va se vérifier TOUT SEUL, en quelques millisecondes.
Précision importante pour dédramatiser : rien ici n'est visuel, tout se joue dans l'éditeur et la console.
Et c'est une excellente nouvelle : la preuve sera rapide, lisible et indiscutable !
-->

---
layout: default
---

# 🎯 Objectifs pédagogiques de la séance

<div class="grid grid-cols-3 gap-3.5 mt-4 text-xs">
  <div class="p-2.5 rounded-xl bg-slate-500/5 border border-slate-500/15 flex items-start gap-3">
    <span class="w-7 h-7 rounded-lg bg-emerald-500/10 text-emerald-500 flex items-center justify-center font-bold text-xs flex-shrink-0">01</span>
    <div>
      <h4 class="font-bold text-sm mb-0.5">Sortir du test manuel</h4>
      <p class="opacity-75">Comprendre pourquoi l'industrie paie pour des tests automatisés : le coût exponentiel d'un bug, la pyramide des tests et le filet de sécurité.</p>
    </div>
  </div>

  <div class="p-2.5 rounded-xl bg-slate-500/5 border border-slate-500/15 flex items-start gap-3">
    <span class="w-7 h-7 rounded-lg bg-teal-500/10 text-teal-500 flex items-center justify-center font-bold text-xs flex-shrink-0">02</span>
    <div>
      <h4 class="font-bold text-sm mb-0.5">Découvrir l'anatomie d'un test moderne</h4>
      <p class="opacity-75">Le framework <strong>Vitest</strong>, la structure <code>describe</code> / <code>it</code> / <code>beforeEach</code> et la convention de nommage <code>.spec.ts</code>.</p>
    </div>
  </div>

  <div class="p-2.5 rounded-xl bg-slate-500/5 border border-slate-500/15 flex items-start gap-3">
    <span class="w-7 h-7 rounded-lg bg-blue-500/10 text-blue-500 flex items-center justify-center font-bold text-xs flex-shrink-0">03</span>
    <div>
      <h4 class="font-bold text-sm mb-0.5">Maîtriser le pattern AAA</h4>
      <p class="opacity-75"><strong>Arrange, Act, Assert</strong> : un test = une action = une preuve qui se lit comme une spécification métier.</p>
    </div>
  </div>

  <div class="p-2.5 rounded-xl bg-slate-500/5 border border-slate-500/15 flex items-start gap-3">
    <span class="w-7 h-7 rounded-lg bg-indigo-500/10 text-indigo-500 flex items-center justify-center font-bold text-xs flex-shrink-0">04</span>
    <div>
      <h4 class="font-bold text-sm mb-0.5">Isoler grâce aux doublures</h4>
      <p class="opacity-75">Remplacer Dexie, le réseau et le navigateur par des mocks <code>vi.fn()</code> qui vivent entièrement en mémoire vive (RAM).</p>
    </div>
  </div>

  <div class="p-2.5 rounded-xl bg-slate-500/5 border border-slate-500/15 flex items-start gap-3">
    <span class="w-7 h-7 rounded-lg bg-amber-500/10 text-amber-500 flex items-center justify-center font-bold text-xs flex-shrink-0">05</span>
    <div>
      <h4 class="font-bold text-sm mb-0.5">Vérifier interactions et erreurs</h4>
      <p class="opacity-75">Prouver qu'une méthode a (ou n'a <strong>pas</strong>) sollicité sa dépendance, et tester les exceptions avec <code>toThrow()</code> et <code>.rejects</code>.</p>
    </div>
  </div>

  <div class="p-2.5 rounded-xl bg-slate-500/5 border border-slate-500/15 flex items-start gap-3">
    <span class="w-7 h-7 rounded-lg bg-rose-500/10 text-rose-500 flex items-center justify-center font-bold text-xs flex-shrink-0">06</span>
    <div>
      <h4 class="font-bold text-sm mb-0.5">Prouver un service complet</h4>
      <p class="opacity-75">La démo <strong>BiblioTest</strong> : console verte, bug volontaire, console rouge, réparation... et retour au vert !</p>
    </div>
  </div>
</div>

<!--
Présentez ces 6 objectifs pédagogiques clés aux étudiants.
Rassurez-les : le mot "test" fait parfois penser à quelque chose de rébarbatif.
Dites-leur simplement : aujourd'hui, on apprend à ne plus jamais vérifier son code à la main.
-->

---
layout: center
class: text-center
---

<div class="inline-flex items-center gap-2 px-3 py-1 mb-3 text-xs font-mono font-semibold rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
  PARTIE 00
</div>

# Le Cheminement : D'où venons-nous ?
## L'Évolution du Cursus — Bienvenue dans le Bloc F

<!--
Prenez 3 minutes pour replacer cette séance dans la progression d'ensemble.
Les étudiants découvrent la POO pour la 1ère fois : ils ont besoin de comprendre le fil conducteur.
Pourquoi avons-nous appris les interfaces en S8, la DI en S14, Dexie en S19 ?
Parce que tout cela converge aujourd'hui : vers la testabilité !
-->

---
layout: default
---

# La progression pédagogique du cursus

<div class="grid grid-cols-12 gap-2 mt-2 text-xs">
  <div class="col-span-3 p-2.5 rounded-xl bg-slate-500/5 border border-slate-500/15">
    <div class="font-mono font-bold text-blue-500 mb-1">BLOCS A &amp; B (S5 à S12)</div>
    <h3 class="font-bold mb-1">Fondamentaux &amp; Qualité</h3>
    <ul class="opacity-80 space-y-0.5 text-[10px]">
      <li>Encapsulation &amp; invariants (S5)</li>
      <li>Héritage &amp; polymorphisme (S6-S7)</li>
      <li>Abstraction &amp; interfaces (S8)</li>
      <li>Composition (S9) · SOLID (S10-S11)</li>
      <li>Identité &amp; immutabilité (S12)</li>
    </ul>
    <div class="mt-2 px-1.5 py-0.5 rounded bg-blue-500/10 text-blue-600 dark:text-blue-400 font-semibold text-center text-[10px]">
      Contrats &amp; Découplage
    </div>
  </div>

  <div class="col-span-3 p-2.5 rounded-xl bg-slate-500/5 border border-slate-500/15">
    <div class="font-mono font-bold text-purple-500 mb-1">BLOC C (S13-S15)</div>
    <h3 class="font-bold mb-1">Angular Signal-First</h3>
    <ul class="opacity-80 space-y-0.5 text-[10px]">
      <li>Signaux : <code>signal()</code>, <code>computed()</code></li>
      <li>Services &amp; Injection de Dépendances</li>
      <li>Signal Forms &amp; Routing SPA</li>
      <li>Réactivité synchrone et prévisible</li>
    </ul>
    <div class="mt-2 px-1.5 py-0.5 rounded bg-purple-500/10 text-purple-600 dark:text-purple-400 font-semibold text-center text-[10px]">
      Architecture Réactive
    </div>
  </div>

  <div class="col-span-3 p-2.5 rounded-xl bg-slate-500/5 border border-slate-500/15">
    <div class="font-mono font-bold text-amber-500 mb-1">BLOCS D &amp; E (S16-S20)</div>
    <h3 class="font-bold mb-1">Données &amp; Matériel</h3>
    <ul class="opacity-80 space-y-0.5 text-[10px]">
      <li>Sérialisation &amp; DTO (S16)</li>
      <li>APIs REST &amp; <code>httpResource</code> (S17)</li>
      <li>LocalStorage &amp; Dexie.js (S18-S19)</li>
      <li>Capacitor &amp; capteurs mobiles (S20)</li>
    </ul>
    <div class="mt-2 px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-600 dark:text-amber-400 font-semibold text-center text-[10px]">
      Persistance &amp; Périphériques
    </div>
  </div>

  <div class="col-span-3 p-2.5 rounded-xl bg-emerald-500/10 border-2 border-emerald-500/40">
    <div class="font-mono font-bold text-emerald-500 mb-1">BLOC F (S21)</div>
    <h3 class="font-bold mb-1">Tests Unitaires</h3>
    <ul class="opacity-80 space-y-0.5 text-[10px]">
      <li>Tester en isolation complète</li>
      <li>Pattern Arrange-Act-Assert</li>
      <li>Mocks, Stubs &amp; Espions avec Vitest</li>
      <li class="font-bold text-emerald-600 dark:text-emerald-300">👉 Nous sommes ici ! (S21)</li>
    </ul>
    <div class="mt-2 px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 font-bold text-center text-[10px]">
      Fiabilité &amp; Preuve Formelle
    </div>
  </div>
</div>

<div class="mt-4 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs">
  <div class="font-bold text-emerald-700 dark:text-emerald-300 mb-1 flex items-center gap-1.5">
    <span>🛡️</span> Pourquoi les tests arrivent-ils à ce stade précis du cursus ?
  </div>
  <p class="opacity-85">
    Parce que pour tester intelligemment, il fallait d'abord avoir du code riche à tester ! Maintenant que nous avons des entités métier avec des règles d'invariants (Bloc A/B), des services injectables avec des signaux réactifs (Bloc C) et des dépendances externes comme Dexie (Bloc D), nous disposons du terrain de jeu parfait pour comprendre la véritable magie de l'<strong>isolation</strong>.
  </p>
</div>

<!--
Expliquez la place stratégique de cette séance.
Ne pas aborder les tests trop tôt évite d'ennuyer les étudiants avec des tests triviaux de 1+1=2.
Ici, nous allons tester de vrais services professionnels avec de la logique métier et des dépendances simulées !
-->

---
layout: default
---

# La Grande Question de la Séance 21

<div class="grid grid-cols-12 gap-4 mt-3 text-xs items-start">
  <div class="col-span-6 p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 space-y-2">
    <div class="font-bold text-rose-600 dark:text-rose-400 text-sm flex items-center gap-1.5">
      <span>🔄</span> Le Cycle du Développeur
    </div>
    <p>
      Comment vérifiez-vous actuellement que votre code fonctionne lorsque vous ajoutez une fonctionnalité ?
    </p>
    <div class="p-2.5 rounded bg-rose-500/15 border border-rose-500/30 font-mono text-[11px] space-y-1">
      <div>1. Modifier 3 lignes de code TypeScript</div>
      <div>2. Attendre la recompilation du navigateur</div>
      <div>3. Actualiser la page web (<kbd>F5</kbd>)</div>
      <div>4. Vous connecter avec un faux compte test</div>
      <div>5. Cliquer sur le menu ➔ Sous-menu ➔ Formulaire</div>
      <div>6. Remplir 6 champs à la main</div>
      <div>7. Constater que ça a cassé un autre bouton !</div>
      <div class="text-rose-600 dark:text-rose-300 font-bold mt-1">➔ Temps perdu : 3 minutes par essai !</div>
    </div>
    <p class="opacity-80 text-[11px]">
      Si vous testez 20 fois par jour, vous perdez <strong>1 heure complète</strong> à faire des clics manuels répétitifs et faillibles !
    </p>
  </div>

  <div class="col-span-6 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 space-y-2">
    <div class="font-bold text-emerald-600 dark:text-emerald-400 text-sm flex items-center gap-1.5">
      <span>⚡</span> Le Cercle Vertueux du Développeur
    </div>
    <p>
      Grâce aux tests unitaires automatisés exécutés en mémoire :
    </p>
    <div class="p-2.5 rounded bg-emerald-500/15 border border-emerald-500/30 font-mono text-[11px] space-y-1">
      <div>1. Modifier votre code métier</div>
      <div>2. Sauvegarder (<kbd>Ctrl+S</kbd>)</div>
      <div>3. Le runner Vitest exécute 80 tests en <strong>120 millisecondes</strong></div>
      <div>4. Résultat instantané : <span class="text-emerald-600 font-bold">✔ 80 passed</span></div>
      <div>5. Si un bug est apparu : <span class="text-rose-600 font-bold">✖ Nom du fichier, ligne exacte et cause</span></div>
      <div class="text-emerald-600 dark:text-emerald-300 font-bold mt-1">➔ Rétroaction en 0,1 seconde chrono !</div>
    </div>
    <p class="opacity-80 text-[11px]">
      Vous développez l'esprit serein : aucun changement ne peut briser silencieusement une fonctionnalité passée !
    </p>
  </div>
</div>

<!--
Interrogez les étudiants :
Combien de temps passez-vous à rafraîchir la page et retaper les mêmes données dans vos formulaires ?
Montrez-leur le contraste : le test unitaire n'est pas une punition, c'est un gain de temps massif et immédiat !
-->

---
layout: center
class: text-center
---

<div class="inline-flex items-center gap-2 px-3 py-1 mb-3 text-xs font-mono font-semibold rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
  PARTIE 01
</div>

# Pourquoi Tester ? Au-delà du « C'est Demandé »
## La Philosophie du Test, la Pyramide &amp; le Coût d'un Bug

<p class="opacity-70 text-sm max-w-xl mx-auto">
  Comprendre la valeur économique et technique des tests automatisés dans le cycle de vie d'un logiciel.
</p>

<!--
Partie 1 : Poser les fondations philosophiques et économiques du test unitaire.
Pourquoi les entreprises investissent des millions dans les suites de tests ?
Pourquoi un bug détecté tardivement coûte jusqu'à 100 fois plus cher ?
-->

---
layout: default
---

# L'Analogie Pédagogique : Le Banc d'Essai Automobile

Imaginez que vous soyez ingénieur motoriste chez un constructeur automobile et que vous venez de fabriquer un nouvel **alternateur électrique** :

<div class="grid grid-cols-2 gap-4 mt-3 text-xs items-start">
  <div class="p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 space-y-2">
    <div class="font-bold text-rose-600 dark:text-rose-400 text-sm flex items-center gap-1.5">
      <span>🚗</span> L'Approche Manuelle (Tout ou Rien)
    </div>
    <ul class="space-y-1.5 opacity-85 text-[11px]">
      <li>Pour savoir si l'alternateur produit 14 Volts, vous devez assembler <strong>toute la carrosserie</strong>, monter les 4 roues, faire le plein d'essence et emmener la voiture sur l'autoroute à 120 km/h !</li>
      <li>Si le tableau de bord clignote en rouge : <em>est-ce l'alternateur ? la batterie ? un câble coupé ? la bougie ?</em></li>
      <li>Impossible de le savoir : trop de composants interconnectés !</li>
    </ul>
    <div class="p-2 rounded bg-rose-500/15 text-[10px] font-semibold text-rose-700 dark:text-rose-300">
      C'est exactement ce que vous faites quand vous lancez toute l'app Angular pour tester une simple formule de calcul !
    </div>
  </div>

  <div class="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 space-y-2">
    <div class="font-bold text-emerald-600 dark:text-emerald-400 text-sm flex items-center gap-1.5">
      <span>🔬</span> L'Approche du Test Unitaire (Le Banc d'Essai)
    </div>
    <ul class="space-y-1.5 opacity-85 text-[11px]">
      <li>Vous posez l'alternateur seul sur une table de laboratoire (banc d'essai isolé).</li>
      <li>Vous le branchez à un petit moteur électrique qui simule le régime moteur.</li>
      <li>Vous placez un voltmètre à ses bornes : il affiche immédiatement 14,2 V.</li>
      <li>Le test a pris 3 secondes, sans consommer une goutte d'essence, et vous avez la certitude absolue qu'il fonctionne !</li>
    </ul>
    <div class="p-2 rounded bg-emerald-500/15 text-[10px] font-semibold text-emerald-700 dark:text-emerald-300">
      C'est exactement cela, un <strong>test unitaire en isolation</strong> : éprouver une pièce détachée sans démarrer tout le système !
    </div>
  </div>
</div>

<!--
Cette métaphore est extrêmement parlante pour les débutants :
L'alternateur = notre classe métier ou notre service.
Le voltmètre = notre assertion (expect).
Le moteur simulateur = notre mock / doublure de test.
Le banc d'essai = notre framework de test (Vitest).
-->

---
layout: default
---

# La Pyramide des Tests : Où se situe le Test Unitaire ?

Dans l'industrie du logiciel (modèle popularisé par Martin Fowler et Mike Cohn), les tests sont répartis en trois strates complémentaires :

<div class="grid grid-cols-12 gap-3 mt-3 text-xs items-center">
  <div class="col-span-5 space-y-2">
    <div class="p-2.5 rounded-xl bg-rose-500/10 border border-rose-500/20">
      <div class="font-bold text-rose-600 dark:text-rose-400 text-xs">▲ Tests End-to-End (E2E) · 10%</div>
      <p class="text-[10px] opacity-80 mt-0.5">Simulent un utilisateur réel via Cypress / Playwright. Très lents (minutes), coûteux, fragiles au moindre changement CSS.</p>
    </div>

  <div class="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/20">
    <div class="font-bold text-amber-600 dark:text-amber-400 text-xs">▲ Tests d'Intégration · 20%</div>
    <p class="text-[10px] opacity-80 mt-0.5">Vérifient la collaboration réelle entre 2 ou 3 briques (ex: Service Angular + vraie base Dexie.js + serveur REST).</p>
  </div>

  <div class="p-2.5 rounded-xl bg-emerald-500/10 border-2 border-emerald-500/30">
    <div class="font-bold text-emerald-600 dark:text-emerald-400 text-xs">▲ Tests Unitaires · 70% (Notre Cible !)</div>
    <p class="text-[10px] opacity-80 mt-0.5">Testent une classe, une fonction ou une méthode <strong>en isolation absolue</strong> de toute dépendance extérieure. Vitesse : &lt; 5 ms !</p>
  </div>
  </div>

  <div class="col-span-7 ">
    <div class="text-xs font-bold text-center text-slate-700 dark:text-slate-300 mb-1">Représentation Visuelle des Ratios</div>

```mermaid {scale: 0.65}
flowchart TB
    E2E["🏆 Tests End-to-End (E2E) ~10%<br/><i>Navigateur réel · Très Lents · Coût élevé</i>"]
    INT["🔗 Tests d'Intégration ~20%<br/><i>Plusieurs briques réelles (Service + BD Dexie)</i>"]
    UNIT["⚡ Tests Unitaires en Isolation ~70%<br/><b>Une seule classe · Mocks en mémoire · &lt; 5 ms · Précision chirurgicale !</b>"]

    E2E --- INT
    INT --- UNIT

    style E2E fill:#f43f5e15,stroke:#f43f5e,stroke-width:1.5px
    style INT fill:#f59e0b15,stroke:#f59e0b,stroke-width:1.5px
    style UNIT fill:#10b98125,stroke:#10b981,stroke-width:2px
```

  </div>
</div>

<!--
Expliquez la forme de la pyramide :
La base doit être large (tests unitaires rapides et abondants).
Le sommet doit être pointu (quelques tests E2E pour valider le parcours critique).
L'erreur des débutants est la pyramide inversée (le cornet de glace) :
aucun test unitaire et uniquement des tests manuels ou E2E lents.
-->

---
layout: default
---

# La Loi Économique : Le Coût Exponentiel d'un Bug

Pourquoi votre futur employeur exigera-t-il des tests unitaires sur tous vos projets ?

<div class="grid grid-cols-4 gap-2.5 mt-4 text-xs">
  <div class="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-center">
    <div class="text-2xl font-black text-emerald-600 mb-1">1x</div>
    <div class="font-bold text-sm mb-1">Pendant le codage</div>
    <p class="text-[10px] opacity-75">Le test unitaire échoue immédiatement sous vos yeux dans l'IDE.</p>
    <div class="mt-2 text-[10px] font-mono text-emerald-700 dark:text-emerald-300">Correction : 30 secondes</div>
  </div>

  <div class="p-3 rounded-xl bg-blue-500/10 border border-blue-500/20 text-center">
    <div class="text-2xl font-black text-blue-600 mb-1">5x</div>
    <div class="font-bold text-sm mb-1">Intégration Continue (CI)</div>
    <p class="text-[10px] opacity-75">Le bug est intercepté lors du <code>git push</code> sur GitHub / GitLab.</p>
    <div class="mt-2 text-[10px] font-mono text-blue-700 dark:text-blue-300">Correction : 15 minutes</div>
  </div>

  <div class="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-center">
    <div class="text-2xl font-black text-amber-600 mb-1">20x</div>
    <div class="font-bold text-sm mb-1">Équipe d'assurance QA</div>
    <p class="text-[10px] opacity-75">Un testeur humain trouve le bug sur l'environnement de staging.</p>
    <div class="mt-2 text-[10px] font-mono text-amber-700 dark:text-amber-300">Correction : 1 demi-journée</div>
  </div>

  <div class="p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-center">
    <div class="text-2xl font-black text-rose-600 mb-1">100x+</div>
    <div class="font-bold text-sm mb-1">En Production !</div>
    <p class="text-[10px] opacity-75">Le bug touche les vrais clients (panne, perte de données, bad buzz).</p>
    <div class="mt-2 text-[10px] font-mono text-rose-700 dark:text-rose-300">Correction : Jours + Crise</div>
  </div>
</div>

<div class="mt-4 p-2.5 rounded-xl bg-slate-500/5 border border-slate-500/15 text-xs text-center">
  <span class="font-semibold text-slate-700 dark:text-slate-200">Règle de Barry Boehm (Génie Logiciel) :</span>
  <span class="opacity-80"> Plus un bug est détecté tôt dans le cycle de vie, moins il coûte cher à réparer. Le test unitaire est l'outil ultime de détection précoce !</span>
</div>

<!--
Donnez un exemple marquant :
Un bug de calcul de TVA détecté en test unitaire prend 1 minute à corriger.
Le même bug en production pendant un week-end de soldes = 50 000 factures erronées,
redressement fiscal et crise de réputation.
-->

---
layout: default
---

# Le Test comme Filet de Sécurité (Le Syndrome du Code Hérité)

Pourquoi tant de projets vieillissants deviennent-ils des champs de mines où plus personne n'ose toucher à une seule ligne ?

<div class="grid grid-cols-12 gap-3 mt-3 text-xs items-start">
  <div class="col-span-6 p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 space-y-2">
    <div class="font-bold text-rose-700 dark:text-rose-300 flex items-center gap-1.5 text-sm">
      <span>😱</span> Le Projet Sans Tests : La Peur Permanente
    </div>
    <p class="opacity-80 text-[11px]">
      Chaque modification ressemble à une partie de Jenga géante : toucher à une méthode risque d'effondrer 4 autres fonctionnalités situées à l'autre bout de l'application.
    </p>
    <ul class="list-disc list-inside space-y-1 text-[10px] opacity-75">
      <li>On n'ose plus nettoyer le code sale (« Ne touche pas, ça marche ! »).</li>
      <li>La dette technique s'accumule de mois en mois.</li>
      <li>Le code pourrit progressivement (<em>Code Rotting</em>).</li>
      <li>Chaque mise en production le vendredi soir est un moment de panique.</li>
    </ul>
  </div>

  <div class="col-span-6 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 space-y-2">
    <div class="font-bold text-emerald-700 dark:text-emerald-300 flex items-center gap-1.5 text-sm">
      <span>🛡️</span> Le Projet Avec Tests : L'Audace Maîtrisée
    </div>
    <p class="opacity-80 text-[11px]">
      Vous disposez d'un filet de sécurité invisible mais infranchissable sous votre trapèze :
    </p>
    <ul class="list-disc list-inside space-y-1 text-[10px] opacity-75">
      <li>Vous pouvez renommer des classes, découper des méthodes et refactoriser.</li>
      <li>Si vous introduisez une erreur d'inattention, un test crie immédiatement en rouge.</li>
      <li>Si tous les tests sont verts, vous avez la preuve formelle que rien n'est cassé !</li>
      <li>Vous livrez en production avec un calme olympien.</li>
    </ul>
  </div>
</div>

<div class="mt-3 p-2 rounded-xl bg-blue-500/10 border border-blue-500/20 text-xs text-center font-semibold text-blue-700 dark:text-blue-300">
  « Le code sans tests est un mauvais code dès le premier jour, peu importe à quel point il semble élégant à la lecture. » — Michael Feathers (Working Effectively with Legacy Code)
</div>

<!--
Faites prendre conscience aux étudiants de cette réalité :
Sans tests, on a peur de son propre code au bout de 3 mois.
Avec des tests, on peut reprendre son code 2 ans plus tard et le modifier sans stress.
-->

---
layout: center
class: text-center
---

<div class="inline-flex items-center gap-2 px-3 py-1 mb-3 text-xs font-mono font-semibold rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
  PARTIE 02
</div>

# La Testabilité : Le Révélateur de la Qualité POO
## Pourquoi un Code Intestable est Toujours un Code Mal Conçu

<p class="opacity-70 text-sm max-w-xl mx-auto">
  L'étroite relation symbiotique entre encapsulation, inversion de dépendance et testabilité.
</p>

<!--
Partie 2 : Le cœur conceptuel de la séance.
Faire comprendre aux étudiants que la testabilité n'est pas un attribut ajouté après coup.
C'est la conséquence mathématique d'un bon design orienté objet !
-->

---
layout: default
---

## Les 4 Péchés Capitaux du Code Intestable

Pourquoi certains développeurs disent-ils : <em>« Les tests, c'est trop difficile, je n'y arrive pas »</em> ? Ce n'est pas le test qui pose problème, ce sont leurs classes :

<div class="grid grid-cols-2 gap-3 mt-0 text-xs">
  <div class="p-2.5 rounded-xl bg-rose-500/10 border border-rose-500/20">
    <div class="font-bold text-rose-700 dark:text-rose-300 flex items-center gap-1.5 mb-1">
      <span>❌</span> 1. L'instanciation en dur avec <code>new</code>
    </div>
    <p class="opacity-80 text-[11px]">
      Si votre classe fait <code>new DexieDatabase()</code> ou <code>new HttpClient()</code> directement à l'intérieur de son constructeur ou de ses méthodes, elle est soudée à cette implémentation. Impossible de la remplacer lors d'un test !
    </p>
  </div>

  <div class="p-2.5 rounded-xl bg-rose-500/10 border border-rose-500/20">
    <div class="font-bold text-rose-700 dark:text-rose-300 flex items-center gap-1.5 mb-1">
      <span>❌</span> 2. L'accès direct aux variables globales
    </div>
    <p class="opacity-80 text-[11px]">
      Accéder à <code>window.localStorage</code>, <code>navigator.geolocation</code> ou modifier un singleton statique global rend vos tests dépendants de l'environnement de la machine hôte et crée des interférences entre les tests.
    </p>
  </div>

  <div class="p-2.5 rounded-xl bg-rose-500/10 border border-rose-500/20">
    <div class="font-bold text-rose-700 dark:text-rose-300 flex items-center gap-1.5 mb-1">
      <span>❌</span> 3. Les effets de bord cachés (Side Effects)
    </div>
    <p class="opacity-80 text-[11px]">
      Une méthode censée faire un calcul qui en cachette envoie un e-mail ou écrit dans un fichier. Vous ne pouvez pas tester le calcul sans déclencher l'action secondaire indésirable.
    </p>
  </div>

  <div class="p-2.5 rounded-xl bg-rose-500/10 border border-rose-500/20">
    <div class="font-bold text-rose-700 dark:text-rose-300 flex items-center gap-1.5 mb-1">
      <span>❌</span> 4. La classe « Dieu » (Violation SRP)
    </div>
    <p class="opacity-80 text-[11px]">
      Une classe qui gère à la fois l'affichage UI, les règles mathématiques, la validation des champs et la persistance en base. Pour tester un calcul, il faut simuler tout l'univers !
    </p>
  </div>
</div>

<div class="mt-3.5 p-2.5 rounded-xl bg-blue-500/10 border border-blue-500/20 text-xs text-center font-semibold text-blue-700 dark:text-blue-300">
  💡 Règle Fondamentale : Un code propre est naturellement testable. Si votre test est un cauchemar à écrire, simplifiez votre architecture POO !
</div>

<!--
Insistez sur ces 4 pièges.
Chaque piège correspond directement à une séance précédente du cours :
1 & 2 = Séance 11 (DIP) et Séance 14 (DI)
3 = Séance 5 (Encapsulation)
4 = Séance 11 (SRP)
-->

---
layout: default
---

# Comparatif : Code Intestable vs Code Testable

Observons la différence fondamentale entre deux implémentations du même besoin métier :

<div class="grid grid-cols-12 gap-3 mt-2 text-xs items-start">
  <div class="col-span-6 space-y-1">
    <div class="px-2 py-1 rounded bg-rose-500/20 text-rose-700 dark:text-rose-300 font-bold text-[11px]">
      ❌ Code Intestable (Couplage fort &amp; Singleton)
    </div>

```typescript {maxHeight:'260px'}
export class FacturationService {
  // Dépendance en dur créée en interne !
  private storage = new DexieFactureStorage();

  facturer(montantHT: number): number {
    const totalTTC = montantHT * 1.21;
    // Effet de bord direct sur localStorage global !
    localStorage.setItem('derniere_facture', Date.now().toString());
    // Écriture réelle en base de données Dexie !
    this.storage.sauvegarder({ total: totalTTC });
    return totalTTC;
  }
}
```

  <div class="p-2 rounded bg-rose-500/10 text-[10px] text-rose-800 dark:text-rose-200">
    <strong>Problème :</strong> Impossible de tester le calcul de la TVA sans ouvrir Dexie, polluer le disque et avoir un vrai objet <code>localStorage</code> disponible !
  </div>
  </div>

  <div class="col-span-6 space-y-1">
    <div class="px-2 py-1 rounded bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 font-bold text-[11px]">
      ✅ Code Testable (DIP &amp; Injection de Dépendance)
    </div>

```typescript {maxHeight:'260px'}
export interface IFactureStorage {
  sauvegarder(facture: { total: number }): void;
}

export class FacturationService {
  // Dépendance injectée via le constructeur !
  constructor(private storage: IFactureStorage) {}

  facturer(montantHT: number): number {
    if (montantHT < 0) throw new MontantInvalideError();
    const totalTTC = montantHT * 1.21;
    this.storage.sauvegarder({ total: totalTTC });
    return totalTTC;
  }
}
```

  <div class="p-2 rounded bg-emerald-500/10 text-[10px] text-emerald-800 dark:text-emerald-200">
    <strong>Victoire POO :</strong> On peut tester ce service en lui passant une fausse implémentation (Mock) de <code>IFactureStorage</code> qui ne touche ni au disque ni au réseau !
  </div>
  </div>
</div>

<!--
Faites observer aux étudiants le rôle de l'interface IFactureStorage (Séance 8)
et du passage par le constructeur (Séance 11 & 14).
C'est grâce à ces deux techniques fondamentales de la POO
que le code devient 100% testable en isolation !
-->

<style>
  pre code {
    font-size: 12px !important;
  }
</style>

---
layout: default
---

# Le Lien Magique avec les Piliers POO Étudiés

Voyez comment chaque concept POO vu depuis le début de l'année concourt directement à rendre votre code testable :

<div class="grid grid-cols-2 gap-3 mt-3 text-xs">
  <div class="p-2.5 rounded-xl bg-blue-500/10 border border-blue-500/20">
    <div class="font-bold text-blue-700 dark:text-blue-300 mb-0.5">🔒 Encapsulation (Séance 5)</div>
    <p class="opacity-80 text-[11px]">
      En rendant les attributs <code>private</code> et en n'exposant que des méthodes publiques bien délimitées, la classe garantit ses <strong>invariants</strong>. Vous testez un contrat prévisible, pas les tripes internes !
    </p>
  </div>

  <div class="p-2.5 rounded-xl bg-purple-500/10 border border-purple-500/20">
    <div class="font-bold text-purple-700 dark:text-purple-300 mb-0.5">📜 Interfaces (Séance 8)</div>
    <p class="opacity-80 text-[11px]">
      En programmant contre des <code>interfaces</code> plutôt que des classes concrètes, vous rendez vos composants interchangeables. C'est la clé qui permet de substituer une vraie base Dexie par un Mock en RAM !
    </p>
  </div>

  <div class="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/20">
    <div class="font-bold text-amber-700 dark:text-amber-300 mb-0.5">🔄 Inversion de Dépendance / DIP (Séance 11)</div>
    <p class="opacity-80 text-[11px]">
      Les modules de haut niveau ne dépendent plus des détails de bas niveau : ils dépendent d'abstractions. Le service métier n'a plus aucune idée de la façon dont les données sont écrites.
    </p>
  </div>

  <div class="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
    <div class="font-bold text-emerald-700 dark:text-emerald-300 mb-0.5">💉 Injection de Dépendances (Séance 14)</div>
    <p class="opacity-80 text-[11px]">
      La classe ne crée plus ses dépendances : on les lui donne de l'extérieur lors de son instanciation. En production, Angular injecte le vrai service ; en test, vous injectez votre Mock !
    </p>
  </div>
</div>

<div class="mt-3 p-2.5 rounded-xl bg-slate-500/5 border border-slate-500/15 text-xs text-center font-semibold">
  ✨ Conclusion : Si vous respectez la POO et SOLID, vos classes sont automatiquement prêtes pour les tests unitaires.
</div>

<!--
Cette slide fait la synthèse de tout ce que les étudiants ont appris.
Rien n'a été enseigné par hasard : l'encapsulation, les interfaces, DIP et l'injection
étaient toutes les pièces d'un même puzzle menant à cette séance !
-->

---
layout: center
class: text-center
---

<div class="inline-flex items-center gap-2 px-3 py-1 mb-3 text-xs font-mono font-semibold rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
  PARTIE 03
</div>

# L'Arsenal du Testeur : Anatomie d'un Test Unitaire Moderne
## Vitest, <code>describe</code> / <code>it</code> / <code>beforeEach</code> &amp; le Pattern AAA

<p class="opacity-70 text-sm max-w-xl mx-auto">
  Comprendre comment s'articule un fichier de spécification <code>.spec.ts</code> avec Vitest et TypeScript.
</p>

<!--
Partie 3 : Découverte de la syntaxe concrète.
Comment s'écrit un test unitaire en TypeScript ?
Que signifient describe, it, beforeEach, expect ?
Comment appliquer le pattern AAA (Arrange, Act, Assert) ?
-->

---
layout: default
---

# L'Écosystème des Outils de Test en TypeScript / Angular 22

Dans notre cursus avec Angular 22, nous utilisons le moteur officiel de nouvelle génération : **Vitest** !

<div class="grid grid-cols-2 gap-3 mt-3 text-xs">
  <div class="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 space-y-1.5">
    <div class="font-bold text-amber-700 dark:text-amber-300 text-sm flex items-center gap-1.5">
      <span>⚡</span> Vitest (Le Standard Moderne d'Angular 22)
    </div>
    <p class="opacity-80 text-[11px]">
      Propulsé par Vite et esbuild, c'est le runner intégré dans tous les projets Angular 22 de notre formation :
    </p>
    <ul class="list-disc list-inside space-y-1 opacity-75 text-[10px]">
      <li>Exécution ultra-rapide en mémoire (pas besoin de lancer un lourd navigateur Chrome).</li>
      <li>Importation explicite et typée : <code>import &#123; describe, it, expect, vi &#125; from 'vitest'</code>.</li>
      <li>Mocks et espions natifs extrêmement intuitifs avec <code>vi.fn()</code>.</li>
      <li>Lancé via <code>ng test</code> ou <code>npm test</code> en mode watch interactif.</li>
    </ul>
  </div>

  <div class="p-3 rounded-xl bg-purple-500/10 border border-purple-500/20 space-y-1.5">
    <div class="font-bold text-purple-700 dark:text-purple-300 text-sm flex items-center gap-1.5">
      <span>🏛️</span> Jasmine &amp; Jest (La Famille BDD)
    </div>
    <p class="opacity-80 text-[11px]">
      L'ancêtre historique Jasmine et son cousin Jest partagent la même philosophie BDD (Behavior-Driven Development) :
    </p>
    <ul class="list-disc list-inside space-y-1 opacity-75 text-[10px]">
      <li>La structure <code>describe()</code>, <code>it()</code>, <code>expect()</code> est identique !</li>
      <li>Ce que vous apprenez aujourd'hui sur Vitest est transposable à 99% chez Jasmine et Jest.</li>
      <li>Vous êtes formés à la syntaxe la plus moderne, la plus rapide et la plus demandée en entreprise !</li>
    </ul>
  </div>
</div>

<div class="mt-4 p-2.5 rounded-xl bg-slate-500/5 border border-slate-500/15 text-xs">
  <strong class="text-slate-800 dark:text-slate-100 font-bold">Convention universelle de nommage :</strong><br/>
  Si votre classe se nomme <code>compte-bancaire.ts</code>, son fichier de test unitaire associé s'appellera obligatoirement <code>compte-bancaire.spec.ts</code> et se placera dans le même dossier, juste à côté !
</div>

<!--
Rassurez les étudiants : Jasmine, Vitest et Jest partagent la même structure globale.
Apprendre Vitest aujourd'hui, c'est maîtriser le standard moderne
tout en comprenant l'historique !
-->

---
layout: default
---

## La Structure Fondamentale : <code>describe</code>, <code>it</code>, <code>beforeEach</code>

Un fichier de test unitaire s'organise toujours selon une hiérarchie claire et lisible :

<div class="grid grid-cols-12 gap-3 mt-2 text-xs items-start">
  <div class="col-span-5 space-y-2">
    <div class="p-2.5 rounded-xl bg-blue-500/10 border border-blue-500/20">
      <div class="font-bold text-blue-700 dark:text-blue-300 font-mono text-[11px]">describe('NomSujet', () => &#123; ... &#125;)</div>
      <p class="text-[10px] opacity-80 mt-0.5">Définit une <strong>suite de tests</strong> regroupant tous les scénarios relatifs à une classe ou une méthode donnée.</p>
    </div>

  <div class="p-2.5 rounded-xl bg-indigo-500/10 border border-indigo-500/20">
    <div class="font-bold text-indigo-700 dark:text-indigo-300 font-mono text-[11px]">beforeEach(() => &#123; ... &#125;)</div>
    <p class="text-[10px] opacity-80 mt-0.5">S'exécute automatiquement <strong>avant chaque test individuel</strong>. C'est ici que l'on instancie un objet tout neuf pour garantir l'indépendance de chaque test.</p>
  </div>

  <div class="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
    <div class="font-bold text-emerald-700 dark:text-emerald-300 font-mono text-[11px]">it('devrait faire X lorsque Y', () => &#123; ... &#125;)</div>
    <p class="text-[10px] opacity-80 mt-0.5">Représente <strong>un cas de test unique</strong>. Le titre doit se lire comme une spécification métier claire.</p>
  </div>
  </div>

  <div class="col-span-7">

```typescript {maxHeight:'340px'}
// compte-bancaire.spec.ts
import { describe, it, expect, beforeEach } from 'vitest';
import { CompteBancaire } from './compte-bancaire';

describe('CompteBancaire', () => {
  let compte: CompteBancaire;

  // Remise à zéro avant CHAQUE test :
  beforeEach(() => {
    compte = new CompteBancaire('BE76-1234', 100);
  });

  it('devrait être initialisé avec le solde de départ fourni', () => {
    expect(compte.solde).toBe(100);
  });

  it('devrait créditer le solde lors d un dépot valide', () => {
    compte.deposer(50);
    expect(compte.solde).toBe(150);
  });
});
```

  </div>
</div>

<style>
  pre code {
    font-size: 11px !important;
  }
</style>

<!--
Soulignez l'importance du beforeEach :
Sans beforeEach, si le premier test modifie le solde à 150,
le second test partirait de 150 au lieu de 100 !
Grâce au beforeEach, chaque it dispose d'un objet flambant neuf.
-->

---
layout: default
---

# Le Pattern du Test : A.A.A. (Arrange, Act, Assert)

À l'intérieur de chaque bloc `it()`, votre code doit s'articuler en 3 temps distincts :

<div class="grid grid-cols-12 gap-3 mt-2 text-xs items-center">
  <div class="col-span-12 ">

```mermaid {scale: 0.60}
flowchart LR
    subgraph S1 ["1. ARRANGE (Préparer)"]
        A1["Mettre en place le décor<br/>• Instancier l'objet testé<br/>• Configurer les mocks / entrées<br/>• Définir la valeur attendue"]
    end
    subgraph S2 ["2. ACT (Agir)"]
        A2["Déclencher l'action unique<br/>• Appeler la méthode cible<br/>• 1 seule action par test !"]
    end
    subgraph S3 ["3. ASSERT (Vérifier)"]
        A3["Contrôler le résultat<br/>• Comparer valeur obtenue & attendue<br/>• Vérifier l'état et les invariants<br/>• Contrôler les appels de mocks"]
    end

    S1 ==>|"Données prêtes"| S2
    S2 ==>|"Transformation effectuée"| S3

    style S1 fill:#3b82f615,stroke:#3b82f6,stroke-width:1.5px
    style S2 fill:#f59e0b15,stroke:#f59e0b,stroke-width:1.5px
    style S3 fill:#10b98115,stroke:#10b981,stroke-width:1.5px
```

  </div>
</div>

<div class="grid grid-cols-3 gap-3 mt-3 text-xs">
  <div class="p-2.5 rounded-xl bg-blue-500/10 border border-blue-500/20">
    <strong class="text-blue-700 dark:text-blue-300">1. ARRANGE</strong>
    <p class="text-[10px] opacity-75 mt-1"><code>const montant = 50;</code></p>
  </div>
  <div class="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/20">
    <strong class="text-amber-700 dark:text-amber-300">2. ACT</strong>
    <p class="text-[10px] opacity-75 mt-1"><code>compte.retirer(montant);</code></p>
  </div>
  <div class="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
    <strong class="text-emerald-700 dark:text-emerald-300">3. ASSERT</strong>
    <p class="text-[10px] opacity-75 mt-1"><code>expect(compte.solde).toBe(50);</code></p>
  </div>
</div>

<div class="mt-3 p-2 rounded-xl bg-amber-500/10 border border-amber-500/20 text-[11px] text-center text-amber-800 dark:text-amber-200 font-semibold">
  ⚠️ Signal d'alarme : si votre phase ARRANGE dépasse une dizaine de lignes, c'est le signe que votre classe est trop compliquée à instancier... simplifiez votre POO !
</div>

<!--
Cette séparation est fondamentale :
Quand un test échoue, on regarde immédiatement quelle phase est en cause.
Si la phase d'Arrange est trop longue, c'est que votre classe est trop compliquée à instancier !
-->

---
layout: default
---

# Les Assertions Essentielles : <code>toBe()</code> vs <code>toEqual()</code>

L'erreur la plus fréquente des débutants ! Deux assertions d'apparence similaire mais de sens très différent :

<div class="grid grid-cols-2 gap-4 mt-3 text-xs items-start">
  <div class="p-3 rounded-xl bg-blue-500/10 border border-blue-500/20 space-y-2">
    <div class="font-bold text-blue-700 dark:text-blue-300 text-sm flex items-center gap-1.5">
      <span>🔁</span> <code>toBe()</code> — Identité de référence (<code>===</code>)
    </div>
    <p class="opacity-85">
      Vérifie que les <strong>deux extrémités pointent vers la même chose</strong>. Pour les primitives (nombres, chaînes, booléens), c'est l'égalité de valeur.
    </p>

```typescript
const a = 100;
expect(compte.solde).toBe(100);   // ✔ même valeur

const memeObjet = compte;
expect(compte).toBe(memeObjet);   // ✔ même référence
```

  <div class="p-2 rounded bg-blue-500/15 text-[10px] font-semibold text-blue-800 dark:text-blue-200">
    👉 À utiliser pour : nombres, chaînes, booléens, <code>undefined</code>, <code>true</code>/<code>false</code>.
  </div>
  </div>

  <div class="p-3 rounded-xl bg-purple-500/10 border border-purple-500/20 space-y-2">
    <div class="font-bold text-purple-700 dark:text-purple-300 text-sm flex items-center gap-1.5">
      <span>🧬</span> <code>toEqual()</code> — Égalité profonde (structure)
    </div>
    <p class="opacity-85">
      Compare le <strong>contenu</strong> des objets et tableaux, champ par champ, peu importe la référence (rappel Séance 12 : identité ≠ égalité).
    </p>

```typescript
const livre1 = new Livre('1', '978-2', 'Clean Code', [], 3);
const memeContenu = new Livre('1', '978-2', 'Clean Code', [], 3);

expect(livre1).toBe(memeContenu);     // ✖ ÉCHEC ! 2 références
expect(livre1).toEqual(memeContenu); // ✔ Même contenu
```

  <div class="p-2 rounded bg-purple-500/15 text-[10px] font-semibold text-purple-800 dark:text-purple-200">
    👉 À utiliser pour : objets, tableaux, signaux (<code>articles()</code>), DTO.
  </div>
  </div>
</div>

<div class="mt-3 p-2 rounded-xl bg-rose-500/10 border border-rose-500/20 text-[11px] text-center text-rose-800 dark:text-rose-200 font-semibold">
  ⚠️ Piège classique : comparer deux objets avec <code>toBe()</code> échoue TOUJOURS, même si leur contenu est identique ! Règle simple : primitive ➔ <code>toBe</code>, objet ➔ <code>toEqual</code>.
</div>

<!--
Faites-leur deviner : "Si je crée deux Livres avec exactement les mêmes données,
sont-ils 'toBe' ?" Non ! Deux instances distinctes = deux références mémoire différentes.
C'est le rappel parfait de la Séance 12 (identité vs égalité de valeur).
-->

<style>
  pre code {
    font-size: 11px !important;
  }
</style>

---
layout: default
---

# Tester les Erreurs : <code>toThrow()</code> et <code>.rejects</code>

Nos exceptions métier typées sont des **contrats** : un test doit pouvoir prouver qu'elles se lèvent !

<div class="grid grid-cols-2 gap-2 mt-0 text-xs items-start">
  <div class="p-3 rounded-xl bg-blue-500/10 border border-blue-500/20 space-y-2">
    <div class="font-bold text-blue-700 dark:text-blue-300 text-sm flex items-center gap-1.5">
      <span>💥</span> Cas synchrone : <code>toThrow()</code>
    </div>
    <p class="opacity-85">
      On enveloppe l'appel dans une <strong>fonction fléchée</strong> : c'est elle qui sera surveillée par Vitest !
    </p>

```typescript
it('devrait refuser un retrait qui dépasse le solde', () => {
  const compte = new CompteBancaire('BE76', 100);

  // La fonction fléchée est l'espion :
  expect(() => compte.retirer(500))
    .toThrow(SoldeInsuffisantError);

  // Et l'état doit rester INTACT :
  expect(compte.solde).toBe(100);
});
```

  <div class="p-2 rounded bg-blue-500/15 text-[10px] font-semibold text-blue-800 dark:text-blue-200">
    On vérifie l'exception <strong>et</strong> l'invariant : le solde n'a pas bougé !
  </div>
  </div>

  <div class="p-3 rounded-xl bg-purple-500/10 border border-purple-500/20 space-y-2">
    <div class="font-bold text-purple-700 dark:text-purple-300 text-sm flex items-center gap-1.5">
      <span>⏳</span> Cas asynchrone : <code>.rejects</code>
    </div>
    <p class="opacity-85">
      Nos services Angular sont souvent <code>async</code> : on teste alors la <strong>promesse rejetée</strong>, avec le même <code>toThrow</code>.
    </p>

```typescript
it('devrait rejeter un doublon d identifiant', async () => {
  const doublon = new Livre('1', '978-X', 'Copie', [], 1);

  await expect(
    service.ajouterLivre(doublon)
  ).rejects.toThrow(/existe déjà/);
});
```

  <div class="p-2 rounded bg-purple-500/15 text-[10px] font-semibold text-purple-800 dark:text-purple-200">
    <code>await expect(...).rejects</code> : la promesse DOIT échouer, sinon le test échoue !
  </div>
  </div>
</div>

<div class="mt-3 p-2 rounded-xl bg-slate-500/5 border border-slate-500/15 text-[11px] text-center font-semibold">
  ✨ Réflexe professionnel : une erreur métier bien testée, c'est l'exception levée <strong>ET</strong> l'état inchangé <strong>ET</strong> aucune écriture envoyée à l'extérieur.
</div>

<!--
Insistez sur le réflexe complet en cas d'erreur :
1. La bonne exception est levée (typée !)
2. L'état de l'objet n'a pas bougé
3. Aucune dépendance externe n'a été sollicitée
Ce triple réflexe reviendra dans la démo BiblioTest et dans l'atelier !
-->

<style>
  pre code {
    font-size: 11px !important;
  }
</style>

---
layout: center
class: text-center
---

<div class="inline-flex items-center gap-2 px-3 py-1 mb-3 text-xs font-mono font-semibold rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
  PARTIE 04
</div>

# L'Isolation : Doublures, Mocks &amp; Espions
## Remplacer Dexie, le Réseau et le Navigateur par des Fausses Dépendances en RAM

<p class="opacity-70 text-sm max-w-xl mx-auto">
  Le cœur de la séance : comment tester un service qui dépend d'une base de données... sans aucune base de données ?
</p>

<!--
Partie 4 : Le concept le plus nouveau pour les étudiants : la doublure.
Prenez le temps de l'analogie du cascadeur : elle désamorce la peur du mot "mock".
-->

---
layout: default
---

# L'Analogie du Cascadeur de Cinéma 🎬

Sur un tournage, la star ne saute **jamais** elle-même du 4ᵉ étage. Le réalisateur engage un **cascadeur** :

<div class="grid grid-cols-12 gap-3 mt-3 text-xs items-start">
  <div class="col-span-4 p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 space-y-2">
    <div class="text-2xl">🌟</div>
    <h4 class="font-bold text-sm text-amber-700 dark:text-amber-300">La star = la vraie dépendance</h4>
    <p class="opacity-80 text-[11px]">
      C'est notre base <strong>Dexie.js</strong>, notre API REST, notre <code>localStorage</code>. Précieuse, lente à démarrer, et dangereuse à solliciter pour des essais : on ne la met <strong>jamais en risque</strong> pendant un test !
    </p>
  </div>

  <div class="col-span-4 p-3 rounded-xl bg-indigo-500/10 border border-indigo-500/20 space-y-2">
    <div class="text-2xl">🎭</div>
    <h4 class="font-bold text-sm text-indigo-700 dark:text-indigo-300">Le cascadeur = le mock</h4>
    <p class="opacity-80 text-[11px]">
      Même silhouette, même costume, <strong>même contrat</strong> (la même interface !) — mais il tourne la scène en mémoire vive, en quelques millisecondes, sans aucun risque.
    </p>
  </div>

  <div class="col-span-4 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 space-y-2">
    <div class="text-2xl">🎥</div>
    <h4 class="font-bold text-sm text-emerald-700 dark:text-emerald-300">Le plateau = le bac à sable de test</h4>
    <p class="opacity-80 text-[11px]">
      Si le cascadeur « se rate » (le test échoue), <strong>aucun blessé</strong> : on remet tout à zéro et on reprend la scène autant de fois que nécessaire (<code>beforeEach</code> !).
    </p>
  </div>
</div>

<div class="mt-3.5 p-2.5 rounded-xl bg-slate-500/5 border border-slate-500/15 text-xs text-center font-semibold">
  💡 Traduction technique : cascadeur = <code>vi.fn()</code> · costume = l'<code>interface</code> (Séance 8) · plateau = <code>TestBed</code> · et la star ne change <strong>pas une ligne</strong> de son scénario !
</div>

<!--
Cette analogie fonctionne à merveille :
- Le cascadeur respecte le même contrat que la star (l'interface !)
- Personne ne blesse la star pendant les répétitions (Dexie reste intact)
- Chaque scène peut être rejouée à l'identique (beforeEach = décor reconstitué)
-->

---
layout: default
---

### L'Architecture de l'Isolation : Un Contrat, Deux Implémentations

Le service ne connaît **que le contrat**. Qui l'implémente en coulisse, il s'en moque — et c'est ça qui rend le test possible :

<div class="grid grid-cols-12 gap-3 mt-2 text-xs items-start">
  <div class="col-span-7 p-2 rounded-xl bg-slate-500/5 border border-slate-500/15">

```mermaid {scale: 0.68}
flowchart TB
    SVC["🏛️ BiblioService<br/><i>Signal-First · injecte le contrat (S11/S14)</i>"]
    ITF["📜 ILivreRepository<br/><b>LE CONTRAT (interface, S8)</b><br/>getAll() · save()"]
    DEX["💾 DexieLivreRepository<br/><i>PRODUCTION<br/>Vraie base IndexedDB · disque réel</i>"]
    MOCK["🎭 Mock en RAM (vi.fn())<br/><i>TEST<br/>Réponses programmées · 0 ms</i>"]

    SVC -->|"inject(LIVRE_REPOSITORY)"| ITF
    ITF -.->|"en production"| DEX
    ITF -.->|"en test (useValue)"| MOCK

    style SVC fill:#3b82f615,stroke:#3b82f6,stroke-width:1.5px
    style ITF fill:#8b5cf615,stroke:#8b5cf6,stroke-width:2px
    style DEX fill:#f59e0b15,stroke:#f59e0b,stroke-width:1.5px
    style MOCK fill:#10b98125,stroke:#10b981,stroke-width:2px
```

  </div>

  <div class="col-span-5 space-y-2">
    <div class="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/20">
      <strong class="text-amber-700 dark:text-amber-300">💾 En production :</strong>
      <p class="text-[10px] opacity-80 mt-1">Angular injecte <code>DexieLivreRepository</code> : les données partent réellement sur le disque (Séance 19).</p>
    </div>
    <div class="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
      <strong class="text-emerald-700 dark:text-emerald-300">🎭 En test :</strong>
      <p class="text-[10px] opacity-80 mt-1">On fournit la doublure à la place — <strong>même mécanisme d'injection</strong> (Séance 14), autre valeur. Le service ne change <strong>pas d'une ligne</strong> !</p>
    </div>
    <div class="p-2.5 rounded-xl bg-purple-500/10 border border-purple-500/20">
      <strong class="text-purple-700 dark:text-purple-300">📜 Le pivot :</strong>
      <p class="text-[10px] opacity-80 mt-1">C'est l'<strong>interface</strong> (Séance 8) qui rend la substitution possible. Sans contrat, pas de cascadeur !</p>
    </div>
  </div>
</div>

<!--
Faites le lien explicite avec la Séance 19 : le BiblioService y parlait directement à Dexie.
Découplé derrière ILivreRepository, il devient testable !
Une seule chose change entre production et test : la valeur injectée.
-->

---
layout: default
---

# <code>vi.fn()</code> : La Doublure Programmable

`vi.fn()` crée une **espionne** : une fausse fonction qui enregistre chaque appel et répond ce que vous lui dictez :

<div class="grid grid-cols-12 gap-3 mt-1 text-xs items-start">
  <div class="col-span-7">

```typescript {maxHeight:'300px'}
import { vi } from 'vitest';

// 1. Fabriquer la doublure : même silhouette
//    que l'interface ILivreRepository !
const mockRepo = {
  getAll: vi.fn(),
  save:   vi.fn()
};

// 2. Programmer ses réponses (ARRANGE) :
mockRepo.getAll.mockResolvedValue([
  new Livre('1', '978-2', 'Clean Code', [], 3),
  new Livre('2', '978-0', 'Design Patterns', [], 2)
]);
mockRepo.save.mockResolvedValue(undefined);

// 3. Le service l'utilise comme si de rien n'était :
await service.recharger();   // → lit les faux livres

// 4. Et l'espionne a TOUT enregistré :
mockRepo.save.mock.calls;    // historique des appels
```

  </div>

  <div class="col-span-5 space-y-2">
    <div class="p-3 rounded-xl bg-indigo-500/10 border border-indigo-500/20">
      <h4 class="font-bold text-indigo-700 dark:text-indigo-300 text-xs mb-1">🎭 Deux rôles en un</h4>
      <ul class="space-y-1 text-[10px] opacity-85">
        <li><strong>Doublure :</strong> elle <em>répond</em> — on programme sa valeur de retour avec <code>mockResolvedValue(...)</code>.</li>
        <li><strong>Espionne :</strong> elle <em>enregistre</em> — chaque appel, avec ses arguments exacts, est consigné dans <code>.mock.calls</code>.</li>
      </ul>
    </div>
    <div class="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
      <h4 class="font-bold text-emerald-700 dark:text-emerald-300 text-xs mb-1">⚡ Tout vit en RAM</h4>
      <p class="text-[10px] opacity-85">
        Aucun disque, aucun réseau, aucun navigateur : les réponses sont instantanées. C'est ce qui rend le test <strong>rapide</strong> (critère <em>Fast</em>) et <strong>répétable</strong> à l'infini.
      </p>
    </div>
    <div class="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-[10px]">
      💡 Bonus : on peut même simuler une <strong>panne</strong> — <code>mockRejectedValue(new Error('DB hors ligne'))</code> — pour vérifier la résilience de nos services, ce qu'une vraie base ne permet jamais !
    </div>
  </div>
</div>

<!--
Insistez sur la double casquette :
1. Elle RÉPOND (c'est la doublure : mockResolvedValue)
2. Elle TÉMOIGNE (c'est l'espionne : .mock.calls)
Le point bonus "simuler une panne" marque beaucoup les étudiants :
aucune vraie base de données ne permet de tester un crash à la demande !
-->

---
layout: default
---

## Vérifier les Interactions : le Mock comme Témoin

L'espionne a tout enregistré — il ne reste qu'à l'interroger dans la phase **ASSERT** :

<div class="mt-3 text-xs">

| Assertion | Question posée à l'espionne | Exemple d'usage |
| :--- | :--- | :--- |
| <code>toHaveBeenCalled()</code> | « La dépendance a-t-elle été sollicitée ? » | Le <em>save</em> a bien suivi l'ajout d'un livre valide. |
| <code>toHaveBeenCalledWith(args)</code> | « Avec <strong>quels arguments exacts</strong> ? » | Le bon livre (et pas un autre) a été envoyé au stockage. |
| <code>toHaveBeenCalledTimes(n)</code> | « Combien de fois, exactement ? » | Une seule écriture, pas deux (protection anti-doublons). |
| <code>not.toHaveBeenCalled()</code> | « N'a-t-elle <strong>jamais</strong> été appelée ? » | ⭐ Erreur métier détectée ➔ <strong>aucune</strong> écriture n'a eu lieu ! |

</div>

<div class="mt-4 grid grid-cols-12 gap-3 text-xs items-start">
  <div class="col-span-7">

```typescript
it('erreur métier ➔ AUCUNE écriture vers l extérieur', async () => {
  // ARRANGE : le catalogue contient déjà le livre '1'
  mockRepo.getAll.mockResolvedValue(fauxLivres);
  await service.recharger();
  // ACT : tentative d'ajout d'un doublon (doit échouer)
  await expect(service.ajouterLivre(doublon))
    .rejects.toThrow(/existe déjà/);
  // ASSERT : la preuve de sécurité !
  expect(mockRepo.save).not.toHaveBeenCalled();
});
```

  </div>

  <div class="col-span-5 p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 space-y-2">
    <div class="font-bold text-rose-700 dark:text-rose-300 text-sm">🛡️ La preuve de sécurité</div>
    <p class="opacity-80 text-[11px]">
      Quand une règle métier rejette une opération, on ne vérifie pas seulement l'exception — on prouve que <strong>rien n'a fuiter vers l'extérieur</strong>.
    </p>
    <p class="opacity-80 text-[11px]">
      Sans cette assertion, un bug pourrait écrire la donnée en base <em>puis</em> lever l'erreur : la base serait polluée, et le test resterait vert !
    </p>
  </div>
</div>

<!--
Cette slide prépare directement la démo BiblioTest :
le scénario 3 utilise exactement .rejects + not.toHaveBeenCalled().
Montrez pourquoi c'est une preuve forte : l'exception seule ne suffit pas,
il faut garantir qu'aucune écriture n'a eu lieu avant l'échec.
-->

<style>
  pre code {
    font-size: 11px !important;
  }
</style>

---
layout: center
class: text-center
---

<div class="inline-flex items-center gap-2 px-3 py-1 mb-3 text-xs font-mono font-semibold rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
  PARTIE 05
</div>

# Les Pièges à Éviter : 5 Anti-Patterns
## Reconnaître les Erreurs Classiques... et les Corriger Avant Qu'elles Deviennent des Habitudes

<p class="opacity-70 text-sm max-w-xl mx-auto">
  Maintenant que vous connaissez les bonnes pratiques, apprenez à repérer au premier coup d'œil ce qui rend une suite de tests fragile.
</p>

<!--
Partie 5 : le regard critique.
Ce tableau protège les étudiants des erreurs que tout débutant commet
pendant ses premières semaines de tests.
Ils le reverront en PNG récapitulatif à la fin du cours.
-->

---
layout: default
---

### Les 5 Anti-Patterns du Test Unitaire

<div class="mt-3 text-xs">

| # | Anti-pattern | Pourquoi c'est un piège | La bonne pratique |
| :---: | :--- | :--- | :--- |
| **1** | **Le test fourre-tout** — plusieurs actions dans un même <code>it()</code> | Quand il échoue, impossible de savoir <em>quelle</em> action a cassé. Le message d'erreur devient illisible. | <strong>1 <code>it</code> = 1 comportement</strong> : un ACT unique par test, AAA strict. |
| **2** | **L'état partagé** — réutiliser une instance mutée entre les tests | Échecs en cascade : le test 4 plante parce que le test 2 a modifié l'objet. L'ordre d'exécution devient une loterie. | <code>beforeEach()</code> : <strong>objet neuf</strong> à chaque test, décor reconstitué. |
| **3** | **Tester le mock** — vérifier ce que la doublure retourne au lieu du service | Le test passe... mais ne prouve rien sur votre code métier ! Le mock est un <em>outil</em>, pas une cible. | On teste le <strong>sujet</strong> (le service) ; le mock n'est là que pour l'isoler. |
| **4** | **Le <code>try/catch</code> manuel** — attraper l'erreur à la main puis <code>expect(true).toBe(true)</code> | Le test reste vert même si l'exception ne se lève <strong>jamais</strong> : le <code>catch</code> avale tout silencieusement. | <code>.toThrow()</code> / <code>.rejects.toThrow()</code> : c'est Vitest qui vérifie l'échec. |
| **5** | **Sonder les tripes** — accéder aux attributs <code>private</code> ou au DOM interne | Le test casse à chaque refactor innocent : il est soudé aux détails d'implémentation, pas au comportement. | Tester le <strong>contrat public</strong> uniquement (encapsulation, Séance 5). |

</div>

<div class="mt-4 p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs text-center font-semibold text-emerald-800 dark:text-emerald-200">
  💡 Réflexe de relecture : un bon test se lit comme une <strong>phrase métier</strong> (« devrait rejeter un doublon sans jamais écrire »). Si le vôtre ne se lit pas ainsi, il appartient probablement à l'une de ces 5 lignes.
</div>

<!--
Passez le tableau ligne par ligne avec des exemples vécus :
L'anti-pattern 2 est celui qu'ils commettront TOUS la première semaine.
L'anti-pattern 4 est un grand classique : le test vert qui ne teste rien !
Terminez sur le réflexe de relecture : le titre du test doit se lire comme une phrase.
-->

---
layout: center
class: text-center
---

<div class="inline-flex items-center gap-2 px-3 py-1 mb-3 text-xs font-mono font-semibold rounded-full bg-blue-500/10 text-blue-500 border border-blue-500/20">
  PARTIE 06
</div>

# Démonstration : BiblioTest
## Tester le BiblioService (Séance 19) sans jamais toucher au disque

<p class="opacity-70 text-sm max-w-xl mx-auto">
  Un terminal, une console : 3 scénarios métier vérifiés en 42 ms, puis un bug volontaire attrapé en rouge.
</p>

<!--
Partie 6 : La démo concrète — courte, visible et parlante.
Pas d'interface graphique ici : tout se joue dans l'éditeur et la console Vitest,
et c'est justement ce qui doit marquer les étudiants : la preuve se lit en 2 secondes.
Reprenez le BiblioService de la Séance 19 pour la continuité avec le Bloc D.
-->

---
layout: default
---

# BiblioTest : Chaque Étape = Un Concept du Cours

<div class="mt-3 text-xs">

| Dans la console | Le concept du cours en action |
| :--- | :--- |
| **`ng test` ➔ 3 ✔ verts en 42 ms** | Vitesse et isolation : aucun clic, aucun disque, aucun navigateur. (Partie 01) |
| **Le mock répond en RAM via `TestBed`** | <code>vi.fn()</code> + DIP : le service ne voit aucune différence avec le vrai Dexie. (Parties 02 & 04) |
| **Doublon rejeté : `save` jamais appelé** | Règle métier + <code>not.toHaveBeenCalled()</code> : preuve qu'aucune écriture n'a eu lieu. (Parties 03 & 04) |
| **On casse le code ➔ rouge précis** | Le filet de sécurité : fichier, ligne, attendu/reçu — la régression est attrapée en 0,1 s. (Partie 01) |
| **On répare ➔ tout reverdit** | Preuve formelle : rien n'est cassé ailleurs dans l'application. (Synthèse) |

</div>

<div class="mt-3 p-2.5 rounded-xl bg-blue-500/10 border border-blue-500/20 text-xs">
  💡 <strong>Architecture en 3 fichiers + le spec :</strong> l'entité <code>livre.entity.ts</code> (Séance 19), le contrat <code>ILivreRepository</code>, le service <code>biblio.service.ts</code> — et notre nouveau fichier <code>biblio.service.spec.ts</code>.
</div>

<!--
Déroulé conseillé en direct (5 minutes maximum) :
1. Montrez le service : il ressemble exactement à celui de la Séance 19, mais découplé par une interface.
2. Lancez ng test : la console passe au vert instantanément. Commentez la vitesse !
3. Cassez volontairement la règle anti-doublon dans le service, sauvegardez : la console passe au rouge, toute seule.
4. Lisez le message d'erreur à voix haute : fichier, ligne, attendu, reçu.
5. Réparez, sauvegardez : tout reverdit. Le bug n'atteindra jamais la production !
-->

---
layout: default
---

## Étape 1 : Le Code sous Test (Contrat + Service)

Reprenez le `BiblioService` de la Séance 19, découplé de Dexie par une interface (DIP, Séance 11) :

<div class="grid grid-cols-12 gap-3 mt-1 text-xs items-start">
  <div class="col-span-5">
    <div class="font-bold text-blue-600 dark:text-blue-400 mb-1">1. Le contrat de persistance</div>

```typescript {maxHeight:'300px'}
// livre-repository.interface.ts
import { InjectionToken }
  from '@angular/core';
import { Livre } from './livre.entity';

export interface ILivreRepository {
  getAll(): Promise<Livre[]>;
  save(livre: Livre): Promise<void>;
}

// Clé d'accès pour l'injecteur Angular :
export const LIVRE_REPOSITORY =
  new InjectionToken<ILivreRepository>(
    'LIVRE_REPOSITORY');
```

  <div class="p-2.5 rounded-xl bg-purple-500/10 border border-purple-500/20 text-[10px] mt-1">
    En production, ce contrat sera branché sur <strong>Dexie.js</strong>. En test, sur notre doublure. Le service, lui, ne change <strong>pas une ligne</strong> !
  </div>
  </div>

  <div class="col-span-7">
    <div class="font-bold text-emerald-600 dark:text-emerald-400 mb-1">2. Le service Signal-First sous test</div>

```typescript {maxHeight:'300px'}
// biblio.service.ts
@Injectable({ providedIn: 'root' })
export class BiblioService {
  private readonly repository =
    inject(LIVRE_REPOSITORY); // DIP (S11)

  readonly livres = signal<Livre[]>([]);

  // Signal dérivé (S13) :
  readonly totalExemplaires = computed(() =>
    this.livres().reduce(
      (acc, l) => acc + l.nbExemplaires, 0));

  async recharger(): Promise<void> {
    this.livres.set(
      await this.repository.getAll());
  }

  async ajouterLivre(livre: Livre): Promise<void> {
    // Règle métier : pas de doublon d'identifiant
    if (this.livres().some(
        l => l.id === livre.id)) {
      throw new Error(
        `Un livre avec l'id ${livre.id} existe déjà`);
    }
    await this.repository.save(livre);
    this.livres.update(
      liste => [...liste, livre]);
  }
}
```

  </div>
</div>

<!--
L'entité Livre (avec ses invariants) est celle de la Séance 19 : inutile de la recoder ici.
Seule nouveauté : la persistance passe par le contrat ILivreRepository au lieu de parler à Dexie directement.
C'est ce petit découplage qui rend le service testable !
-->

<style>
  pre code {
    font-size: 11px !important;
  }
</style>

---
layout: default
---

## Étape 2 : La Doublure et le Bac à Sable (`TestBed`)

Le fichier de test prépare un environnement 100% mémoire à chaque scénario :

<div class="grid grid-cols-12 gap-3 mt-1 text-xs items-start">
  <div class="col-span-7">

```typescript {maxHeight:'320px'}
// biblio.service.spec.ts
import { describe, it, expect,
         beforeEach, vi } from 'vitest';
import { TestBed } from '@angular/core/testing';
import { BiblioService } from './biblio.service';
import { LIVRE_REPOSITORY }
  from './livre-repository.interface';
import { Livre } from './livre.entity';

describe('BiblioService', () => {
  let service: BiblioService;
  let mockRepo: {
    getAll: ReturnType<typeof vi.fn>;
    save:   ReturnType<typeof vi.fn>;
  };

  // Jeu de données de test standard :
  const fauxLivres = [
    new Livre('1', '978-2', 'Clean Code',
              ['Informatique'], 3),
    new Livre('2', '978-0', 'Design Patterns',
              ['Architecture'], 2)
  ];

  beforeEach(() => {
    // 1. La doublure : 2 espionnes en RAM
    mockRepo = { getAll: vi.fn(), save: vi.fn() };

    // 2. Le bac à sable Angular :
    TestBed.configureTestingModule({
      providers: [
        BiblioService,
        // 3. Substitution magique :
        { provide: LIVRE_REPOSITORY,
          useValue: mockRepo }
      ]
    });
    service = TestBed.inject(BiblioService);
  });
```

  </div>

  <div class="col-span-5 space-y-2">
    <div class="p-3 rounded-xl bg-indigo-500/10 border border-indigo-500/20">
      <h4 class="font-bold text-indigo-700 dark:text-indigo-300 text-xs mb-1">⚙️ Le rôle du `TestBed`</h4>
      <p class="text-[11px] opacity-85 leading-relaxed">
        C'est le <strong>bac à sable officiel d'Angular</strong> : il recrée un mini-injecteur de dépendances. Quand <code>BiblioService</code> réclame son <code>LIVRE_REPOSITORY</code>, Angular lui fournit docilement notre doublure <code>vi.fn()</code> au lieu du vrai Dexie !
      </p>
    </div>
    <div class="p-1 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
      <h4 class="font-bold text-emerald-700 dark:text-emerald-300 text-xs mb-1">🎭 La substitution en 1 ligne</h4>
      <p class="text-[11px] opacity-85 leading-relaxed">
        <code>&#123; provide: LIVRE_REPOSITORY, useValue: mockRepo &#125;</code><br/>
        <strong>Même mécanisme qu'en production</strong> (Séance 14) — seule la valeur fournie change. Aucune ligne du service n'a été modifiée pour le test !
      </p>
    </div>
    <div class="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-[10px]">
      ⚠️ Tout est dans <code>beforeEach</code> : chaque test repart d'une doublure <strong>vierge</strong> — indépendance garantie !
    </div>
  </div>
</div>

<!--
Faites observer aux étudiants que le service n'est jamais modifié pour être testé.
La seule différence entre la production et le test : la ligne "provide / useValue" !
-->

<style>
  pre code {
    font-size: 11px !important;
  }
</style>

---
layout: default
---

## Étape 3 : Trois Scénarios Métier, Trois Vérifications

```typescript {maxHeight:'450px'}
  // Scénario 1 : l'état initial est sain
  it('devrait démarrer avec un catalogue vide', () => {
    expect(service.livres()).toEqual([]);
    expect(service.totalExemplaires()).toBe(0);
  });

  // Scénario 2 : le chargement met à jour le signal ET son dérivé
  it('devrait charger les livres et recalculer le computed', async () => {
    // 1. ARRANGE : le mock répond avec nos faux livres
    mockRepo.getAll.mockResolvedValue(fauxLivres);

    // 2. ACT
    await service.recharger();

    // 3. ASSERT : signal source + dérivé (3 + 2 = 5)
    expect(mockRepo.getAll).toHaveBeenCalledTimes(1);
    expect(service.livres()).toEqual(fauxLivres);
    expect(service.totalExemplaires()).toBe(5);
  });

  // Scénario 3 : la règle métier protège la base
  it('devrait rejeter un doublon SANS jamais appeler save()', async () => {
    mockRepo.getAll.mockResolvedValue(fauxLivres);
    await service.recharger();

    const doublon = new Livre('1', '978-X', 'Titre Copie', [], 1);

    // L'ajout doit échouer avec l'erreur métier attendue :
    await expect(service.ajouterLivre(doublon))
      .rejects.toThrow(/existe déjà/);

    // PREUVE DE SÉCURITÉ : aucune écriture n'a eu lieu !
    expect(mockRepo.save).not.toHaveBeenCalled();
  });
});
```

<!--
Décrivez chaque test en lisant son titre à voix haute : "devrait rejeter un doublon sans jamais appeler save".
Le titre du test est une spécification métier lisible par le client !
Faites remarquer que le scénario 3 combine .rejects.toThrow() (Partie 03)
et not.toHaveBeenCalled() (Partie 04) : tout le cours s'emboîte.
-->

<style>
  pre code {
    font-size: 12px !important;
  }
</style>

---
layout: default
---

## Étape 4 : `ng test` — La Console Verte

Une seule commande suffit :

```bash
ng test
```

<div class="mt-3 p-3 rounded-xl bg-slate-900 border border-slate-700 font-mono text-[11px] text-slate-100 shadow-xl">
  <div class="text-amber-400 font-bold mb-1">DEV v4.1.12 /home/cchiodo/EAFC/POO/Séance 21</div>
  <div class="opacity-80">Watch mode enabled. Watching for file changes...</div>
  <div class="mt-2 text-slate-300">
    <span class="text-emerald-400 font-bold">✓</span> |biblio.service.spec.ts| (3 tests) <span class="text-slate-400">42ms</span><br/>
    &nbsp;&nbsp;<span class="text-emerald-400">✔</span> devrait démarrer avec un catalogue vide<br/>
    &nbsp;&nbsp;<span class="text-emerald-400">✔</span> devrait charger les livres et recalculer le computed<br/>
    &nbsp;&nbsp;<span class="text-emerald-400">✔</span> devrait rejeter un doublon SANS jamais appeler save()<br/>
  </div>
  <div class="mt-3 p-1.5 rounded bg-emerald-950/80 border border-emerald-500/50 text-emerald-300 font-bold">
    Test Files  1 passed (1) · Tests  3 passed (3) · Duration 42ms
  </div>
</div>

<div class="mt-4 grid grid-cols-2 gap-3 text-xs">
  <div class="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-center font-semibold text-emerald-800 dark:text-emerald-200">
    ⚡ 3 scénarios métier complexes vérifiés en <strong>42 millisecondes</strong> — aucun clic humain n'égalera jamais cette vitesse.
  </div>
  <div class="p-2.5 rounded-xl bg-blue-500/10 border border-blue-500/20 text-center font-semibold text-blue-800 dark:text-blue-200">
    👀 Rien à « voir » dans un navigateur : la preuve se lit dans la console. Vert = le contrat métier est respecté !
  </div>
</div>

<!--
Faites savourer le résultat vert !
Insistez : en mode watch, Vitest rejoue ces tests à CHAQUE Ctrl+S.
C'est le filet de sécurité permanent dont on parlait en Partie 01.
-->

---
layout: default
---

## Étape 5 : Cassons Volontairement 

**Introduisons un bug** pour voir le filet de sécurité en action.

<div class="grid grid-cols-12 gap-3 mt-1 text-xs items-start">
  <div class="col-span-5 space-y-2">
    <div class="font-bold text-rose-600 dark:text-rose-400 mb-1">🛠️ Le bug volontaire</div>

```typescript
// Dans biblio.service.ts, un développeur
// pressé SUPPRIME la règle anti-doublon :

async ajouterLivre(livre: Livre): Promise<void> {
  // ❌ if (this.livres().some(...)) throw ...
  await this.repository.save(livre);
  this.livres.update(
    liste => [...liste, livre]);
}
```

  <div class="p-2.5 rounded-xl bg-rose-500/10 border border-rose-500/20 text-[10px]">
    <strong>Ctrl+S</strong> et… on n'a même pas besoin de regarder : le mode watch rejoue les tests <strong>immédiatement</strong>. La console parle toute seule !
  </div>
  </div>

  <div class="col-span-7">
    <div class="font-bold text-rose-600 dark:text-rose-400 mb-1">🔴 La console passe au rouge, avec un diagnostic chirurgical :</div>

<div class="p-3 rounded-xl bg-slate-900 border border-rose-500/50 font-mono text-[10.5px] text-slate-100 shadow-xl">
  <div class="mt-1">
    <span class="text-rose-400 font-bold">✗</span> |biblio.service.spec.ts| (3 tests | 1 failed) <span class="text-slate-400">45ms</span><br/>
    &nbsp;&nbsp;<span class="text-emerald-400">✔</span> devrait démarrer avec un catalogue vide<br/>
    &nbsp;&nbsp;<span class="text-emerald-400">✔</span> devrait charger les livres et recalculer le computed<br/>
    &nbsp;&nbsp;<span class="text-rose-400 font-bold">×</span> devrait rejeter un doublon SANS jamais appeler save()<br/>
  </div>
  <div class="mt-2 p-2 rounded bg-rose-950/60 border border-rose-500/40 text-rose-300">
    &nbsp;&nbsp;FAIL : expected promise to reject with /existe déjà/<br/>
    &nbsp;&nbsp;but it resolved successfully<br/>
    &nbsp;&nbsp;➔ expected "save" not to be called — appelée 1 fois<br/>
    &nbsp;&nbsp;❯ biblio.service.spec.ts:58:5
  </div>
  <div class="mt-2 p-1.5 rounded bg-rose-950/80 border border-rose-500/50 text-rose-300 font-bold">
    Tests  2 passed | 1 failed (3)
  </div>
</div>

  </div>
</div>

<div class="mt-3 p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs text-center font-semibold text-emerald-800 dark:text-emerald-200">
  ✅ On remet la règle métier, <kbd>Ctrl+S</kbd>… tout reverdit. <strong>Le bug n'atteindra jamais la production</strong> : le test a désigné le fichier, la ligne, l'attendu et le reçu — sans qu'aucun humain n'ouvre le navigateur !
</div>

<!--
LE moment fort de la séance : les étudiants voient le rouge "en direct".
Lisez le message d'erreur à voix haute : fichier, ligne, ce qui était attendu, ce qui a été reçu.
Deux preuves simultanées : la promesse n'a pas rejeté, ET save a été appelée 1 fois au lieu de 0.
Réparez en direct : tout reverdit instantanément. C'est ça, le filet de sécurité !
-->
<style>
  pre code {
    font-size: 11px !important;
  }
</style>


---
layout: center
class: text-center
---

<div class="inline-flex items-center gap-2 px-3 py-1 mb-3 text-xs font-mono font-semibold rounded-full bg-blue-500/10 text-blue-500 border border-blue-500/20">
  PARTIE 07
</div>

# Synthèse & Clôture du Bloc F
## Tableau Récapitulatif & Pont vers la Séance 22

<p class="opacity-70 text-sm max-w-xl mx-auto">
  Bilan des techniques de test unitaire et préparation du projet intégrateur.
</p>

<!--
Dernière étape : synthèse générale et clôture officielle du Bloc F (Tests Unitaires).
-->

---
layout: default
---

###### Tableau Récapitulatif : Tests Unitaires & POO

<div class="mt-2 text-xs">

| Mécanisme / Concept | Rôle technique | Règle d'or en POO |
| :--- | :--- | :--- |
| **Test unitaire** | Éprouve une classe en isolation, en &lt; 5 ms. | Le miroir de votre architecture : SRP et DIP respectés = test facile. |
| **`describe` / `it` / `beforeEach`** | Organisation du fichier <code>.spec.ts</code>. | <code>beforeEach</code> = objet neuf à chaque test : indépendance garantie. |
| **Pattern AAA** | Arrange (préparer), Act (agir), Assert (vérifier). | Une seule action par test ; si l'Arrange est long, la classe est trop complexe. |
| **`toBe()` vs `toEqual()`** | Référence (===) vs égalité profonde. | <code>toEqual</code> pour tout objet, tableau ou DTO (rappel S12). |
| **`toThrow(Error)`** | Vérifie la levée d'une exception typée. | Envelopper dans une fonction fléchée ; vérifier l'invariant intact (S10). |
| **`vi.fn()` (mock)** | Doublure programmable en RAM. | Implémente le même contrat que la vraie dépendance (interfaces, S08). |
| **`toHaveBeenCalled` / `not`** | Vérifie les interactions avec la doublure. | En cas d'erreur métier : aucune écriture ne doit partir vers l'extérieur. |
| **`TestBed` + `provide/useValue`** | Substitution de dépendance officielle Angular. | Même mécanisme qu'en production (S14) — le service ne change pas d'une ligne. |

</div>

<!--
Prenez 2 minutes pour parcourir chaque ligne :
c'est la fiche de synthèse idéale pour l'examen et pour le projet intégrateur.
-->

---
layout: default
---

# 🚀 Clôture du Bloc F & Cap sur la Séance 22 !

Félicitations ! Vous savez désormais <strong>prouver</strong> que votre code fonctionne :

<div class="grid grid-cols-2 gap-3 mt-3 text-xs">
  <div class="p-3 rounded-xl bg-slate-500/5 border border-slate-500/15">
    <strong class="text-emerald-600 dark:text-emerald-400 font-bold">Acquis du jour (Séance 21) :</strong>
    <ul class="list-disc list-inside mt-1.5 space-y-1 opacity-80">
      <li>Sortie du test manuel : la preuve se lit dans la console, en millisecondes.</li>
      <li>Testabilité = miroir de la POO : encapsulation, interfaces, DIP et injection s'emboîtent.</li>
      <li>Pattern AAA et assertions essentielles (<code>toBe</code> vs <code>toEqual</code>, <code>toThrow</code>).</li>
      <li>Doublures <code>vi.fn()</code> : isoler Dexie et simuler même les pannes.</li>
      <li>Un service Angular 22 Signal-First testé de bout en bout — rouge, diagnostic, vert !</li>
    </ul>
  </div>

  <div class="p-3 rounded-xl bg-purple-500/10 border border-purple-500/20">
    <strong class="text-purple-600 dark:text-purple-400 font-bold">À venir en Séance 22 : Le Projet Intégrateur (Bloc G)</strong>
    <ul class="list-disc list-inside mt-1.5 space-y-1 opacity-80">
      <li><strong>Libre</strong> de travailler sur votre projet.</li>
    </ul>
  </div>
</div>

<div class="mt-5 text-center text-xs font-mono opacity-60">
  Séance 21 terminée · Bloc F validé
</div>

<!--
Félicitez chaleureusement les étudiants.
Ils disposent désormais de la panoplie complète du développeur professionnel :
ils ne se contentent plus de faire marcher le code par hasard,
ils savent le concevoir proprement et prouver scientifiquement qu'il fonctionne !
Ouvrez la session de questions/réponses et encouragez-les à rejouer la démo BiblioTest sur leur poste.
-->
