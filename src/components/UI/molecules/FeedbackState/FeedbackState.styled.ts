'use client';
import { styled } from '@mui/material/styles';
import { getToneColors } from '../../../../utils';

export const Loading = styled('div')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(1),
  color: theme.palette.text.secondary,
  '& > p': { margin: 0 }
}));

export const Success = styled('p')(({ theme }) => ({
  margin: 0,
  color: getToneColors(theme, 'success').color
}));

export const Failure = styled('div')(({ theme }) => ({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'baseline',
  gap: theme.spacing(0.5, 1.5),
  color: getToneColors(theme, 'danger').color,
  '& > p': { margin: 0 }
}));

export const Empty = styled('div')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  gap: theme.spacing(1.5),

  '& .block': {
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(0.5),
    maxWidth: '36rem'
  },
  '& .text': { margin: 0, color: theme.palette.text.secondary },
  '& .title': {
    margin: 0,
    fontSize: theme.typography.subtitle1.fontSize,
    fontWeight: 600,
    lineHeight: 1.25,
    color: theme.palette.text.primary
  }
}));
