import type { DetailsHTMLAttributes, ReactNode } from 'react';

export interface DisclosureProps
  extends Omit<DetailsHTMLAttributes<HTMLDetailsElement>, 'open' | 'children'> {
  /**
   * Texto ou elemento sempre visível, que abre e fecha o conteúdo
   * @example <Disclosure summary="Ver detalhes">...</Disclosure>
   */
  summary: ReactNode;
  /**
   * Abre já na primeira vez que aparece. Depois, quem decide é a pessoa.
   * @default false
   */
  defaultOpen?: boolean;
  /**
   * Conteúdo que fica escondido enquanto fechado
   */
  children: ReactNode;
}
