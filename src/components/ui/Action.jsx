import { cx } from './cx.js';
import { Icon } from './Icon.jsx';

export const Action = ({
  variant = 'link',
  href,
  icon,
  iconPosition = 'end',
  external = false,
  className = '',
  children,
  ...rest
}) => {
  const base =
    'transition-[transform,opacity] duration-[var(--dur-press)] ease-[var(--ease-out)] active:translate-y-px active:opacity-90';
  const formas = {
    solid:
      'inline-flex min-h-[44px] items-center justify-center gap-2 bg-accent px-5 text-[length:var(--t-nano)] leading-none text-accent-ink',
    link: 'u-link inline-flex min-h-[24px] items-center gap-1.5',
    bare: 'inline-flex min-h-[24px] items-center gap-1.5',
  };
  const Tag = href ? 'a' : 'button';
  const enlaces = href ? { href } : { type: 'button' };
  const externo = external ? { target: '_blank', rel: 'noreferrer' } : {};
  const marca = icon ? <Icon name={icon} size={14} /> : null;

  return (
    <Tag className={cx(base, formas[variant] ?? formas.link, className)} {...enlaces} {...externo} {...rest}>
      {marca && iconPosition === 'start' ? marca : null}
      <span>{children}</span>
      {marca && iconPosition === 'end' ? marca : null}
    </Tag>
  );
};

export default Action;
