# language: pt
@smoke @SMOKE-002 @somente-leitura
Funcionalidade: Navegação para Contato
  Como visitante do site
  Quero abrir a página Contato pelo menu
  Para encontrar os canais oficiais da Laborit

  # Em produção: NÃO preencher nem enviar o formulário.

  Cenário: Menu Contato abre página com canais e e-mail
    Dado que o visitante está na homepage "/"
    Quando clica no link "Contato" do menu
    Então a URL deve conter "/contato"
    E o título da página deve conter "Contato"
    E o heading "Contato" deve estar visível
    E o heading "Nossos canais." deve estar visível
    E o link "contato@laborit.com.br" deve estar visível
