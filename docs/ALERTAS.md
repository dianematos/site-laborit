# Site Laborit — alertas e evidência

Quando o smoke falhar no GitHub Actions (seg/qui ou run manual):

| Canal | O que você recebe |
|---|---|
| **E-mail** | Aviso do GitHub Actions (link do run) |
| **Issue** | Issue com label `smoke-failure`, descrição dos cenários e como baixar evidência |
| **Artifacts** | `playwright-report` (HTML) + `test-results` (screenshot/vídeo/JSON) |
| **Slack** | Mensagem com cenário + trecho do erro (secret `SLACK_WEBHOOK_URL`) |

## Como ler o relato

1. Abra o **e-mail** ou a **Issue** → link do run  
2. No run: baixe os **Artifacts**  
3. Localmente:

```bash
unzip playwright-report.zip -d playwright-report
npx playwright show-report playwright-report
```

Screenshot e vídeo ficam no artifact `test-results`.

## E-mail (GitHub)

1. [Settings → Notifications](https://github.com/settings/notifications)  
2. Em **Actions**, ligue e-mail para falhas  
3. Confirme o e-mail da conta

## Slack (opcional)

1. Crie um [Incoming Webhook](https://api.slack.com/messaging/webhooks) no canal  
2. Secret do repo: `SLACK_WEBHOOK_URL`  
3. **Não cole o webhook no chat nem no código**

```bash
gh secret set SLACK_WEBHOOK_URL -R dianematos/site-laborit
```

## Issue automática

O script `scripts/create-failure-issue.mjs` roda só se o job falhar. Ele:

- lê `test-results/results.json`
- abre uma Issue com título `[smoke] …`
- aplica label `smoke-failure`
- inclui passos para abrir o relatório HTML

## Lembrete

Sem Actions rodando (repo só no Origin / workflow desligado), não há e-mail nem Issue.
