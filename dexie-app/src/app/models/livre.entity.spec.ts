import { describe, it, expect, beforeEach } from 'vitest';
import { Livre } from './livre.entity';

describe('Livre', () => {
  let livre: Livre;

  beforeEach(() => {
    // 1. ARRANGE commun : un livre sain avant chaque test
    livre = new Livre('1', '978-2-1234', 'Clean Code', ['Informatique'], 2);
  });

  it('devrait créer un livre valide et formater l’ISBN en majuscules', () => {
    const brouillon = new Livre('2', ' 978-abc ', '  Design Patterns  ', ['Architecture'], 1);

    expect(brouillon.isbn).toBe('978-ABC');
    expect(brouillon.titre).toBe('Design Patterns');
    expect(brouillon.estDisponible()).toBe(true);
  });

  it('devrait refuser un stock négatif à la création', () => {
    expect(() => new Livre('3', '978-2-1234', 'Refactoring', [], -1))
      .toThrow(/Stock négatif/);
  });

  it('devrait décrémenter le stock puis lever une erreur quand il est épuisé', () => {
    // 2. ACT
    livre.retirerUnExemplaire();
    livre.retirerUnExemplaire();

    // 3. ASSERT
    expect(livre.nbExemplaires).toBe(0);
    expect(livre.estDisponible()).toBe(false);
    expect(() => livre.retirerUnExemplaire()).toThrow(/Stock épuisé/);
  });

  it('devrait convertir le livre en DTO fidèle', () => {
    expect(livre.toDTO()).toEqual({
      id: '1',
      isbn: '978-2-1234',
      titre: 'Clean Code',
      genres: ['Informatique'],
      nbExemplaires: 2,
    });
  });
});
