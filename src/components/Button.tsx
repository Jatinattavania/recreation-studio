import { useRef, type MouseEventHandler, type ReactNode } from 'react';
import { TLink } from '../layout/transition';
import { useMagnetic } from '../motion/hooks';
import { Icon, type IconName } from './Icon';
import styles from './Button.module.css';

type Props = {
  children: string;
  variant?: 'primary' | 'secondary' | 'invert' | 'ghost';
  size?: 'md' | 'lg';
  icon?: IconName | null;
  to?: string;
  href?: string;
  external?: boolean;
  type?: 'button' | 'submit';
  disabled?: boolean;
  onClick?: MouseEventHandler<HTMLElement>;
  onPointerEnter?: () => void;
  className?: string;
  magnetic?: boolean;
  cursor?: string;
  ariaLabel?: string;
  after?: ReactNode;
};

/**
 * The pill button. Its label rolls to a second copy and its arrow slides
 * through on hover; it presses to 0.97. One primary per view.
 */
export function Button({
  children,
  variant = 'primary',
  size = 'md',
  icon = 'arrow-right',
  to,
  href,
  external,
  type = 'button',
  disabled,
  onClick,
  onPointerEnter,
  className,
  magnetic,
  cursor,
  ariaLabel,
  after,
}: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  useMagnetic(ref, magnetic ? 0.25 : 0);

  const cls = [styles.button, styles[variant], styles[size], className].filter(Boolean).join(' ');
  const inner = (
    <span ref={ref} className={styles.inner}>
      <span className={styles.label}>
        <span className={styles.roll} data-text={children}>
          {children}
        </span>
      </span>
      {icon && (
        <span className={styles.icon} aria-hidden="true">
          <Icon name={icon} size={18} className={styles.iconA} />
          <Icon name={icon} size={18} className={styles.iconB} />
        </span>
      )}
      {after}
    </span>
  );

  const common = {
    className: cls,
    onClick,
    onPointerEnter,
    'data-cursor': cursor,
    'aria-label': ariaLabel,
  };

  if (to) {
    return (
      <TLink to={to} {...common}>
        {inner}
      </TLink>
    );
  }
  if (href) {
    return (
      <a href={href} {...common} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
        {inner}
      </a>
    );
  }
  return (
    <button type={type} disabled={disabled} {...common}>
      {inner}
    </button>
  );
}
