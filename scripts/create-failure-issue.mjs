#!/usr/bin/env node
/**
 * Creates a GitHub Issue summarizing Playwright failures + links to the Actions run/artifacts.
 * Intended for CI only (needs gh + GITHUB_TOKEN).
 */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';

const resultsPath = process.env.PLAYWRIGHT_JSON_REPORT || 'test-results/results.json';
const runUrl = process.env.GITHUB_RUN_URL || '';
const repo = process.env.GITHUB_REPOSITORY || '';
const site = 'https://www.laborit.com.br/';

function collectFailures(suite, out = []) {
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

function buildBody(failures) {
  const lines = [
    '## Smoke Laborit — falha automática',
    '',
    `- **Site:** ${site}`,
    `- **Run:** ${runUrl || '(unavailable)'}`,
    `- **Repo:** ${repo}`,
    '',
    '### Evidência',
    '',
    '1. Abra o run acima → seção **Artifacts**',
    '2. Baixe `playwright-report` (HTML) e `test-results` (screenshot/vídeo/JSON)',
    '3. Localmente:',
    '',
    '```bash',
    'unzip playwright-report.zip -d playwright-report',
    'npx playwright show-report playwright-report',
    '```',
    '',
    '### Cenários que falharam',
    '',
  ];

  if (failures.length === 0) {
    lines.push('_Não foi possível ler `test-results/results.json`. Veja o log do job._');
  } else {
    for (const failure of failures) {
      lines.push(`#### ${failure.title}`);
      lines.push(`- Arquivo: \`${failure.file}\``);
      lines.push(`- Projeto: \`${failure.project}\``);
      lines.push(`- Status: \`${failure.status}\``);
      lines.push('');
      lines.push('```');
      lines.push(String(failure.message).slice(0, 2500));
      lines.push('```');
      lines.push('');
    }
  }

  lines.push('---');
  lines.push('_Issue criada automaticamente pelo workflow Smoke Laborit._');
  return lines.join('\n');
}

let failures = [];
if (fs.existsSync(resultsPath)) {
  const report = JSON.parse(fs.readFileSync(resultsPath, 'utf8'));
  for (const suite of report.suites || []) {
    collectFailures(suite, failures);
  }
}

const date = new Date().toISOString().slice(0, 10);
const title =
  failures.length === 1
    ? `[smoke] ${failures[0].title} (${date})`
    : `[smoke] ${failures.length || '?'} cenário(s) falharam (${date})`;

const bodyPath = 'test-results/issue-body.md';
fs.mkdirSync('test-results', { recursive: true });
fs.writeFileSync(bodyPath, buildBody(failures), 'utf8');

try {
  execFileSync('gh', ['label', 'create', 'smoke-failure', '--color', 'E11D48', '--description', 'Falha automática do smoke Laborit'], {
    stdio: 'ignore',
  });
} catch {
  // label may already exist
}

const issueUrl = execFileSync(
  'gh',
  ['issue', 'create', '--title', title, '--body-file', bodyPath, '--label', 'smoke-failure'],
  { encoding: 'utf8' },
).trim();

console.log(`Created issue: ${issueUrl}`);
