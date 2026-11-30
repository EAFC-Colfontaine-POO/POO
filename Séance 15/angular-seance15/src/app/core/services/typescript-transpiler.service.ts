import { Injectable } from '@angular/core';
import { ConsoleLogEntry } from '../models/app.models';

export interface ExecutionResult {
  success: boolean;
  logs: ConsoleLogEntry[];
  returnValue?: any;
  error?: string;
  transpiledJs: string;
}

@Injectable({
  providedIn: 'root'
})
export class TypescriptTranspilerService {

  /**
   * Transpile le code TypeScript en JavaScript exécutable dans le navigateur.
   * Prend en charge les spécificités de la Séance 15 :
   * - Décorateurs Angular (@Component, @Injectable)
   * - Imports @angular/core, @angular/forms, @angular/forms/signals, @angular/router
   * - Invariants POO & classes (UserAccount, constructor, static fromDTO)
   * - Signal Forms (form, required, email, minLength, pattern, validate, submit)
   * - Routing & Input binding (input.required<string>(), computed, provideRouter)
   * - Parameter properties (constructor(public readonly id: string...))
   * - Effacement des types, interfaces et génériques
   */
  transpileToJs(tsCode: string): string {
    if (!tsCode) return '';

    let js = tsCode;

    // 1. Supprimer tous les imports ES6
    js = js.replace(/import\s*\{[^}]*\}\s*from\s*['"][^'"]+['"];?/g, '');
    js = js.replace(/import\s+[A-Za-z0-9_$]+\s+from\s*['"][^'"]+['"];?/g, '');

