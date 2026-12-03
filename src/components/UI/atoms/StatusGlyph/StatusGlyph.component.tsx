'use client';
import type { FunctionComponent } from 'react';
import type { StatusGlyphProps, StatusGlyphState } from './StatusGlyph.interface';
import { Glyph } from './StatusGlyph.styled';

const stateText: Record<StatusGlyphState, string> = {
  pending: 'aguardando',
  running: 'em andamento',
  done: 'concluída',
  warning: 'com ressalva',
  failed: 'falhou',
  skipped: 'não executada'
};

const StatusGlyph: FunctionComponent<StatusGlyphProps> = ({ state, label, ...props }) => {
  return (
    <Glyph data-state={state} role="img" aria-label={label ?? stateText[state]} {...props}>
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
        {state === 'pending' && (
          <circle cx="9" cy="9" r="6.5" className="stroke" strokeDasharray="2 2.6" />
        )}
        {state === 'running' && (
          <>
            <circle cx="9" cy="9" r="6.5" className="track" />
            <path d="M9 2.5a6.5 6.5 0 0 1 6.5 6.5" className="arc" />
          </>
        )}
        {state === 'done' && (
          <>
            <circle cx="9" cy="9" r="7" className="fill-done" />
            <path d="m5.8 9.2 2.3 2.3 4.2-4.6" className="mark" />
          </>
        )}
        {state === 'warning' && (
          <>
            <path d="M9 2.8 16 15H2z" className="fill-warning" />
            <path d="M9 7.6v3.2M9 12.6v.01" className="mark" />
          </>
        )}
        {state === 'failed' && (
          <>
            <circle cx="9" cy="9" r="7" className="fill-failed" />
            <path d="m6.4 6.4 5.2 5.2M11.6 6.4l-5.2 5.2" className="mark" />
          </>
        )}
        {state === 'skipped' && <path d="M5 9h8" className="stroke" />}
      </svg>
    </Glyph>
  );
};

export default StatusGlyph;
