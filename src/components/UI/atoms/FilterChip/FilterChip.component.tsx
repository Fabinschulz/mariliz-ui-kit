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
  const accessibleName =
    count !== undefined && typeof label === 'string' ? `${label} (${count})` : undefined;

  return (
    <Chip type={type} aria-pressed={selected} aria-label={accessibleName} {...props}>
      <span className="label">{label}</span>
      {count !== undefined && (
        <span className="count" aria-hidden={accessibleName ? true : undefined}>
          {count}
        </span>
      )}
    </Chip>
  );
};

export default FilterChip;
