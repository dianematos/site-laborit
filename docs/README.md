# Documentação de testes

Cenários automatizados do site [laborit.com.br](https://www.laborit.com.br/).

| ID | Cenário | Tipo | Ambiente | Spec |
|---|---|---|---|---|
| [SMOKE-001](cenarios/SMOKE-001-homepage.md) | Homepage carrega com logo, headline e CTA | Smoke | Produção (só leitura) | `tests/smoke/home.spec.ts` |
| [SMOKE-002](cenarios/SMOKE-002-contato.md) | Menu Contato abre página com canais e e-mail | Smoke | Produção (só leitura) | `tests/smoke/contact.spec.ts` |

## Legenda

| Tipo | Objetivo |
|---|---|
| **Smoke** | Checagem rápida: o essencial está no ar? |
| **Regressão** | Cobertura maior (ainda não temos neste projeto) |

Todos os cenários atuais são **somente leitura** — não enviam formulário nem gravam dados.
