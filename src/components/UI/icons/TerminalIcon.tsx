import { createStrokeIcon } from './createStrokeIcon';

export const TerminalIcon = createStrokeIcon(
  'TerminalIcon',
  <>
    <rect x="3" y="4.5" width="18" height="15" rx="2.5" />
    <path d="m7.5 10 3 2.5-3 2.5M12.5 15h4" />
  </>
);
