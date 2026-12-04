import { Injectable, signal as ngSignal, computed as ngComputed } from '@angular/core';
import { ConsoleLogEntry } from '../models/app.models';
import { TestCaseResult, TestSuiteResult, VitestRunReport } from '../models/testing.models';

/**
 * Erreur spécifique levée par CompteBancaire lorsque le solde est insuffisant.
 */
export class SoldeInsuffisantError extends Error {
  constructor(message = 'Solde insuffisant pour effectuer ce retrait') {
    super(message);
    this.name = 'SoldeInsuffisantError';
  }
}

/**
 * Entité métier CompteBancaire (Bloc F - Séance 21)
 */
export class CompteBancaire {
  private _solde: number;

  constructor(public readonly numero: string, soldeDepart: number = 0) {
    if (soldeDepart < 0) {
      throw new Error('Le solde initial ne peut pas être négatif');
    }
    this._solde = soldeDepart;
  }

  get solde(): number {
    return this._solde;
  }

  deposer(montant: number): void {
    if (montant <= 0) {
      throw new Error('Le montant du dépôt doit être strictement positif');
    }
    this._solde += montant;
  }

  retirer(montant: number): void {
    if (montant <= 0) {
      throw new Error('Le montant du retrait doit être strictement positif');
    }
    if (montant > this._solde) {
      throw new SoldeInsuffisantError();
    }
    this._solde -= montant;
  }
}

/**
 * Entité métier Livre (reprise de la Séance 19)
 */
export class Livre {
  constructor(
    public id: string,
    public isbn: string,
    public titre: string,
    public categories: string[] = [],
    public nbExemplaires: number = 1
  ) {}
}

/**
 * Contrat d'accès aux données ILivreRepository (DIP)
 */
export interface ILivreRepository {
  getAll(): Promise<Livre[]>;
  save(livre: Livre): Promise<void>;
}

export const LIVRE_REPOSITORY = 'LIVRE_REPOSITORY';

/**
 * Service métier Signal-First BiblioService
 */
export class BiblioService {
  readonly livres = ngSignal<Livre[]>([]);
  readonly totalExemplaires = ngComputed(() =>
    this.livres().reduce((acc, l) => acc + (l.nbExemplaires ?? 1), 0)
  );

  constructor(private readonly repository: ILivreRepository) {}

  async recharger(): Promise<void> {
    const items = await this.repository.getAll();
    this.livres.set(items);
  }

  async ajouterLivre(livre: Livre): Promise<void> {
    if (this.livres().some(l => l.id === livre.id)) {
      throw new Error(`Un livre avec l'id ${livre.id} existe déjà`);
    }
    await this.repository.save(livre);
    this.livres.update(liste => [...liste, livre]);
  }
}

/**
 * Erreur levée en cas de montant négatif
 */
export class MontantInvalideError extends Error {
  constructor(message = 'Le montant hors taxes ne peut pas être négatif') {
    super(message);
    this.name = 'MontantInvalideError';
  }
}

/**
 * Contrat IFactureStorage
 */
export interface IFactureStorage {
  sauvegarder(facture: { total: number }): void;
}

/**
 * FacturationService découplé par DIP
 */
export class FacturationService {
  constructor(private storage: IFactureStorage) {}

  facturer(montantHT: number): number {
    if (montantHT < 0) {
      throw new MontantInvalideError();
    }
    const totalTTC = Math.round(montantHT * 1.21 * 100) / 100;
    this.storage.sauvegarder({ total: totalTTC });
    return totalTTC;
  }
}

/**
 * Mini-TestBed Angular en mémoire
 */
export class MockTestBed {
  private providers = new Map<any, any>();

  configureTestingModule(config: { providers: any[] }): void {
    this.providers.clear();
    for (const p of config.providers || []) {
      if (p && typeof p === 'object' && 'provide' in p) {
        this.providers.set(p.provide, p.useValue);
      } else if (typeof p === 'function') {
        this.providers.set(p, p);
      }
    }
  }

  inject<T>(token: any): T {
    if (token === BiblioService) {
      const repo = this.providers.get(LIVRE_REPOSITORY) || this.providers.get('LIVRE_REPOSITORY');
      return new BiblioService(repo) as any;
    }
    if (token === FacturationService) {
      const storage = this.providers.get('IFactureStorage');
      return new FacturationService(storage) as any;
    }
    const direct = this.providers.get(token);
    if (direct !== undefined) return direct;
    if (typeof token === 'function') {
      return new token();
    }
    return direct;
  }
}

