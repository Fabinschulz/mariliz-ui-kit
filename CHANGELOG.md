# @mariliz/ui-kit

## 0.11.4

### Patch Changes

- 14b8577: `Menu`: nova proporção dos itens. A mudança é visual, sem alteração de API.

  - Itens de 40 px, texto de 14px, ícone de 20 px, 12 px entre ícone e texto e 4 px entre itens. Rótulos usuais cabem em uma linha, e os muito longos quebram em vez de serem cortados.
  - Todos os itens, inclusive o cabeçalho de submenu e o de sair, têm a mesma largura. No menu recolhido são quadrados de 40 px centralizados.
  - Títulos de seção de 12px, alinhados aos ícones.
  - O item ativo deixa de ser um bloco de `primary.main`: passa a ter fundo `action.selected`, ícone `primary.main` e texto `text.primary` em negrito. Para ajustar as cores, altere esses tokens no tema.
  - O foco por teclado ganha um anel em `primary.main`.

  **Ao atualizar:** quem sobrescrevia o estilo dos itens do menu por CSS (altura, fonte, espaçamento ou cor do item ativo) deve revisar e, se possível, remover a sobrescrita. O item ativo agora também recebe a classe `Mui-selected`.

## 0.11.3

### Patch Changes

- f6d6915: `Menu`: `drawerWidthMain` agora informa a largura realmente ocupada pela gaveta, **240 px expandido e 90 px recolhido**. Antes informava 270 e 105, o que deixava um vão de 30 px (15 px recolhido) entre o menu e o conteúdo.

  **Ao atualizar:** se a sua aplicação compensava a diferença subtraindo 30 px (ou 15 px com o menu recolhido) do valor recebido, **remova essa compensação**. Se ela for mantida, o menu passa a cobrir o conteúdo. Se você queria o espaço como respiro, aplique-o no próprio conteúdo.

  A largura de 240/90 px também vale agora com `<Provider cssBaseline={false}>`. Sem o `CssBaseline`, o padding e a borda somavam por fora e a gaveta ficava mais larga (cerca de 263 e 113 px).

## 0.11.2

### Patch Changes

- 04cc50d: fix(theme): a cor primária do tema escuro passa no contraste WCAG AA (4,5:1)

  No tema escuro, o primário `#3D7BF2` reprovava em dois pares: texto branco sobre o botão preenchido (3,95:1) e texto, ícone e borda primários sobre o fundo `#111B33` (4,33:1). Nenhum azul serve aos dois com texto branco, então a paleta escura passa a usar a convenção de tema escuro (cor clara com texto escuro): `primary.main` `#5A8FF5` (5,44:1 sobre o papel), `primary.contrastText` `#0B1224` (5,93:1 sobre o `main`) e `primary.dark` `#3D7BF2` (o antigo `main`, 4,72:1 com o `contrastText`, usado no hover do botão preenchido). O tema claro não muda.

  Quem fixava `common.white` sobre `primary.main` por conta própria no tema escuro deve usar `primary.contrastText`. No `Menu`, o item ativo passa a usar `primary.contrastText` no lugar de branco fixo, e o bloco "Conta" (sair e avatar) passa a ficar dentro de uma lista, o que corrige a regra `listitem` do axe ("List item does not have a <ul>, <ol> parent element").

  Os tokens do tema escuro ganham teste de razão de contraste (`pnpm test`, sem dependência nova), que também roda no CI.

## 0.11.1

### Patch Changes

- 0ffd260: fix(FilterChip): o nome acessível passa a conter o texto visível (WCAG 2.5.3)

  Com `count`, o botão mostrava rótulo e número em dois `span` sem espaço entre eles ("Todas9"), mas o nome acessível era "Todas (9)"; o axe reprovava (`label-content-name-mismatch`) porque o texto visível não estava contido no nome. Agora o rótulo é seguido de um espaço de texto e o nome acessível é "Todas 9", na mesma ordem do que se vê. O `count` continua fora da leitura duplicada (`aria-hidden`), um `label` que não é texto continua sem nome calculado e um `aria-label` passado pelo consumidor continua prevalecendo.

## 0.11.0

### Minor Changes

