import type { HTMLAttributes } from 'react';

export interface DiffViewProps extends Omit<HTMLAttributes<HTMLPreElement>, 'children'> {
  /**
   * Diferença em formato unificado (`git diff`). Cada linha conserva o prefixo (+, -, espaço), então o significado não
   * depende de cor.
   */
  diff: string;
  /**
   * Nome acessível do bloco, que é rolável e recebe foco pelo teclado
   * @example <DiffView label="Diferenças em src/app.ts" diff={patch} />
   */
  label: string;
}
