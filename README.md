# Site Laborit — automação E2E

Smoke tests com **Playwright + TypeScript + Page Object Model (POM)** no site [laborit.com.br](https://www.laborit.com.br/).

Objetivo: detectar regressões visíveis **sem alterar dados em produção**. A suite roda **2x por semana** (segunda e quinta, 09:00 BRT) e avisa por **e-mail**, **Slack** e **Issue** no GitHub.

## Repositórios

| Remoto | URL |
|---|---|
| Cursor Origin | [cursor.com/codebase/laborit/site-laborit](https://cursor.com/codebase/laborit/site-laborit) |
| GitHub (Actions) | [github.com/dianematos/site-laborit](https://github.com/dianematos/site-laborit) (privado) |

```bash
git push origin main    # Cursor
git push github main    # GitHub (cron + alertas)
```

## Pré-requisitos

```bash
npm install
npx playwright install
```

## Como rodar

```bash
# Smoke no Chromium (recomendado)
npm test

# Com janela visível
npm run test:headed

# Modo UI
npm run test:ui

# Relatório HTML do último run
npm run report
```

## O que a suite cobre

| ID | O quê | Spec |
|---|---|---|
| SMOKE-001 | Home — logo, headline, CTA | `tests/smoke/home.spec.ts` |
| SMOKE-002 | Contato via menu | `tests/smoke/contact.spec.ts` |
| SMOKE-003 | Menu principal visível | `tests/smoke/nav.spec.ts` |
| SMOKE-003b | Comunidade via menu | `tests/smoke/comunidade.spec.ts` |
| SMOKE-004…008 | Sobre, Notícias, Carreiras, Privacidade, Ajuda | `tests/smoke/public-pages.spec.ts` |

Cenários em Gherkin (BDD): [docs/README.md](docs/README.md).

## Estrutura

```
site-laborit/
├── .github/workflows/smoke.yml   # Cron seg/qui + alertas
├── docs/
│   ├── README.md                 # Índice Gherkin
│   ├── ALERTAS.md                # E-mail / Slack / Issue / evidência
│   └── cenarios/                 # *.feature
├── pages/                        # Page Objects (POM)
├── scripts/
│   ├── create-failure-issue.mjs  # Issue automática
│   ├── notify-slack.mjs          # Slack com cenário + erro
│   └── lib/failures.mjs          # Lê results.json (dedupe de retries)
├── tests/smoke/                  # Specs Playwright
└── playwright.config.ts
```

## Produção (regras)

- Só **leitura** (abrir páginas, checar título/logo/links)
- **Não** enviar formulário de Contato ou Comunidade
- Preferir Chromium no agendamento (rápido o bastante para smoke)

## Agendamento e alertas

Workflow: `.github/workflows/smoke.yml`  
Dispara: **seg/qui 09:00 BRT** (+ botão **Run workflow** no Actions)

| Se falhar | O que você recebe |
|---|---|
| **E-mail** | Aviso do GitHub Actions (link do run) |
| **Slack** | Cenário, arquivo, trecho do erro e link do run |
| **Issue** | Label `smoke-failure` + descrição + como baixar evidência |
| **Artifacts** | `playwright-report` (HTML) + `test-results` (screenshot/vídeo/JSON) |

Setup detalhado: [docs/ALERTAS.md](docs/ALERTAS.md).

### Como ler a evidência

1. Abra o e-mail, o Slack ou a Issue → link do run  
2. Baixe os **Artifacts**  
3. Localmente:

```bash
unzip playwright-report.zip -d playwright-report
npx playwright show-report playwright-report
```

## Conceitos (certificação / QA)

| Conceito | Neste projeto |
|---|---|
| **Smoke** | Poucos testes: o essencial está no ar? |
| **AAA** | Arrange → Act → Assert |
| **POM** | Seletores/ações em `pages/`; specs só descrevem o cenário |
| **Gherkin** | Documentação BDD em `docs/cenarios/*.feature` |
| **Seletores acessíveis** | Preferir `getByRole` / nome visível |

## Status

- [x] Smoke home, Contato, Comunidade, páginas públicas  
- [x] POM + Gherkin  
- [x] CI 2x/semana no GitHub  
- [x] E-mail + Issue + Artifacts em falha  
- [x] Slack com descrição do erro (`SLACK_WEBHOOK_URL`)
