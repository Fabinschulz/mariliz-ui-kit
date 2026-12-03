import { createStrokeIcon } from './createStrokeIcon';

export const WorkflowIcon = createStrokeIcon(
  'WorkflowIcon',
  <>
    <rect x="3.5" y="4" width="6" height="5" rx="1.5" />
    <rect x="14.5" y="4" width="6" height="5" rx="1.5" />
    <rect x="9" y="15" width="6" height="5" rx="1.5" />
    <path d="M6.5 9v1.5a2 2 0 0 0 2 2H12M17.5 9v1.5a2 2 0 0 1-2 2H12M12 12.5V15" />
  </>
);
