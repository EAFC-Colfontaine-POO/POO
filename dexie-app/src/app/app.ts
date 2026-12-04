import { Component, signal } from '@angular/core';
import { BiblioCatalogueComponent } from './components/biblio-catalogue/biblio-catalogue';

@Component({
  imports: [BiblioCatalogueComponent],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('dexie-app');
}