- c07b1e0: feat: ícones de engenharia e IA, `StatusGlyph`, `FilterChip`, `InlineNotice`, `Disclosure`, `DiffView` e estados de página

  Compatível com as versões anteriores: só acrescenta exports.

  **Ícones** (traço de 1,5 na grade 24, `currentColor`, aceitam `fontSize` e `sx` como os demais): `RobotIcon`, `SparkIcon`, `AgentTeamIcon`, `CpuIcon`, `CloudIcon`, `ServerIcon`, `DatabaseIcon`, `TerminalIcon`, `CodeIcon`, `CodeEditorIcon`, `CursorIcon`, `GitBranchIcon`, `FolderIcon`, `FileIcon`, `LayersIcon`, `PlugIcon`, `WorkflowIcon`, `BoltIcon`, `PauseIcon` e `PulseIcon`. São desenhos genéricos, sem marca de terceiros. Nova seção "Engenharia e IA" na página de ícones do Storybook.

  **Componentes**, todos pelo tema (paleta, `getToneColors`, tipografia), sem cor fixa:

  - `StatusGlyph`: estado de um passo (aguardando, em andamento, concluído, com ressalva, falhou, não executado). O formato muda junto com a cor e a animação respeita `prefers-reduced-motion`.
  - `FilterChip`: chip de filtro em cápsula com `selected` (vira `aria-pressed`) e `count` (entra no nome acessível).
  - `InlineNotice`: aviso dentro da página, mais discreto que o `Alert`. Só o tom `danger` usa `role="alert"`.
  - `Disclosure`: bloco recolhível sobre o `<details>` do navegador.
  - `DiffView`: diferença em formato unificado; cada linha conserva o prefixo, então o sentido não depende da cor.
  - `LoadingState`, `SuccessState`, `ErrorState` (com `onRetry` e `retryLabel`) e `EmptyState` (com `title` e `action`).

## 0.10.1

### Patch Changes

- 48b3014: fix(Checkbox): a `description` sai como nota secundária em qualquer tema

  A cor vinha de `palette.neutral`, que nem todo tema define, e o peso vinha do `caption` do tema; num tema escuro sem `neutral`, a descrição saía clara e pesada como um rótulo. Agora usa a cor de texto secundário (a mesma do `Radio`), o tamanho do `caption` e peso regular.

## 0.10.0

### Minor Changes

- a9356a0: feat(Checkbox): `description`, uma explicação abaixo do rótulo

  - Nova prop `description` (`ReactNode`): aparece abaixo do rótulo, alinhada ao texto dele, e fica ligada ao campo por `aria-describedby`. O leitor de tela a lê junto com o nome da opção, sem ela virar parte do nome.
  - Um `aria-describedby` passado em `slotProps.input` continua valendo: a descrição soma a ele.
  - Nova story `WithDescription`.

## 0.9.0

### Minor Changes

- 3614ee5: feat(SelectField): `fullWidth` e `size="small"` passam a valer

  - `fullWidth` (padrão `true`, como antes): com `false`, o campo fica com a largura do conteúdo ou a que `sx` definir, e vários campos cabem lado a lado, como numa linha de filtros. Antes o campo ocupava sempre toda a largura.
  - `size="small"`: o campo passa a ter 40px de altura. Antes a altura fixa de 56px ignorava o tamanho pedido.
  - Nova story `FilterRow`.

## 0.8.0

### Minor Changes

- 8434715: feat(Checkbox): rótulo com mais que texto e `labelProps`

  - `label` aceita `ReactNode`: a opção pode trazer ícone, nome e etiquetas, e o rótulo continua sendo o nome acessível. Com só texto, nada muda.
  - `labelProps` repassa props ao `FormControlLabel` (como `className` e `aria-disabled`), para a linha inteira ser a área clicável, como no `Radio`.

## 0.7.0

### Minor Changes

- aada311: feat: novos átomos `Tooltip`, `Radio`, `StatusChip` e `CountBadge`; `TabBar` legível no tema escuro

  - `Tooltip`: dica que descreve o elemento sem trocar o nome acessível dele (`describeChild`), com `disabled` para devolver o elemento sem a dica.
  - `Radio`: opção com rótulo, que também é o nome acessível; a linha inteira pode ser a área clicável (`labelProps`).
  - `StatusChip`: selo de estado com `tone` (`neutral`, `success`, `warning`, `danger`, `info`), com as cores da paleta do tema.
  - `CountBadge`: selo de contagem com `label` para o leitor de tela ler a frase ("3 aguardando aprovação") no lugar do número solto.
  - `getToneColors`: função que devolve o par texto/fundo de um tom a partir do tema, usada pelos dois selos.
  - `TabBar`: aceita `aria-label` para nomear o conjunto de abas.
  - fix(`TabItem`): no tema escuro a aba não selecionada usava um cinza claro fixo e ficava branca, com o texto ilegível; agora usa as cores de ação do tema.
  - fix(ícones): `UserConnectionsIcon` e `BluetoothOffIcon` usavam `fill-rule`/`clip-rule` e o React avisava no console a cada renderização; agora usam `fillRule`/`clipRule`.

