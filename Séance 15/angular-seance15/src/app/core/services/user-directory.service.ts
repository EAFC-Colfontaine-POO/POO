import { Injectable, signal, computed } from '@angular/core';
import { UserAccount } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class UserDirectoryService {
  /**
   * 1. État privé encapsulé — Le pattern de référence (Séances 12 & 14)
   */
  readonly #membres = signal<UserAccount[]>([
    new UserAccount('USR-A101', 'Ada Lovelace', 'ada@nexus.org', 'ADMINISTRATEUR'),
    new UserAccount('USR-B202', 'Alan Turing', 'alan@nexus.org', 'MODERATEUR')
  ]);

  /**
   * 2. Projections publiques en lecture seule
   */
  readonly membres = this.#membres.asReadonly();
  readonly total = computed(() => this.#membres().length);

  /**
   * 3. Mutations immutables (Séance 12)
   */
  enregistrer(membre: UserAccount): void {
    this.#membres.update(liste => [...liste, membre]);
  }

  trouverParId(id: string): UserAccount | undefined {
    return this.#membres().find(m => m.id === id);
  }

  supprimer(id: string): void {
    this.#membres.update(liste => liste.filter(m => m.id !== id));
  }

  /**
   * Réinitialise les données initiales de démonstration
   */
  reinitialiser(): void {
    this.#membres.set([
      new UserAccount('USR-A101', 'Ada Lovelace', 'ada@nexus.org', 'ADMINISTRATEUR'),
      new UserAccount('USR-B202', 'Alan Turing', 'alan@nexus.org', 'MODERATEUR')
    ]);
  }

  /**
   * Simule la perte de la mémoire vive (RAM) lors d'un F5
   */
  viderMemoire(): void {
    this.#membres.set([]);
  }
}
