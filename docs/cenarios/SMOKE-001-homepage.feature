# language: pt
@smoke @SMOKE-001 @somente-leitura
Funcionalidade: Homepage Laborit
  Como visitante do site
  Quero ver a home carregar com a marca e o CTA principal
  Para confiar que o site está no ar

  Cenário: Homepage carrega com logo, headline e CTA
    Dado que o visitante acessa a homepage "/"
    Quando a página terminar de carregar
    Então o título da página deve conter "Construímos produtos e tecnologias"
    E o logo "brand-laborit" deve estar visível
    E o heading "Construímos produtos e tecnologias que reinventam o mundo." deve estar visível
    E o CTA "Construa com a Lab" deve estar visível
