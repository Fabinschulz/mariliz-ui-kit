---
'@mariliz/ui-kit': minor
---

feat: ícones de engenharia e IA, `StatusGlyph`, `FilterChip`, `InlineNotice`, `Disclosure`, `DiffView` e estados de página

Compatível com as versões anteriores: só acrescenta exports.

**Ícones** (traço de 1,5 na grade 24, `currentColor`, aceitam `fontSize` e `sx` como os demais): `RobotIcon`, `SparkIcon`, `AgentTeamIcon`, `CpuIcon`, `CloudIcon`, `ServerIcon`, `DatabaseIcon`, `TerminalIcon`, `CodeIcon`, `CodeEditorIcon`, `CursorIcon`, `GitBranchIcon`, `FolderIcon`, `FileIcon`, `LayersIcon`, `PlugIcon`, `WorkflowIcon`, `BoltIcon`, `PauseIcon` e `PulseIcon`. São desenhos genéricos, sem marca de terceiros. Nova seção "Engenharia e IA" na página de ícones do Storybook.

**Componentes**, todos pelo tema (paleta, `getToneColors`, tipografia), sem cor fixa:

- `StatusGlyph`: estado de um passo (aguardando, em andamento, concluído, com ressalva, falhou, não executado). O formato muda junto com a cor e a animação respeita `prefers-reduced-motion`.
- `FilterChip`: chip de filtro em cápsula com `selected` (vira `aria-pressed`) e `count` (entra no nome acessível).
- `InlineNotice`: aviso dentro da página, mais discreto que o `Alert`. Só o tom `danger` usa `role="alert"`.
- `Disclosure`: bloco recolhível sobre o `<details>` do navegador.
- `DiffView`: diferença em formato unificado; cada linha conserva o prefixo, então o sentido não depende da cor.
- `LoadingState`, `SuccessState`, `ErrorState` (com `onRetry` e `retryLabel`) e `EmptyState` (com `title` e `action`).
