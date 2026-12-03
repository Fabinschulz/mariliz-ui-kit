'use client';
import { alpha, styled } from '@mui/material/styles';

export const Chip = styled('button')(({ theme }) => ({
  display: 'inline-flex',
  alignItems: 'center',
  gap: theme.spacing(1),
  minHeight: 32,
  padding: theme.spacing(0.75, 1.75),
  font: 'inherit',
  fontSize: theme.typography.body2.fontSize,
  fontWeight: 500,
  lineHeight: 1.2,
  color: theme.palette.text.secondary,
  background: 'transparent',
  border: `1px solid ${alpha(theme.palette.text.secondary, 0.5)}`,
  borderRadius: 999,
  cursor: 'pointer',
  transition: theme.transitions.create(['color', 'background-color', 'border-color'], {
    duration: theme.transitions.duration.shortest
  }),

  '&:hover': {
    color: theme.palette.text.primary,
    borderColor: theme.palette.text.secondary,
    backgroundColor: theme.palette.action.hover
  },
  '&:focus-visible': { outline: `2px solid ${theme.palette.primary.main}`, outlineOffset: 2 },
  '&:disabled': { cursor: 'default', opacity: 0.5 },

  // Ativo = contraste invertido; o rótulo e a contagem seguem a cor do chip.
  '&[aria-pressed="true"]': {
    color: theme.palette.background.default,
    backgroundColor: theme.palette.text.primary,
    borderColor: theme.palette.text.primary,
    '&:hover': {
      color: theme.palette.background.default,
      backgroundColor: theme.palette.common.white,
      borderColor: theme.palette.common.white
    },
    '& .count': { color: 'inherit', opacity: 0.72 }
  },

  '& .label': { whiteSpace: 'nowrap' },
  '& .count': { color: theme.palette.text.secondary, fontVariantNumeric: 'tabular-nums' }
}));
