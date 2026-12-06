# Guia de Estilo Front-end

## Layout

Os designs foram criados com as seguintes larguras:

- Dispositivos móveis (Mobile): 375px
- Computadores (Desktop): 1440px

> 💡 Estes são apenas os tamanhos de referência do design. Certifique-se de que o conteúdo seja responsivo e atenda aos requisitos WCAG, testando-o em uma ampla variedade de tamanhos de tela, desde 320px até telas maiores. ## Cores

### Neutras

- Neutra 950: hsl(214 37% 4%)
- Neutra 900: hsl(210 39% 7%)
- Neutra 800: hsl(211 30% 13%)
- Neutra 700: hsl(211 22% 24%)
- Neutra 600: hsl(210 18% 42%)
- Neutra 500: hsl(211 14% 50%)
- Neutra 400: hsl(211 13% 55%)
- Neutra 300: hsl(211 18% 68%)
- Neutra 100: hsl(208 49% 92%)
- Neutra 50: hsl(204 60% 97%)

### Verde-limão (Lime)

- Verde-limão 500: hsl(77 90% 59%)
- Verde-limão 700: hsl(77 67% 39%)

### Vermelho (Red)

- Vermelho 400: hsl(4 100% 74%)

### Âmbar (Amber)

- Âmbar 400: hsl(40 100% 65%)

### Azul-marinho (Navy)

- Azul-marinho 950: hsl(214 60% 2%)

### Transparente

- Verde-limão alpha 60: hsl(77 90% 59% / 0.6)
- Verde-limão alpha 40: hsl(77 90% 59% / 0.4)
- Azul-marinho alpha 80: hsl(214 60% 2% / 0.8)
- Azul-marinho alpha 60: hsl(214 60% 2% / 0.6)

## Tipografia

### Corpo de texto Copiar

- Tamanho da fonte (campos de entrada): 16px

### Fontes

- Família: [Orbitron](https://fonts.google.com/specimen/Orbitron)
- Pesos: 800
- Família: [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono)
- Pesos: 400, 700

### Predefinições de texto

No design, o texto aparece em letras maiúsculas, configurado via CSS (`text-transform: uppercase`); portanto, escreva-o com a capitalização normal no seu HTML. - Predefinição 1: Orbitron 800, 72px / 80px, espaçamento entre letras 0,04em, letras maiúsculas (tablet: 40px / 48px, mobile: 36px / 40px)
- Predefinição 2: Orbitron 800, 24px / 32px, espaçamento entre letras 0,04em
- Predefinição 3: Orbitron 800, 16px / 24px, espaçamento entre letras 0,16em
- Predefinição 4: JetBrains Mono 400, 16px / 24px (senhas mascaradas: espaçamento entre letras 0,16em)
- Predefinição 5: JetBrains Mono 400, 14px / 24px
- Predefinição 5 (negrito): JetBrains Mono 700, 14px / 24px, espaçamento entre letras 0,16em, letras maiúsculas
- Predefinição 6: JetBrains Mono 400, 12px / 16px, espaçamento entre letras 0,16em, letras maiúsculas
- Predefinição 7: JetBrains Mono 400, 12px / 16px

## Espaçamento e cantos

- O espaçamento segue uma escala de 4px: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80
- Raio da borda (border-radius): 0 em todos os elementos

## Notas sobre acessibilidade

- Erros que aparecem quando um campo perde o foco não são anunciados. Associe cada mensagem ao seu respectivo campo usando `aria-describedby`, para que leitores de tela façam a leitura da mensagem junto com o campo.
- Em caso de envio (submit) com erros, anuncie quantos campos precisam de atenção; por exemplo: "3 campos precisam de atenção". > 💎 [Faça upgrade para o plano Pro](https://www.frontendmentor.io/pro?ref=style-guide) para ter acesso ao arquivo de design, conferir todos os detalhes visuais e ganhar experiência prática utilizando um fluxo de trabalho profissional com ferramentas como o Figma. O arquivo de design deste desafio também inclui um sistema de design (*design system*) e um layout para tablet, ajudando você a criar uma solução mais precisa com mais rapidez.