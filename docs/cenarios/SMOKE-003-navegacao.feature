# language: pt
@smoke @SMOKE-003 @somente-leitura
Funcionalidade: Menu principal da homepage
  Como visitante do site
  Quero ver os itens principais do menu
  Para navegar pelas seções públicas da Laborit

  Cenário: Homepage exibe navegação principal
    Dado que o visitante acessa a homepage "/"
    Quando a página terminar de carregar
    Então o item "Empresa" deve estar visível
    E o item "Serviços" deve estar visível
    E o link "Comunidade" deve estar visível
    E o link "Contato" deve estar visível
    E o item "Produtos" deve estar visível
