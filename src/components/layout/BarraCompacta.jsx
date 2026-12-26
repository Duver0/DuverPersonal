import { useEffect, useState } from 'react';
import { HERO_PROFILE } from '../../content/profile.js';
import { cx } from '../ui/index.js';
import { Menu } from './Menu.jsx';

/** Barra superior fija al salir de la portada (pantallas < 1280 px). */
export const BarraCompacta = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const portada = document.getElementById('inicio');
    if (!portada || typeof IntersectionObserver === 'undefined') return undefined;
    const observador = new IntersectionObserver(([e]) => setVisible(!e.isIntersecting));
    observador.observe(portada);
    return () => observador.disconnect();
  }, []);

  return (
    <div
      data-tone="ground"
      className={cx(
        'fixed inset-x-0 top-0 z-40 flex h-[52px] items-center justify-between bg-ground px-[var(--pad-x)] text-ink transition-[opacity,visibility] duration-[var(--dur-hover)] xl:hidden',
        visible ? 'visible opacity-100' : 'invisible opacity-0',
      )}
    >
      <a href="#inicio" className="flex min-h-[44px] items-center text-[length:var(--t-nano)]">
        {HERO_PROFILE.name}
      </a>
      <Menu />
    </div>
  );
};
