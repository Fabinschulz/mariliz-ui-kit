import type { Meta, StoryObj } from '@storybook/nextjs';
import { ComponentProps } from 'react';
import Disclosure from './Disclosure.component';

type StoryProps = ComponentProps<typeof Disclosure>;

const meta: Meta<StoryProps> = {
  title: 'UI/molecules/Disclosure',
  component: Disclosure,
  tags: ['autodocs'],
  argTypes: {
    summary: { control: { type: 'text' }, description: 'Texto sempre visível' },
    defaultOpen: { control: { type: 'boolean' }, description: 'Abre na primeira vez que aparece' }
  }
};

export default meta;

type Story = StoryObj<StoryProps>;

export const Template: Story = {
  args: {
    summary: 'Ver detalhes técnicos',
    defaultOpen: false,
    children: 'O conteúdo fica escondido até a pessoa abrir.'
  }
};

export const Open: Story = {
  args: { ...Template.args, defaultOpen: true }
};
