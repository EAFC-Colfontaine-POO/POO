import { Component, inject } from '@angular/core';
import { NavigationService } from './core/services/navigation.service';
import { MonacoLoaderService } from './core/services/monaco-loader.service';
import { NavbarComponent } from './shared/components/navbar/navbar.component';
import { SidebarComponent } from './shared/components/sidebar/sidebar.component';

import { PourquoiTesterComponent } from './features/pourquoi-tester/pourquoi-tester.component';
import { TestabilitePooComponent } from './features/testabilite-poo/testabilite-poo.component';
import { AnatomieAaaComponent } from './features/anatomie-aaa/anatomie-aaa.component';
import { AssertionsExceptionsComponent } from './features/assertions-exceptions/assertions-exceptions.component';
import { IsolationDoubluresComponent } from './features/isolation-doublures/isolation-doublures.component';
import { EspionnageInteractionsComponent } from './features/espionnage-interactions/espionnage-interactions.component';
import { AntiPatternsComponent } from './features/anti-patterns/anti-patterns.component';
import { BiblioTestComponent } from './features/biblio-test/biblio-test.component';
import { WorkshopsLabComponent } from './features/workshops-lab/workshops-lab.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    NavbarComponent,
    SidebarComponent,
    PourquoiTesterComponent,
    TestabilitePooComponent,
    AnatomieAaaComponent,
    AssertionsExceptionsComponent,
    IsolationDoubluresComponent,
    EspionnageInteractionsComponent,
    AntiPatternsComponent,
    BiblioTestComponent,
    WorkshopsLabComponent
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  readonly nav = inject(NavigationService);
  private readonly monacoLoader = inject(MonacoLoaderService);

  constructor() {
    this.monacoLoader.init().catch(err => {
      console.warn('[App] Préchargement Monaco :', err);
    });
  }
}
