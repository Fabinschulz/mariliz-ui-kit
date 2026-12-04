'use client';
import type { FunctionComponent } from 'react';
import type { FilterChipProps } from './FilterChip.interface';
import { Chip } from './FilterChip.styled';

const FilterChip: FunctionComponent<FilterChipProps> = ({
  label,
  count,
  selected = false,
  type = 'button',
  ...props
}) => {
  const hasTextCount = count !== undefined && typeof label === 'string';
  // WCAG 2.5.3: o nome acessível precisa conter o texto visível, então segue a mesma ordem e a
  // mesma pontuação do que se vê ("Rótulo N"). O espaço no texto separa rótulo e número na leitura
  // do conteúdo visível, já que o afastamento na tela vem do `gap` do estilo.
  const accessibleName = hasTextCount ? `${label} ${count}` : undefined;

  return (
    <Chip type={type} aria-pressed={selected} aria-label={accessibleName} {...props}>
      <span className="label">
        {label}
        {hasTextCount && ' '}
      </span>
      {count !== undefined && (
        <span className="count" aria-hidden={accessibleName ? true : undefined}>
          {count}
        </span>
      )}
    </Chip>
  );
};

export default FilterChip;
