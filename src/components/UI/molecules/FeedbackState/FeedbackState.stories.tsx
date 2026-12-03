import type { Meta, StoryObj } from '@storybook/nextjs';
import { Button } from '../../atoms/Button';
import { EmptyState, ErrorState, LoadingState, SuccessState } from './FeedbackState.component';

const meta: Meta = {
  title: 'UI/molecules/FeedbackState',
  tags: ['autodocs']
};

export default meta;

type Story = StoryObj;

export const Loading: Story = {
  render: () => <LoadingState>Lendo a pasta do projeto…</LoadingState>
};

export const Success: Story = {
  render: () => <SuccessState>Projeto configurado.</SuccessState>
};

export const Error: Story = {
  render: () => <ErrorState onRetry={() => undefined}>Não foi possível ler a pasta.</ErrorState>
};

export const Empty: Story = {
  render: () => (
    <EmptyState
      title="Nenhum projeto ainda"
      action={<Button variant="contained">Selecionar pasta</Button>}
    >
      Escolha uma pasta para começar.
    </EmptyState>
  )
};
