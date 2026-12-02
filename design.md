# Design da Nandices

O site usa a identidade artesanal da Nandices, com fundo papel `#fbf8f2`, texto azul-marinho `#172534`, azul `#17658f` para ações, bege `#eadfce` para superfícies de apoio e caramelo `#b56f38` para detalhes. Consulte [experience.css](src/experience.css) e [style.css](src/style.css) para os tokens e a escala de espaçamento e formas.

Cormorant Garamond Variable compõe os títulos e Manrope Variable o texto e os controles. A escala fluida e os limites de largura ficam nas folhas de estilo importadas em [main.jsx](src/main.jsx).

O catálogo usa cards com fotos dos produtos em [public/images](public/images), navegação de categorias horizontal no celular e fotos responsivas com WebP. O header fixo recolhe o menu no celular. Os controles têm foco visível e as animações respeitam a preferência por movimento reduzido.

As referências e decisões de marca estão em `01 - Projetos/Nandices/UI UX e Identidade.md` no Segundo Cérebro.

## Catálogo em 2026-12-02

O preço por 100 unidades aparece abaixo do título de cada categoria. O peso individual aparece na linha de informações do card. A disposição foi verificada no Chrome em larguras de 390 px e 1440 px.

No QA pré-publicação, os links da marca passaram a usar o texto da própria marca como nome acessível. Os botões do catálogo mantêm o nome da categoria e a contagem de sabores. A página 404 usa alvos de toque de 44 px.
