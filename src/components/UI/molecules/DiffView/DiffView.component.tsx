'use client';
import type { FunctionComponent } from 'react';
import type { DiffViewProps } from './DiffView.interface';
import { Diff } from './DiffView.styled';

type LineKind = 'add' | 'del' | 'hunk' | 'meta' | 'ctx';

const kindOf = (line: string): LineKind => {
  if (line.startsWith('+++') || line.startsWith('---')) return 'meta';
  if (line.startsWith('@@')) return 'hunk';
  if (line.startsWith('+')) return 'add';
  if (line.startsWith('-')) return 'del';
  return 'ctx';
};

const DiffView: FunctionComponent<DiffViewProps> = ({ diff, label, ...props }) => {
  const lines = diff.replace(/\r\n/g, '\n').replace(/\n$/, '').split('\n');

  return (
    // Bloco rolável: precisa de foco para quem navega só pelo teclado.
    <Diff tabIndex={0} aria-label={label} {...props}>
      {lines.map((line, index) => (
        <span key={index} className={`line ${kindOf(line)}`}>
          {line === '' ? ' ' : line}
          {'\n'}
        </span>
      ))}
    </Diff>
  );
};

export default DiffView;