/**
 * Égalité structurelle récursive (deep equal)
 */
export function deepEqual(a: any, b: any): boolean {
  if (Object.is(a, b) || a === b) return true;
  if (a == null || b == null) return a === b;
  if (typeof a !== 'object' || typeof b !== 'object') return false;

  if (Array.isArray(a) !== Array.isArray(b)) return false;
  if (Array.isArray(a)) {
    if (a.length !== b.length) return false;
    for (let i = 0; i < a.length; i++) {
      if (!deepEqual(a[i], b[i])) return false;
    }
    return true;
  }

  if (a instanceof Date && b instanceof Date) {
    return a.getTime() === b.getTime();
  }
  if (a instanceof RegExp && b instanceof RegExp) {
    return a.toString() === b.toString();
  }

  const keysA = Object.keys(a);
  const keysB = Object.keys(b);
  if (keysA.length !== keysB.length) return false;

  for (const key of keysA) {
    if (!Object.prototype.hasOwnProperty.call(b, key)) return false;
    if (!deepEqual(a[key], b[key])) return false;
  }

  return true;
}

/**
 * Création d'une fonction espionne vi.fn()
 */
export function createMockFunction(impl?: (...args: any[]) => any) {
  let customImpl = impl;
  let returnValue: any = undefined;
  let hasReturnValue = false;
  let resolvedValue: any = undefined;
  let hasResolvedValue = false;
  let rejectedError: any = undefined;
  let hasRejectedError = false;

  const fn: any = function (this: any, ...args: any[]) {
    fn.mock.calls.push(args);
    fn.mock.instances.push(this);

    try {
      let result: any;
      if (hasRejectedError) {
        result = Promise.reject(rejectedError);
      } else if (hasResolvedValue) {
        result = Promise.resolve(resolvedValue);
      } else if (hasReturnValue) {
        result = returnValue;
      } else if (customImpl) {
        result = customImpl.apply(this, args);
      }
      fn.mock.results.push({ type: 'return', value: result });
      return result;
    } catch (err) {
      fn.mock.results.push({ type: 'throw', value: err });
      throw err;
    }
  };

  fn.mock = {
    calls: [] as any[][],
    instances: [] as any[],
    results: [] as { type: 'return' | 'throw'; value: any }[]
  };

  fn.mockReturnValue = (val: any) => {
    returnValue = val;
    hasReturnValue = true;
    hasResolvedValue = false;
    hasRejectedError = false;
    return fn;
  };

  fn.mockResolvedValue = (val: any) => {
    resolvedValue = val;
    hasResolvedValue = true;
    hasReturnValue = false;
    hasRejectedError = false;
    return fn;
  };

  fn.mockRejectedValue = (err: any) => {
    rejectedError = err;
    hasRejectedError = true;
    hasReturnValue = false;
    hasResolvedValue = false;
    return fn;
  };

  fn.mockImplementation = (newImpl: (...args: any[]) => any) => {
    customImpl = newImpl;
    hasReturnValue = false;
    hasResolvedValue = false;
    hasRejectedError = false;
    return fn;
  };

  fn.mockClear = () => {
    fn.mock.calls = [];
    fn.mock.instances = [];
    fn.mock.results = [];
    return fn;
  };

  fn.mockReset = () => {
    fn.mockClear();
    customImpl = undefined;
    hasReturnValue = false;
    hasResolvedValue = false;
    hasRejectedError = false;
    return fn;
  };

  return fn;
}

/**
 * Crée le système d'assertions expect()
 */
