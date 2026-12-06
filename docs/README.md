# Site Laborit — documentação de testes

Cenários em **Gherkin** (BDD) do site [laborit.com.br](https://www.laborit.com.br/).

Suite **smoke** pensada para rodar **2x por semana** (seg/qui), só leitura em produção.

## O que é Gherkin?

| Palavra | Significado (AAA) |
|---|---|
| **Dado** (Given) | Arrange — prepara o estado |
| **Quando** (When) | Act — executa a ação |
| **Então** / **E** (Then / And) | Assert — valida o resultado |

## Índice

| ID | Cenário | Feature | Spec |
|---|---|---|---|
| SMOKE-001 | Homepage (logo, headline, CTA) | [SMOKE-001-homepage.feature](cenarios/SMOKE-001-homepage.feature) | `tests/smoke/home.spec.ts` |
| SMOKE-002 | Menu Contato | [SMOKE-002-contato.feature](cenarios/SMOKE-002-contato.feature) | `tests/smoke/contact.spec.ts` |
| SMOKE-003 | Menu principal visível | [SMOKE-003-navegacao.feature](cenarios/SMOKE-003-navegacao.feature) | `tests/smoke/nav.spec.ts` |
| SMOKE-003b | Menu Comunidade | [SMOKE-003b-comunidade.feature](cenarios/SMOKE-003b-comunidade.feature) | `tests/smoke/comunidade.spec.ts` |
| SMOKE-004…008 | Páginas públicas | [SMOKE-004-008-paginas-publicas.feature](cenarios/SMOKE-004-008-paginas-publicas.feature) | `tests/smoke/public-pages.spec.ts` |

## Agendamento e alertas

- **GitHub Actions:** `.github/workflows/smoke.yml` — cron seg/qui 09:00 BRT (+ botão manual)
- **E-mail + Slack:** ver [ALERTAS.md](ALERTAS.md)
- Em produção: apenas `@somente-leitura` — nunca enviar formulários

## Regras

- Não preencher Contato nem Comunidade em prod
- Preferir Chromium no agendamento (rápido o bastante para smoke)