## 0.6.1

### Patch Changes

- 9b5de0b: docs: adiciona o arquivo `LICENSE` (MIT), que já era declarado no `package.json` mas não estava no repositório nem no pacote publicado

## 0.6.0

### Minor Changes

- 8d944eb: refactor: pacote renomeado de `@synthra.io/ui-kit` para `@mariliz/ui-kit`

  - Imports passam de `@synthra.io/ui-kit` e `@synthra.io/ui-kit/next` para `@mariliz/ui-kit` e `@mariliz/ui-kit/next`. A API dos componentes não mudou.
  - O tipo exportado `SynthraPalette` agora se chama `MarilizPalette`.
  - Os ids gerados pelo `DataTable` para linhas sem `id` passam de `synthra-row-N` para `mariliz-row-N`.
  - Metadados do pacote (autor, descrição, repositório, homepage e issues) apontam para `Fabinschulz/mariliz-ui-kit`.

## 0.5.1

### Patch Changes

- 3b5dbd7: fix(DataTable): cabeçalho proporcional e conteúdo centralizado

  - Texto das células centralizado verticalmente (o tema sobrescrevia o `line-height` do DataGrid e deixava o texto no topo da linha).
  - Cabeçalho com 48px, padding de 16px e ícone de ordenação visível apenas ao passar o mouse ou quando a coluna está ordenada; títulos não quebram mais (ex.: "Idade").
  - Cabeçalhos e células centralizados por padrão; cada coluna pode definir `align`/`headerAlign`.
  - Altura da tabela ajustada ao conteúdo (`autoHeight`), sem espaço vazio abaixo das linhas.
  - Divisórias entre colunas com a cor da paleta também no tema escuro.

## 0.5.0

### Minor Changes

- 69c2ed5: refactor: fundação do tema, empacotamento, acessibilidade e API dos componentes (roadmap da auditoria)

  **Breaking changes**

  - **Peer dependencies**: `react`, `react-dom`, `@mui/material`, `@mui/x-data-grid`, `@emotion/react`, `@emotion/styled` e `react-hook-form` agora são peers e precisam estar instalados no projeto. `next` deixou de ser dependência (é um peer opcional, usado apenas por `@synthra.io/ui-kit/next`).
  - **Next.js em entry separado**: `GlobalLayoutContainer` saiu do entry principal e está em `@synthra.io/ui-kit/next`, junto com `ThemeRegistry`, `nextLinkComponents` e um `TabBar` que lê a rota atual. O `GlobalLayoutContainer` não usa mais `ssr: false` (os estilos voltam a ser renderizados no servidor).
  - **Overrides do tema passam a valer**: antes, os locales `ptBR` descartavam todos os overrides de componentes. Agora `Button` (sem caixa alta, novos paddings), `Switch`, `Alert`, `Divider`, `Breadcrumbs` e `DataGrid` usam o visual definido no tema. Revise telas que dependiam do visual padrão do MUI.
  - **Links**: `Breadcrumb`, `Menu`, `TabBar` e o `Autocomplete` (`endIconType="link"`) usam o componente de link do tema em vez de importar `next/link`. Fora do Next, configure o seu roteador pelo tema (veja o README).
  - **TabBar**: a aba ativa pela rota agora depende da prop `pathname` (ou do `TabBar` de `@synthra.io/ui-kit/next`). Sem ela, o TabBar controla o próprio estado.
  - **DataTable**: `enableJumpToPage` agora é respeitado (padrão `false`) e usa os botões nativos de primeira/última página. A seleção de linhas funciona com `checkboxSelection` ou `onSelectionModelChange`. `hideFooterSelectedRowCount` não oculta mais o rodapé inteiro. Linhas sem `id` recebem um ID estável em vez de `Math.random()`.
  - **Autocomplete**: o `name` do input deixou de receber o prefixo `autocomplete-`.
  - **Ícones**: usam `currentColor`, herdando a cor do texto (antes, `#373737` fixo). Use `color` ou `htmlColor` para definir a cor.
  - **TextField**: `required` é repassado ao input (o asterisco é o do MUI) e `data-testid` só é gerado quando `dataTestId` é informado.
  - **Menu**: a prop `open` agora controla o menu (antes era ignorada); use `defaultOpen` para o estado inicial não controlado.

  **Novidades**

  - `initializeTheme({ mode, locales, overrides })` para dark mode, white-label e troca de locale.
  - `Provider` (com `cssBaseline` opcional) substitui o `ThemeContext`.
  - Tema `dark` completo (fundo, superfícies e escala `neutral` invertida).
  - `SelectField` aceita `options` com `label` e `value` separados e exibe `noOptionsText` quando vazio.
  - `FormProvider` aceita `resolver` (zod, valibot, yup…).
  - `Menu` aceita `onOpenChange`, `defaultOpen` e `labels`; `Drawer` e `Modal` aceitam `closeLabel`.
  - Tipos da paleta customizada (`neutral`, `brand`, `custom`) incluídos no pacote.
  - Build com um arquivo por módulo (tree-shaking), `exports`, `sideEffects: false` e `'use client'` preservado para o App Router.

  **APIs renomeadas ou removidas** (sem alias de compatibilidade)

  - `isLoading` → `skeleton` (Button, TextField, Checkbox, Autocomplete, Avatar, Breadcrumb, DataTable, Menu).
  - `Alert` `type` → `severity`.
  - `ThemeContext`/`ThemeContextProps` → `Provider`/`ProviderProps`.
  - `IButtonProps`/`ITextFieldProps`/`IAlertProps` → `ButtonProps`/`TextFieldProps`/`AlertProps`.
  - `TabItem` `to` → `href`.
  - `FormProvider` `validationSchema` → `resolver` (ex.: `resolver={yupResolver(schema)}`); `@hookform/resolvers` deixou de ser dependência da biblioteca.
  - `dataTestId` removido do `TextField` e do `Alert`; use `data-testid`.

  **Correções**

  - `Alert` passa a ser exportado pela biblioteca (o `export *` descartava o componente).
  - `Drawer` exibe o botão fechar (o import renderizava um `Drawer` no lugar do `IconButton`).
  - Acessibilidade: nome acessível correto no `Modal` e no `Drawer`; toggle do `Menu` com `aria-label`/`aria-expanded`; itens do `Menu` sem `<a>` envolvendo `<li>`; `aria-current` no `Breadcrumb` e no `Menu`; foco visível no `DataGrid` e no `CodeField`; erros dos campos associados via `aria-describedby`; contraste AA no `Alert` preenchido `info`.
  - `FormProvider` sem `console.log`; `TextFormField` registra o campo uma única vez; `SelectFormField` identifica opções pelo índice (labels repetidos funcionam) e não exibe mais "Nenhuma opção encontrada" como opção selecionável nem asterisco duplicado.
  - `Alert` preserva `sx` e `className` do consumidor.
  - Cores fixas de outra marca substituídas por tokens do tema; o CSS do `CodeField` deixou de afetar todos os `input[type=number]` da aplicação.
  - 14 ícones que existiam mas não eram exportados agora são (`WathIcon` foi renomeado para `WatchIcon`).

