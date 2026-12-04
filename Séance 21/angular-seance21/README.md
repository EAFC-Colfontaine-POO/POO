# TypeScript & Vitest Studio — Séance 21
## Cours de Programmation Orientée Objet (EAFC · Bloc F)
### Tests Unitaires en Isolation · Pattern AAA · Doublures & Mocks `vi.fn()` · Le Filet de Sécurité du Développeur

---

## 🎯 Objectif Pédagogique
Cette application web interactive conçue en **Angular 22 Standalone** et **TypeScript** sert de support de cours et de banc d'entraînement intensif pour les étudiants écrivant leurs tout premiers tests unitaires.

Elle démystifie les tests en isolation, démontre par l'expérience pourquoi le respect des principes SOLID (DIP, SRP, encapsulation) rend le code testable, et offre un bac à sable interactif complet combinant **Monaco Editor** et un **Runner Vitest en mémoire côté client**.

---

## 🏗️ Architecture Technique
- **Framework** : Angular v22 (Architecture 100% Standalone Components, zéro `NgModule`).
- **Gestion d'état** : Angular Signals (`signal`, `computed`, `effect`).
- **Templates** : Nouveau control flow natif (`@if`, `@for`, `@switch`).
- **Éditeur de code** : Monaco Editor (`monaco-editor` 0.56.0 / `@monaco-editor/loader`) avec worker TypeScript configuré et injection ambiante de types (`vitest.d.ts`, `models.d.ts`).
- **Runner Vitest en mémoire** : Transpilation et bac à sable asynchrone côté client avec implémentation fidèle de l'API Vitest :
  - `describe`, `it`, `beforeEach`
  - `vi.fn()` (`.mockReturnValue()`, `.mockResolvedValue()`, `.mockRejectedValue()`, `.mock.calls`)
  - `expect()` (`.toBe()`, `.toEqual()`, `.toThrow()`, `.rejects.toThrow()`, `.toHaveBeenCalled()`, `.toHaveBeenCalledWith()`, `.toHaveBeenCalledTimes()`, et modificateur `.not`).
- **Terminal Vitest Simulé** : Rendu visuel fidèle au terminal de développement réel (badges `✓` et `✗`, chronométrage en `ms`, diffs `Expected / Received`).

---

## 🧭 Les 8 Chapitres Interactifs & Les 5 Labos

1. **Pourquoi Tester ? Philosophie, Pyramide & Coût d'un Bug**
   - Comparateur chronométré : Cycle Manuel (3 min) vs Cercle Vertueux Vitest (120 ms).
   - Analogie du Banc d'Essai Automobile (Voiture sur l'autoroute vs Alternateur sur établi).
   - Pyramide des Tests interactive (70% Unitaires, 20% Intégration, 10% E2E).
   - Simulateur du Coût Exponentiel d'un Bug (Règle de Barry Boehm).

2. **La Testabilité POO : Les 4 Péchés Capitaux & Refactoring DIP**
   - Diagnostic des 4 péchés capitaux (new en dur, variables globales, effets de bord, classe Dieu).
   - Comparateur Split-Screen : `FacturationService` avant / après injection de `IFactureStorage`.
   - Schéma des piliers POO (Encapsulation, Interfaces, DIP, DI).

3. **Anatomie d'un Test Vitest & Le Pattern AAA**
   - Dissecteur interactif d'un fichier `.spec.ts` sur `CompteBancaire`.
   - Visualiseur du Pattern AAA (Arrange, Act, Assert) avec alerte de couplage si Arrange > 4 lignes.

4. **Assertions Essentielles (`toBe` vs `toEqual`) & Gestion des Erreurs**
   - Laboratoire mémoire vive : `toBe()` (égalité de référence `===`) vs `toEqual()` (égalité structurelle profonde).
   - Démonstrateur d'exceptions synchrones (`expect(() => ...).toThrow()`) et asynchrones (`await expect(...).rejects.toThrow()`).

5. **L'Isolation par Doublures : L'Analogie du Cascadeur & `vi.fn()`**
   - Analogie du Cascadeur (La Star Dexie.js, le Cascadeur `vi.fn()`, le Costume `ILivreRepository`, le Plateau `TestBed`).
   - Architecture de substitution sans changer une seule ligne du service métier.
   - Playground interactif `vi.fn()` pour simuler succès et pannes réseau.

6. **Vérifier les Interactions : Le Mock comme Témoin**
   - Tableau de bord des 4 assertions d'espionnage (`toHaveBeenCalled`, `With`, `Times`, `not`).
   - Scénario interactif de la preuve de sécurité (rejet de doublon ET `not.toHaveBeenCalled()`).

7. **Les 5 Anti-Patterns du Test Unitaire**
   - Galerie « Diagnostic & Réparation » : test fourre-tout, état partagé, tester le mock, try/catch manuel, sonder les tripes.

8. **Démonstration Complète : « BiblioTest »**
   - Simulateur complet de `BiblioService` (Signal-First).
   - Bouton « Saboter le code » : suppression volontaire de la règle anti-doublon, console Vitest rouge chirurgicale, et bouton « Réparer le code ».

9. **Espace Ateliers Pratiques (21 Micro-Exercices Répartis sur 5 Labos)**
   - Labo 1 : Anatomie Vitest, `beforeEach` & Pattern AAA (4 exercices : 1.1 à 1.4)
   - Labo 2 : `toBe` vs `toEqual` & Exceptions (5 exercices : 2.1 à 2.5)
   - Labo 3 : Doublures & Mocks programmables avec `vi.fn()` (4 exercices : 3.1 à 3.4)
   - Labo 4 : Espionnage & Vérification des Interactions (4 exercices : 4.1 à 4.4)
   - Labo 5 : Testabilité POO & Injection de Dépendances (4 exercices : 5.1 à 5.4)

---

## 🚀 Lancement du Projet

### Installation des dépendances
```bash
npm install
```

### Démarrage du serveur de développement
```bash
npm start
# ou
npx ng serve
```
Ouvrez ensuite votre navigateur sur `http://localhost:4200/`.

### Lancement de la suite de tests automatisée
```bash
npx vitest run
```
