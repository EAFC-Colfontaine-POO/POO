import { Injectable, NgZone, inject } from '@angular/core';
import loader from '@monaco-editor/loader';

@Injectable({
  providedIn: 'root'
})
export class MonacoLoaderService {
  private readonly ngZone = inject(NgZone);
  private monacoPromise: Promise<any> | null = null;
  private monacoInstance: any = null;

  init(): Promise<any> {
    if (this.monacoInstance) {
      return Promise.resolve(this.monacoInstance);
    }

    if (this.monacoPromise) {
      return this.monacoPromise;
    }

    const baseVsPath = typeof window !== 'undefined'
      ? `${window.location.origin}/assets/monaco/vs`
      : '/assets/monaco/vs';

    loader.config({
      paths: {
        vs: baseVsPath
      }
    });

    this.monacoPromise = new Promise((resolve, reject) => {
      loader.init()
        .then((monaco) => {
          this.monacoInstance = monaco;
          this.configureTypescriptWorker(monaco);
          this.injectVitestDeclarations(monaco);
          this.ngZone.run(() => {
            resolve(monaco);
          });
        })
        .catch((err) => {
          console.warn('[MonacoLoader] Échec chargement local, repli CDN jsDelivr...', err);
          loader.config({
            paths: {
              vs: 'https://cdn.jsdelivr.net/npm/monaco-editor@0.56.0/min/vs'
            }
          });

          loader.init()
            .then((monaco) => {
              this.monacoInstance = monaco;
              this.configureTypescriptWorker(monaco);
              this.injectVitestDeclarations(monaco);
              this.ngZone.run(() => {
                resolve(monaco);
              });
            })
            .catch((cdnErr) => {
              console.error('[MonacoLoader] Échec critique Monaco Editor :', cdnErr);
              this.monacoPromise = null;
              this.ngZone.run(() => {
                reject(cdnErr);
              });
            });
        });
    });

    return this.monacoPromise;
  }

  private configureTypescriptWorker(monaco: any): void {
    try {
      if (monaco?.languages?.typescript) {
        monaco.languages.typescript.typescriptDefaults.setDiagnosticsOptions({
          noSemanticValidation: false,
          noSyntaxValidation: false
        });

        monaco.languages.typescript.typescriptDefaults.setCompilerOptions({
          target: monaco.languages.typescript.ScriptTarget.ES2022,
          allowNonTsExtensions: true,
          moduleResolution: monaco.languages.typescript.ModuleResolutionKind.NodeJs,
          module: monaco.languages.typescript.ModuleKind.CommonJS,
          noEmit: false
        });
      }
    } catch {
      // Ignorer si déjà configuré
    }
  }

  private injectVitestDeclarations(monaco: any): void {
    try {
      if (!monaco?.languages?.typescript) return;

      const vitestAmbientDts = `
        declare function describe(name: string, fn: () => void): void;
        declare function it(name: string, fn: () => any): void;
        declare function test(name: string, fn: () => any): void;
        declare function beforeEach(fn: () => any): void;
        declare function afterEach(fn: () => any): void;

        interface MockSpy<T = any> {
          (...args: any[]): T;
          mock: {
            calls: any[][];
            results: { type: 'return' | 'throw'; value: any }[];
          };
          mockReturnValue(value: any): MockSpy<T>;
          mockResolvedValue(value: any): MockSpy<T>;
          mockRejectedValue(error: any): MockSpy<T>;
          mockImplementation(fn: (...args: any[]) => any): MockSpy<T>;
          mockClear(): MockSpy<T>;
          mockReset(): MockSpy<T>;
        }

        declare const vi: {
          fn<T = any>(implementation?: (...args: any[]) => T): MockSpy<T>;
          clearAllMocks(): void;
          resetAllMocks(): void;
        };

        interface AssertionMatchers {
          not: AssertionMatchers;
          rejects: {
            toThrow(expected?: any): Promise<void>;
          };
          toBe(expected: any): void;
          toEqual(expected: any): void;
          toThrow(expected?: any): void;
          toHaveBeenCalled(): void;
          toHaveBeenCalledTimes(count: number): void;
          toHaveBeenCalledWith(...args: any[]): void;
        }

        declare function expect(actual: any): AssertionMatchers;

        declare class SoldeInsuffisantError extends Error {}

        declare class CompteBancaire {
          readonly numero: string;
          readonly solde: number;
          constructor(numero: string, soldeDepart?: number);
          deposer(montant: number): void;
          retirer(montant: number): void;
        }

        declare class Livre {
          id: string;
          isbn: string;
          titre: string;
          categories: string[];
          nbExemplaires: number;
          constructor(id: string, isbn: string, titre: string, categories?: string[], nbExemplaires?: number);
        }

        interface ILivreRepository {
          getAll(): Promise<Livre[]>;
          save(livre: Livre): Promise<void>;
        }

        declare const LIVRE_REPOSITORY: any;

        declare class BiblioService {
          readonly livres: () => Livre[];
          readonly totalExemplaires: () => number;
          constructor(repository: ILivreRepository);
          recharger(): Promise<void>;
          ajouterLivre(livre: Livre): Promise<void>;
        }

        interface IFactureStorage {
          sauvegarder(facture: { total: number }): void;
        }

        declare class MontantInvalideError extends Error {}

        declare class FacturationService {
          constructor(storage: IFactureStorage);
          facturer(montantHT: number): number;
        }

        declare const TestBed: {
          configureTestingModule(config: { providers: any[] }): void;
          inject<T>(token: any): T;
        };
      `;

      monaco.languages.typescript.typescriptDefaults.addExtraLib(
        vitestAmbientDts,
        'ts:vitest.d.ts'
      );
    } catch (e) {
      console.warn('[MonacoLoader] Impossible d\'ajouter les types ambiants Vitest :', e);
    }
  }
}
