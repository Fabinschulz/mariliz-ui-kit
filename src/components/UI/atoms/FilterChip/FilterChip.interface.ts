import type { ButtonHTMLAttributes, ReactNode } from 'react';

export interface FilterChipProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  /**
   * Rótulo do filtro
   */
  label: ReactNode;
  /**
   * Contagem à direita do rótulo. Quando o rótulo é texto, entra no nome acessível como "Rótulo N",
   * igual ao texto visível (WCAG 2.5.3). Um `aria-label` próprio sobrescreve esse nome.
   * @example <FilterChip label="Altas" count={3} />
   */
  count?: number;
  /**
   * Filtro ativo. Vira `aria-pressed`.
   * @default false
   */
  selected?: boolean;
}
