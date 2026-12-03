import type { Meta, StoryObj } from '@storybook/nextjs';
import { ComponentProps } from 'react';
import InlineNotice from './InlineNotice.component';

type StoryProps = ComponentProps<typeof InlineNotice>;

const meta: Meta<StoryProps> = {
  title: 'UI/molecules/InlineNotice',
  component: InlineNotice,
  tags: ['autodocs'],
  argTypes: {
    tone: {
      options: ['neutral', 'info', 'success', 'warning', 'danger'],
      control: { type: 'select' },
      description: 'Tom do aviso'
    },
    title: { control: { type: 'text' }, description: 'Título curto' },
    children: { control: { type: 'text' }, description: 'Texto do aviso' }
  }
};

export default meta;

type Story = StoryObj<StoryProps>;

export const Template: Story = {
  args: { tone: 'info', title: 'Nada muda sem a sua aprovação', children: 'O Spock só lê a pasta.' }
};

export const Tones: Story = {
  args: { ...Template.args },
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 480 }}>
      <InlineNotice tone="neutral">Aviso neutro.</InlineNotice>
      <InlineNotice tone="info" title="Informação">
        Texto de apoio.
      </InlineNotice>
      <InlineNotice tone="success" title="Pronto">
        Tudo certo.
      </InlineNotice>
      <InlineNotice tone="warning" title="Atenção">
        Confira antes de continuar.
      </InlineNotice>
      <InlineNotice tone="danger" title="Falhou">
        Não foi possível concluir.
      </InlineNotice>
    </div>
  )
};
