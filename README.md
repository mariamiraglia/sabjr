# CJR: Rumo ao Sábado Junior

Jogo web feito em **Vite + Phaser**.

## Rodar localmente

```bash
npm install
npm run dev
```

Abra o link que aparecer no terminal, normalmente:

```txt
http://localhost:5173
```

## Controles

- `Espaço`, `↑` ou `W`: pular
- `D` ou `→`: acelerar
- `R`: reiniciar a corrida

## O que mudou nesta versão

- Caminho maior: `16800px` de largura.
- Fundo genérico durante quase toda a corrida.
- Personalização CJR / Sábado Junior aparece só no final.
- Itens no mapa ficam sem título e sem círculo/marcador.
- Itens flutuantes estão mais difíceis de pegar, com área de coleta menor.
- É possível chegar ao final sem pegar tudo.
- Se faltar item no final, aparece a mensagem de erro e o botão “jogar novamente”.
- Os botões “jogar de novo” / “jogar novamente” reiniciam direto a corrida, sem voltar para a tela inicial.
- Não existe mais opção de voltar durante a corrida: se passou do item, esqueceu.

## Itens

Os itens estão em `public/assets/items/`:

- `cracha.png`
- `agua.png`
- `focatia.png`
- `manual_congressista.png`
- `ingresso_sabado_junior.png`

A Focatia fica no chão. Os outros itens ficam flutuando.

## Correção desta versão

- Botão final “jogar novamente” corrigido.
- Ao clicar, a corrida reinicia direto do começo, sem voltar para a tela inicial.
- O botão final agora usa uma área de clique fixa na câmera para não quebrar quando o mapa está no fim.
