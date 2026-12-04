import { Injectable, computed, inject, signal } from '@angular/core';
import { LIVRE_REPOSITORY } from '../models/livre-repository.interface';
import { Livre } from '../models/livre.entity';

@Injectable({ providedIn: 'root' })
export class BiblioService {
  private readonly repository = inject(LIVRE_REPOSITORY);

  readonly livres = signal<Livre[]>([]);

  readonly totalExemplaires = computed(() =>
    this.livres().reduce((acc, l) => acc + l.nbExemplaires, 0),
  );

  async recharger(): Promise<void> {
    this.livres.set(await this.repository.getAll());
  }

  async ajouterLivre(livre: Livre): Promise<void> {
    if (this.livres().some((l) => l.id === livre.id)) {
      throw new Error(`Un livre avec l'id ${livre.id} existe déjà`);
    }
    await this.repository.save(livre);
    this.livres.update((liste) => [...liste, livre]);
  }
}
