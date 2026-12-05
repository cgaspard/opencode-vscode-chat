// Runs inside the extension host (launched by runTests.ts). Discovers and runs
// the *.itest.js files with mocha.
import * as path from 'node:path';
import { glob } from 'glob';
import Mocha from 'mocha';
import { guardModelPorts } from '../modelPortGuard';

export async function run(): Promise<void> {
  // Suites that start an engine against a fake server must not also reach a
  // real LM Studio / Ollama / vLLM on this machine (the engine's own provider
  // plugins poll their default ports). Only the opt-in live suite talks to a
  // real server, and only a run that includes it goes unguarded: LIVE_UI=1
  // with a grep that keeps it.
  const grep = process.env.ITEST_GREP;
  const runsLive =
    process.env.LIVE_UI === '1' && (!grep || (process.env.ITEST_INVERT ? !/live/i.test(grep) : /live/i.test(grep)));
  const guard = runsLive ? undefined : guardModelPorts();
  // ITEST_GREP runs only the matching tests; with ITEST_INVERT, everything but
  // them (e.g. ITEST_GREP=live: ITEST_INVERT=1 to leave out the live suite).
  const mocha = new Mocha({
    ui: 'bdd',
    color: true,
    timeout: 30000,
    ...(process.env.ITEST_GREP ? { grep: process.env.ITEST_GREP } : {}),
    ...(process.env.ITEST_INVERT ? { invert: true } : {}),
  });
  const testsRoot = __dirname;
  const files = await glob('**/*.itest.js', { cwd: testsRoot });
  files.forEach((f) => mocha.addFile(path.resolve(testsRoot, f)));
  try {
    await new Promise<void>((resolve, reject) => {
      mocha.run((failures) => (failures ? reject(new Error(`${failures} test(s) failed`)) : resolve()));
    });
  } finally {
    if (guard?.blocked.length) {
      console.log(`[itest] refused ${guard.blocked.length} connection(s) to local model-server ports: ${[...new Set(guard.blocked)].join(', ')}`);
    }
    guard?.uninstall();
  }
}
