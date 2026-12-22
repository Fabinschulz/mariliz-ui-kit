'use client';
import {
  Accordion,
  AccordionDetails,
  Box,
  Divider,
  Drawer as MuiDrawer,
  ListItem,
  ListItemButton,
  ListItemText,
  Link,
  Stack,
  List
} from '@mui/material';
import ListItemIcon from '@mui/material/ListItemIcon';
import { alpha, styled, type Theme } from '@mui/material/styles';
import { MENU_WIDTH } from './Menu.constants';

export const StyledListItemIcon = styled(ListItemIcon)(() => ({
  minWidth: 0,
  justifyContent: 'center'
}));

export const StyledListItem = styled(ListItem)(({ theme }) => ({
  display: 'block',
  '& svg': {
    color: theme.palette?.neutral?.medium
  }
}));

const focusRing = (theme: Theme) => ({
  outline: `2px solid ${theme.palette.primary.main}`,
  // Para dentro: a lista rola e cortaria um anel desenhado por fora.
  outlineOffset: -2
});

/** Item recolhido: quadrado de 40 px centralizado, só com o ícone. */
export const collapsedItemSx = {
  width: 40,
  height: 40,
  mx: 'auto',
  p: 0,
  justifyContent: 'center'
} as const;

export const StyledListItemButton = styled(ListItemButton)(({ theme }) => ({
  minHeight: 40,
  padding: '8px 12px',
  gap: '12px',
  borderRadius: '10px',
  position: 'relative',
  '& .MuiListItemIcon-root > svg': {
    width: '20px',
    height: '20px'
  },
  '&:hover .MuiListItemIcon-root svg': {
    color: theme.palette.primary.main
  },
  '&:hover .MuiTypography-root': {
    color: theme.palette.text.primary
  },
  // Fundo e ícone seguem o tema (`action.selected` e `primary.main`). O texto fica em
  // `text.primary` para manter o contraste AA com qualquer cor primária.
  '&.Mui-selected, &.Mui-selected:hover, &.Mui-selected.Mui-focusVisible': {
    backgroundColor: theme.palette.action.selected
  },
  '&.Mui-selected .MuiListItemIcon-root svg': {
    color: theme.palette.primary.main
  },
  '&.Mui-selected .MuiTypography-root': {
    color: theme.palette.text.primary,
    fontWeight: 700
  },
  '&.Mui-focusVisible': focusRing(theme)
})) as unknown as typeof ListItemButton;

export const StyledListItemText = styled(ListItemText)(({ theme }) => ({
  margin: 0,
  '& .MuiTypography-root': {
    ...theme.typography.body2,
    color: theme.palette?.neutral?.medium,
    lineHeight: '20px',
    // Só rótulos longos demais chegam a quebrar, em vez de serem cortados.
    whiteSpace: 'normal',
    overflowWrap: 'break-word'
  }
}));

export const StyledDivider = styled(Divider)(({ theme }) => ({
  borderColor: theme.palette?.neutral?.light,
  borderRadius: '4px',
  marginTop: '15px'
}));

export const LogoBox = styled(Box)(() => ({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: '15px',
  '& svg': {
    width: '60px',
    height: '32px'
  }
}));

export const StyledAccordion = styled(Accordion)(({ theme }) => ({
  border: 'none',
  boxShadow: 'none',
  // O Paper do Accordion pintaria um fundo próprio sobre a gaveta no tema escuro.
  background: 'transparent',
  '&:before': {
    display: 'none'
  },
  '&.Mui-expanded': {
    margin: 0
  },
  '& .MuiAccordionSummary-root, & .MuiAccordionSummary-root.Mui-expanded': {
    padding: 0,
    minHeight: 40,
    borderRadius: '10px'
  },
  '& .MuiAccordionSummary-root.Mui-focusVisible': {
    backgroundColor: 'transparent',
    ...focusRing(theme)
  },
  '& .MuiAccordionSummary-content, & .MuiAccordionSummary-content.Mui-expanded': {
    margin: 0,
    minWidth: 0
  },
  '& .MuiAccordionSummary-expandIconWrapper': {
    position: 'absolute',
    right: '8px',
    '& svg': {
      width: '16px',
      height: '16px'
    }
  }
}));

export const StyledAccordionDetails = styled(AccordionDetails)(() => ({
  // O texto do submenu começa alinhado ao texto do item (12 + 20 + 12 px).
  padding: '0 0 8px 44px',
  maxWidth: '100%'
}));

export const StyledLink = styled(Link)(({ theme }) => ({
  ...theme.typography.body2,
  color: theme.palette?.neutral?.medium,
  lineHeight: '19px',
  '&.active': {
    color: theme.palette?.primary?.main
  },
  '&:hover': {
    color: theme.palette?.primary?.main
  },
  textDecoration: 'none'
}));

export const StyledStack = styled(Stack)(({ theme }) => ({
  margin: '8px 0 0',
  paddingLeft: 0,
  listStyle: 'none',
  '& li': {
    listStyle: 'outside',
    marginBottom: '16px',
    marginLeft: '0px',
    '&.active': {
      '&::marker': {
        color: theme.palette.primary.main
      }
    },
    '&:last-of-type': {
      marginBottom: 0
    }
  }
})) as unknown as typeof Stack;

export const Drawer = styled(MuiDrawer, { shouldForwardProp: (prop) => prop !== 'open' })(
  ({ theme, open }) => ({
    width: 'auto',
    flexShrink: 0,
    whiteSpace: 'nowrap',
    boxSizing: 'border-box',
    minHeight: '650px',
    '& .MuiDrawer-paper': {
      borderRadius: '0 10px 10px 0',
      border: `0.5px solid ${alpha(theme.palette.neutral.light, 0.5)}`,
      padding: '35px 11px',
      width: open ? MENU_WIDTH.expanded : MENU_WIDTH.collapsed,
      // Sem o CssBaseline, o padding e a borda somariam por fora e o papel cobriria o conteúdo.
      boxSizing: 'border-box',
      transition: 'width 0.1s ease-in-out',
      overflowX: 'hidden'
    }
  })
);

export const StyledList = styled(List)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: '4px',
  overflow: 'auto',
  overflowX: 'hidden',
  padding: 0,
  '&::-webkit-scrollbar': {
    width: '0.4em'
  },
  '&::-webkit-scrollbar-thumb': {
    backgroundColor: theme.palette.action.disabledBackground
  },
  flexGrow: 1
}));
