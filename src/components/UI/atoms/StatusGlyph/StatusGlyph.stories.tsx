import type { Meta, StoryObj } from '@storybook/nextjs';
import { ComponentProps } from 'react';
import StatusGlyph from './StatusGlyph.component';

type StoryProps = ComponentProps<typeof StatusGlyph>;

const meta: Meta<StoryProps> = {
  title: 'UI/atoms/StatusGlyph',
  component: StatusGlyph,
  tags: ['autodocs'],
  argTypes: {
    state: {
      options: ['pending', 'running', 'done', 'warning', 'failed', 'skipped'],
      control: { type: 'select' },
      description: 'Estado do passo'
    },
    label: { control: { type: 'text' }, description: 'Texto lido pelo leitor de tela' }
  }
};

export default meta;

type Story = StoryObj<StoryProps>;

export const Template: Story = { args: { state: 'done' } };

export const States: Story = {
  args: { ...Template.args },
  render: () => (
    <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
      <StatusGlyph state="pending" />
      <StatusGlyph state="running" />
      <StatusGlyph state="done" />
      <StatusGlyph state="warning" />
      <StatusGlyph state="failed" />
      <StatusGlyph state="skipped" />
    </div>
  )
};
