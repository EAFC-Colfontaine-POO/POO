import { Injectable, signal } from '@angular/core';
import { TabId, ModuleSection } from '../models/app.models';

@Injectable({
  providedIn: 'root'
})
export class NavigationService {
  readonly activeTab = signal<TabId>('pourquoi-tester');
  readonly isSidebarCollapsed = signal<boolean>(false);

  readonly modules: readonly ModuleSection[] = [
    {
      id: 'pourquoi-tester',
      index: 1,
      title: 'Pourquoi Tester ? Philosophie, Pyramide & Coût d\'un Bug',
      shortTitle: '1. Pourquoi Tester',
      icon: 'pyramid',
      badge: 'Barry Boehm',
      description: 'Simulation chronométrée Cycle Manuel vs Cercle Vertueux, analogie du banc d\'essai automobile, pyramide des tests et coût exponentiel d\'un bug.'
    },
    {
      id: 'testabilite-poo',
      index: 2,
      title: 'La Testabilité POO : Les 4 Péchés Capitaux & Refactoring DIP',
      shortTitle: '2. Testabilité POO',
      icon: 'pillars',
      badge: 'DIP & Inversion',
      description: 'Les 4 péchés capitaux du code intestable, comparateur split-screen FacturationService et schéma des piliers POO vers les doublures.'
    },
    {
      id: 'anatomie-aaa',
      index: 3,
      title: 'Anatomie d\'un Test Vitest & Le Pattern AAA',
      shortTitle: '3. Anatomie & AAA',
      icon: 'microscope',
      badge: 'Arrange Act Assert',
      description: 'Dissecteur interactif de fichier .spec.ts sur CompteBancaire, garantie d\'indépendance via beforeEach() et visualiseur AAA tri-couleur.'
    },
    {
      id: 'assertions-exceptions',
      index: 4,
      title: 'Assertions Essentielles (toBe vs toEqual) & Gestion des Erreurs',
      shortTitle: '4. toBe vs toEqual',
      icon: 'scales',
      badge: 'Égalité & toThrow',
      description: 'Laboratoire mémoire toBe vs toEqual sur deux instances Livre distinctes, démonstrateur toThrow() synchrone et .rejects asynchrone.'
    },
    {
      id: 'isolation-doublures',
      index: 5,
      title: 'L\'Isolation par Doublures : Le Cascadeur & vi.fn()',
      shortTitle: '5. Doublures & vi.fn()',
      icon: 'stunt',
      badge: 'Mocks en RAM',
      description: 'Schéma animé du cascadeur de cinéma, architecture de substitution BiblioService / ILivreRepository et playground interactif vi.fn().'
    },
    {
      id: 'espionnage-interactions',
      index: 6,
      title: 'Vérifier les Interactions : Le Mock comme Témoin',
      shortTitle: '6. Espionnage',
      icon: 'spy',
      badge: 'Preuve de Sécurité',
      description: 'Tableau de bord toHaveBeenCalled / toHaveBeenCalledWith / not.toHaveBeenCalled et scénario pas-à-pas de protection de la base.'
    },
    {
      id: 'anti-patterns',
      index: 7,
      title: 'Les 5 Anti-Patterns du Test Unitaire',
      shortTitle: '7. 5 Anti-Patterns',
      icon: 'shield-alert',
      badge: 'Galerie Pièges',
      description: 'Galerie diagnostic et réparation des 5 anti-patterns : test fourre-tout, état partagé, tester le mock, try/catch manuel, sonder les tripes.'
    },
    {
      id: 'biblio-test',
      index: 8,
      title: 'Démonstration Complète : « BiblioTest » (Signal-First & Filet de Sécurité)',
      shortTitle: '8. Démo BiblioTest',
      icon: 'shield-check',
      badge: 'Filet de Sécurité',
      description: 'Simulateur interactif de BiblioService, bouton de sabotage introduisant un bug volontaire, console rouge chirurgicale et réparation instantanée.'
    },
    {
      id: 'workshops-lab',
      index: 9,
      title: 'Espace Ateliers Pratiques (Labo Étudiant Monaco & Vitest)',
      shortTitle: 'Labo 21 Exercices',
      icon: 'lab',
      badge: '21 Micro-Défis',
      description: 'Entraînement guidé sur 5 labos progressifs avec éditeur Monaco, console Vitest intégrée, indices, solutions et validation en direct.'
    }
  ];

  setTab(tab: TabId): void {
    this.activeTab.set(tab);
  }

  toggleSidebar(): void {
    this.isSidebarCollapsed.update(c => !c);
  }
}