    // 2. Nettoyer les décorateurs Angular : @Injectable(...) ou @Component(...)
    js = js.replace(/@Injectable\s*\([^)]*\)/g, '');
    js = js.replace(/@Component\s*\(\{[\s\S]*?\}\)/g, '');

    // 2b. Nettoyer les exports ES (non autorisés dans new Function)
    js = js.replace(/\bexport\s+(?:default\s+)?/g, '');

    // 3. Supprimer les interfaces (Type Erasure)
    js = js.replace(/interface\s+[A-Za-z0-9_$]+(?:\s*<[^>]*>)?(?:\s+extends\s+[^{]+)?\s*\{[\s\S]*?\}/g, '');

    // 4. Supprimer les types déclarés : type X = ...;
    js = js.replace(/type\s+[A-Za-z0-9_$]+(?:\s*<[^>]*>)?\s*=[\s\S]*?;/g, '');

    // 5. Supprimer la clause "implements Interface" sur les classes
    js = js.replace(/\s+implements\s+[^{]+(?=\{)/g, ' ');

    // 6. Supprimer les déclarations de génériques sur classes et fonctions
    js = js.replace(/\bclass\s+([A-Za-z0-9_$]+)\s*<[^>{]+>/g, 'class $1');
    js = js.replace(/\bfunction\s+([A-Za-z0-9_$]+)\s*<[^>(]+>/g, 'function $1');

    // 6b. Supprimer les arguments génériques sur extends
    js = js.replace(/\bextends\s+([A-Za-z0-9_$]+)\s*<[^>{]+>/g, 'extends $1');

    // 7. Supprimer les instanciations génériques : new Set<string>() -> new Set()
    js = js.replace(/\bnew\s+([A-Za-z0-9_$]+)\s*<[^>]+>\s*\(/g, 'new $1(');

    // 8. Supprimer les génériques sur appels de signaux et formulaires :
    // signal<InscriptionDTO>({...}) -> signal({...})
    // input.required<string>() -> input.required()
    js = js.replace(/\b(signal|computed|input|input\.required|form)\s*<[^>]+>\s*\(/g, '$1(');

    // 9. Transformer les Parameter Properties dans les constructeurs :
    // constructor(public readonly id: string, public nom: string) {}
    js = js.replace(/constructor\s*\(([^)]*)\)\s*\{([\s\S]*?)\}/g, (match, paramsStr, bodyStr) => {
      if (!/\b(public|private|protected|readonly)\b/.test(paramsStr)) {
        return match;
      }

      const params = paramsStr.split(',');
      const assignments: string[] = [];
      const cleanParams: string[] = [];

      for (const rawParam of params) {
        const trimmed = rawParam.trim();
        if (!trimmed) continue;

        const isParamProperty = /\b(public|private|protected|readonly)\b/.test(trimmed);
        const strippedMod = trimmed.replace(/\b(public|private|protected|readonly)\s+/g, '');
        const paramNameMatch = strippedMod.match(/^([a-zA-Z_$][a-zA-Z0-9_$]*)/);
        const paramName = paramNameMatch ? paramNameMatch[1] : '';

        if (isParamProperty && paramName) {
          assignments.push(`this.${paramName} = ${paramName};`);
        }
        cleanParams.push(this.cleanParams(strippedMod));
      }

      const superMatch = bodyStr.match(/^\s*super\([^)]*\);?/);
      if (superMatch) {
        const superCall = superMatch[0];
        const restBody = bodyStr.slice(superCall.length);
        return `constructor(${cleanParams.join(', ')}) {\n  ${superCall}\n  ${assignments.join('\n  ')}\n${restBody}}`;
      }

      return `constructor(${cleanParams.join(', ')}) {\n  ${assignments.join('\n  ')}\n${bodyStr}}`;
    });

    // 10. Nettoyer les casts "as Type"
    js = js.replace(/\s+as\s+[A-Za-z0-9_$<>\[\]|&\s]+/g, '');

    // 11. Supprimer les modificateurs de visibilité TypeScript restants (sauf private # JS natif)
    js = js.replace(/\b(public|protected|readonly)\s+/g, '');
    js = js.replace(/\bprivate\s+(?![#])/g, '');

    // 12. Nettoyer les signatures de méthodes et fonctions
    js = this.cleanFunctionSignatures(js);

    // 13. Nettoyer les typages de variables : const x: number = 5 -> const x = 5
    js = js.replace(/\b(let|const|var)\s+([a-zA-Z_$][a-zA-Z0-9_$]*)\s*:\s*[^=;]+=/g, '$1 $2 =');
    js = js.replace(/\bcatch\s*\(\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*:\s*[^)]+\)/g, 'catch ($1)');
    js = js.replace(/\b(let|var)\s+([a-zA-Z_$][a-zA-Z0-9_$]*)\s*:\s*[^=;\n]+;/g, '$1 $2;');

    // 14. Nettoyer les typages de champs de classe : id: string; -> id;
    js = js.replace(/^\s*(static\s+)?([#]?[a-zA-Z_$][a-zA-Z0-9_$]*)\s*:\s*[^=;\n]+=(?!>)\s*/gm, '  $1$2 = ');
    js = js.replace(/^\s*(static\s+)?([#]?[a-zA-Z_$][a-zA-Z0-9_$]*)\s*:\s*[^;\n]+;/gm, '  $1$2;');

    return js;
  }

  private cleanFunctionSignatures(code: string): string {
    let res = code.replace(/\(([^();]*?)\)\s*(?::\s*[^;{\n=]+)?\s*=>/g, (_m, paramList) => {
      const cleanParams = this.cleanParams(paramList);
      return `(${cleanParams}) =>`;
    });

    return res.replace(/(constructor|function|\b[#]?[a-zA-Z_$][a-zA-Z0-9_$]*)\s*\(([^);]*?)\)\s*(?::\s*[^;{\n=]+)?\s*\{/g, (_match, fnName, paramList) => {
      if (fnName === 'if' || fnName === 'while' || fnName === 'for' || fnName === 'switch') {
        return _match;
      }
      if (fnName === 'catch') {
        const cleanParams = this.cleanParams(paramList);
        return `catch (${cleanParams}) {`;
      }
      const cleanParams = this.cleanParams(paramList);
      return `${fnName}(${cleanParams}) {`;
    });
  }

  private cleanParams(paramStr: string): string {
    if (!paramStr || !paramStr.includes(':')) {
      return paramStr;
    }

    let result = '';
    let inType = false;
    let depth = 0;

    for (let i = 0; i < paramStr.length; i++) {
      const ch = paramStr[i];
      if (ch === '<' || ch === '{' || ch === '(' || ch === '[') {
        depth++;
      } else if (ch === '>' || ch === '}' || ch === ')' || ch === ']') {
        depth--;
      } else if (depth === 0) {
        if (ch === ':') {
          inType = true;
          continue;
        } else if (ch === '=' || ch === ',') {
          inType = false;
        }
      }

      if (!inType) {
        if (depth === 0 && ch === '?' && paramStr[i + 1] === ':') {
          continue;
        }
        result += ch;
      }
    }

    return result.trim();
  }

  /**
   * Exécute le code dans un environnement bac à sable équipé des mocks Angular 22 Signals, Signal Forms et Router.
   */
  executeCode(tsCode: string): ExecutionResult {
    const logs: ConsoleLogEntry[] = [];
    const timestamp = () => new Date().toLocaleTimeString();

    const mockConsole = {
      log: (...args: any[]) => {
        logs.push({
          type: 'log',
          text: args.map(a => this.formatArg(a)).join(' '),
          timestamp: timestamp()
        });
      },
      error: (...args: any[]) => {
        logs.push({
          type: 'error',
          text: args.map(a => this.formatArg(a)).join(' '),
          timestamp: timestamp()
        });
      },
      warn: (...args: any[]) => {
        logs.push({
          type: 'warn',
          text: args.map(a => this.formatArg(a)).join(' '),
          timestamp: timestamp()
        });
      },
      info: (...args: any[]) => {
        logs.push({
          type: 'info',
          text: args.map(a => this.formatArg(a)).join(' '),
          timestamp: timestamp()
        });
      }
    };

    let transpiledJs = '';
    try {
      transpiledJs = this.transpileToJs(tsCode);
    } catch (err: any) {
      return {
        success: false,
        logs: [{
          type: 'error',
          text: `Erreur de transpilation : ${err.message}`,
          timestamp: timestamp()
        }],
        error: err.message,
        transpiledJs: ''
      };
    }

    try {
      // Environnement d'exécution injecté (Mocks Angular 22 Signal Forms & Routing)
      const sandboxPreamble = `
        const __diContainer = new Map();
        function inject(token) {
          if (!__diContainer.has(token)) {
            if (typeof token === 'function') {
              try {
                __diContainer.set(token, new token());
              } catch(e) {
                __diContainer.set(token, Object.create(token.prototype || {}));
              }
            } else {
              __diContainer.set(token, {});
            }
          }
          return __diContainer.get(token);
        }

        // Mock Router
        class Router {
          navigate(commands, extras) {
            console.log('[Router] Navigation vers :', commands, extras || '');
            return Promise.resolve(true);
          }
          createUrlTree(commands) {
            return { tree: commands.join('/'), isUrlTree: true };
          }
        }
        __diContainer.set(Router, new Router());

        function provideRouter(routes, ...features) {
          return { routes, features };
        }
        function withComponentInputBinding() {
          return { withComponentInputBinding: true };
        }

        // Mock Angular Signals
        function signal(initialVal) {
          let val = initialVal;
          const s = function() { return val; };
          s.set = function(newVal) { val = newVal; };
          s.update = function(fn) { val = fn(val); };
          s.asReadonly = function() {
            const ro = function() { return val; };
            return ro;
          };
          return s;
        }

        function computed(calcFn) {
          return function() { return calcFn(); };
        }

        function input(initialVal) {
          let val = initialVal;
          const inp = function() { return val; };
          inp.set = function(newVal) { val = newVal; };
          return inp;
        }
        input.required = function() {
          let val = undefined;
          const inp = function() { return val; };
          inp.set = function(newVal) { val = newVal; };
          return inp;
        };

        // Mock Signal Forms
        const __formValidators = new Map();

        function required(field, options) {
          const msg = (options && options.message) || 'Champ requis';
          __formValidators.set(field, [...(__formValidators.get(field) || []), (val) => {
            if (val === undefined || val === null || val === '' || val === false || (typeof val === 'string' && val.trim() === '')) {
              return { kind: 'required', message: msg };
            }
            return undefined;
          }]);
        }

        function email(field, options) {
          const msg = (options && options.message) || 'Email invalide';
          __formValidators.set(field, [...(__formValidators.get(field) || []), (val) => {
            if (!val) return undefined;
            if (typeof val === 'string' && (!val.includes('@') || !val.includes('.'))) {
              return { kind: 'email', message: msg };
            }
            return undefined;
          }]);
        }

        function minLength(field, minLen, options) {
          const msg = (options && options.message) || ('Longueur minimale : ' + minLen);
          __formValidators.set(field, [...(__formValidators.get(field) || []), (val) => {
            if (!val) return undefined;
            if (String(val).length < minLen) {
              return { kind: 'minLength', message: msg };
            }
            return undefined;
          }]);
        }

        function pattern(field, regex, options) {
          const msg = (options && options.message) || 'Format non conforme';
          __formValidators.set(field, [...(__formValidators.get(field) || []), (val) => {
            if (!val) return undefined;
            if (!regex.test(String(val))) {
              return { kind: 'pattern', message: msg };
            }
            return undefined;
          }]);
        }

        function min(field, minVal, options) {
          const msg = (options && options.message) || ('Valeur minimale : ' + minVal);
          __formValidators.set(field, [...(__formValidators.get(field) || []), (val) => {
            if (val === undefined || val === null || val === '') return undefined;
            if (Number(val) < minVal) {
              return { kind: 'min', message: msg };
            }
            return undefined;
          }]);
        }

        function max(field, maxVal, options) {
          const msg = (options && options.message) || ('Valeur maximale : ' + maxVal);
          __formValidators.set(field, [...(__formValidators.get(field) || []), (val) => {
            if (val === undefined || val === null || val === '') return undefined;
            if (Number(val) > maxVal) {
              return { kind: 'max', message: msg };
            }
            return undefined;
          }]);
        }

        function validate(field, validatorFn) {
          __formValidators.set(field, [...(__formValidators.get(field) || []), (val) => {
            return validatorFn({ value: () => val });
          }]);
        }

        function form(modelSignal, configFn) {
          const fieldMap = {};
          const isSubmitting = signal(false);

          const formRoot = function() {
            let anyInvalid = false;
            let allTouched = true;
            for (const key of Object.keys(fieldMap)) {
              if (fieldMap[key]().invalid()) anyInvalid = true;
              if (!fieldMap[key]().touched()) allTouched = false;
            }
            return {
              submitting: isSubmitting,
              valid: () => !anyInvalid,
              invalid: () => anyInvalid,
              touched: () => allTouched
            };
          };

          const initialModel = modelSignal();
          for (const key of Object.keys(initialModel)) {
            let touchedState = signal(false);
            let dirtyState = signal(false);

            const fieldAccessor = function() {
              const currentModel = modelSignal();
              const currentValue = currentModel[key];
              const validators = __formValidators.get(fieldAccessor) || [];
              const errorsList = [];

              for (const vFn of validators) {
                const res = vFn(currentValue);
                if (res) errorsList.push(res);
              }

              return {
                value: () => currentValue,
                touched: touchedState,
                dirty: dirtyState,
                errors: () => errorsList,
                valid: () => errorsList.length === 0,
                invalid: () => errorsList.length > 0,
                markTouched: () => touchedState.set(true)
              };
            };

            fieldMap[key] = fieldAccessor;
            formRoot[key] = fieldAccessor;
          }

          if (typeof configFn === 'function') {
            configFn(formRoot);
          }

          return formRoot;
        }

        async function submit(formInstance, callback) {
          const rootState = formInstance();
          for (const key of Object.keys(formInstance)) {
            if (typeof formInstance[key] === 'function' && formInstance[key]().markTouched) {
              formInstance[key]().markTouched();
            }
          }

          if (rootState.invalid()) {
            return false;
          }

          rootState.submitting.set(true);
          try {
            await callback();
            return true;
          } finally {
            rootState.submitting.set(false);
          }
        }
      `;

      const runFn = new Function('console', `
        "use strict";
        ${sandboxPreamble}
        ${transpiledJs}
      `);

      const returnValue = runFn(mockConsole);

      return {
        success: true,
        logs,
        returnValue,
        transpiledJs
      };
    } catch (err: any) {
      logs.push({
        type: 'error',
        text: `Runtime Error : ${err.message}`,
        timestamp: timestamp()
      });

      return {
        success: false,
        logs,
        error: err.message,
        transpiledJs
      };
    }
  }

  private formatArg(arg: any): string {
    if (arg === null) return 'null';
    if (arg === undefined) return 'undefined';
    if (typeof arg === 'string') return arg;
    if (typeof arg === 'number' || typeof arg === 'boolean') return String(arg);
    if (typeof arg === 'function') return `[Function: ${arg.name || 'anonymous'}]`;
    if (Array.isArray(arg)) {
      try {
        return JSON.stringify(arg);
      } catch {
        return '[Array]';
      }
    }
    if (typeof arg === 'object') {
      try {
        return JSON.stringify(arg, null, 2);
      } catch {
        return '[Object]';
      }
    }
    return String(arg);
  }
}
