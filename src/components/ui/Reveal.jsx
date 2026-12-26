/** Aparición al hacer scroll; sin JS el contenido se ve igual. */
import { useReveal } from '../../hooks/useReveal.js';
import { cx } from './cx.js';

export const Reveal = ({ as: Tag = 'div', step = 0, className = '', children, ...rest }) => {
  const { ref, visible } = useReveal();
  const animable =
    typeof IntersectionObserver !== 'undefined' &&
    typeof document !== 'undefined' &&
    document.documentElement.classList.contains('js');
  const oculto = animable && !visible;

  return (
    <Tag
      ref={ref}
      style={{ transitionDelay: `calc(var(--stagger) * ${step})` }}
      className={cx(
        'transition-[opacity,transform] duration-[var(--dur-enter)] ease-[var(--ease-out)]',
        oculto ? 'translate-y-[var(--rise)] opacity-0' : 'translate-y-0 opacity-100',
        className,
      )}
      {...rest}
    >
      {children}
    </Tag>
  );
};

export default Reveal;
