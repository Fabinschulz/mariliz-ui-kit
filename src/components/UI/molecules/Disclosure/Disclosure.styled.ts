'use client';
import { styled } from '@mui/material/styles';

export const Details = styled('details')(({ theme }) => ({
  fontSize: theme.typography.body2.fontSize,

  '& > summary': {
    display: 'inline-flex',
    alignItems: 'center',
    gap: theme.spacing(1),
    minHeight: 32,
    color: theme.palette.primary.light,
    cursor: 'pointer',
    listStyle: 'none',

    '&::-webkit-details-marker': { display: 'none' },

    // O triângulo é decorativo: o estado aberto/fechado é anunciado pelo próprio <details>.
    '&::before': {
      width: 0,
      height: 0,
      borderBlock: '4px solid transparent',
      borderLeft: '6px solid currentColor',
      content: '""',
      transition: theme.transitions.create('transform', {
        duration: theme.transitions.duration.shortest
      }),
      '@media (prefers-reduced-motion: reduce)': { transition: 'none' }
    },

    '&:focus-visible': {
      outline: `2px solid ${theme.palette.primary.main}`,
      outlineOffset: 2,
      borderRadius: theme.shape.borderRadius
    }
  },

  '&[open] > summary::before': { transform: 'rotate(90deg)' },

  '& > .content': {
    marginTop: theme.spacing(1),
    paddingLeft: theme.spacing(1.5),
    borderLeft: `2px solid ${theme.palette.divider}`
  }
}));
