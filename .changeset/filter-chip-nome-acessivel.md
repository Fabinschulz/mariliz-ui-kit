---
'@mariliz/ui-kit': patch
---

fix(FilterChip): o nome acessível passa a conter o texto visível (WCAG 2.5.3)

Com `count`, o botão mostrava rótulo e número em dois `span` sem espaço entre eles ("Todas9"), mas o nome acessível era "Todas (9)"; o axe reprovava (`label-content-name-mismatch`) porque o texto visível não estava contido no nome. Agora o rótulo é seguido de um espaço de texto e o nome acessível é "Todas 9", na mesma ordem do que se vê. O `count` continua fora da leitura duplicada (`aria-hidden`), um `label` que não é texto continua sem nome calculado e um `aria-label` passado pelo consumidor continua prevalecendo.
