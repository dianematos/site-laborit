#!/usr/bin/env node
/**
 * Posts a Slack Incoming Webhook with smoke failure summary (scenario + error).
 */
import { readFailures, shortError } from './lib/failures.mjs';

const webhookUrl = process.env.SLACK_WEBHOOK_URL || '';
const runUrl = process.env.GITHUB_RUN_URL || '';
const repo = process.env.GITHUB_REPOSITORY || '';
const branch = process.env.GITHUB_REF_NAME || '';
const site = 'https://www.laborit.com.br/';

if (!webhookUrl) {
  console.log('SLACK_WEBHOOK_URL not set — skipping Slack notify');
  process.exit(0);
}

if (!webhookUrl.startsWith('https://hooks.slack.com/services/')) {
  console.error('SLACK_WEBHOOK_URL must start with https://hooks.slack.com/services/');
  process.exit(1);
}

const failures = readFailures(process.env.PLAYWRIGHT_JSON_REPORT || 'test-results/results.json');

const failureLines =
  failures.length === 0
    ? ['_Sem detalhes no results.json — abra o log do Actions._']
    : failures.map((failure, index) => {
        const n = index + 1;
        return `*${n}. ${failure.title}*\n\`${failure.file}\`\n>${shortError(failure.message)}`;
      });

const mrkdwn = [
  ':x: *Smoke Site Laborit falhou*',
  '',
  `• *Repo:* \`${repo}\``,
  `• *Branch:* \`${branch}\``,
  `• *Site:* ${site}`,
  `• *Run:* ${runUrl}`,
  '',
  '*Erros:*',
  ...failureLines,
  '',
  '_Baixe os Artifacts no run (playwright-report + test-results). Issues: label `smoke-failure`._',
].join('\n');

const payload = {
  text: `Smoke Site Laborit falhou (${failures.length || '?'} cenário(s)) — ${runUrl}`,
  blocks: [
    {
      type: 'header',
      text: { type: 'plain_text', text: 'Smoke Site Laborit falhou', emoji: true },
    },

    {
      type: 'section',
      text: { type: 'mrkdwn', text: mrkdwn.slice(0, 2900) },
    },
  ],
};

const response = await fetch(webhookUrl, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(payload),
});

const body = await response.text();
console.log(`Slack HTTP ${response.status}: ${body}`);

if (!response.ok || body !== 'ok') {
  console.error('Slack webhook did not return ok');
  process.exit(1);
}
