import type { CSSProperties, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import styles from './Button.module.css';

type CommonProps = {
  variant?: 'primary' | 'outline';
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  'data-cursor'?: string;
};

type ButtonAsLink = CommonProps & { to: string; href?: never; onClick?: never };
type ButtonAsAnchor = CommonProps & { href: string; to?: never; onClick?: never };
type ButtonAsButton = CommonProps & {
  to?: never;
  href?: never;
  onClick?: () => void;
  type?: 'button' | 'submit';
  disabled?: boolean;
};

type ButtonProps = ButtonAsLink | ButtonAsAnchor | ButtonAsButton;

export function Button({ variant = 'primary', className, children, ...rest }: ButtonProps) {
  const cls = `${styles[variant]} ${className ?? ''}`.trim();

  if ('to' in rest && rest.to) {
    const { to, ...linkRest } = rest as ButtonAsLink;
    return (
      <Link to={to} className={cls} {...linkRest}>
        {children}
      </Link>
    );
  }

  if ('href' in rest && rest.href) {
    const { href, ...anchorRest } = rest as ButtonAsAnchor;
    return (
      <a href={href} className={cls} {...anchorRest}>
        {children}
      </a>
    );
  }

  const { onClick, type = 'button', disabled, ...buttonRest } = rest as ButtonAsButton;
  return (
    <button type={type} onClick={onClick} disabled={disabled} className={cls} {...buttonRest}>
      {children}
    </button>
  );
}
