# NEONCORE | Formulário de Cadastro Gamer

![Status](https://img.shields.io/badge/status-em%20desenvolvimento-yellow)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=000000)

Interface responsiva de cadastro para o universo NEONCORE, desenvolvida a partir do desafio de frontend **Gamer sign-up form**.

> **Status do projeto: em desenvolvimento.** A interface visual está sendo construída e as funcionalidades interativas ainda estão sendo implementadas.

## Sobre o projeto

O projeto apresenta um formulário de criação de conta para uma rede de jogos competitivos. A experiência foi planejada para incluir validação de campos, medição da força da senha, controle de visibilidade da senha, estados de envio e feedback acessível.

Esta versao utiliza tecnologias web nativas, sem frameworks ou bibliotecas de interface.

## Funcionalidades planejadas

- Validação de callsign, e-mail, senha e confirmação
- Indicador de força da senha
- Alternância para mostrar ou ocultar senhas
- Estados de foco, erro, preenchimento, envio e sucesso
- Mensagens associadas aos campos para tecnologias assistivas
- Navegação por teclado
- Layout responsivo para dispositivos móveis e desktop

## Tecnologias

- HTML5 semântico
- CSS3
- JavaScript
- Normalize.css
- Orbitron e JetBrains Mono

## Estrutura do projeto

```text
gamer-sign-up-form-main/
├── .gitignore
├── index.html
├── README.md
├── README-PROFISSIONAL.md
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
├── imports/
│   └── import.css
├── script/
│   └── script.js
├── styles/
│   ├── style.css
│   └── blocks/
│       ├── footer.css
│       ├── header.css
│       └── page.css
└── vendor/
    ├── package.json
    ├── package-lock.json
    └── node_modules/
        ├── .package-lock.json
        └── normalize.css/
            ├── CHANGELOG.md
            ├── LICENSE.md
            ├── README.md
            ├── normalize.css
            └── package.json
```

### Descrição das principais áreas

- `index.html`: contém a estrutura semântica da página, o cabeçalho, os estados preparados para o formulário e o rodapé.
- `script/script.js`: reserva a lógica JavaScript para validação, força da senha, visibilidade dos campos, envio e feedback ao usuário.
- `imports/import.css`: concentra os imports dos estilos, fontes e da biblioteca Normalize.css.
- `styles/style.css`: arquivo principal existente para estilos globais ou extensões futuras.
- `styles/blocks/page.css`: estilos gerais do corpo da página.
- `styles/blocks/header.css`: estilos da marca, título e subtítulo do cabeçalho.
- `styles/blocks/footer.css`: estilos do rodapé e dos links de atribuição.
- `assets/fonts/font.css`: define as fontes locais Orbitron e JetBrains Mono.
- `assets/fonts/jetbrains-mono/`: arquivos de licença, variável e estilos estáticos da fonte JetBrains Mono.
- `assets/fonts/orbitron/`: arquivos de licença, variável e estilos estáticos da fonte Orbitron.
- `assets/images/`: favicon, logotipo, padrão visual e ícones dos estados da interface.
- `design/`: capturas dos layouts desktop, mobile e estados ativos utilizados como referência.
- `documents/style-guide.md`: cores, tipografia, espaçamento, acessibilidade e especificações visuais.
- `documents/README-template.md`: modelo de documentação baseado no desafio do Frontend Mentor.
- `documents/checklist.md`: lista de requisitos funcionais e de interface.
- `documents/AGENTS.md`: orientações de atuação e prioridades para apoio ao desenvolvimento.
- `documents/CLAUDE.md`: instruções adicionais de contexto para agentes de desenvolvimento.
- `vendor/package.json`: declaração da dependência Normalize.css.
- `vendor/package-lock.json`: versões exatas e metadados da árvore de dependências.
- `vendor/node_modules/normalize.css/`: implementação e arquivos de documentação da Normalize.css.
- `.gitignore`: regras de arquivos e diretórios ignorados pelo Git.

## Autor

- **Leandro Ferreira**
- LinkedIn: [linkedin.com/in/leandro-ferreira-65012844a](https://www.linkedin.com/in/leandro-ferreira-65012844a/)
- Discord: `leandro_f.98`

## Como executar

Nao e necessario instalar dependencias para visualizar a pagina principal.

1. Clone o repositorio:

```bash
git clone https://github.com/leandro-90/gamer-sign-up-form-main.git
cd gamer-sign-up-form-main
```

2. Abra o arquivo `index.html` diretamente no navegador ou execute um servidor local:

```bash
python -m http.server 5500
```

3. Acesse `http://localhost:5500`.

## Acessibilidade

O desenvolvimento considera boas práticas de acessibilidade, incluindo:

- Estrutura semântica
- Navegação por teclado
- Estados visuais de foco
- Associacao de mensagens de erro aos campos
- Anuncios de validacao e sucesso para leitores de tela

## Status de desenvolvimento

| Área | Status |
| --- | --- |
| Estrutura HTML | Em andamento |
| Estilos responsivos | Em andamento |
| Validacao JavaScript | Planejada |
| Medidor de força da senha | Planejado |
| Estados de envio e sucesso | Planejados |
| Testes de acessibilidade | Planejados |

## Referencias visuais

As referencias em `design/` apresentam os estados desktop, mobile e estados interativos esperados. As especificacoes de cores, tipografia e espacamento estao reunidas em [documents/style-guide.md](./documents/style-guide.md).

## Licenca

Este projeto foi criado para fins educacionais como parte de um desafio de frontend. O desafio original pertence ao Frontend Mentor.