## 0.4.0

### Minor Changes

- chore: atualiza dependências para as versões mais recentes (React 19, MUI 9, MUI X Data Grid 9, Next 16, Storybook 10, TypeScript 6, ESLint 9)

  **Breaking changes**

  - Requer `@mui/material` 9 e `@mui/x-data-grid` 9 no projeto consumidor.
  - System props do MUI (`mt`, `mb`, `fontWeight`, `lineHeight`, `textAlign`, `display`, etc.) não são mais suportadas nos componentes repassados ao MUI; use `sx`. O `Typography` do kit continua aceitando `fontFamily` e `fontWeight`.
  - `TextField`: use `slotProps` no lugar de `InputProps`/`InputLabelProps`.
  - `DataTable`: `rowSelectionModel` agora segue o formato do MUI X 9 (`{ type: 'include', ids: Set }`).
  - `TabItem` deve ser usado dentro de `Tabs`/`TabBar` e `MenuItem` dentro de `Menu`/`MenuList`.

  **Correções**

  - Ícones voltam a aplicar `viewBox`, `width`, `height` e `fill` padrão no React 19 (`defaultProps` foi removido para componentes função).

## 0.3.7

### Patch Changes

- add loading state components

## 0.3.6

### Patch Changes

- feat: add skeleton in components UI

## 0.3.5

### Patch Changes

- create skeleton to data table

## 0.3.4

### Patch Changes

- feat: add new icon

## 0.3.3

### Patch Changes

- add husky

## 0.3.2

### Patch Changes

- updated icon

## 0.3.1

### Patch Changes

- feat: change from tsup to rollup

## 0.3.0

### Minor Changes

- add news components

## 0.2.1

### Patch Changes

- components documentation completed

## 0.2.0

### Minor Changes

- feat detailed documentation for each component, including usage examples

## 0.1.1

### Patch Changes

- Initial release, incluindo biblioteca de componentes UI
