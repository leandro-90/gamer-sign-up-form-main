<a id="top"></a>

# NEONCORE | Gamer sign-up form

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)](https://developer.mozilla.org/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)](https://developer.mozilla.org/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=000000)](https://developer.mozilla.org/docs/Web/JavaScript)
[![Normalize.css](https://img.shields.io/badge/Normalize.css-8.0.1-1572B6?logo=css3&logoColor=white)](https://necolas.github.io/normalize.css/)
[![Prettier](https://img.shields.io/badge/Prettier-3.10.2-1A2B34?logo=prettier&logoColor=F7BA3E)](https://prettier.io/)
[![Status](https://img.shields.io/badge/status-em%20desenvolvimento-yellow)](#status-do-projeto)

Solução web responsiva para o desafio **Gamer sign-up form** do Frontend Mentor. O projeto recria a interface de cadastro da rede fictícia **NEONCORE** com uma identidade visual inspirada em sistemas futuristas e interfaces de jogos competitivos.

> **Estado atual: em desenvolvimento.** A estrutura da interface, os estilos principais, os campos obrigatórios e a validação nativa durante a digitação já estão implementados. O painel do operador acompanha o estado de cada campo, altera a cor das linhas de status e conta os campos válidos; a correspondência entre as duas senhas bloqueia o envio, o medidor visual responde ao comprimento da senha e o envio válido apresenta o estado textual `Transmitting_`, uma camada de fundo e a tela de conclusão com o callsign informado. As validações personalizadas do callsign, a avaliação de força por complexidade, o envio real e os testes automatizados ainda estão pendentes.

## Sumário

- [Visão geral](#visão-geral)
- [Prévia](#prévia)
- [Funcionalidades](#funcionalidades)
- [Tecnologias utilizadas](#tecnologias-utilizadas)
- [Estrutura detalhada do projeto](#estrutura-detalhada-do-projeto)
- [Arquitetura e organização dos estilos](#arquitetura-e-organização-dos-estilos)
- [Como executar](#como-executar)
- [Comandos disponíveis](#comandos-disponíveis)
- [Requisitos do desafio](#requisitos-do-desafio)
- [Responsividade](#responsividade)
- [Acessibilidade](#acessibilidade)
- [Status do projeto](#status-do-projeto)
- [Autor](#autor)
- [Licença e créditos](#licença-e-créditos)

## Visão geral

<p align="right"><a href="#top" aria-label="Voltar ao topo"><img src="./assets/images/back-to-top.svg" alt="↑ Voltar ao topo"></a></p>

A interface contém um cabeçalho com identidade da marca, um painel com o status do operador e um formulário com:

- Callsign
- E-mail
- Senha
- Confirmação de senha
- Aceite dos termos e da política de privacidade
- Botão de inicialização da conta
- Links de termos, política e login

O layout foi construído com HTML semântico, CSS modular e recursos locais. O JavaScript está organizado em módulos e já aplica os campos obrigatórios, validação nativa básica durante a digitação, contagem dos campos válidos no painel do operador, confirmação das senhas, feedback visual do comprimento da senha, alternância independente dos ícones de visibilidade e um estado textual de transmissão com tela de conclusão ao enviar o formulário válido.

## Prévia

<p align="right"><a href="#top" aria-label="Voltar ao topo"><img src="./assets/images/back-to-top.svg" alt="↑ Voltar ao topo"></a></p>

![Prévia da interface NEONCORE](./design/preview.jpg)

A pasta `design/` contém os layouts de referência desktop e mobile, além das imagens dos estados de erro, preenchimento, foco, hover, visibilidade da senha, força da senha, envio e sucesso.

## Funcionalidades

<p align="right"><a href="#top" aria-label="Voltar ao topo"><img src="./assets/images/back-to-top.svg" alt="↑ Voltar ao topo"></a></p>

### Implementadas

- Estrutura da página em HTML5
- Cabeçalho com logotipo, título e subtítulo
- Painel lateral de status do operador
- Quatro campos de entrada e uma caixa de aceite
- Regras HTML mínimas para callsign, e-mail e senhas
- Limites de 3 a 20 caracteres para o callsign
- Requisitos mínimos de 8 caracteres nos campos de senha
- Estados visuais de foco e hover
- Marcação visual do campo ativo
- Botão de envio com estilo de destaque verde-limão
- Contorno decorativo e marcador lateral verde nos quatro cantos do formulário
- Medidor visual de quatro linhas atualizado conforme o comprimento da senha
- Layout responsivo em largura reduzida
- Fontes Orbitron e JetBrains Mono servidas localmente
- Ícones SVG e favicon para a identidade da interface
- Normalize.css para padronização entre navegadores
- Configuração do Prettier no diretório do projeto
- Aplicação dinâmica do atributo `required` aos campos
- Validação nativa do aceite dos termos
- Validação nativa de campos durante a digitação
- Feedback textual com as mensagens nativas do navegador
- Mensagens de erro com tamanho de fonte ajustado para melhor leitura
- Indicador visual exibido ao lado de entradas válidas e ocultado quando elas são inválidas
- Atualização do painel “Operator ID” com os estados `OK`, `INVALID` ou `REQUIRED`
- Ativação da opacidade do bloco “Operator ID” quando pelo menos um campo é válido
- Destaque verde das linhas de status dos campos válidos e vermelho das linhas dos campos inválidos
- Atualização do identificador do callsign para verde quando válido e vermelho quando inválido
- Contador dinâmico de campos válidos no painel “Operator ID”, exibido como `N / 5 ready`
- Texto `N / 5 ready` em verde quando todos os cinco campos passam na validação nativa
- Alternância visual dos ícones para mostrar/ocultar senha
- Confirmação de que as duas senhas são iguais antes de habilitar o envio
- Visibilidade independente dos campos de senha
- Ativação do estado visual do botão quando o formulário passa na validação nativa
- Hover do botão habilitado com fundo branco e sombra verde-limão
- Transição suave de 0,5 segundo nos estados de hover dos campos e do botão habilitado
- Destaque visual em vermelho nos campos de senha e confirmação quando os valores não coincidem
- Mensagem textual específica quando as senhas não coincidem
- Impedimento do envio padrão e alteração do botão para o estado textual `Transmitting_` ao enviar o formulário válido
- Exibição da camada `.form__fundBlack` ao enviar o formulário válido
- Tela de conclusão centralizada com ícone, título `Handshake complete`, callsign dinâmico e botão `Continue to log in`
- Atualização do estado do painel para `provisioned` com transição de `0.8s`, tamanho de fonte `2em` e efeito visual de brilho verde ao concluir o fluxo local

### Planejadas

- Validação personalizada do formato do callsign
- Mensagens de erro personalizadas para cada regra
- Mensagem personalizada para o aceite dos termos
- Feedback visual e textual completo para todas as regras
- Medidor de força por complexidade da senha
- Envio real e carregamento assíncrono
- Navegação funcional do botão `Continue to log in`
- Navegação completa por teclado
- Associação das mensagens de erro à tecnologia assistiva
- Testes de acessibilidade

## Tecnologias utilizadas

<p align="right"><a href="#top" aria-label="Voltar ao topo"><img src="./assets/images/back-to-top.svg" alt="↑ Voltar ao topo"></a></p>

### Desenvolvimento da interface

| Tecnologia    | Versão/configuração | Uso no projeto                                                 |
| ------------- | ------------------- | -------------------------------------------------------------- |
| HTML5         | HTML semântico      | Estrutura da página, campos, rótulos e formulário              |
| CSS3          | Regras nativas      | Layout, tipografia, cores, estados e responsividade            |
| JavaScript    | Módulos ES          | Campos obrigatórios, validação nativa, confirmação e feedback da senha |
| Normalize.css | 8.0.1               | Normalização de estilos entre navegadores                      |

### CSS

O projeto utiliza recursos nativos de CSS, incluindo:

- Flexbox
- Variáveis CSS em `styles/style.css`
- Classes com nomenclatura inspirada em BEM
- Estados `:hover` e `:focus`
- Media query para alterações em telas menores
- Posicionamento absoluto para cantos decorativos e ícones
- Uso de `z-index` para manter os marcadores decorativos sobre os demais elementos
- Camadas posicionadas para o fundo e o conteúdo da tela de conclusão
- Tipografia Orbitron, espaçamento e estilos específicos para o título, a mensagem e o botão da conclusão
- Importação modular por meio de `@import`

### Fontes

| Fonte          | Peso                  | Uso                                                |
| -------------- | --------------------- | -------------------------------------------------- |
| Orbitron       | 800                   | Título, identificadores e elementos da interface   |
| JetBrains Mono | 400 e 700 disponíveis | Rótulos, campos, instruções e textos monoespaçados |

Os arquivos das fontes estão armazenados localmente em `assets/fonts/`, em formato TTF, com licenças OFL.

### Ferramentas e gerenciamento

| Tecnologia           | Versão                                | Uso                                         |
| -------------------- | ------------------------------------- | ------------------------------------------- |
| npm                  | Gerenciador baseado no `package.json` | Instalação e gerenciamento das dependências |
| Prettier             | 3.10.2                                | Formatação de HTML, CSS e JavaScript        |
| EditorConfig         | 4.0.3                                 | Suporte à padronização de estilo do editor  |
| Git                  | Controle de versão                    | Histórico e gerenciamento de alterações     |
| GitHub               | Repositório remoto                    | Hospedagem e compartilhamento do código     |
| Python `http.server` | Opcional                              | Servidor local para visualização            |

### Dependências declaradas

O `package.json` principal declara:

- `editorconfig: ^4.0.3`
- `prettier: ^3.10.2`

O `normalize.css` na versão `8.0.1` é importado de `node_modules`, mas não está declarado no `package.json` nem no `package-lock.json` do projeto.

## Estrutura detalhada do projeto

<p align="right"><a href="#top" aria-label="Voltar ao topo"><img src="./assets/images/back-to-top.svg" alt="↑ Voltar ao topo"></a></p>

```text
gamer-sign-up-form-main/
├── .gitignore
├── .prettierignore
├── .prettierrc
├── README.md
├── README-INSTRUÇÕES.md
├── index.html
├── package.json
├── package-lock.json
├── assets/
│   ├── fonts/
│   │   ├── font.css
│   │   ├── jetbrains-mono/
│   │   │   ├── OFL.txt
│   │   │   ├── jetbrains-mono-variable.ttf
│   │   │   └── static/
│   │   │       ├── jetbrains-mono-400.ttf
│   │   │       └── jetbrains-mono-700.ttf
│   │   └── orbitron/
│   │       ├── OFL.txt
│   │       ├── orbitron-variable.ttf
│   │       └── static/
│   │           └── orbitron-800.ttf
│   └── images/
│       ├── favicon-32x32.png
│       ├── icon-alert.svg
│       ├── icon-eye-off.svg
│       ├── icon-eye.svg
│       ├── icon-hex-check.svg
│       ├── icon-tick-16.svg
│       ├── icon-tick-20.svg
│       ├── logo.svg
│       └── pattern-backdrop.svg
├── design/
│   ├── active-states-focus.jpg
│   ├── active-states-hover.jpg
│   ├── desktop-design-error.jpg
│   ├── desktop-design-filled.jpg
│   ├── desktop-design-password-visible.jpg
│   ├── desktop-design-strength-fair.jpg
│   ├── desktop-design-strength-good.jpg
│   ├── desktop-design-strength-weak.jpg
│   ├── desktop-design-submitting.jpg
│   ├── desktop-design-success.jpg
│   ├── desktop-design-terms-error.jpg
│   ├── desktop-design.jpg
│   ├── mobile-design-error.jpg
│   ├── mobile-design-filled.jpg
│   ├── mobile-design-success.jpg
│   ├── mobile-design.jpg
│   └── preview.jpg
├── documents/
│   ├── AGENTS.md
│   ├── CLAUDE.md
│   ├── README-template.md
│   ├── checklist.md
│   └── style-guide.md
├── script/
│   ├── components/
│   │   ├── Constants.js
│   │   ├── ComparePasswords.js
│   │   ├── Eyes.js
│   │   ├── FormValidator.js
│   │   └── Required.js
│   └── script.js
└── styles/
    ├── style.css
    ├── blocks/
    │   ├── footer.css
    │   ├── form-Read-State.css
    │   ├── form.css
    │   ├── header.css
    │   └── page.css
    └── imports/
        └── import.css
```

### Principais arquivos

| Arquivo                                                                          | Responsabilidade                                                          |
| -------------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| [index.html](./index.html)                                                       | Estrutura da página, cabeçalho, painel do operador e formulário           |
| [styles/imports/import.css](./styles/imports/import.css)                         | Entrada que importa Normalize.css, estilos globais, blocos e fontes       |
| [styles/style.css](./styles/style.css)                                           | Variáveis globais e classes utilitárias                                   |
| [styles/blocks/page.css](./styles/blocks/page.css)                               | Fundo preto, distribuição geral e espaçamento da página                   |
| [styles/blocks/header.css](./styles/blocks/header.css)                           | Título, subtítulo e tipografia do cabeçalho                               |
| [styles/blocks/form.css](./styles/blocks/form.css)                               | Campos, checkbox, bordas decorativas, botões, camadas de conclusão e estados do formulário |
| [styles/blocks/form-Read-State.css](./styles/blocks/form-Read-State.css)         | Painel lateral de status do operador                                      |
| [styles/blocks/footer.css](./styles/blocks/footer.css)                           | Estilos do rodapé de atribuição                                           |
| [assets/fonts/font.css](./assets/fonts/font.css)                                 | Declaração das fontes locais                                              |
| [script/script.js](./script/script.js)                                           | Inicializa os módulos de validação e interação                            |
| [script/components/Constants.js](./script/components/Constants.js)               | Referências compartilhadas aos elementos do formulário, contador e painel |
| [script/components/Eyes.js](./script/components/Eyes.js)                         | Alternância independente da visibilidade dos campos de senha              |
| [script/components/FormValidator.js](./script/components/FormValidator.js)       | Validação nativa, contador, feedback da senha e tela de conclusão          |
| [script/components/ComparePasswords.js](./script/components/ComparePasswords.js) | Comparação das senhas e feedback específico para divergências             |
| [script/components/Required.js](./script/components/Required.js)                 | Aplicação dinâmica do atributo `required`                                 |
| [.prettierrc](./.prettierrc)                                                     | Configuração vazia do Prettier, que utiliza seus padrões                  |
| [.prettierignore](./.prettierignore)                                             | Arquivo vazio atualmente reservado para exclusões de formatação           |
| [.gitignore](./.gitignore)                                                       | Exclusões de dependências, ambientes, cobertura, builds e arquivos locais |
| [README-INSTRUÇÕES.md](./README-INSTRUÇÕES.md)                                   | Enunciado traduzido e especificações do desafio                           |
| [documents/style-guide.md](./documents/style-guide.md)                           | Cores, tipografia, espaçamento e orientação de acessibilidade             |
| [documents/checklist.md](./documents/checklist.md)                               | Checklist funcional do desafio                                            |

## Arquitetura e organização dos estilos

<p align="right"><a href="#top" aria-label="Voltar ao topo"><img src="./assets/images/back-to-top.svg" alt="↑ Voltar ao topo"></a></p>

A folha principal é `styles/imports/import.css`, que organiza a carga das dependências e dos blocos na seguinte ordem:

1. Normalize.css
2. Estilos globais
3. Rodapé
4. Estrutura da página
5. Cabeçalho
6. Painel do operador
7. Formulário
8. Fontes
   As classes são agrupadas por área da interface e reutilizam variáveis e classes utilitárias, como `--limeGreen-color`, `.opacity`, `.upperCase` e `.color`.

As regras responsivas estão em `styles/style.css` e `styles/blocks/page.css`, aplicadas em telas com largura máxima de `1037px`.

### JavaScript modular

O arquivo `script/script.js` inicializa os módulos:

- `Constants.js` reúne as referências aos elementos do formulário
- `Required.js` adiciona `required` aos campos de entrada
- `Eyes.js` troca entre os ícones de olho aberto e fechado de cada campo de senha
- `FormValidator.js` observa o evento `input` no formulário, usa `checkValidity()` para validar o campo editado, aplica `form__input_invalid` quando a validação falha, atualiza o contador `N / 5 ready`, altera o feedback visual das linhas de status, controla as quatro linhas do medidor, alterna a classe visual do botão de envio e ativa a tela de conclusão após o envio válido
- `ComparePasswords.js` compara os valores dos campos de senha e confirmação
- `Constants.js` mantém referências compartilhadas aos elementos utilizados pelos módulos
- `script.js` importa e executa os módulos na sequência necessária

### Validação durante a digitação

O formulário possui `novalidate` para evitar os avisos padrão do navegador durante o envio. O módulo `FormValidator.js` mantém a validação de restrições nativa do HTML:

- Cada entrada é verificada com `checkValidity()` durante o evento `input`
- O identificador do campo é usado para localizar o elemento `#errorMessage-{id}`
- Campos inválidos recebem `form__input_invalid` e `form__error`
- O texto da mensagem é preenchido com `validationMessage`
- Mensagens de erro de validação recebem `font-size` de `0.8em`
- Campos válidos removem `form__error` da mensagem e limpam o texto das entradas
- O elemento seguinte à entrada é exibido quando ela é válida e ocultado quando ela é inválida
- Campos válidos atualizam seu item no painel “Operator ID” para `OK`
- Campos inválidos atualizam seu item no painel para `INVALID`
- O aceite dos termos inválido atualiza seu item no painel para `REQUIRED`
- Os itens do painel possuem identificadores próprios usados para localizar a linha e o texto de status de cada campo
- A linha e o texto de status ficam verdes para campos válidos e vermelhos para campos inválidos
- O identificador do callsign fica verde ao ser validado e vermelho com o texto `Unassigned` quando o valor deixa de ser válido
- O bloco “Operator ID” sai da opacidade reduzida assim que pelo menos um campo válido é encontrado
- O texto `N / 5 ready` fica verde quando os cinco campos passam na validação nativa
- O contador do painel começa em `0` e aumenta ou diminui conforme os cinco campos passam a válidos ou inválidos
- O checkbox dos termos é incluído na validação nativa por meio do atributo `required`
- Quando as senhas não coincidem, o botão de envio permanece desabilitado
- Quando o formulário é válido, o botão recebe `form__submitButton`, fica habilitado e passa a usar o hover com fundo branco e sombra verde-limão
- Quando o formulário deixa de ser válido, o botão perde `form__submitButton`, volta a ficar desabilitado e usa o cursor `not-allowed`
- Quando o formulário válido é enviado, o comportamento padrão é impedido, o botão muda para o estado textual `Transmitting_` com fundo preto, borda verde-limão e texto na mesma cor, e a camada `.form__fundBlack` passa a ser exibida
- A tela de conclusão ocupa toda a área do formulário, centraliza o conteúdo e apresenta o ícone de confirmação, o título `Handshake complete`, o callsign informado e o botão `Continue to log in`
- O callsign exibido na conclusão é copiado do identificador atualizado no painel
- Ao concluir o fluxo local, o texto do painel muda para `provisioned`, recebe uma transição de `0.8s`, aumenta para `2em` e ganha brilho verde com transparência
- Os campos de senha e confirmação recebem `form__input_invalid` e uma borda vermelha quando os valores são diferentes
- O módulo `ComparePasswords.js` adiciona `form__error` ao elemento de erro da confirmação, escreve a mensagem específica e a destaca em vermelho
- A mensagem de divergência é limpa e `form__error` é removido quando os valores das duas senhas passam a coincidir
- As quatro linhas do medidor recebem cores progressivas conforme o comprimento da senha: vermelho a partir de 3 caracteres, laranja a partir de 5, amarelo a partir de 7 e verde a partir de 8
- Cada campo de senha pode ser mostrado ou ocultado independentemente

Essa validação cobre as regras declaradas no HTML, como `required`, `minlength`, `maxlength` e `type="email"`. A correspondência das senhas é comparada no módulo `ComparePasswords.js`. Regras específicas do desafio, como o formato permitido do callsign, ainda dependem de validação personalizada.

## Como executar

<p align="right"><a href="#top" aria-label="Voltar ao topo"><img src="./assets/images/back-to-top.svg" alt="↑ Voltar ao topo"></a></p>

Não é necessário usar um framework. Como o projeto utiliza módulos ES, recomenda-se abrir a interface por um servidor local.

### Servidor local

1. Clone o repositório:

```bash
git clone https://github.com/leandro-90/gamer-sign-up-form-main.git
cd gamer-sign-up-form-main
```

2. Com Python disponível, inicie o servidor:

```bash
python -m http.server 5500
```

3. Acesse:

```text
http://localhost:5500
```

### Instalar ferramentas de desenvolvimento

```bash
npm install
```

Isso instala as dependências declaradas no diretório principal, incluindo Prettier e EditorConfig.

## Comandos disponíveis

<p align="right"><a href="#top" aria-label="Voltar ao topo"><img src="./assets/images/back-to-top.svg" alt="↑ Voltar ao topo"></a></p>

Não há scripts definidos em `package.json`.

Exemplo de formatação com o binário local do Prettier:

```bash
npx prettier --write index.html styles script assets/fonts/font.css
```

Exemplo para verificar arquivos sem alterar o conteúdo:

```bash
npx prettier --check index.html styles script assets/fonts/font.css
```

## Requisitos do desafio

<p align="right"><a href="#top" aria-label="Voltar ao topo"><img src="./assets/images/back-to-top.svg" alt="↑ Voltar ao topo"></a></p>

O desafio exige que os usuários possam:

- Preencher callsign, e-mail, senha, confirmação e termos
- Receber validação para campos vazios ou incorretos
- Usar callsigns com 3 a 20 caracteres válidos
- Permitir apenas letras, números, `_` e `-` no callsign
- Validar o formato do e-mail
- Exigir pelo menos 8 caracteres na senha
- Confirmar que as duas senhas são iguais
- Exibir ou ocultar ambas as senhas
- Visualizar a força da senha enquanto ela é digitada
- Ver um estado de carregamento durante o envio
- Ver uma mensagem de sucesso após o envio válido
- Navegar usando apenas o teclado
- Receber anúncios adequados em leitores de tela
- Visualizar estados de foco e hover
- Adaptar o layout a diferentes tamanhos de tela

### Regras atuais do medidor visual

- Menos de 3 caracteres: nenhuma linha ativada
- 3 caracteres ou mais: primeira linha vermelha
- 5 caracteres ou mais: segunda linha laranja
- 7 caracteres ou mais: terceira linha amarela
- 8 caracteres ou mais: quarta linha verde
- O feedback atual considera apenas o comprimento; o mínimo de 8 caracteres continua sendo a regra obrigatória de validação

### Regras previstas para a força por complexidade

- Menos de 8 caracteres: fraca
- 8 caracteres ou mais: atribuição de pontos por complexidade
- Pontuação máxima: 4
- 1 ponto: fraca
- 2 pontos: razoável
- 3 pontos: boa
- 4 pontos: forte
- Apenas o mínimo de 8 caracteres é obrigatório para validação

## Responsividade

<p align="right"><a href="#top" aria-label="Voltar ao topo"><img src="./assets/images/back-to-top.svg" alt="↑ Voltar ao topo"></a></p>

A media query principal é aplicada abaixo de `1037px` e:

- Remove a distribuição lado a lado da página
- Faz o bloco principal ocupar toda a largura
- Faz o bloco do formulário ocupar toda a largura
- Adiciona espaçamento inferior ao bloco do cabeçalho/painel

A implementação atual está preparada para adaptar o layout, mas ainda pode exigir ajustes visuais maiores em mobile para atingir todos os estados apresentados nas referências.

## Acessibilidade

<p align="right"><a href="#top" aria-label="Voltar ao topo"><img src="./assets/images/back-to-top.svg" alt="↑ Voltar ao topo"></a></p>

A estrutura já utiliza rótulos associados aos campos e navegação nativa do navegador. Os próximos passos devem incluir:

- Mensagens de erro ligadas aos campos com `aria-describedby`
- Uso consistente de `aria-invalid`
- Anúncio da quantidade de campos com erro no envio
- Foco no primeiro campo inválido
- Foco no título da mensagem de sucesso
- Botões acessíveis para mostrar e ocultar a senha
- Áreas dinâmicas com `aria-live` quando necessário
- Verificação completa por teclado
- Preferência por movimento reduzido em futuras animações

## Status do projeto

<p align="right"><a href="#top" aria-label="Voltar ao topo"><img src="./assets/images/back-to-top.svg" alt="↑ Voltar ao topo"></a></p>

| Área                                   | Status atual                   |
| -------------------------------------- | ------------------------------ |
| Estrutura HTML                         | Implementada                   |
| Estilos desktop                        | Implementados                  |
| Estilos mobile/responsivos             | Em andamento                   |
| Estilos de foco e hover                | Implementados parcialmente     |
| Estrutura do painel do operador        | Implementada                   |
| Atualização dinâmica do painel         | Implementada                   |
| Contador de campos válidos             | Implementado                   |
| Campos obrigatórios via JavaScript     | Implementado                   |
| Validação do aceite dos termos         | Implementada                   |
| Validação nativa durante a digitação   | Implementada                   |
| Feedback textual dos erros             | Implementado parcialmente      |
| Confirmação das duas senhas            | Implementada                   |
| Destaque visual de senhas divergentes  | Implementado                   |
| Medidor visual por comprimento         | Implementado                   |
| Medidor de força por complexidade      | Não implementado               |
| Alternância visual dos ícones de senha | Implementada                   |
| Mostrar/ocultar o conteúdo da senha    | Implementado independentemente |
| Estado de envio                        | Implementado parcialmente      |
| Estrutura visual de conclusão          | Implementada                   |
| Mensagem de sucesso                    | Implementada                   |
| Acessibilidade dinâmica                | Não implementada               |
| Testes automatizados                   | Não configurados               |

## Autor

<p align="right"><a href="#top" aria-label="Voltar ao topo"><img src="./assets/images/back-to-top.svg" alt="↑ Voltar ao topo"></a></p>

- **Leandro Ferreira do Nascimento**
- GitHub: [@leandro-90](https://github.com/leandro-90)
- LinkedIn: [Leandro Ferreira](https://www.linkedin.com/in/leandro-ferreira-65012844a/)
- Discord: `leandro_f.98`

## Licença e créditos

<p align="right"><a href="#top" aria-label="Voltar ao topo"><img src="./assets/images/back-to-top.svg" alt="↑ Voltar ao topo"></a></p>

Este projeto foi criado para fins educacionais como parte de um desafio de frontend.

- O design e o desafio pertencem ao [Frontend Mentor](https://www.frontendmentor.io/)
- NEONCORE é o nome fictício utilizado na proposta visual
- Orbitron e JetBrains Mono são distribuídas com licenças abertas presentes na pasta de fontes
