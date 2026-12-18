---
'@mariliz/ui-kit': patch
---

fix(theme): a cor primária do tema escuro passa no contraste WCAG AA (4,5:1)

No tema escuro, o primário `#3D7BF2` reprovava em dois pares: texto branco sobre o botão preenchido (3,95:1) e texto, ícone e borda primários sobre o fundo `#111B33` (4,33:1). Nenhum azul serve aos dois com texto branco, então a paleta escura passa a usar a convenção de tema escuro (cor clara com texto escuro): `primary.main` `#5A8FF5` (5,44:1 sobre o papel), `primary.contrastText` `#0B1224` (5,93:1 sobre o `main`) e `primary.dark` `#3D7BF2` (o antigo `main`, 4,72:1 com o `contrastText`, usado no hover do botão preenchido). O tema claro não muda.

Quem fixava `common.white` sobre `primary.main` por conta própria no tema escuro deve usar `primary.contrastText`. No `Menu`, o item ativo passa a usar `primary.contrastText` no lugar de branco fixo, e o bloco "Conta" (sair e avatar) passa a ficar dentro de uma lista, o que corrige a regra `listitem` do axe ("List item does not have a <ul>, <ol> parent element").

Os tokens do tema escuro ganham teste de razão de contraste (`pnpm test`, sem dependência nova), que também roda no CI.
