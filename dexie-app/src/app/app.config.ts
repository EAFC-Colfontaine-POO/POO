import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { DexieLivreRepository } from './database/dexie-livre.repository';
import { LIVRE_REPOSITORY } from './models/livre-repository.interface';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    { provide: LIVRE_REPOSITORY, useClass: DexieLivreRepository },
  ],
};