export function createExpect(actual: any, isNot: boolean = false): any {
  const formatVal = (v: any) => {
    if (typeof v === 'string') return `"${v}"`;
    if (typeof v === 'function') return v.name ? `[Function ${v.name}]` : '[Function spy]';
    try {
      return JSON.stringify(v);
    } catch {
      return String(v);
    }
  };

  const assertCondition = (passed: boolean, message: string, expected?: any, received?: any) => {
    const finalPassed = isNot ? !passed : passed;
    if (!finalPassed) {
      const err: any = new Error(message);
      err.expected = expected;
      err.received = received;
      throw err;
    }
  };

  const matchError = (err: any, expectedPattern?: any) => {
    if (!expectedPattern) return true;
    const msg = err?.message ?? String(err);
    if (expectedPattern instanceof RegExp) {
      return expectedPattern.test(msg);
    }
    if (typeof expectedPattern === 'string') {
      return msg.includes(expectedPattern);
    }
    if (typeof expectedPattern === 'function') {
      return (
        err instanceof expectedPattern ||
        err?.name === expectedPattern.name ||
        (err?.constructor && err.constructor.name === expectedPattern.name)
      );
    }
    return false;
  };

  const result: any = {
    get not() {
      return createExpect(actual, !isNot);
    },

    get rejects() {
      const rejectsObj = {
        toThrow: async (expectedPattern?: any) => {
          let rejected = false;
          let rejectError: any = null;
          try {
            await actual;
          } catch (err) {
            rejected = true;
            rejectError = err;
          }

          if (isNot) {
            if (rejected && matchError(rejectError, expectedPattern)) {
              throw new Error(`expected promise not to reject, but it rejected with ${rejectError?.message ?? rejectError}`);
            }
          } else {
            if (!rejected) {
              const patDesc = expectedPattern instanceof RegExp ? expectedPattern.toString() : formatVal(expectedPattern);
              throw new Error(`expected promise to reject with ${patDesc || 'an error'}\nbut it resolved successfully`);
            }
            if (expectedPattern && !matchError(rejectError, expectedPattern)) {
              throw new Error(`expected promise to reject with ${expectedPattern}, but rejected with: "${rejectError?.message ?? rejectError}"`);
            }
          }
        },
        toThrowError: async (expectedPattern?: any) => {
          return rejectsObj.toThrow(expectedPattern);
        }
      };
      return rejectsObj;
    },

    toBe: (expected: any) => {
      const passed = Object.is(actual, expected) || actual === expected;
      const msg = isNot
        ? `expected ${formatVal(actual)} not to be ${formatVal(expected)}`
        : `expected ${formatVal(actual)} to be ${formatVal(expected)}`;
      assertCondition(passed, msg, expected, actual);
    },

    toEqual: (expected: any) => {
      const passed = deepEqual(actual, expected);
      const msg = isNot
        ? `expected ${formatVal(actual)} not to deeply equal ${formatVal(expected)}`
        : `expected ${formatVal(actual)} to deeply equal ${formatVal(expected)}`;
      assertCondition(passed, msg, expected, actual);
    },

    toBeDefined: () => {
      const passed = actual !== undefined;
      assertCondition(passed, isNot ? 'expected value to be undefined' : 'expected value to be defined', 'defined', actual);
    },

    toBeUndefined: () => {
      const passed = actual === undefined;
      assertCondition(passed, isNot ? 'expected value to be defined' : 'expected value to be undefined', undefined, actual);
    },

    toBeNull: () => {
      const passed = actual === null;
      assertCondition(passed, isNot ? 'expected value not to be null' : 'expected value to be null', null, actual);
    },

    toBeNaN: () => {
      const passed = Number.isNaN(actual);
      assertCondition(passed, isNot ? 'expected value not to be NaN' : 'expected value to be NaN', NaN, actual);
    },

    toBeTruthy: () => {
      const passed = !!actual;
      assertCondition(passed, isNot ? 'expected value to be falsy' : 'expected value to be truthy', true, actual);
    },

    toBeFalsy: () => {
      const passed = !actual;
      assertCondition(passed, isNot ? 'expected value to be truthy' : 'expected value to be falsy', false, actual);
    },

    toBeGreaterThan: (expected: number) => {
      const passed = actual > expected;
      assertCondition(passed, isNot ? `expected ${actual} not to be > ${expected}` : `expected ${actual} to be > ${expected}`, `> ${expected}`, actual);
    },

    toBeGreaterThanOrEqual: (expected: number) => {
      const passed = actual >= expected;
      assertCondition(passed, isNot ? `expected ${actual} not to be >= ${expected}` : `expected ${actual} to be >= ${expected}`, `>= ${expected}`, actual);
    },

    toBeLessThan: (expected: number) => {
      const passed = actual < expected;
      assertCondition(passed, isNot ? `expected ${actual} not to be < ${expected}` : `expected ${actual} to be < ${expected}`, `< ${expected}`, actual);
    },

    toBeLessThanOrEqual: (expected: number) => {
      const passed = actual <= expected;
      assertCondition(passed, isNot ? `expected ${actual} not to be <= ${expected}` : `expected ${actual} to be <= ${expected}`, `<= ${expected}`, actual);
    },

    toHaveLength: (length: number) => {
      const actualLen = actual?.length;
      const passed = actualLen === length;
      assertCondition(passed, isNot ? `expected length not to be ${length}` : `expected length to be ${length}, but got ${actualLen}`, length, actualLen);
    },

    toContain: (item: any) => {
      const passed = Array.isArray(actual) ? actual.includes(item) : String(actual).includes(String(item));
      assertCondition(passed, isNot ? `expected collection not to contain ${formatVal(item)}` : `expected collection to contain ${formatVal(item)}`, item, actual);
    },

    toThrow: (expectedPattern?: any) => {
      if (typeof actual !== 'function') {
        throw new Error('toThrow requires actual value to be a function: expect(() => ...).toThrow()');
      }

      let threw = false;
      let thrownError: any = null;
      try {
        actual();
      } catch (err) {
        threw = true;
        thrownError = err;
      }

      if (isNot) {
        if (threw && matchError(thrownError, expectedPattern)) {
          throw new Error(`expected function not to throw, but it threw "${thrownError?.message ?? thrownError}"`);
        }
      } else {
        if (!threw) {
          throw new Error('expected function to throw an error, but it returned without throwing');
        }
        if (expectedPattern && !matchError(thrownError, expectedPattern)) {
          throw new Error(`expected function to throw matching ${expectedPattern}, but it threw "${thrownError?.message ?? thrownError}"`);
        }
      }
    },

    toThrowError: (expectedPattern?: any) => {
      return result.toThrow(expectedPattern);
    },

    toHaveBeenCalled: () => {
      const calls = actual?.mock?.calls;
      if (!calls) throw new Error('toHaveBeenCalled must be used on a vi.fn() mock function');
      const passed = calls.length > 0;
      const msg = isNot
        ? `expected spy not to have been called — appelée ${calls.length} fois`
        : `expected spy to have been called — appelée 0 fois`;
      assertCondition(passed, msg, isNot ? 0 : '>= 1', calls.length);
    },

    toHaveBeenCalledTimes: (count: number) => {
      const calls = actual?.mock?.calls;
      if (!calls) throw new Error('toHaveBeenCalledTimes must be used on a vi.fn() mock function');
      const passed = calls.length === count;
      const msg = isNot
        ? `expected spy not to have been called ${count} times (was called ${calls.length} times)`
        : `expected spy to have been called ${count} times (was called ${calls.length} times)`;
      assertCondition(passed, msg, count, calls.length);
    },

    toHaveBeenCalledWith: (...expectedArgs: any[]) => {
      const calls = actual?.mock?.calls;
      if (!calls) throw new Error('toHaveBeenCalledWith must be used on a vi.fn() mock function');
      const passed = calls.some((c: any[]) => deepEqual(c, expectedArgs));
      const msg = isNot
        ? `expected spy not to have been called with ${formatVal(expectedArgs)}`
        : `expected spy to have been called with ${formatVal(expectedArgs)}, but was called with: ${calls.map((c: any[]) => formatVal(c)).join(', ')}`;
      assertCondition(passed, msg, expectedArgs, calls);
    }
  };

  return result;
}

