export interface LivreDTO {
  readonly id: string;
  readonly isbn: string;
  readonly titre: string;
  readonly genres: readonly string[];
  readonly nbExemplaires: number;
}

export class Livre {
  readonly #id: string;
  readonly #isbn: string;
  readonly #titre: string;
  readonly #genres: readonly string[];
  #nbExemplaires: number;

  constructor(id: string, isbn: string, titre: string,
              genres: readonly string[], nbExemplaires: number) {
    if (!isbn?.trim() || isbn.length < 5) throw new Error('ISBN invalide');
    if (!titre || titre.trim().length < 2) throw new Error('Titre trop court');
    if (nbExemplaires < 0) throw new Error('Stock négatif interdit');
    this.#id = id;
    this.#isbn = isbn.trim().toUpperCase();
    this.#titre = titre.trim();
    this.#genres = Object.freeze([...genres]);
    this.#nbExemplaires = Math.floor(nbExemplaires);
  }

  get id(): string { return this.#id; }
  get isbn(): string { return this.#isbn; }
  get titre(): string { return this.#titre; }
  get nbExemplaires(): number { return this.#nbExemplaires; }

  estDisponible(): boolean { return this.#nbExemplaires > 0; }

  retirerUnExemplaire(): void {
    if (!this.estDisponible()) {
      throw new Error(`Stock épuisé pour "${this.#titre}"`);
    }
    this.#nbExemplaires--;
  }

  toDTO(): LivreDTO {
    return { id: this.#id, isbn: this.#isbn, titre: this.#titre,
      genres: [...this.#genres], nbExemplaires: this.#nbExemplaires };
  }

  static fromDTO(dto: LivreDTO): Livre {
    return new Livre(dto.id, dto.isbn, dto.titre,
      dto.genres, dto.nbExemplaires);
  }
}
