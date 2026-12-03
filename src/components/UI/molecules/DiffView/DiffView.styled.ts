'use client';
import { styled } from '@mui/material/styles';
import { getToneColors } from '../../../../utils';

export const Diff = styled('pre')(({ theme }) => {
  const added = getToneColors(theme, 'success');
  const removed = getToneColors(theme, 'danger');

  return {
    maxHeight: '16rem',
    margin: 0,
    padding: theme.spacing(1.5),
    overflow: 'auto',
    border: `1px solid ${theme.palette.divider}`,
    borderRadius: theme.shape.borderRadius,
    backgroundColor: theme.palette.background.paper,
    fontFamily: 'ui-monospace, "Cascadia Code", "SF Mono", Menlo, Consolas, monospace',
    fontSize: theme.typography.caption.fontSize,
    lineHeight: 1.5,
    tabSize: 2,

    '&:focus-visible': { outline: `2px solid ${theme.palette.primary.main}`, outlineOffset: 2 },

    '& .line': { display: 'block', whiteSpace: 'pre' },
    '& .add': { ...added },
    '& .del': { ...removed },
    '& .hunk': { color: getToneColors(theme, 'info').color },
    '& .meta': { color: theme.palette.text.secondary }
  };
});
