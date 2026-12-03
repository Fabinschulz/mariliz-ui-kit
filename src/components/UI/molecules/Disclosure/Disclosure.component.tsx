'use client';
import type { FunctionComponent } from 'react';
import type { DisclosureProps } from './Disclosure.interface';
import { Details } from './Disclosure.styled';

/** É o `<details>` do navegador: teclado, leitor de tela e "aberto ou fechado" já funcionam sem código. */
const Disclosure: FunctionComponent<DisclosureProps> = ({
  summary,
  defaultOpen,
  children,
  ...props
}) => {
  return (
    <Details open={defaultOpen || undefined} {...props}>
      <summary>{summary}</summary>
      <div className="content">{children}</div>
    </Details>
  );
};

export default Disclosure;
