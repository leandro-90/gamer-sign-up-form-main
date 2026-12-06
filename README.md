# Frontend Mentor - Formulário de cadastro para gamers

![Prévia do design para o desafio de programação de um formulário de cadastro para gamers](./preview.jpg)

## Bem-vindo(a)! 👋

Obrigado por conferir este desafio de programação.

Os desafios do [Frontend Mentor](https://www.frontendmentor.io) ajudam você a aprimorar suas habilidades de programação por meio da criação de projetos realistas.

**Para realizar este desafio, você precisa ter conhecimentos básicos de HTML, CSS e JavaScript.**

## O desafio

Crie um formulário de cadastro para a NEONCORE, uma rede voltada para jogos competitivos, deixando-o o mais fiel possível ao design fornecido.

O foco principal está nos estados do formulário. Todos os campos possuem validação; o campo de senha conta com um medidor de força e um botão para exibir/ocultar o conteúdo; e o botão de envio apresenta estados de carregamento e de sucesso. O grande diferencial deste desafio é garantir que tudo isso funcione corretamente para usuários que utilizam teclado ou leitores de tela.

Você pode utilizar as ferramentas que preferir para concluir o desafio. Portanto, se houver algo que você queira praticar, sinta-se à vontade para explorar! Os usuários devem ser capazes de:

- Preencher o formulário com um identificador (callsign), e-mail, senha e confirmação de senha, além de aceitar os termos.
- Receber mensagens de validação do formulário caso:
- Algum campo não seja preenchido.
- O identificador tenha menos de 3 caracteres, mais de 20, ou contenha caracteres que não sejam letras, números, `_` ou `-`.
- O endereço de e-mail não esteja no formato correto.
- A senha tenha menos de 8 caracteres.
- As senhas não coincidam.
- A caixa de seleção dos termos não esteja marcada.
- Exibir ou ocultar a senha usando o botão com ícone de olho.
- Visualizar um indicador de força da senha que é atualizado conforme o usuário digita.
- Observar um estado de carregamento no botão durante o envio do formulário, seguido por uma mensagem de sucesso.
- Preencher o formulário utilizando apenas o teclado.
- Ter os campos, dicas, mensagens de erro e a mensagem de sucesso anunciados por leitores de tela.
- Visualizar um layout otimizado para a interface, adaptado ao tamanho da tela do dispositivo.
- Visualizar estados de *hover* (passar o cursor) e *focus* (foco) em todos os elementos interativos da página.

A exibição do "ID do Operador" (*Operator ID*) ao lado do formulário, na versão para desktop, é um elemento opcional. Ele reflete o que acontece no formulário; portanto, você pode implementá-lo após o formulário principal estar funcional.

## Comportamento do formulário

Os designs apresentam cada estado, mas uma imagem estática não consegue demonstrar a transição entre eles. Veja a seguir como o formulário deve se comportar.

### Verificação dos campos

- Um campo é verificado quando perde o foco e contém algum dado. Se um campo for deixado sem nunca ter sido preenchido, nenhuma mensagem é exibida.
- Uma vez verificado, o campo passa a ser reavaliado a cada tecla pressionada. Se houver um erro, ele desaparece assim que o problema é corrigido; o ícone de verificação aparece assim que o valor se torna válido.
- Antes de um campo ser verificado pela primeira vez, a mensagem de campo vazio só aparece no momento do envio do formulário.
- O identificador deve ter os espaços em branco removidos (*trim*) antes da verificação; assim, um identificador composto apenas por espaços é considerado vazio.
- Ao digitar a senha, o campo de confirmação de senha é reavaliado, caso já tenha sido verificado anteriormente.
- O erro referente aos termos só aparece no momento do envio e desaparece assim que a caixa de seleção é alterada. ### Intensidade da senha

- O indicador é atualizado a partir do primeiro caractere digitado pelo usuário. Se o campo estiver vazio, nenhum segmento ou rótulo é exibido.
- Senhas com menos de 8 caracteres são sempre consideradas "Fracas".
- A partir de 8 caracteres, atribui-se um ponto para cada um dos seguintes critérios: ter 8 ou mais caracteres, ter 12 ou mais caracteres, conter letras maiúsculas e minúsculas, incluir um número e incluir um símbolo. A pontuação máxima é 4: 1 ponto significa "Fraca", 2 pontos "Razoável", 3 pontos "Boa" e 4 pontos "Forte".
- Por exemplo: `neoncore` é "Fraca", `neoncore99` é "Razoável", `Neoncore99` é "Boa" e `Tr4nsm1t!Nexus` é "Forte".
- A indicação de intensidade serve apenas como orientação. A única regra obrigatória para a senha é ter 8 ou mais caracteres.

### Envio do formulário

- Caso o envio seja inválido, verifique todos os campos, posicione o foco no primeiro campo com erro e informe quantos campos precisam de atenção — por exemplo: "3 campos precisam de atenção".
- Se o envio for válido, oculte as senhas que estiverem visíveis, bloqueie os campos e exiba o texto `Transmitting_` no botão. Como não há um servidor neste desafio, aguarde um instante antes de exibir a mensagem de sucesso.
- Após o sucesso, a mensagem correspondente substitui o formulário no mesmo painel, e o foco é movido para o título da mensagem de sucesso.

## Sugestões para praticar

O design oferece bastante conteúdo para você desenvolver. Se quiser ir além, aqui estão algumas extensões opcionais para experimentar:

- Implemente a exibição do "ID do Operador" (Operator ID) de modo que ela seja atualizada conforme cada campo é validado (aprovado ou reprovado).
- Adicione um efeito de "tremor" ao painel caso o envio seja inválido, garantindo que esse movimento seja desativado para usuários que preferem configurações de "movimento reduzido".
- Crie uma animação para a verificação hexadecimal (hex check) na tela de sucesso, fazendo com que ela seja desenhada na tela.
- Avise os usuários caso a tecla Caps Lock esteja ativada enquanto digitam uma senha.
- Personalize o preenchimento automático (autofill) do navegador, a seleção de texto e a barra de rolagem para que combinem com o tema escuro.
- Crie um formulário de login que reutilize os estilos definidos para os campos, botões e mensagens de erro.

## Primeiros passos

### O que está incluído

Sua tarefa é desenvolver o projeto seguindo os designs presentes na pasta `/design`. Você encontrará versões para dispositivos móveis (mobile) e desktop, além dos estados de erro, preenchimento e sucesso, indicadores de força e visibilidade de senha, estado de envio (submitting), e os estados de *hover* (passar o mouse) e *focus* (foco).

No material para download:

- Designs para dispositivos móveis e desktop (formato JPG)
- Todos os recursos (assets) necessários