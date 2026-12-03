import type { Meta, StoryObj } from '@storybook/nextjs';
import { ComponentProps } from 'react';
import DiffView from './DiffView.component';

type StoryProps = ComponentProps<typeof DiffView>;

const meta: Meta<StoryProps> = {
  title: 'UI/molecules/DiffView',
  component: DiffView,
  tags: ['autodocs'],
  argTypes: {
    diff: { control: { type: 'text' }, description: 'Diferença em formato unificado' },
    label: { control: { type: 'text' }, description: 'Nome acessível do bloco' }
  }
};

export default meta;

type Story = StoryObj<StoryProps>;

export const Template: Story = {
  args: {
    label: 'Diferenças em src/app.ts',
    diff: [
      '--- a/src/app.ts',
      '+++ b/src/app.ts',
      '@@ -1,3 +1,3 @@',
      ' const nome = "Spock";',
      '-const versao = 1;',
      '+const versao = 2;',
      ' export { nome, versao };'
    ].join('\n')
  }
};
