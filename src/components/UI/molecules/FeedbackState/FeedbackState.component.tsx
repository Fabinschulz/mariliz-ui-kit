'use client';
import type { FunctionComponent } from 'react';
import { Button } from '../../atoms/Button';
import { LoadingBar } from '../../atoms/LinearProgress';
import type {
  EmptyStateProps,
  ErrorStateProps,
  LoadingStateProps,
  SuccessStateProps
} from './FeedbackState.interface';
import { Empty, Failure, Loading, Success } from './FeedbackState.styled';

/**
 * Região de estado: o leitor de tela anuncia sem tirar o foco de onde a pessoa está. A barra é só para quem vê:
 * o texto diz o que está acontecendo, e a barra mostra que ainda está.
 */
export const LoadingState: FunctionComponent<LoadingStateProps> = ({ children, ...props }) => (
  <Loading role="status" {...props}>
    <p>{children}</p>
    <LoadingBar aria-hidden="true" sx={{ maxWidth: '16rem' }} />
  </Loading>
);

/** Só se escreve quando o efeito foi confirmado: sucesso nunca é presumido a partir de a chamada não ter falhado. */
export const SuccessState: FunctionComponent<SuccessStateProps> = ({ children, ...props }) => (
  <Success role="status" {...props}>
    {children}
  </Success>
);

export const ErrorState: FunctionComponent<ErrorStateProps> = ({
  children,
  onRetry,
  retryLabel = 'Tentar de novo',
  ...props
}) => (
  <Failure role="alert" {...props}>
    <p>{children}</p>
    {onRetry && (
      <Button type="button" variant="text" size="small" onClick={onRetry}>
        {retryLabel}
      </Button>
    )}
  </Failure>
);

/**
 * Não é erro e não é "carregando": dizer qual dos três é o que evita a pessoa esperar por algo que não vem.
 * Título e ação são opcionais; a ação é o próximo passo, separada do texto.
 */
export const EmptyState: FunctionComponent<EmptyStateProps> = ({
  children,
  title,
  action,
  ...props
}) => (
  <Empty {...props}>
    <div className="block">
      {title && <p className="title">{title}</p>}
      <p className="text">{children}</p>
    </div>
    {action}
  </Empty>
);
