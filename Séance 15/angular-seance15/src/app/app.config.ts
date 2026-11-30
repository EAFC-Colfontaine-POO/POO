import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    // ✨ Activation essentielle de la liaison automatique des paramètres d'URL en Signaux :
    provideRouter(routes, withComponentInputBinding())
  ]
};
