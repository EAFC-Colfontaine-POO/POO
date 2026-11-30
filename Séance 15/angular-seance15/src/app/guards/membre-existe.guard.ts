import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { UserDirectoryService } from '../core/services/user-directory.service';

/**
 * Garde fonctionnelle d'Angular 22 :
 * Utilise inject() sans classe boilerplate.
 * Vérifie l'existence du membre dans le service singleton avant d'autoriser l'affichage de la fiche.
 */
export const membreExisteGuard: CanActivateFn = (route) => {
  const directory = inject(UserDirectoryService);
  const router = inject(Router);

  const id = route.paramMap.get('id');

  if (id && directory.trouverParId(id)) {
    return true; // ✅ Membre trouvé dans l'annuaire, accès accordé
  }

  // 🛑 Membre introuvable : redirection propre vers l'accueil
  return router.createUrlTree(['/accueil']);
};
