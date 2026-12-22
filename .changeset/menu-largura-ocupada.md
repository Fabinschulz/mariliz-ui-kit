---
'@mariliz/ui-kit': patch
---

`Menu`: `drawerWidthMain` agora informa a largura realmente ocupada pela gaveta, **240 px expandido e 90 px recolhido**. Antes informava 270 e 105, o que deixava um vão de 30 px (15 px recolhido) entre o menu e o conteúdo.

**Ao atualizar:** se a sua aplicação compensava a diferença subtraindo 30 px (ou 15 px com o menu recolhido) do valor recebido, **remova essa compensação**. Se ela for mantida, o menu passa a cobrir o conteúdo. Se você queria o espaço como respiro, aplique-o no próprio conteúdo.

A largura de 240/90 px também vale agora com `<Provider cssBaseline={false}>`. Sem o `CssBaseline`, o padding e a borda somavam por fora e a gaveta ficava mais larga (cerca de 263 e 113 px).
