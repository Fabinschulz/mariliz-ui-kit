import type { HTMLAttributes } from 'react';

export type StatusGlyphState = 'pending' | 'running' | 'done' | 'warning' | 'failed' | 'skipped';

export interface StatusGlyphProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  /**
   * Estado do passo. O formato do ícone muda junto com a cor, então o estado não depende só da cor.
   * @example <StatusGlyph state="done" />
   */
  state: StatusGlyphState;
  /**
   * Texto lido pelo leitor de tela.
   * @default descrição em português do estado ("concluída", "em andamento"...)
   */
  label?: string;
}
