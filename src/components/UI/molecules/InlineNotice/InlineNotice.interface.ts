import type { HTMLAttributes, ReactNode } from 'react';
import type { Tone } from '../../../../utils';

export interface InlineNoticeProps extends HTMLAttributes<HTMLDivElement> {
  /**
   * Tom do aviso. Só `danger` interrompe o leitor de tela (`role="alert"`); `success` usa `status` e os demais `note`.
   * @default 'info'
   * @example <InlineNotice tone="warning">Confira antes de continuar.</InlineNotice>
   */
  tone?: Tone;
  /**
   * Título curto, em destaque acima do texto
   */
  title?: string;
  /**
   * Texto do aviso
   */
  children: ReactNode;
}
