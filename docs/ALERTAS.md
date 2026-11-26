# Alertas (e-mail + Slack)

Quando o smoke falhar no GitHub Actions (seg/qui ou run manual), você pode ser avisada por **e-mail** e **Slack**.

## Como funciona

| Canal | Quando dispara | O que precisa |
|---|---|---|
| **E-mail** | Workflow `Smoke Laborit` falha | Repo no GitHub + notificações de Actions ligadas |
| **Slack** | Mesmo job falha | Secret `SLACK_WEBHOOK_URL` no repo |

O step de Slack só roda se o secret existir; se não existir, o job não quebra por isso.

## 1) E-mail (GitHub)

1. Abra [GitHub → Settings → Notifications](https://github.com/settings/notifications)
2. Em **Actions**, marque e-mail para falhas de workflow
3. Confirme o e-mail da conta GitHub

Você recebe um mail quando o job vermelho.

## 2) Slack (Incoming Webhook)

1. No Slack: **Apps** → procure **Incoming Webhooks** → Add to Slack  
   (ou [api.slack.com/messaging/webhooks](https://api.slack.com/messaging/webhooks))
2. Escolha o canal (ex.: `#qa-alertas` ou `#lab-eng`)
3. Copie a URL `https://hooks.slack.com/services/...`
4. No repo GitHub: **Settings → Secrets and variables → Actions → New repository secret**
   - Name: `SLACK_WEBHOOK_URL`
   - Value: a URL do webhook  
   **Não cole o webhook no chat nem no código.**

## 3) Repo no GitHub (obrigatório para o cron)

O remoto atual é Cursor Origin. O Actions só agenda se o código estiver num repo **GitHub** (pode ser privado).

```bash
# uma vez: login no GitHub CLI
gh auth login

# criar repo privado e enviar (ajuste o owner se for org)
gh repo create laborit/lab --private --source=. --remote=github --push
```

Se o repo `laborit/lab` já existir no GitHub:

```bash
git remote add github https://github.com/laborit/lab.git
git push -u github main
```

## 4) Testar o aviso agora

No GitHub: **Actions → Smoke Laborit → Run workflow**.

- Se passar: sem Slack de falha (ok)
- Para validar Slack: temporariamente force uma falha num teste, rode de novo, confira o canal, depois reverta

## Lembrete

Alertas cobrem **falha do job**. Se o Actions não estiver habilitado / cron desligado / repo só no Origin, **ninguém é avisado**.