@Injectable({
  providedIn: 'root'
})
export class VitestRunnerService {

  /**
   * Transpilation TypeScript vers JavaScript exécutable côté client.
   * Nettoie les interfaces, types, annotations de type, parameter properties et imports.
   */
  transpileTsToJs(tsCode: string): string {
    if (!tsCode) return '';
    let js = tsCode;

    // 1. Supprimer les imports Vitest ou Angular
    js = js.replace(/import\s+(?:\{[^}]*\}|\*\s+as\s+[\w$]+|[\w$]+)(?:\s*,\s*\{[^}]*\})?\s+from\s+['"][^'"]+['"];?/g, '');

    // 2. Supprimer les interfaces et types TS
    js = js.replace(/interface\s+[A-Za-z0-9_$]+(?:\s*<[^>]*>)?(?:\s+extends\s+[^{]+)?\s*\{[\s\S]*?\}/g, '');
    js = js.replace(/type\s+[A-Za-z0-9_$]+(?:\s*<[^>]*>)?\s*=[\s\S]*?;/g, '');

    // 3. Supprimer implements et abstract
    js = js.replace(/\s+implements\s+[^{]+(?=\{)/g, ' ');
    js = js.replace(/\babstract\s+class\b/g, 'class');

    // 4. Supprimer les décorateurs
    js = js.replace(/@[A-Za-z0-9_$]+(?:\s*\([^)]*\))?/g, '');

    // 5. Nettoyer parameter properties dans les constructeurs
    js = js.replace(/constructor\s*\(([^)]*)\)\s*\{([\s\S]*?)\}/g, (match, paramsStr, bodyStr) => {
      if (!/\b(public|private|protected|readonly)\b/.test(paramsStr)) {
        return match;
      }
      const params = paramsStr.split(',');
      const assignments: string[] = [];
      const cleanParams: string[] = [];

      for (const p of params) {
        const trimmed = p.trim();
        if (!trimmed) continue;
        const isParamProp = /\b(public|private|protected|readonly)\b/.test(trimmed);
        const clean = trimmed.replace(/\b(public|private|protected|readonly)\s+/g, '');
        const nameMatch = clean.match(/^([a-zA-Z_$][a-zA-Z0-9_$]*)/);
        if (isParamProp && nameMatch) {
          assignments.push(`this.${nameMatch[1]} = ${nameMatch[1]};`);
        }
        cleanParams.push(clean.replace(/:[\s\S]*$/, '').trim());
      }
      return `constructor(${cleanParams.join(', ')}) {\n  ${assignments.join('\n  ')}\n${bodyStr}}`;
    });

    // 6. Supprimer les casts "as Type" et assertions de type
    js = js.replace(/\s+as\s+\([^)]+\)/g, '');
    js = js.replace(/\s+as\s+[A-Za-z0-9_$]+(?:\s*<[^>]*>)?(?:\s*\[\s*\])?/g, '');
    js = js.replace(/([a-zA-Z0-9_$\]\)])!(?!=)/g, '$1');

    // 7. Supprimer les annotations de types de variables et fonctions: let x: Type = ...
    js = js.replace(/:\s*(?:string|number|boolean|any|unknown|void|never|null|undefined|[A-Z][A-Za-z0-9_$<>, \t\[\]|&]*)(?=\s*[=;,)=])/g, '');

    // 8. Supprimer les modificateurs de visibilité
    js = js.replace(/\b(public|private|protected|readonly)\s+/g, '');

    return js;
  }

  /**
   * Exécution asynchrone complète d'un test script étudiant dans le bac à sable Vitest.
   */
  async runSuite(tsCode: string): Promise<VitestRunReport> {
    const rawLogs: ConsoleLogEntry[] = [];
    const pushLog = (type: 'log' | 'error' | 'warn' | 'info', text: string) => {
      const now = new Date();
      const time = now.toTimeString().split(' ')[0] + '.' + String(now.getMilliseconds()).padStart(3, '0');
      rawLogs.push({ type, text, timestamp: time });
    };

    const suites: TestSuiteResult[] = [];
    let currentSuite: { name: string; beforeHooks: (() => any)[]; tests: { name: string; fn: () => any }[] } | null = null;

    // Définition de l'environnement Vitest
    const describe = (name: string, fn: () => void) => {
      const suite = { name, beforeHooks: [] as (() => any)[], tests: [] as { name: string; fn: () => any }[] };
      const prevSuite = currentSuite;
      currentSuite = suite;
      try {
        fn();
      } finally {
        if (suite.tests.length > 0) {
          // On enregistrera la suite
        }
      }
      currentSuite = prevSuite;
      suitesToRun.push(suite);
    };

    const suitesToRun: { name: string; beforeHooks: (() => any)[]; tests: { name: string; fn: () => any }[] }[] = [];

    const it = (name: string, fn: () => any) => {
      if (!currentSuite) {
        currentSuite = { name: 'Suite Anonyme', beforeHooks: [], tests: [] };
        suitesToRun.push(currentSuite);
      }
      currentSuite.tests.push({ name, fn });
    };

    const test = it;

    const beforeEach = (fn: () => any) => {
      if (currentSuite) {
        currentSuite.beforeHooks.push(fn);
      }
    };

    const vi = {
      fn: createMockFunction,
      clearAllMocks: () => {},
      resetAllMocks: () => {}
    };

    const expect = (actual: any) => createExpect(actual);

    // Bac à sable console
    const fakeConsole = {
      log: (...args: any[]) => pushLog('log', args.map(a => typeof a === 'object' ? JSON.stringify(a) : String(a)).join(' ')),
      error: (...args: any[]) => pushLog('error', args.map(a => typeof a === 'object' ? JSON.stringify(a) : String(a)).join(' ')),
      warn: (...args: any[]) => pushLog('warn', args.map(a => typeof a === 'object' ? JSON.stringify(a) : String(a)).join(' ')),
      info: (...args: any[]) => pushLog('info', args.map(a => typeof a === 'object' ? JSON.stringify(a) : String(a)).join(' '))
    };

    const testBed = new MockTestBed();

    let transpiled = '';
    try {
      transpiled = this.transpileTsToJs(tsCode);
    } catch (e: any) {
      return {
        suites: [],
        totalPassed: 0,
        totalFailed: 1,
        totalDurationMs: 0,
        rawLogs,
        syntaxError: `Erreur de transpilation : ${e.message}`
      };
    }

    try {
      const runnerFn = new Function(
        'describe',
        'it',
        'test',
        'beforeEach',
        'expect',
        'vi',
        'CompteBancaire',
        'SoldeInsuffisantError',
        'Livre',
        'ILivreRepository',
        'LIVRE_REPOSITORY',
        'BiblioService',
        'FacturationService',
        'IFactureStorage',
        'MontantInvalideError',
        'TestBed',
        'console',
        'signal',
        'computed',
        transpiled
      );

      runnerFn(
        describe,
        it,
        test,
        beforeEach,
        expect,
        vi,
        CompteBancaire,
        SoldeInsuffisantError,
        Livre,
        {},
        LIVRE_REPOSITORY,
        BiblioService,
        FacturationService,
        {},
        MontantInvalideError,
        testBed,
        fakeConsole,
        ngSignal,
        ngComputed
      );
    } catch (err: any) {
      return {
        suites: [],
        totalPassed: 0,
        totalFailed: 1,
        totalDurationMs: 0,
        rawLogs,
        syntaxError: `Erreur d'exécution de la suite : ${err.message}`
      };
    }

    let totalPassed = 0;
    let totalFailed = 0;
    let overallStart = performance.now();

    for (const s of suitesToRun) {
      const suiteRes: TestSuiteResult = {
        name: s.name,
        tests: [],
        durationMs: 0,
        passed: true
      };
      const suiteStart = performance.now();

      for (const t of s.tests) {
        const testStart = performance.now();
        let passed = true;
        let testError: string | undefined = undefined;
        let expectedVal: any = undefined;
        let receivedVal: any = undefined;

        try {
          // Exécuter les beforeEach
          for (const hook of s.beforeHooks) {
            await hook();
          }
          // Exécuter le test it()
          const result = t.fn();
          if (result && typeof result.then === 'function') {
            await result;
          }
        } catch (err: any) {
          passed = false;
          testError = err?.message ?? String(err);
          expectedVal = err?.expected;
          receivedVal = err?.received;
        }

        const duration = Math.max(1, Math.round(performance.now() - testStart));
        if (passed) totalPassed++;
        else totalFailed++;

        if (!passed) suiteRes.passed = false;

        suiteRes.tests.push({
          name: t.name,
          passed,
          durationMs: duration,
          error: testError,
          expected: expectedVal,
          received: receivedVal
        });
      }

      suiteRes.durationMs = Math.max(1, Math.round(performance.now() - suiteStart));
      suites.push(suiteRes);
    }

    const totalDurationMs = Math.max(1, Math.round(performance.now() - overallStart));

    return {
      suites,
      totalPassed,
      totalFailed,
      totalDurationMs,
      rawLogs
    };
  }
}
