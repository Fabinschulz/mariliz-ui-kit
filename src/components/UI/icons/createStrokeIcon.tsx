import type { FunctionComponent, ReactNode } from 'react';
import type { SvgIconProps } from '@mui/material';
import { SvgIcon } from '@mui/material';

/**
 * Base dos ícones de traço (grade 24, `currentColor`, traço 1,5 e pontas arredondadas). O `<g>` define `fill="none"`
 * porque o `SvgIcon` do MUI pinta o `svg` com `fill: currentColor` por CSS, e só um atributo no filho vence a herança.
 */
export const createStrokeIcon = (displayName: string, children: ReactNode) => {
  const Icon: FunctionComponent<SvgIconProps> = (props) => (
    <SvgIcon viewBox="0 0 24 24" {...props}>
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {children}
      </g>
    </SvgIcon>
  );
  Icon.displayName = displayName;

  return Icon;
};
