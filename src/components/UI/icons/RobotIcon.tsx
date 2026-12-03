import { createStrokeIcon } from './createStrokeIcon';

export const RobotIcon = createStrokeIcon(
  'RobotIcon',
  <>
    <rect x="5" y="8" width="14" height="11" rx="3" />
    <path d="M12 8V5.5M3 12.5v3M21 12.5v3M9.5 13v.01M14.5 13v.01M9.5 16.2h5" />
    <circle cx="12" cy="4.2" r="1.2" />
  </>
);
