# Séance 21 — Tests Unitaires en Isolation

**Cours de programmation orientée objet — Bachelier en informatique (EAFC)**  
**Stack technique : TypeScript 5+, Angular 22 (approche signal-first), Vitest**

---

## Objectifs pédagogiques

À l'issue de cette séance, l'étudiant est en mesure de :

1. **Sortir du test manuel et comprendre la valeur des tests automatisés** : expliquer pourquoi l'industrie investit massivement dans les tests, analyser la loi du coût exponentiel d'un bogue, situer le test unitaire dans la pyramide des tests et concevoir une suite de tests comme un filet de sécurité.
2. **Découvrir l'anatomie d'un test unitaire moderne avec Vitest** : maîtriser le framework **Vitest** (standard officiel d'Angular 22), structurer une suite de spécifications au moyen des blocs `describe`, `it` et `beforeEach`, et appliquer la convention de nommage `.spec.ts`.
3. **Appliquer méthodiquement le pattern AAA (*Arrange, Act, Assert*)** : structurer chaque test autour d'une action unique et d'une preuve claire se lisant comme une spécification métier, et distinguer rigoureusement les assertions `toBe()` et `toEqual()`.
4. **Isoler les dépendances grâce aux doublures et mocks (`vi.fn()`)** : remplacer les accès au disque (Dexie.js), les appels réseau ou les APIs du navigateur par des doublures programmables vivant intégralement en mémoire vive (RAM), en s'appuyant sur les interfaces et le `TestBed` d'Angular.
5. **Vérifier les interactions et tester les exceptions métier** : interroger une fonction espionne (`toHaveBeenCalled()`, `toHaveBeenCalledWith()`, `toHaveBeenCalledTimes()`, `not.toHaveBeenCalled()`) et prouver le déclenchement contrôlé des exceptions synchrones (`toThrow()`) comme asynchrones (`.rejects.toThrow()`).
6. **Prouver la fiabilité d'un service Angular Signal-First complet** : réaliser la démonstration **BiblioTest**, observer la validation verte en console, provoquer volontairement une régression pour analyser le diagnostic chirurgical en rouge, puis réparer le code et confirmer le retour au vert.

---

## Partie 00 — Le cheminement : d'où venons-nous ?

Cette séance ouvre le **Bloc F** de notre cursus de Programmation Orientée Objet, consacré à la fiabilité logicielle et aux **tests unitaires**. Avant d'écrire notre première assertion, replaçons cette étape dans la progression globale du semestre :

- **Blocs A & B (Séances 5 à 12) — Fondamentaux & Qualité architecturale** : nous avons posé les bases de la modélisation objet : l'encapsulation et la protection des invariants (`private`, séance 5), l'héritage et le polymorphisme (séances 6-7), l'abstraction et les contrats par `interface` (séance 8), la composition (séance 9), la gestion typée des exceptions (séance 10), les principes **SOLID** dont la responsabilité unique (SRP) et l'inversion de dépendance (DIP, séances 10-11), ainsi que la distinction entre identité et immutabilité (séance 12).
- **Bloc C (Séances 13 à 15) — Architecture réactive Angular Signal-First** : nous avons découvert la réactivité synchrone et prévisible grâce aux signaux (`signal()`, `computed()`), les services injectables via l'injection de dépendances (DI), les *Signal Forms* et le routage SPA.
- **Blocs D & E (Séances 16 à 20) — Persistance & Périphériques matériels** : nous avons connecté nos applications au monde extérieur : sérialisation et DTO (séance 16), consommation d'APIs REST via `httpResource` (séance 17), stockage local avec `LocalStorage` et base de données structurée **Dexie.js** (séances 18-19), puis accès aux capteurs mobiles avec Capacitor (séance 20).

### Pourquoi les tests arrivent-ils à ce stade précis du cursus ?

Aborder les tests unitaires dès la première semaine de cours conduirait à écrire des exercices artificiels et ennuyeux (du type vérifier que $1 + 1 = 2$). Pour tester intelligemment, il fallait d'abord disposer d'une architecture riche à éprouver :
- des **entités métier** dotées de règles d'invariants strictes (Blocs A/B) ;
- des **services injectables** pilotant des signaux réactifs (Bloc C) ;
- des **dépendances externes** coûteuses comme la base de données Dexie.js (Bloc D).

Nous disposons désormais du terrain d'expérimentation idéal pour comprendre la véritable puissance de l'**isolation**.

> [!NOTE]
> **Précision importante pour dédramatiser :**  
> Dans cette séance, rien n'est visuel dans un navigateur : tout se joue dans l'éditeur de code et dans la console. Et c'est une excellente nouvelle : la preuve de fonctionnement sera instantanée, lisible et mathématiquement indiscutable.

---

### La grande question de la séance 21 : sortir du cycle manuel

Posez-vous la question suivante : *comment vérifiez-vous actuellement que votre code fonctionne lorsque vous ajoutez une fonctionnalité ou corrigez une erreur ?*

```
┌─────────────────────────────────────────────────────────────────────────┐
│             LE CYCLE MANUEL DU DÉVELOPPEUR (LENT & FAILLIBLE)           │
├─────────────────────────────────────────────────────────────────────────┤
│ 1. Modifier 3 lignes de code TypeScript                                 │
│ 2. Attendre la recompilation de l'application                           │
│ 3. Actualiser le navigateur web (F5)                                    │
│ 4. Se connecter avec un faux compte de démonstration                    │
│ 5. Cliquer sur Menu ➔ Sous-menu ➔ Formulaire                            │
│ 6. Remplir 6 champs au clavier à la main                                │
│ 7. Découvrir que la modification a cassé un autre bouton ailleurs !     │
│                                                                         │
│ ➔ Temps perdu : environ 3 minutes par essai                             │
│ ➔ Sur 20 essais quotidiens = 1 HEURE complète perdue chaque jour !      │
└─────────────────────────────────────────────────────────────────────────┘
```

À l'inverse, observons le **cercle vertueux** offert par les tests unitaires automatisés :

```
┌─────────────────────────────────────────────────────────────────────────┐
│          LE CERCLE VERTUEUX DU DÉVELOPPEUR (RAPIDE & SÛR)               │
├─────────────────────────────────────────────────────────────────────────┤
│ 1. Modifier votre code métier                                           │
│ 2. Sauvegarder le fichier (Ctrl+S)                                      │
│ 3. Le runner Vitest exécute 80 tests en mémoire en 120 millisecondes    │
│ 4. Résultat immédiat :                                                  │
│    • ✔ 80 passed : tout fonctionne, aucune régression                   │
│    • ✖ 1 failed : nom exact du fichier, numéro de ligne et cause        │
│                                                                         │
│ ➔ Rétroaction complète en 0,1 seconde chrono !                          │
└─────────────────────────────────────────────────────────────────────────┘
```

Le test unitaire n'est donc pas une contrainte administrative supplémentaire : c'est un **gain de temps massif** et la garantie de pouvoir faire évoluer son code sans jamais craindre de casser silencieusement une fonctionnalité existante.

---

## Partie 01 — Pourquoi tester ? Au-delà du « c'est demandé »

### 1.1 L'analogie pédagogique : le banc d'essai automobile

Imaginez que vous soyez ingénieur motoriste chez un constructeur automobile et que vous veniez de concevoir un nouvel **alternateur électrique**. Comment allez-vous vérifier qu'il délivre bien une tension stable de $14\text{ V}$ ?

1. **L'approche manuelle (tout ou rien)** :  
   Pour tester votre alternateur, vous devez assembler **toute la carrosserie**, monter les quatre roues, remplir le réservoir d'essence et lancer la voiture sur l'autoroute à $120\text{ km/h}$. Si un voyant rouge s'allume sur le tableau de bord, impossible de savoir d'emblée s'il s'agit de l'alternateur, de la batterie, d'un câble sectionné ou d'une bougie défectueuse. Trop de composants sont interconnectés. *C'est exactement ce qui se passe lorsque vous démarrez l'intégralité d'une application Angular et remplissez des formulaires pour vérifier une simple règle de calcul.*

2. **L'approche du test unitaire (le banc d'essai isolé)** :  
   Vous posez l'alternateur **seul** sur une table de laboratoire. Vous le reliez à un petit moteur électrique qui simule la rotation du moteur thermique et vous branchez un voltmètre à ses bornes : l'écran affiche immédiatement $14,2\text{ V}$. L'essai dure trois secondes, ne consomme pas une goutte de carburant et fournit la certitude absolue que la pièce remplit son contrat.

