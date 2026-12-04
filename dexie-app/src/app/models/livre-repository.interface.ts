import { InjectionToken } from '@angular/core';
import { Livre } from './livre.entity';

export interface ILivreRepository {
  getAll(): Promise<Livre[]>;
  save(livre: Livre): Promise<void>;
}

export const LIVRE_REPOSITORY = new InjectionToken<ILivreRepository>('LIVRE_REPOSITORY');
