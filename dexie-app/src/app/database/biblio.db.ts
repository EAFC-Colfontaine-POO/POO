import { LivreDTO } from '../models/livre.entity';
import Dexie, { Table } from 'dexie';

export interface EmpruntDTO {
  readonly id: string;
  readonly livreId: string;
  readonly adherentNom: string;
  readonly dateEmpruntISO: string;
}
export class BiblioDatabase extends Dexie {
  livres!: Table<LivreDTO, string>;
  emprunts!: Table<EmpruntDTO, string>;

  constructor() {
    super('BiblioTechDB');
    this.version(1).stores({
      // ISBN unique (&), recherche par titre,
      // index multi-entry sur les genres (*)
      livres: 'id, &isbn, titre, *genres',
      emprunts: 'id, livreId, adherentNom',
    });
  }
}

export const db = new BiblioDatabase(); // Singleton
