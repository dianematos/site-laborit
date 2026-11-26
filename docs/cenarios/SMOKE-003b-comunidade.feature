# language: pt
@smoke @SMOKE-003b @somente-leitura
Funcionalidade: Navegação para Comunidade
  Como visitante do site
  Quero abrir a página Comunidade pelo menu
  Para conhecer a comunidade Laborit

  # Em produção: NÃO preencher nem enviar o formulário de participação.

  Cenário: Menu Comunidade abre página com headline
    Dado que o visitante está na homepage "/"
    Quando clica no link "Comunidade" do menu
    Então a URL deve conter "/comunidade"
    E o título da página deve conter "Comunidade"
    E o headline da comunidade deve estar visível
