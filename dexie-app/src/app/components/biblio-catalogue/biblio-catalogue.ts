import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { DexieLivreRepository } from '../../database/dexie-livre.repository';
import { Livre } from '../../models/livre.entity';
import { BiblioService } from '../../services/biblio.service';

@Component({
  selector: 'app-biblio-catalogue',
  standalone: true,
  templateUrl: './biblio-catalogue.html',
})
export class BiblioCatalogueComponent implements OnInit {
  readonly service = inject(BiblioService);
  private readonly dexieRepo = inject(DexieLivreRepository);

  private readonly filtreTitre = signal('');
  readonly livresAffiches = computed(() => {
    const q = this.filtreTitre().trim().toLowerCase();
    return q
      ? this.service.livres().filter((l) => l.titre.toLowerCase().startsWith(q))
      : this.service.livres();
  });

  ngOnInit(): void {
    void this.service.recharger();
  }

  chercher(prefixe: string): void {
    this.filtreTitre.set(prefixe);
  }

  ajouter(isbn: string, titre: string, genres: string, nb: number): void {
    const listeGenres = genres
      .split(',')
      .map((g) => g.trim())
      .filter(Boolean);
    const nouveau = new Livre(crypto.randomUUID(), isbn, titre, listeGenres, nb);
    this.service
      .ajouterLivre(nouveau)
      .catch((err) => console.error('Ajout refusé :', err.message));
  }

  emprunter(id: string): void {
    this.dexieRepo
      .emprunterLivre(id, 'Jean Dupont')
      .then(() => this.service.recharger())
      .catch((err) => alert(err.message));
  }
}
