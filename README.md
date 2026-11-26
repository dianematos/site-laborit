# Laborit — automação E2E

Smoke tests com **Playwright + TypeScript + Page Object Model (POM)** no site [laborit.com.br](https://www.laborit.com.br/).

Objetivo: detectar regressões visíveis **sem alterar dados em produção**. Suite pensada para rodar **2x por semana** (segunda e quinta).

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

# Relatório HTML
npm run report
```

## O que a suite cobre

| ID | O quê |
|---|---|
| SMOKE-001 | Home — logo, headline, CTA |
| SMOKE-002 | Contato via menu |
| SMOKE-003 | Menu principal (Empresa, Serviços, Comunidade, Contato, Produtos) |
| SMOKE-003b | Comunidade via menu |
| SMOKE-004…008 | Sobre, Notícias, Carreiras, Privacidade, Ajuda |

Cenários em Gherkin: [docs/README.md](docs/README.md).

## Estrutura

```
lab/
├── .github/workflows/smoke.yml   # Agenda seg/qui 09:00 BRT
├── docs/cenarios/                # Gherkin (.feature)
├── pages/                        # Page Objects
├── tests/smoke/                  # Specs Playwright
└── playwright.config.ts
```

## Produção

Só **leitura**. Não envie formulário de Contato ou Comunidade.

## Agendamento e alertas (2x/semana)

O workflow `.github/workflows/smoke.yml` dispara **seg/qui às 09:00 (BRT)**.

| Se falhar | Canal |
|---|---|
| E-mail | Notificações do GitHub Actions |
| Issue | Label `smoke-failure` + descrição + links |
| Artifacts | Relatório HTML + screenshots/vídeos |
| Slack | Opcional (`SLACK_WEBHOOK_URL`) |

Setup: [docs/ALERTAS.md](docs/ALERTAS.md).

## Próximos passos

- [x] Smoke Contato / Comunidade / páginas públicas
- [x] Workflow 2x/semana + Issue/evidência em falha
- [x] Repo GitHub privado (`dianematos/lab`)
- [ ] Slack (quando quiser)
