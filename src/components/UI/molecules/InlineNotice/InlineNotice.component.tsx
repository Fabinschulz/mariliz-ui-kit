'use client';
import type { FunctionComponent } from 'react';
import type { Tone } from '../../../../utils';
import { InfoIcon } from '../../icons';
import type { InlineNoticeProps } from './InlineNotice.interface';
import { Notice } from './InlineNotice.styled';

const roleOf = (tone: Tone) =>
  tone === 'danger' ? 'alert' : tone === 'success' ? 'status' : 'note';

/**
 * Aviso dentro da página, mais discreto que o `Alert`: fundo e borda do tom, sem preenchimento forte.
 * Só `danger` interrompe o leitor de tela; os outros tons são anunciados sem tirar o foco de onde a pessoa está.
 */
const InlineNotice: FunctionComponent<InlineNoticeProps> = ({
  tone = 'info',
  title,
  children,
  ...props
}) => {
  return (
    <Notice tone={tone} role={roleOf(tone)} {...props}>
      <span className="icon" aria-hidden="true">
        <InfoIcon />
      </span>
      <div className="body">
        {title && <p className="title">{title}</p>}
        <div className="text">{children}</div>
      </div>
    </Notice>
  );
};

export default InlineNotice;
