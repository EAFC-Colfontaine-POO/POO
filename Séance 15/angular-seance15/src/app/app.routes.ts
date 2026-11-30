import { Routes } from '@angular/router';
import { membreExisteGuard } from './guards/membre-existe.guard';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'accueil' },
  { path: 'accueil', children: [] },
  { path: 'inscription', children: [] },
  { path: 'membres/:id', canActivate: [membreExisteGuard], children: [] },
  { path: '**', redirectTo: 'accueil' }
];
