'use client';
import { alpha, styled } from '@mui/material/styles';
import type { Tone } from '../../../../utils';
import { borderRadius } from '../../../../theme/tokens';
import { getToneColors } from '../../../../utils';

export const Notice = styled('div', {
  shouldForwardProp: (prop) => prop !== 'tone'
})<{ tone: Tone }>(({ theme, tone }) => {
  const { color, backgroundColor } = getToneColors(theme, tone);

  return {
    display: 'flex',
    gap: theme.spacing(1),
    alignItems: 'flex-start',
    margin: 0,
    padding: theme.spacing(1.5),
    border: `1px solid ${alpha(color, 0.4)}`,
    borderRadius: borderRadius.md,
    backgroundColor,
    color: theme.palette.text.primary,

    '& .icon': {
      display: 'inline-flex',
      flex: 'none',
      marginTop: '0.1rem',
      color,
      '& svg': { width: 16, height: 16 }
    },

    '& .body': {
      display: 'flex',
      flex: 1,
      flexDirection: 'column',
      gap: theme.spacing(0.5),
      minWidth: 0
    },

    '& .title': {
      margin: 0,
      fontSize: theme.typography.body2.fontSize,
      fontWeight: 600,
      lineHeight: 1.25,
      color: theme.palette.text.primary
    },

    '& .text': {
      margin: 0,
      color: theme.palette.text.secondary,
      fontSize: theme.typography.body2.fontSize,
      lineHeight: 1.45
    }
  };
});
