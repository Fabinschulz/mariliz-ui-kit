import type { HTMLAttributes, ReactNode } from 'react';

export interface LoadingStateProps extends HTMLAttributes<HTMLDivElement> {
  /**
   * Texto que diz o que está acontecendo. A barra só mostra que ainda está.
   */
  children: ReactNode;
}

export interface SuccessStateProps extends HTMLAttributes<HTMLParagraphElement> {
  /**
   * Texto do resultado. Só se escreve quando o efeito foi confirmado.
   */
  children: ReactNode;
}

export interface ErrorStateProps extends HTMLAttributes<HTMLDivElement> {
  /**
   * Texto do erro
   */
  children: ReactNode;
  /**
   * Quando informado, mostra o botão de nova tentativa
   */
  onRetry?: () => void;
  /**
   * Texto do botão de nova tentativa
   * @default 'Tentar de novo'
   */
  retryLabel?: string;
}

export interface EmptyStateProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /**
   * Texto do vazio
   */
  children: ReactNode;
  /**
   * Título curto do vazio: o que falta, em uma linha. É texto, não heading, para não furar a ordem dos títulos.
   */
  title?: string;
  /**
   * Um próximo passo só, separado do texto
   */
  action?: ReactNode;
}
