import { Injectable } from '@angular/core';
import { db } from './biblio.db';
import { ILivreRepository } from '../models/livre-repository.interface';
import { Livre } from '../models/livre.entity';

@Injectable({ providedIn: 'root' })
export class DexieLivreRepository implements ILivreRepository {
  async getAll(): Promise<Livre[]> {
    const dtos = await db.livres.orderBy('titre').toArray();
    return dtos.map(Livre.fromDTO);
  }

  async save(livre: Livre): Promise<void> {
    await db.livres.add(livre.toDTO());
  }

  async emprunterLivre(livreId: string, adherentNom: string): Promise<void> {
    await db.transaction('rw', [db.livres, db.emprunts], async () => {
      const dto = await db.livres.get(livreId);
      if (!dto) throw new Error('Livre introuvable');

      const livre = Livre.fromDTO(dto);
      livre.retirerUnExemplaire();

      await db.livres.update(livreId, { nbExemplaires: livre.nbExemplaires });
      await db.emprunts.add({
        id: crypto.randomUUID(),
        livreId,
        adherentNom: adherentNom.trim(),
        dateEmpruntISO: new Date().toISOString(),
      });
    });
  }
}
