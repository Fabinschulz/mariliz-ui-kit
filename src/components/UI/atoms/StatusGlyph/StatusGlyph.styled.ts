'use client';
import { alpha, keyframes, styled } from '@mui/material/styles';
import { getToneColors } from '../../../../utils';

const spin = keyframes`
  to {
    transform: rotate(360deg);
  }
`;

export const Glyph = styled('span')(({ theme }) => {
  const success = getToneColors(theme, 'success');
  const warning = getToneColors(theme, 'warning');
  const danger = getToneColors(theme, 'danger');
  const muted = alpha(theme.palette.text.secondary, 0.6);

  return {
    display: 'inline-flex',
    flex: 'none',
    alignItems: 'center',
    justifyContent: 'center',
    width: 18,
    height: 18,

    '& svg': { overflow: 'visible' },

    '&[data-state="done"]': { color: success.color },
    '&[data-state="warning"]': { color: warning.color },
    '&[data-state="failed"]': { color: danger.color },

    '& .stroke': { stroke: muted, strokeWidth: 1.4, strokeLinecap: 'round' },
    '& .track': { stroke: theme.palette.divider, strokeWidth: 1.8 },
    '& .arc': {
      stroke: theme.palette.primary.light,
      strokeWidth: 1.8,
      strokeLinecap: 'round',
      transformOrigin: '9px 9px',
      animation: `${spin} 900ms linear infinite`,
      '@media (prefers-reduced-motion: reduce)': { animation: 'none' }
    },
    '& .fill-done': { fill: success.backgroundColor, stroke: success.color, strokeWidth: 1.4 },
    '& .fill-warning': {
      fill: warning.backgroundColor,
      stroke: warning.color,
      strokeWidth: 1.4,
      strokeLinejoin: 'round'
    },
    '& .fill-failed': { fill: danger.backgroundColor, stroke: danger.color, strokeWidth: 1.4 },
    '& .mark': {
      stroke: 'currentColor',
      strokeWidth: 1.6,
      strokeLinecap: 'round',
      strokeLinejoin: 'round'
    }
  };
});