La correspondance avec notre architecture logicielle est directe :

| Élément du banc d'essai automobile | Équivalent en Programmation Orientée Objet |
|---|---|
| L'alternateur électrique à éprouver | La classe métier ou le service sous test (*Subject Under Test*) |
| Le moteur électrique simulateur | Le **mock** ou la **doublure de test** (`vi.fn()`) |
| Le voltmètre de contrôle | L'**assertion** (`expect(...)`) |
| La table de laboratoire | Le framework d'exécution (**Vitest** / `TestBed`) |

---

### 1.2 La pyramide des tests : où se situe le test unitaire ?

Dans l'ingénierie logicielle moderne (modèle popularisé par Mike Cohn et Martin Fowler), une stratégie de qualité équilibrée répartit les tests selon trois strates complémentaires :

```mermaid
flowchart TB
    E2E["🏆 Tests End-to-End (E2E) ~10%<br/><i>Navigateur réel · Très lents · Coût élevé</i>"]
    INT["🔗 Tests d'Intégration ~20%<br/><i>Collaboration de plusieurs briques réelles (Service + BD Dexie)</i>"]
    UNIT["⚡ Tests Unitaires en Isolation ~70%<br/><b>Une seule classe · Mocks en mémoire · < 5 ms · Précision chirurgicale</b>"]

    E2E --- INT
    INT --- UNIT

    style E2E fill:#f43f5e15,stroke:#f43f5e,stroke-width:1.5px
    style INT fill:#f59e0b15,stroke:#f59e0b,stroke-width:1.5px
    style UNIT fill:#10b98125,stroke:#10b981,stroke-width:2px
```

- **Tests Unitaires ($\approx 70\,\%$)** : ils vérifient une classe, une fonction ou une méthode **en isolation complète** de toute dépendance extérieure (disque, réseau, navigateur). Leur temps d'exécution est inférieur à $5\text{ ms}$ par test. Ils forment la base large et solide de la pyramide.
- **Tests d'Intégration ($\approx 20\,\%$)** : ils contrôlent la collaboration réelle entre deux ou trois briques logicielles (par exemple, un service Angular dialoguant avec une véritable base IndexedDB Dexie.js ou une API REST de test).
- **Tests End-to-End / E2E ($\approx 10\,\%$)** : ils pilotent un vrai navigateur (via Playwright ou Cypress) pour reproduire le parcours d'un utilisateur final de bout en bout. Ils sont précieux pour valider les scénarios critiques, mais très lents (plusieurs minutes) et sensibles au moindre changement d'interface.

> [!WARNING]
> **L'anti-pattern de la pyramide inversée (le « cornet de glace »)**  
> De nombreuses équipes débutantes négligent les tests unitaires et ne s'appuient que sur des tests manuels ou E2E lents. La suite de tests met alors 45 minutes à tourner, échoue pour des raisons esthétiques mineures et finit abandonnée par les développeurs.

---

### 1.3 La loi économique : le coût exponentiel d'un bogue

Selon les travaux de Barry Boehm en génie logiciel, le coût financier et humain de correction d'une anomalie croît de manière exponentielle selon le moment où elle est découverte :

| Étape de détection du bogue | Facteur de coût | Temps moyen de résolution | Impact concret |
|---|---|---|---|
| **1. Pendant le codage** | **$1\times$** | $30\text{ secondes}$ | Le test unitaire échoue immédiatement sous vos yeux dans l'IDE lors de la sauvegarde. |
| **2. Intégration Continue (CI)** | **$5\times$** | $15\text{ minutes}$ | Le bogue est bloqué automatiquement lors du `git push` sur GitHub ou GitLab avant fusion. |
| **3. Équipe d'assurance qualité (QA)** | **$20\times$** | $1\text{ demi-journée}$ | Un testeur humain découvre l'anomalie sur l'environnement de pré-production (*staging*) et ouvre un ticket. |
| **4. En Production !** | **$100\times+$** | Plusieurs jours + crise | Le bogue affecte les vrais clients : perte de données, indisponibilité, correctif d'urgence et atteinte à la réputation. |

**Illustration concrète :**  
Une erreur d'arrondi dans le calcul d'un taux de TVA détectée par un test unitaire pendant le développement prend une minute à corriger. Le même bogue déployé en production un week-end de soldes génère $50\,000$ factures erronées, des remboursements manuels, une régularisation comptable et une crise de confiance majeure.

