import { useEffect, useRef } from 'react';
import { SECCIONES } from '../../content/secciones.js';
import { Icon, cx } from '../ui/index.js';

/** Índice plegable. Se cierra al elegir, con Escape o al tocar fuera. */
export const Menu = ({ className = '' }) => {
  const ref = useRef(null);
  const cerrar = () => ref.current?.removeAttribute('open');

  useEffect(() => {
    const alPulsar = (e) => {
      if (!ref.current?.contains(e.target)) cerrar();
    };
    const alTeclear = (e) => {
      if (e.key !== 'Escape' || !ref.current?.open) return;
      cerrar();
      ref.current.querySelector('summary')?.focus();
    };
    document.addEventListener('pointerdown', alPulsar);
    document.addEventListener('keydown', alTeclear);
    return () => {
      document.removeEventListener('pointerdown', alPulsar);
      document.removeEventListener('keydown', alTeclear);
    };
  }, []);

  return (
  <details ref={ref} className={cx('group relative', className)}>
    <summary className="flex min-h-[44px] cursor-pointer list-none items-center gap-1.5 text-[length:var(--t-nano)] text-ink [&::-webkit-details-marker]:hidden">
      Menú
      <Icon
        name="chevronDown"
        size={12}
        className="transition-transform duration-[var(--dur-hover)] ease-[var(--ease-out)] group-open:rotate-180"
      />
    </summary>
    <ul className="absolute right-0 top-full z-50 mt-2 w-[min(80vw,300px)] bg-surface p-1">
      {SECCIONES.map((seccion) => (
        <li key={seccion.id}>
          <a
            href={`#${seccion.id}`}
            onClick={cerrar}
            className="u-link flex min-h-[44px] items-center px-3 text-[length:var(--t-nano)] text-ink"
          >
            {seccion.label}
          </a>
        </li>
      ))}
    </ul>
  </details>
  );
};
