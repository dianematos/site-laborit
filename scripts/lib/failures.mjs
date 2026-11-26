import fs from 'node:fs';

export function collectFailures(suite, out = []) {
  for (const child of suite.suites || []) {
    collectFailures(child, out);
  }
  for (const spec of suite.specs || []) {
    for (const test of spec.tests || []) {
      for (const result of test.results || []) {
        if (result.status === 'failed' || result.status === 'timedOut') {
          out.push({
            title: spec.title,
            file: spec.file || suite.file || '',
            project: test.projectName || 'chromium',
            status: result.status,
            message: (result.error && result.error.message) || 'No error message',
          });
        }
      }
    }
  }
  return out;
}

/** One entry per scenario (retries counted once). */
export function dedupeFailures(failures) {
  const byKey = new Map();
  for (const failure of failures) {
    const key = `${failure.file}::${failure.title}`;
    byKey.set(key, failure);
  }
  return Array.from(byKey.values());
}

export function readFailures(resultsPath = 'test-results/results.json') {
  if (!fs.existsSync(resultsPath)) {
    return [];
  }
  const report = JSON.parse(fs.readFileSync(resultsPath, 'utf8'));
  const raw = [];
  for (const suite of report.suites || []) {
    collectFailures(suite, raw);
  }
  return dedupeFailures(raw);
}

export function shortError(message, max = 400) {
  const oneLine = String(message).replace(/\s+/g, ' ').trim();
  if (oneLine.length <= max) {
    return oneLine;
  }
  return `${oneLine.slice(0, max - 1)}…`;
}