---

### 1.4 Le test comme filet de sécurité (le syndrome du code hérité)

Sans suite de tests automatisés, tout projet logiciel finit par devenir un champ de mines où plus aucun développeur n'ose toucher à une ligne existante :

- **Le projet sans tests (la peur permanente)** : chaque modification ressemble à une partie de *Jenga* géante. Corriger une méthode risque de faire s'effondrer quatre autres fonctionnalités à l'autre bout de l'application. On applique la consigne paralysante *« Ne touche pas, ça marche ! »*, la dette technique s'accumule et le code pourrit progressivement (*code rotting*).
- **Le projet avec tests (l'audace maîtrisée)** : vous disposez d'un filet de sécurité invisible mais infranchissable sous votre trapèze. Vous pouvez renommer vos classes, découper vos méthodes et refactoriser votre architecture librement : si vous introduisez une erreur d'inattention, un test passe immédiatement au rouge et désigne la ligne fautive. Si tous les tests demeurent au vert, vous détenez la preuve formelle que rien n'a été cassé.

> **« Le code sans tests est un mauvais code dès le premier jour, peu importe à quel point il semble élégant à la lecture. »**  
> — *Michael Feathers, Working Effectively with Legacy Code*

---

## Partie 02 — La testabilité : le révélateur de la qualité POO

Une plainte fréquente chez les développeurs qui débutent les tests unitaires consiste à dire : *« Écrire des tests est trop compliqué, je dois instancier quinze classes et démarrer toute la base de données pour tester une seule méthode ! »*  
En réalité, **ce n'est jamais le test qui pose problème : c'est la conception de la classe testée**. La testabilité est le révélateur impitoyable de la qualité orientée objet de votre architecture.

---

### 2.1 Les 4 péchés capitaux du code intestable

Quatre mauvaises habitudes architecturales rendent une classe quasiment impossible à tester en isolation :

1. **L'instanciation en dur avec `new`** :  
   Si une classe crée elle-même ses dépendances lourdes à l'intérieur de son constructeur ou de ses méthodes (par exemple `private db = new DexieDatabase()` ou `new HttpClient()`), elle est soudée à cette implémentation concrète. Il devient impossible de lui substituer une doublure lors d'un test.
2. **L'accès direct aux variables globales et singletons** :  
   Lire ou écrire directement dans `window.localStorage`, `navigator.geolocation` ou modifier un singleton statique global lie l'exécution du test à l'environnement de la machine hôte et provoque des interférences imprévisibles entre les tests.
3. **Les effets de bord cachés (*side effects*)** :  
   Une méthode censée effectuer un calcul métier qui, en cachette, envoie un courriel ou écrit dans un fichier disque. Il est alors impossible de vérifier le calcul sans déclencher l'action secondaire indésirable.
4. **La classe « Dieu » (violation du principe SRP)** :  
   Une classe monolithique qui cumule l'affichage graphique, les règles mathématiques, la validation des saisies et la persistance en base de données. Pour tester une simple formule, il faut simuler l'univers entier.

> [!IMPORTANT]
> **Règle fondamentale de conception :**  
> Un code propre est naturellement testable. Si un test unitaire devient un cauchemar à écrire, n'accusez pas l'outil de test : simplifiez et découplez votre architecture POO !

---

### 2.2 Comparatif : code intestable vs code testable

Comparons deux implémentations d'un même service de facturation :

```typescript
// ❌ ANTI-PATTERN : Code intestable (couplage fort & effets de bord globaux)
export class FacturationService {
  // Dépendance concrète instanciée en dur en interne !
  private storage = new DexieFactureStorage();

  facturer(montantHT: number): number {
    const totalTTC = montantHT * 1.21;

    // Effet de bord direct sur l'API globale du navigateur !
    localStorage.setItem('derniere_facture', Date.now().toString());

    // Écriture réelle sur le disque via IndexedDB / Dexie !
    this.storage.sauvegarder({ total: totalTTC });

    return totalTTC;
  }
}
```

Dans cette première version, il est impossible de vérifier que $100\text{ €}$ HT donnent $121\text{ €}$ TTC sans ouvrir IndexedDB, écrire réellement sur le disque et disposer d'un objet global `localStorage`.

Appliquons maintenant les principes étudiés depuis le début du cours (interfaces et inversion de dépendance) :

```typescript
// ✅ ARCHITECTURE PROPRE : Code 100 % testable en isolation
export interface IFactureStorage {
  sauvegarder(facture: { total: number }): void;
}

export class FacturationService {
  // La dépendance est abstraite (interface) et injectée de l'extérieur !
  constructor(private storage: IFactureStorage) {}

  facturer(montantHT: number): number {
    if (montantHT < 0) {
      throw new MontantInvalideError(montantHT);
    }
    const totalTTC = montantHT * 1.21;
    this.storage.sauvegarder({ total: totalTTC });
    return totalTTC;
  }
}
```

Dans cette seconde version, `FacturationService` ne connaît plus Dexie.js : il ne connaît que le contrat `IFactureStorage`. En test unitaire, il suffit de lui fournir une fausse implémentation vivant en mémoire vive pour vérifier instantanément le calcul de la TVA, la levée d'exception en cas de montant négatif et l'appel à `sauvegarder()`.

---

### 2.3 Le lien symbiotique avec les piliers POO étudiés

Chaque concept orienté objet étudié depuis la séance 5 converge directement vers la testabilité :

- **Encapsulation (Séance 5)** : en rendant les attributs `private` et en protégeant les invariants derrière des méthodes publiques cohérentes, la classe offre un contrat stable et prévisible. On teste le comportement public, jamais les détails internes.
- **Interfaces (Séance 8)** : en programmant contre des contrats (`interface`) plutôt que contre des classes concrètes, les briques logicielles deviennent interchangeables. C'est ce mécanisme qui permet de remplacer une base de données réelle par un mock en RAM.
- **Inversion de Dépendance — DIP (Séance 11)** : les modules de haut niveau (la logique métier) ne dépendent plus des détails techniques de bas niveau (le stockage ou le réseau), mais d'abstractions partagées.
- **Injection de Dépendances — DI (Séance 14)** : la classe ne fabrique plus ses collaborateurs ; elle les reçoit de l'extérieur. En production, Angular injecte le vrai service connecté à la base de données ; en test unitaire, vous injectez votre doublure.

---

## Partie 03 — L'arsenal du testeur : anatomie d'un test unitaire moderne

### 3.1 L'écosystème des outils de test en TypeScript / Angular 22

Dans notre cursus sous Angular 22, nous utilisons le moteur officiel de nouvelle génération : **Vitest**.

- **Vitest (le standard moderne d'Angular 22)** : propulsé par Vite et `esbuild`, il exécute les tests directement en mémoire vive, sans devoir démarrer un navigateur Chrome lourd et lent. Ses primitives s'importent de manière explicite et typée (`import { describe, it, expect, beforeEach, vi } from 'vitest'`), il intègre nativement des fonctions espionnes performantes (`vi.fn()`) et se lance via `ng test` ou `npm test` en mode *watch* interactif.
- **Jasmine & Jest (la famille BDD)** : l'ancêtre historique d'Angular (Jasmine) et son cousin très répandu dans l'écosystème Node/React (Jest) reposent exactement sur la même approche *Behavior-Driven Development* (BDD) articulée autour de `describe()`, `it()` et `expect()`. Ce que vous maîtrisez sur Vitest est transposable à $99\,\%$ sur Jasmine et Jest.

> [!TIP]
> **Convention universelle de nommage et d'emplacement :**  
> Tout fichier de code source porte un fichier de spécification associé portant l'extension `.spec.ts`, placé dans le **même dossier**, juste à côté du fichier testé.  
> Exemple : `compte-bancaire.ts` $\longrightarrow$ `compte-bancaire.spec.ts`.

---

### 3.2 La structure fondamentale : `describe`, `it`, `beforeEach`

Un fichier de test unitaire s'organise selon une hiérarchie claire en trois niveaux :

1. **`describe('NomSujet', () => { ... })`** : définit une *suite de tests* regroupant tous les scénarios relatifs à une classe, un service ou une fonctionnalité donnée.
2. **`beforeEach(() => { ... })`** : fonction d'initialisation exécutée automatiquement **avant chaque test individuel**. Elle permet de recréer une instance toute neuve de l'objet testé afin de garantir qu'aucun test ne pollue le suivant.
3. **`it('devrait faire X lorsque Y', () => { ... })`** : définit **un cas de test unique**. Son libellé doit se lire comme une spécification métier compréhensible par un humain.

```typescript
// compte-bancaire.spec.ts
import { describe, it, expect, beforeEach } from 'vitest';
import { CompteBancaire } from './compte-bancaire';

describe('CompteBancaire', () => {
  let compte: CompteBancaire;

  // Remise à zéro systématique avant CHAQUE cas de test :
  beforeEach(() => {
    compte = new CompteBancaire('BE76-1234', 100);
  });

  it('devrait être initialisé avec le solde de départ fourni', () => {
    expect(compte.solde).toBe(100);
  });

  it('devrait créditer le solde lors d un dépôt valide', () => {
    compte.deposer(50);
    expect(compte.solde).toBe(150);
  });
});
```

Grâce au bloc `beforeEach()`, même si le second test modifie le solde à $150\text{ €}$, tout test ultérieur repartira d'un objet vierge initialisé à $100\text{ €}$.

---

### 3.3 Le pattern du test : A.A.A. (*Arrange, Act, Assert*)

À l'intérieur de chaque bloc `it()`, le code doit suivre une structure canonique en trois temps bien séparés :

```mermaid
flowchart LR
    subgraph S1 ["1. ARRANGE (Préparer)"]
        A1["Mettre en place le décor<br/>• Instancier l'objet testé<br/>• Programmer les doublures / entrées<br/>• Définir les données initiales"]
    end
    subgraph S2 ["2. ACT (Agir)"]
        A2["Déclencher l'action unique<br/>• Appeler la méthode cible<br/>• Une seule action par test"]
    end
    subgraph S3 ["3. ASSERT (Vérifier)"]
        A3["Contrôler le résultat<br/>• Vérifier la valeur de retour<br/>• Vérifier l'état et les invariants<br/>• Contrôler les appels des mocks"]
    end

    S1 ==>|"Données prêtes"| S2
    S2 ==>|"Transformation effectuée"| S3

    style S1 fill:#3b82f615,stroke:#3b82f6,stroke-width:1.5px
    style S2 fill:#f59e0b15,stroke:#f59e0b,stroke-width:1.5px
    style S3 fill:#10b98115,stroke:#10b981,stroke-width:1.5px
```

```typescript
it('devrait débiter le montant demandé lorsque le solde est suffisant', () => {
  // 1. ARRANGE : préparer les données d'entrée
  const montantRetrait = 40;

  // 2. ACT : exécuter l'action métier unique sous test
  compte.retirer(montantRetrait);

  // 3. ASSERT : vérifier la preuve attendue
  expect(compte.solde).toBe(60);
});
```

> [!WARNING]
> **Signal d'alarme architectural :**  
> Si la phase **Arrange** d'un test dépasse une dizaine de lignes de configuration laborieuse, c'est le symptôme immédiat que votre classe possède trop de dépendances ou est trop complexe à instancier. Refactorisez la classe avant d'écrire davantage de tests !

---

### 3.4 Les assertions essentielles : `toBe()` vs `toEqual()`

C'est la confusion la plus fréquente lors des premiers pas en tests unitaires. Vitest propose deux comparateurs d'égalité aux sémantiques bien distinctes (en lien direct avec la séance 12 sur l'identité et l'égalité) :

| Assertion | Mécanisme interne | Types cibles | Comportement sur deux instances distinctes |
|---|---|---|---|
| **`toBe(valeur)`** | Égalité stricte de référence (`===`) | Primitives (`number`, `string`, `boolean`, `null`, `undefined`) ou référence mémoire identique | **Échoue** si les deux objets sont deux instances différentes en mémoire. |
| **`toEqual(objet)`** | Égalité profonde (*deep equality*) | Objets, instances de classes, tableaux, signaux de collections (`livres()`), DTO | **Réussit** dès que toutes les propriétés et valeurs internes sont identiques. |

```typescript
// 1. Primitives : toBe() compare la valeur
expect(compte.solde).toBe(100); // ✔ Réussit

// 2. Objets : deux instances distinctes ont deux adresses mémoire différentes
const livre1 = new Livre('1', '978-2', 'Clean Code', [], 3);
const memeContenu = new Livre('1', '978-2', 'Clean Code', [], 3);

expect(livre1).toBe(memeContenu);    // ✖ ÉCHEC ! Deux références mémoire distinctes
expect(livre1).toEqual(memeContenu); // ✔ RÉUSSITE ! Même structure et mêmes valeurs
```

**Règle mnémotechnique simple :** pour une valeur primitive, utilisez `toBe()` ; pour un objet ou un tableau, utilisez `toEqual()`.

---

### 3.5 Tester les erreurs : `toThrow()` et `.rejects`

En séance 10, nous avons vu que les exceptions métier typées font partie intégrante du contrat d'une classe. Un test unitaire doit donc prouver non seulement que le cas nominal réussit, mais aussi que les cas invalides lèvent l'exception attendue.

#### Cas 1 : Exception synchrone avec `toThrow()`

Si vous écrivez `expect(compte.retirer(500)).toThrow()`, l'appel `compte.retirer(500)` est exécuté *avant* que `expect` ne puisse le surveiller, faisant planter le test. Il faut impérativement **envelopper l'appel dans une fonction fléchée** `() => ...` :

```typescript
it('devrait refuser un retrait dépassant le solde disponible', () => {
  // ARRANGE
  const compte = new CompteBancaire('BE76', 100);

  // ACT & ASSERT : la fonction fléchée permet à Vitest de capturer l'exception
  expect(() => compte.retirer(500)).toThrow(SoldeInsuffisantError);

  // ASSERT complémentaire : vérifier que l'invariant est demeuré intact !
  expect(compte.solde).toBe(100);
});
```

#### Cas 2 : Exception asynchrone (`Promise` rejetée) avec `.rejects`

Nos services Angular modernes étant fréquemment asynchrones (`async / await`), la méthode lève son exception en rejetant une promesse. On utilise alors le modificateur `.rejects` précédé de `await` :

```typescript
it('devrait rejeter l ajout d un livre dont l identifiant existe déjà', async () => {
  const doublon = new Livre('1', '978-X', 'Copie', [], 1);

  await expect(service.ajouterLivre(doublon)).rejects.toThrow(/existe déjà/);
});
```

> [!IMPORTANT]
> **Le triple réflexe professionnel face à une erreur métier :**  
> Tester une règle de rejet ne s'arrête pas à vérifier la levée de l'exception. Une preuve complète vérifie simultanément trois points :
> 1. **L'exception typée est bien levée** (`toThrow(...)`).
> 2. **L'état interne de l'objet/service n'a pas été altéré** (le solde ou le signal n'a pas bougé).
> 3. **Aucune écriture n'a été envoyée vers les dépendances externes** (`not.toHaveBeenCalled()`).

---

## Partie 04 — L'isolation : doublures, mocks & espions

### 4.1 L'analogie du cascadeur de cinéma

Sur un tournage de cinéma, l'acteur principal ne saute jamais lui-même du quatrième étage d'un immeuble en flammes. Le réalisateur fait appel à un **cascadeur** :

- **La star = la vraie dépendance** (la base de données **Dexie.js**, le serveur d'API REST, le `localStorage`). Précieuse, lente à mettre en place et risquée à manipuler lors d'essais répétés : on ne la met jamais en danger pendant les tests unitaires.
- **Le cascadeur = le mock (`vi.fn()`)**. Il porte exactement le même costume et respecte le même contrat (l'`interface` définie en séance 8), mais il exécute la scène en mémoire vive (RAM), en quelques millisecondes, sans toucher au disque ni au réseau.
- **Le plateau de tournage = le bac à sable de test (`TestBed`)**. Si une prise rate (un test échoue), aucun dégât réel n'a été causé : on remet le décor à zéro grâce à `beforeEach()` et on rejoue la scène à l'infini.

---

### 4.2 L'architecture de l'isolation : un contrat, deux implémentations

Pour tester un service Angular sans solliciter Dexie.js, le service ne doit connaître **que le contrat** (`interface`). Qui réalise concrètement le stockage en coulisse lui est totalement indifférent :

```mermaid
flowchart TB
    SVC["🏛️ BiblioService<br/><i>Signal-First · injecte le contrat (S11 / S14)</i>"]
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

- **En production** : Angular injecte `DexieLivreRepository` ; les livres sont réellement enregistrés dans IndexedDB sur le disque de l'utilisateur (comme vu en séance 19).
- **En test unitaire** : nous configurons l'injecteur de test (`TestBed`) pour fournir notre doublure en mémoire à la place de Dexie. **Pas une seule ligne du `BiblioService` n'a besoin d'être modifiée pour être testée.**

---

### 4.3 `vi.fn()` : la doublure programmable

Dans Vitest, la fonction `vi.fn()` fabrique une **fonction espionne programmable** qui remplit simultanément deux rôles complémentaires :

1. **Rôle de doublure (*stub*)** : elle *répond* ce que vous lui ordonnez de retourner, par exemple avec `.mockResolvedValue(...)` pour une promesse réussie.
2. **Rôle d'espionne (*spy*)** : elle *enregistre* fidèlement chaque appel reçu (nombre d'appels, date, liste exacte des arguments passés) dans sa propriété `.mock.calls`.

```typescript
import { vi } from 'vitest';

// 1. Fabriquer la doublure présentant la même silhouette que ILivreRepository :
const mockRepo = {
  getAll: vi.fn(),
  save:   vi.fn()
};

// 2. Programmer ses réponses en phase ARRANGE :
mockRepo.getAll.mockResolvedValue([
  new Livre('1', '978-2', 'Clean Code', ['Informatique'], 3),
  new Livre('2', '978-0', 'Design Patterns', ['Architecture'], 2)
]);
mockRepo.save.mockResolvedValue(undefined);

// 3. Le service l'utilise en toute transparence :
await service.recharger(); // Lit instantanément les faux livres en RAM

// 4. L'espionne a enregistré tout l'historique des appels :
console.log(mockRepo.getAll.mock.calls.length); // 1
```

> [!TIP]
> **Simuler l'impossible : les pannes d'infrastructure**  
> Avec une vraie base de données, il est extrêmement difficile de provoquer une coupure disque ou une erreur réseau au milieu d'une transaction. Avec une doublure `vi.fn()`, il suffit d'une ligne :  
> `mockRepo.save.mockRejectedValue(new Error('Base IndexedDB hors ligne'));`  
> Vous pouvez ainsi vérifier la résilience de vos services face aux pannes critiques.

---

### 4.4 Vérifier les interactions : le mock comme témoin

Une fois l'action exécutée dans la phase **Act**, nous interrogeons la doublure dans la phase **Assert** à l'aide des matchers d'interaction de Vitest :

| Assertion Vitest | Question posée à l'espionne | Cas d'usage typique |
|---|---|---|
| `expect(fn).toHaveBeenCalled()` | « La dépendance a-t-elle été sollicitée au moins une fois ? » | Vérifier que `save()` a bien été appelé après un ajout valide. |
| `expect(fn).toHaveBeenCalledWith(arg1, ...)` | « A-t-elle été appelée avec **ces arguments exacts** ? » | Prouver que le bon objet `Livre` (et non un autre) a été transmis. |
| `expect(fn).toHaveBeenCalledTimes(n)` | « Combien de fois exactement a-t-elle été appelée ? » | S'assurer qu'il n'y a eu qu'une seule écriture (absence de double envoi). |
| `expect(fn).not.toHaveBeenCalled()` | « N'a-t-elle **jamais** été sollicitée ? » | ⭐ **Preuve de sécurité** : lorsqu'une règle métier rejette une opération, aucune écriture ne doit atteindre le stockage. |

```typescript
it('erreur métier ➔ AUCUNE écriture vers l extérieur', async () => {
  // ARRANGE : le catalogue contient déjà le livre d'identifiant '1'
  mockRepo.getAll.mockResolvedValue(fauxLivres);
  await service.recharger();

  // ACT : tentative d'ajout d'un doublon (doit rejeter une erreur)
  await expect(service.ajouterLivre(doublon)).rejects.toThrow(/existe déjà/);

  // ASSERT : la preuve de sécurité indispensable !
  expect(mockRepo.save).not.toHaveBeenCalled();
});
```

Sans cette assertion négative `not.toHaveBeenCalled()`, un bogue consistant à enregistrer d'abord le doublon en base *puis* à lever l'exception passerait totalement inaperçu !

---

## Partie 05 — Les pièges à éviter : 5 anti-patterns

Écrire des tests unitaires est une discipline : un test mal conçu peut donner un faux sentiment de sécurité ou devenir un frein à la maintenance. Voici les cinq anti-patterns les plus fréquents et leur remède immédiat :

| # | Anti-pattern | Pourquoi c'est un piège | La bonne pratique |
| :---: | :--- | :--- | :--- |
| **1** | **Le test fourre-tout** *(plusieurs actions dans un même `it()`)* | Lorsqu'il échoue, impossible de savoir immédiatement *quelle* action a cassé. Le diagnostic devient confus. | **1 `it` = 1 comportement** : une seule phase **Act** par test, structurée selon le pattern AAA strict. |
| **2** | **L'état partagé** *(réutiliser une instance mutée entre les tests)* | Échecs en cascade : le test n° 4 échoue parce que le test n° 2 a modifié l'état de l'objet. L'ordre d'exécution devient une loterie. | Utiliser **`beforeEach()`** pour instancier un objet neuf et des mocks vierges avant chaque test. |
| **3** | **Tester le mock** *(vérifier ce que la doublure retourne au lieu du service)* | Le test passe toujours au vert... mais ne prouve rien sur votre code métier ! La doublure est un *outil*, pas une cible. | Tester uniquement le **sujet sous test** (le service ou l'entité) ; le mock ne sert qu'à l'isoler. |
| **4** | **Le `try/catch` manuel** *(attraper l'erreur à la main puis `expect(true).toBe(true)`)* | Si l'exception ne se lève **jamais**, le bloc `catch` n'est pas exécuté et le test passe quand même au vert en silence ! | Utiliser **`expect(() => ...).toThrow()`** ou **`await expect(...).rejects.toThrow()`**. |
| **5** | **Sonder les tripes** *(accéder aux attributs `private` ou au DOM interne)* | Le test casse à chaque refactorisation interne innocente : il est couplé à l'implémentation plutôt qu'au comportement. | Tester uniquement le **contrat public** exposé par la classe (respect de l'encapsulation, séance 5). |

### Illustration du piège n° 4 (le test vert qui ne teste rien) :

```typescript
// ❌ ANTI-PATTERN N° 4 : Le faux positif silencieux
it('devrait refuser un montant négatif', () => {
  try {
    compte.retirer(-50);
    // Si retirer() contient un bogue et NE LÈVE PAS d'exception,
    // on arrive ici et le test RÉUSSIT quand même !
  } catch (e) {
    expect(e).toBeInstanceOf(MontantInvalideError);
  }
});

// ✅ BONNE PRATIQUE : Vitest exige la levée de l'exception
it('devrait refuser un montant négatif', () => {
  expect(() => compte.retirer(-50)).toThrow(MontantInvalideError);
});
```

> [!TIP]
> **Réflexe de relecture :**  
> Un bon test unitaire se lit comme une phrase métier explicite (par exemple : *« devrait rejeter un doublon sans jamais appeler save »*). Si votre test ne peut pas être résumé ainsi, il relève probablement de l'un des cinq anti-patterns ci-dessus.

---

## Partie 06 — Démonstration Angular : BiblioTest

Pour mettre en pratique l'ensemble des notions de cette séance, nous allons tester de manière isolée le **`BiblioService`** étudié lors de la séance 19 (gestion d'un catalogue de livres avec signaux Angular), sans jamais toucher au disque ni ouvrir un navigateur.

### 6.1 Architecture du mini-projet et correspondance pédagogique

```
src/app/bibliotheque/
├── livre.entity.ts                (Entité métier Livre avec invariants — Séance 19)
├── livre-repository.interface.ts  (Contrat abstrait ILivreRepository + InjectionToken)
├── biblio.service.ts              (Service Signal-First sous test)
└── biblio.service.spec.ts         (Suite de tests unitaires Vitest en isolation)
```

Chaque observation dans la console Vitest illustre directement un concept clé du cours :

| Observation dans la console | Concept du cours mis en œuvre |
|---|---|
| `ng test` $\rightarrow$ **3 ✔ verts en 42 ms** | Vitesse et isolation complète : aucun clic manuel, aucun accès disque, aucun navigateur (Partie 01). |
| Le mock répond en RAM via `TestBed` | `vi.fn()` + Inversion de Dépendance (DIP) : le service ne voit aucune différence avec le vrai Dexie (Parties 02 & 04). |
| Doublon rejeté : `save` jamais appelé | Règle métier + `.rejects.toThrow()` + `not.toHaveBeenCalled()` : preuve qu'aucune écriture n'a eu lieu (Parties 03 & 04). |
| Suppression volontaire d'une règle $\rightarrow$ **rouge précis** | Le filet de sécurité en action : fichier, numéro de ligne, valeur attendue et valeur reçue (Partie 01). |
| Restauration du code $\rightarrow$ **retour au vert** | Preuve formelle de non-régression avant livraison (Synthèse). |

---

### 6.2 Étape 1 : Le contrat de persistance et le service sous test

L'entité `Livre` (portant ses invariants de validation) reste identique à celle de la séance 19. La seule évolution architecturale consiste à découpler `BiblioService` de Dexie.js au moyen de l'interface `ILivreRepository` et d'un `InjectionToken` Angular :

```typescript
// src/app/bibliotheque/livre-repository.interface.ts
import { InjectionToken } from '@angular/core';
import { Livre } from './livre.entity';

export interface ILivreRepository {
  getAll(): Promise<Livre[]>;
  save(livre: Livre): Promise<void>;
}

// Jeton d'injection permettant à Angular d'associer une implémentation au contrat
export const LIVRE_REPOSITORY = new InjectionToken<ILivreRepository>(
  'LIVRE_REPOSITORY'
);
```

Le service `BiblioService` injecte uniquement ce contrat abstrait et gère l'état du catalogue au moyen de signaux réactifs (`signal` et `computed`) :

```typescript
// src/app/bibliotheque/biblio.service.ts
import { Injectable, inject, signal, computed } from '@angular/core';
import { Livre } from './livre.entity';
import { LIVRE_REPOSITORY } from './livre-repository.interface';

@Injectable({ providedIn: 'root' })
export class BiblioService {
  // Inversion de dépendance (DIP, Séance 11) : dépend d'une abstraction
  private readonly repository = inject(LIVRE_REPOSITORY);

  // Signal d'état principal contenant la liste des livres en mémoire
  readonly livres = signal<Livre[]>([]);

  // Signal dérivé calculant automatiquement le stock total (Séance 13)
  readonly totalExemplaires = computed(() =>
    this.livres().reduce((acc, livre) => acc + livre.nbExemplaires, 0)
  );

  async recharger(): Promise<void> {
    const catalogue = await this.repository.getAll();
    this.livres.set(catalogue);
  }

  async ajouterLivre(livre: Livre): Promise<void> {
    // Règle métier : interdiction d'ajouter un doublon d'identifiant
    if (this.livres().some(l => l.id === livre.id)) {
      throw new Error(`Un livre avec l'id ${livre.id} existe déjà`);
    }

    await this.repository.save(livre);
    this.livres.update(liste => [...liste, livre]);
  }
}
```

---

### 6.3 Étape 2 : La doublure et le bac à sable (`TestBed`)

Dans `biblio.service.spec.ts`, nous utilisons `TestBed.configureTestingModule` — le bac à sable officiel d'Angular — pour substituer notre doublure en mémoire `mockRepo` au véritable dépôt Dexie :

```typescript
// src/app/bibliotheque/biblio.service.spec.ts
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { TestBed } from '@angular/core/testing';
import { BiblioService } from './biblio.service';
import { LIVRE_REPOSITORY } from './livre-repository.interface';
import { Livre } from './livre.entity';

describe('BiblioService', () => {
  let service: BiblioService;
  let mockRepo: {
    getAll: ReturnType<typeof vi.fn>;
    save:   ReturnType<typeof vi.fn>;
  };

  // Jeu de données de référence pour nos scénarios de test :
  const fauxLivres = [
    new Livre('1', '978-2', 'Clean Code', ['Informatique'], 3),
    new Livre('2', '978-0', 'Design Patterns', ['Architecture'], 2)
  ];

  beforeEach(() => {
    // 1. Créer une doublure vierge composée de deux espionnes en RAM
    mockRepo = {
      getAll: vi.fn(),
      save:   vi.fn()
    };

    // 2. Configurer le mini-injecteur Angular pour la durée de ce test
    TestBed.configureTestingModule({
      providers: [
        BiblioService,
        // 3. Substitution : lorsque BiblioService réclame LIVRE_REPOSITORY,
        //    Angular lui fournit notre doublure mockRepo au lieu de Dexie !
        { provide: LIVRE_REPOSITORY, useValue: mockRepo }
      ]
    });

    // 4. Récupérer l'instance fraîche du service à tester
    service = TestBed.inject(BiblioService);
  });
```

Observez l'élégance de la ligne `{ provide: LIVRE_REPOSITORY, useValue: mockRepo }` : c'est exactement le même mécanisme d'injection de dépendances qu'en production (séance 14), seule la valeur fournie change.

---

### 6.4 Étape 3 : Trois scénarios métier, trois vérifications

Complétons le fichier `biblio.service.spec.ts` avec trois cas de test couvrant l'état initial, le scénario nominal asynchrone avec recalcul d'un `computed()`, et le scénario d'erreur métier avec vérification de non-écriture :

```typescript
  // Scénario 1 : vérifier que l'état initial du service est sain
  it('devrait démarrer avec un catalogue vide', () => {
    expect(service.livres()).toEqual([]);
    expect(service.totalExemplaires()).toBe(0);
  });

  // Scénario 2 : vérifier le chargement asynchrone et la réactivité du signal dérivé
  it('devrait charger les livres et recalculer le computed', async () => {
    // 1. ARRANGE : programmer la réponse de la doublure en RAM
    mockRepo.getAll.mockResolvedValue(fauxLivres);

    // 2. ACT : déclencher le rechargement du catalogue
    await service.recharger();

    // 3. ASSERT : vérifier l'interaction, le signal source et le signal dérivé (3 + 2 = 5)
    expect(mockRepo.getAll).toHaveBeenCalledTimes(1);
    expect(service.livres()).toEqual(fauxLivres);
    expect(service.totalExemplaires()).toBe(5);
  });

  // Scénario 3 : vérifier que la règle anti-doublon protège la base de données
  it('devrait rejeter un doublon SANS jamais appeler save()', async () => {
    // ARRANGE : pré-charger le catalogue avec le livre d'identifiant '1'
    mockRepo.getAll.mockResolvedValue(fauxLivres);
    await service.recharger();

    const doublon = new Livre('1', '978-X', 'Titre Copie', [], 1);

    // ACT & ASSERT (1) : la promesse doit être rejetée avec le message métier attendu
    await expect(service.ajouterLivre(doublon))
      .rejects.toThrow(/existe déjà/);

    // ASSERT (2) : preuve de sécurité — aucune écriture n'a été envoyée au stockage !
    expect(mockRepo.save).not.toHaveBeenCalled();
  });
});
```

---

### 6.5 Étape 4 : `ng test` — la console verte

Exécutons la commande de test dans le terminal :

```bash
ng test
```

Vitest démarre en mode *watch* et affiche quasi instantanément le rapport d'exécution :

```
DEV v4.1.12 /home/cchiodo/EAFC/POO/Séance 21
Watch mode enabled. Watching for file changes...

✓ |biblio.service.spec.ts| (3 tests) 42ms
  ✔ devrait démarrer avec un catalogue vide
  ✔ devrait charger les livres et recalculer le computed
  ✔ devrait rejeter un doublon SANS jamais appeler save()

Test Files  1 passed (1) · Tests  3 passed (3) · Duration 42ms
```

Trois scénarios métier complets — incluant de l'asynchrone, des signaux réactifs et des vérifications d'interactions — ont été exécutés et validés en **$42\text{ millisecondes}$**, sans le moindre clic humain.

---

### 6.6 Étape 5 : Cassons volontairement — le filet de sécurité en action

Pour éprouver concrètement l'efficacité de notre filet de sécurité, simulons une erreur humaine : un développeur pressé supprime par mégarde la vérification anti-doublon dans `biblio.service.ts` :

```typescript
// ❌ Régression volontaire introduite dans biblio.service.ts :
async ajouterLivre(livre: Livre): Promise<void> {
  // La vérification if (this.livres().some(...)) a été supprimée !
  await this.repository.save(livre);
  this.livres.update(liste => [...liste, livre]);
}
```

Dès la sauvegarde du fichier (`Ctrl+S`), le mode *watch* de Vitest relance automatiquement la suite de tests. Sans qu'aucun humain n'ouvre le navigateur, la console passe immédiatement au rouge avec un diagnostic chirurgical :

```
✗ |biblio.service.spec.ts| (3 tests | 1 failed) 45ms
  ✔ devrait démarrer avec un catalogue vide
  ✔ devrait charger les livres et recalculer le computed
  × devrait rejeter un doublon SANS jamais appeler save()

  FAIL : expected promise to reject with /existe déjà/
  but it resolved successfully
  ➔ expected "save" not to be called — appelée 1 fois
  ❯ biblio.service.spec.ts:58:5

Tests  2 passed | 1 failed (3)
```

Le rapport d'échec fournit instantanément quatre informations précieuses :
1. **Le nom de la spécification violée** (`devrait rejeter un doublon SANS jamais appeler save()`).
2. **Le fichier et le numéro de ligne exact** (`biblio.service.spec.ts:58:5`).
3. **La première preuve d'échec** : la promesse a résolu au lieu de rejeter l'erreur attendue.
4. **La seconde preuve d'échec** : la méthode `save()` de la doublure a été appelée $1$ fois au lieu de $0$.

En rétablissant la règle métier et en sauvegardant à nouveau (`Ctrl+S`), les trois tests repassent instantanément au vert. Le bogue a été intercepté en moins d'une seconde et n'atteindra jamais la production.

---

## Synthèse : ce qu'il faut retenir absolument

### Tableau récapitulatif : Tests Unitaires & POO

| Mécanisme / Concept | Rôle technique | Règle d'or en POO |
|---|---|---|
| **Test unitaire** | Éprouve une classe ou un service en isolation complète, en $< 5\text{ ms}$. | La testabilité est le miroir de votre architecture : SRP et DIP respectés = test facile. |
| **`describe` / `it` / `beforeEach`** | Organisation hiérarchique du fichier `.spec.ts`. | `beforeEach()` garantit un objet neuf et des mocks vierges avant chaque test : indépendance absolue. |
| **Pattern AAA** | *Arrange* (préparer), *Act* (agir), *Assert* (vérifier). | Une seule action par test ; si la phase *Arrange* est trop longue, simplifiez la classe testée. |
| **`toBe()` vs `toEqual()`** | Égalité de référence (`===`) vs égalité profonde de structure. | `toBe()` pour les primitives ; `toEqual()` pour tout objet, tableau, DTO ou signal de collection (séance 12). |
| **`toThrow()` / `.rejects`** | Vérifie la levée d'une exception typée synchrone ou asynchrone. | Envelopper l'appel synchrone dans une fonction fléchée `() => ...` et vérifier que l'invariant reste intact (séance 10). |
| **`vi.fn()` (mock)** | Doublure programmable et fonction espionne en mémoire vive (RAM). | Implémente le même contrat (`interface`) que la vraie dépendance (séance 8). |
| **`toHaveBeenCalled` / `not`** | Interroge l'historique des appels enregistrés par l'espionne. | En cas d'erreur métier rejetée, prouver avec `not.toHaveBeenCalled()` qu'aucune écriture n'est partie vers l'extérieur. |
| **`TestBed` + `provide / useValue`** | Substitution officielle de dépendance dans le bac à sable Angular. | Même mécanisme d'injection qu'en production (séance 14) : le service testé ne change pas d'une ligne. |

---

### La Règle d'Or de la Séance 21

> **« Un code orienté objet bien conçu (encapsulé, découplé par des interfaces et injecté) est naturellement testable en isolation.**  
> **Ne vérifiez plus jamais votre logique métier à la main dans un navigateur : isolez vos dépendances avec des doublures en mémoire (`vi.fn()`), structurez chaque preuve selon le pattern AAA, et transformez votre suite de tests en un filet de sécurité permanent. »**

---

## Clôture du Bloc F & Aperçu de la séance suivante

Avec cette séance 21 s'achève le **Bloc F (Tests Unitaires)** de notre cursus. Vous disposez désormais de la panoplie complète du développeur orienté objet moderne : vous savez concevoir des modèles robustes, bâtir des services réactifs découplés et **prouver scientifiquement** que votre code fonctionne.

### Cap sur la Séance 22 : Le Projet Intégrateur (Bloc G)

La **séance 22** ouvrira le **Bloc G**, consacré à la réalisation en autonomie accompagnée de votre **Projet Intégrateur**. Vous aurez la liberté de mobiliser et d'assembler l'ensemble des compétences acquises depuis le début de l'année (modélisation POO, principes SOLID, gestion des exceptions typées, Angular 22 Signal-First, persistance et tests unitaires Vitest) au sein d'une application complète et professionnelle.