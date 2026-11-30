import { Component, inject } from '@angular/core';
import { NavigationService } from './core/services/navigation.service';
import { MonacoLoaderService } from './core/services/monaco-loader.service';
import { NavbarComponent } from './shared/components/navbar/navbar.component';
import { SidebarComponent } from './shared/components/sidebar/sidebar.component';

// Les 7 modules interactifs de la Séance 15 + Démo NexusEnroll + Cheat Sheet + Labos Monaco
import { DecontaminationAirlockComponent } from './features/decontamination-airlock/decontamination-airlock.component';
import { NgmodelLaboratoryComponent } from './features/ngmodel-laboratory/ngmodel-laboratory.component';
import { SignalFormsIntroComponent } from './features/signal-forms-intro/signal-forms-intro.component';
import { FieldLifecycleUxComponent } from './features/field-lifecycle-ux/field-lifecycle-ux.component';
import { ValidatorsToolboxComponent } from './features/validators-toolbox/validators-toolbox.component';
import { SecureSubmitFlowComponent } from './features/secure-submit-flow/secure-submit-flow.component';
import { SpaRoutingGuardsComponent } from './features/spa-routing-guards/spa-routing-guards.component';
import { NexusEnrollDemoComponent } from './features/nexus-enroll-demo/nexus-enroll-demo.component';
import { CheatSheetSummaryComponent } from './features/cheat-sheet-summary/cheat-sheet-summary.component';
import { WorkshopsLabComponent } from './features/workshops-lab/workshops-lab.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    NavbarComponent,
    SidebarComponent,
    DecontaminationAirlockComponent,
    NgmodelLaboratoryComponent,
    SignalFormsIntroComponent,
    FieldLifecycleUxComponent,
    ValidatorsToolboxComponent,
    SecureSubmitFlowComponent,
    SpaRoutingGuardsComponent,
    NexusEnrollDemoComponent,
    CheatSheetSummaryComponent,
    WorkshopsLabComponent
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  readonly nav = inject(NavigationService);
  private readonly monacoLoader = inject(MonacoLoaderService);

  constructor() {
    // Préchargement de Monaco Editor pour une disponibilité instantanée dans les labos
    this.monacoLoader.init().catch(err => {
      console.warn('[App] Préchargement Monaco :', err);
    });
  }
}
