# language: pt
@smoke @somente-leitura
Funcionalidade: Páginas públicas essenciais
  Como visitante do site
  Quero que páginas públicas chave abram corretamente
  Para encontrar informação institucional sem erros

  Esquema do Cenário: Página pública carrega com título e heading
    Dado que o visitante acessa "<caminho>"
    Quando a página terminar de carregar
    Então a URL deve conter "<caminho>"
    E o título da página deve corresponder a "<titulo>"
    E o heading "<heading>" deve estar visível
    E o logo "brand-laborit" deve estar visível

    Exemplos:
      | id        | caminho                    | titulo      | heading                                              |
      | SMOKE-004 | /sobre                     | Sobre       | A Laborit existe para melhorar a vida                |
      | SMOKE-005 | /noticias                  | Notícias    | Últimas notícias                                     |
      | SMOKE-006 | /carreiras                 | Carreiras   | Trabalhamos com pessoas apaixonadas                  |
      | SMOKE-007 | /politica-de-privacidade   | Privacidade | Política de Privacidade                              |
      | SMOKE-008 | /ajuda                     | Ajuda       | Como podemos ajudar                                  |
