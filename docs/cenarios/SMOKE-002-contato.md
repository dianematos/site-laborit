# SMOKE-002 — Menu Contato abre página com canais e e-mail

| Campo | Valor |
|---|---|
| **ID** | SMOKE-002 |
| **Tipo** | Smoke |
| **Prioridade** | Alta |
| **Ambiente** | Produção (`https://www.laborit.com.br/`) |
| **Automação** | `tests/smoke/contact.spec.ts` |
| **Page Objects** | `pages/HomePage.ts`, `pages/ContactPage.ts` |
| **Padrão** | AAA (Arrange → Act → Assert) |

## Objetivo

Garantir que o menu **Contato** leva à página `/contato` e que canais de contato aparecem.

## Pré-condições

- Site público acessível
- Sem necessidade de login

## Passos

1. **Arrange** — Instanciar `HomePage` e `ContactPage`
2. **Act** — Abrir a home e clicar no link **Contato** do menu
3. **Assert** — Validar URL, título, headings e e-mail

## Resultado esperado

- URL contém `/contato`
- Título da página contém “Contato”
- Heading “Contato” visível
- Heading “Nossos canais.” visível
- Link `contato@laborit.com.br` visível

## Fora do escopo (importante em prod)

- Preencher campos do formulário (Nome, e-mail, etc.)
- Clicar em enviar / submeter lead
- Qualquer ação que grave dados no CRM
