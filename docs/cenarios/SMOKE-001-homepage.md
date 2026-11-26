# SMOKE-001 — Homepage carrega com logo, headline e CTA

| Campo | Valor |
|---|---|
| **ID** | SMOKE-001 |
| **Tipo** | Smoke |
| **Prioridade** | Alta |
| **Ambiente** | Produção (`https://www.laborit.com.br/`) |
| **Automação** | `tests/smoke/home.spec.ts` |
| **Page Object** | `pages/HomePage.ts` |
| **Padrão** | AAA (Arrange → Act → Assert) |

## Objetivo

Garantir que a home abre e que os elementos principais da marca estão visíveis.

## Pré-condições

- Site público acessível
- Sem necessidade de login

## Passos

1. **Arrange** — Instanciar `HomePage`
2. **Act** — Abrir `/`
3. **Assert** — Validar título, logo, headline e CTA

## Resultado esperado

- Título da página contém “Construímos produtos e tecnologias”
- Link do logo (`brand-laborit`) visível
- Heading principal visível: *Construímos produtos e tecnologias que reinventam o mundo.*
- CTA “Construa com a Lab” visível

## Fora do escopo

- Cookies / banner de privacidade
- Preenchimento de formulários
- Navegação para outras páginas (ver SMOKE-002)
