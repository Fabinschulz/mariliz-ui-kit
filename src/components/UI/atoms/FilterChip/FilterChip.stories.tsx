import type { Meta, StoryObj } from '@storybook/nextjs';
import { ComponentProps, useState } from 'react';
import FilterChip from './FilterChip.component';

type StoryProps = ComponentProps<typeof FilterChip>;

const meta: Meta<StoryProps> = {
  title: 'UI/atoms/FilterChip',
  component: FilterChip,
  tags: ['autodocs'],
  argTypes: {
    label: { control: { type: 'text' }, description: 'Rótulo do filtro' },
    count: { control: { type: 'number' }, description: 'Contagem à direita do rótulo' },
    selected: { control: { type: 'boolean' }, description: 'Filtro ativo' }
  }
};

export default meta;

type Story = StoryObj<StoryProps>;

export const Template: Story = { args: { label: 'Altas', count: 3, selected: false } };

const Group = () => {
  const [active, setActive] = useState('all');
  const options = [
    { id: 'all', label: 'Todos', count: 8 },
    { id: 'high', label: 'Altas', count: 3 },
    { id: 'low', label: 'Baixas', count: 5 }
  ];

  return (
    <div role="group" aria-label="Filtrar por prioridade" style={{ display: 'flex', gap: 8 }}>
      {options.map((option) => (
        <FilterChip
          key={option.id}
          label={option.label}
          count={option.count}
          selected={active === option.id}
          onClick={() => setActive(option.id)}
        />
      ))}
    </div>
  );
};

export const Filters: Story = {
  args: { ...Template.args },
  render: () => <Group />
};
