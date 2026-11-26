# Documentação de testes

Cenários em **Gherkin** (BDD) do site [laborit.com.br](https://www.laborit.com.br/).

## O que é Gherkin?

Linguagem legível por pessoas de negócio e por QA:

| Palavra | Significado (AAA) |
|---|---|
| **Dado** (Given) | Arrange — prepara o estado |
| **Quando** (When) | Act — executa a ação |
| **Então** / **E** (Then / And) | Assert — valida o resultado |

Arquivos usam a extensão `.feature`.

## Índice

| ID | Cenário | Tags | Feature |
|---|---|---|---|
| SMOKE-001 | Homepage carrega com logo, headline e CTA | `@smoke` `@somente-leitura` | [SMOKE-001-homepage.feature](cenarios/SMOKE-001-homepage.feature) |
| SMOKE-002 | Menu Contato abre página com canais e e-mail | `@smoke` `@somente-leitura` | [SMOKE-002-contato.feature](cenarios/SMOKE-002-contato.feature) |

| Spec Playwright | Feature |
|---|---|
| `tests/smoke/home.spec.ts` | SMOKE-001 |
| `tests/smoke/contact.spec.ts` | SMOKE-002 |

## Regras

- Todos os cenários atuais são **somente leitura** (`@somente-leitura`).
- Em produção: não enviar formulário de contato nem gravar dados.
