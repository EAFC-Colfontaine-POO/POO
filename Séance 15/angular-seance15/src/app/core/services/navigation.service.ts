import { Injectable, signal } from '@angular/core';
import { TabId, ModuleSection } from '../models/app.models';

@Injectable({
  providedIn: 'root'
})
export class NavigationService {
  readonly activeTab = signal<TabId>('decontamination-airlock');
  readonly isSidebarCollapsed = signal<boolean>(false);

  readonly modules: ModuleSection[] = [
    {
      id: 'decontamination-airlock',
      index: 1,
      title: "Le Sas de Décontamination : DTO vs Entité POO",
      shortTitle: "Sas DTO vs Entité",
      icon: "shield",
      badge: "Invariants POO",
      description: "Visualiseur interactif Jungle vs Laboratoire et simulateur de crash d'invariants métier.",
      labNumber: 4,
      exerciseCount: 3
    },
    {
      id: 'ngmodel-laboratory',
      index: 2,
      title: "Les 3 Époques & Le Laboratoire [(ngModel)]",
      shortTitle: "3 Époques & ngModel",
      icon: "git-branch",
      badge: "[(ngModel)]",
      description: "Frise chronologique et démonstrateur visuel de la « banane dans une boîte » sur filtre réactif.",
      labNumber: 1,
      exerciseCount: 3
    },
    {
      id: 'signal-forms-intro',
      index: 3,
      title: "Signal Forms : form() greffé sur Signal & Typage strict",
      shortTitle: "form() & Typage Strict",
      icon: "cpu",
      badge: "Zéro Copie",
      description: "Inspecteur réactif prouvant l'absence de duplication d'état et vérificateur de typage strict en direct.",
      labNumber: 2,
      exerciseCount: 4
    },
    {
      id: 'field-lifecycle-ux',
      index: 4,
      title: "Cycle de Vie d'un Champ & Règle d'or UX",
      shortTitle: "UX touched() & invalid()",
      icon: "activity",
      badge: "Règle d'or UX",
      description: "Moniteur d'état réactif (touched, dirty, invalid) et comparateur UX « Sans pitié » vs « Professionnel ».",
      labNumber: 3,
      exerciseCount: 4
    },
    {
      id: 'validators-toolbox',
      index: 5,
      title: "Boîte à Outils des Validateurs & Validateur Maison",
      shortTitle: "Validateurs & validate()",
      icon: "check-circle",
      badge: "Fonction Pure",
      description: "Catalogue interactif des validateurs natifs et bac à sable de fonctions pures avec validate().",
      labNumber: 3,
      exerciseCount: 4
    },
    {
      id: 'secure-submit-flow',
      index: 6,
      title: "Soumission Sécurisée : Le flux submit() en 4 étapes",
      shortTitle: "Soumission submit()",
      icon: "lock",
      badge: "submit() Pro",
      description: "Visualiseur pas-à-pas du flux sécurisé : validation de l'arbre, marquage touched, callback POO et submitting().",
      labNumber: 4,
      exerciseCount: 3
    },
    {
      id: 'spa-routing-guards',
      index: 7,
      title: "Routing SPA, Paramètres :id en input() & Gardes",
      shortTitle: "Routing SPA & Gardes",
      icon: "compass",
      badge: "Signal-First",
      description: "Simulateur mémoire MPA vs SPA, aiguillage dynamique sans ActivatedRoute et simulateur de garde CanActivateFn.",
      labNumber: 5,
      exerciseCount: 3
    },
    {
      id: 'nexus-enroll-demo',
      index: 8,
      title: "Démo Fil Rouge : Application NexusEnroll",
      shortTitle: "Démo NexusEnroll",
      icon: "layers",
      badge: "Application Live",
      description: "Application complète en fonctionnement direct : Accueil, Inscription Signal Forms, Fiche Membre et Crash Test F5.",
      exerciseCount: 0
    },
    {
      id: 'cheat-sheet-summary',
      index: 9,
      title: "Tableau de Synthèse & Pièges Fréquents",
      shortTitle: "Fiche Anti-Bugs",
      icon: "alert-triangle",
      badge: "Cheat Sheet",
      description: "Matrice de dépannage interactif des 5 pièges les plus fréquents en séance machine et commandements clés."
    },
    {
      id: 'workshops-lab',
      index: 10,
      title: "Ateliers Pratiques Monaco Editor (20 Exercices)",
      shortTitle: "Labo Monaco (20 Ex)",
      icon: "terminal",
      badge: "20 Ex",
      description: "Banc d'exercices interactifs avec éditeur Monaco, autocomplétion TypeScript, terminal virtuel et validation automatique."
    }
  ];

  setTab(tab: TabId): void {
    this.activeTab.set(tab);
  }

  toggleSidebar(): void {
    this.isSidebarCollapsed.update(collapsed => !collapsed);
  }
}
