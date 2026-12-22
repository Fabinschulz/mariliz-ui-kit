---
'@mariliz/ui-kit': patch
---

`Menu`: nova proporção dos itens. A mudança é visual, sem alteração de API.

- Itens de 40 px, texto de 14px, ícone de 20 px, 12 px entre ícone e texto e 4 px entre itens. Rótulos usuais cabem em uma linha, e os muito longos quebram em vez de serem cortados.
- Todos os itens, inclusive o cabeçalho de submenu e o de sair, têm a mesma largura. No menu recolhido são quadrados de 40 px centralizados.
- Títulos de seção de 12px, alinhados aos ícones.
- O item ativo deixa de ser um bloco de `primary.main`: passa a ter fundo `action.selected`, ícone `primary.main` e texto `text.primary` em negrito. Para ajustar as cores, altere esses tokens no tema.
- O foco por teclado ganha um anel em `primary.main`.

**Ao atualizar:** quem sobrescrevia o estilo dos itens do menu por CSS (altura, fonte, espaçamento ou cor do item ativo) deve revisar e, se possível, remover a sobrescrita. O item ativo agora também recebe a classe `Mui-selected`.
