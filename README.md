# Laborit — automação E2E

Smoke tests com **Playwright + TypeScript + Page Object Model (POM)** no site [laborit.com.br](https://www.laborit.com.br/).

Objetivo: detectar regressões visíveis (página fora, título quebrado, CTA sumiu) **sem alterar dados em produção**.

## Pré-requisitos

- Node.js instalado
- Dependências e browsers do Playwright:

```bash
npm install
npx playwright install
```

## Como rodar

```bash
# Smoke no Chromium (recomendado no dia a dia)
npx playwright test --project=chromium

# Todos os browsers configurados
npx playwright test

# Modo visual (UI)
npx playwright test --ui

# Relatório HTML do último run
npx playwright show-report
```

## Estrutura

```
lab/
├── docs/                  # Cenários em Gherkin (.feature)
│   ├── README.md          # Índice
│   └── cenarios/          # SMOKE-001, SMOKE-002, …
├── pages/                 # Page Objects (seletores e ações)
│   ├── HomePage.ts
│   └── ContactPage.ts
├── tests/
│   └── smoke/             # Smoke = checagens rápidas e só leitura
│       ├── home.spec.ts
│       └── contact.spec.ts
├── playwright.config.ts   # baseURL e browsers
└── package.json
```

Cenários descritos em [docs/README.md](docs/README.md).

| Conceito | O que significa aqui |
|---|---|
| **Smoke** | Poucos testes: “o site abre e o essencial aparece?” |
| **AAA** | Arrange → Act → Assert (preparar, agir, validar) |
| **POM** | Cada página em uma classe; o teste só descreve o cenário |
| **Seletores acessíveis** | Preferir `getByRole` / nome visível em vez de CSS frágil |

## Produção

A `baseURL` aponta para **produção**. Só rode cenários **somente leitura** (abrir página, checar texto/logo/links).

Não automatize em prod: envio de formulário de contato, criação de leads ou qualquer ação que grave dados.

Frequência sugerida para smoke: **diária** (semanal também funciona, mas demora mais para avisos).

## Próximos passos (roadmap)

- [x] Smoke de navegação (Contato) — só leitura
- [ ] Agendar smoke (CI) diário ou semanal
- [ ] Expandir POM para outras páginas públicas
