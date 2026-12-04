import { ConsoleLogEntry } from './app.models';

export interface TestCaseResult {
  name: string;
  passed: boolean;
  durationMs: number;
  error?: string;
  expected?: any;
  received?: any;
  line?: number;
}

export interface TestSuiteResult {
  name: string;
  tests: TestCaseResult[];
  durationMs: number;
  passed: boolean;
}

export interface VitestRunReport {
  suites: TestSuiteResult[];
  totalPassed: number;
  totalFailed: number;
  totalDurationMs: number;
  rawLogs: ConsoleLogEntry[];
  syntaxError?: string;
}
