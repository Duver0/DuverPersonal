import { useCallback, useEffect, useRef, useState } from 'react';
import { SECCIONES } from '../../content/secciones.js';
import { useMedicionEnScroll } from '../../hooks/useMedicionEnScroll.js';
import { useSeccionActiva } from '../../hooks/useSeccionActiva.js';
import { cx } from '../ui/index.js';

/** La portada ya pasó por encima del índice (8 entradas de 44 px, centradas). */
const pasoLaPortada = () => {
  const portada = document.getElementById('inicio');
  const bordeIndice = window.innerHeight / 2 - (SECCIONES.length * 44) / 2;
  return Boolean(portada) && portada.getBoundingClientRect().bottom <= bordeIndice;
};

/**
 * Índice fijo a la derecha (>= 1280 px). Se oculta sobre la foto de portada y
 * sobre la banda de latón, donde no tendría contraste. Se usa `invisible` y no
 * `hidden`: así conserva su geometría y no parpadea.
 */
export const IndiceLateral = () => {
  const activa = useSeccionActiva();
  const navRef = useRef(null);
  const pasadaPortada = useMedicionEnScroll(pasoLaPortada);

  const sobreAcento = useCallback(() => {
    const banda = document.querySelector('#contacto [data-tone="accent"]');
    if (!banda || !navRef.current) return false;
    const a = banda.getBoundingClientRect();
    const n = navRef.current.getBoundingClientRect();
    return a.top < n.bottom && a.bottom > n.top && a.left < n.right && a.right > n.left;
  }, []);
  const enAcento = useMedicionEnScroll(sobreAcento);

  const [enPlaca, setEnPlaca] = useState(false);
  useEffect(() => {
    const nodo = document.getElementById('placa-final');
    if (!nodo || typeof IntersectionObserver === 'undefined') return undefined;
    const observador = new IntersectionObserver(([e]) => setEnPlaca(e.isIntersecting), {
      rootMargin: '-45% 0px -50% 0px',
    });
    observador.observe(nodo);
    return () => observador.disconnect();
  }, []);

  /* Sobre fondo oscuro los rótulos usan la tinta invertida. */
  const sobreCampo = activa === 'disciplinas' || enPlaca;

  return (
    <nav
      ref={navRef}
      aria-label="Índice de secciones"
      className={cx(
        'fixed right-[var(--pad-x)] top-1/2 z-40 -translate-y-1/2',
        pasadaPortada && !enAcento ? 'invisible xl:visible' : 'invisible',
      )}
    >
      <ul className="flex flex-col items-end">
        {SECCIONES.map((seccion) => {
          const esActiva = activa === seccion.id;
          const tinta = sobreCampo
            ? esActiva
              ? 'text-field-ink'
              : 'text-field-muted hover:text-field-ink'
            : esActiva
              ? 'text-ink'
              : 'text-muted hover:text-ink';
          return (
            <li key={seccion.id}>
              <a
                href={`#${seccion.id}`}
                aria-current={esActiva ? 'location' : undefined}
                className={cx(
                  'flex min-h-[44px] items-center px-2 text-[length:var(--t-nano)] transition-colors duration-[var(--dur-hover)] ease-[var(--ease-out)]',
                  tinta,
                  sobreCampo && 'focus-visible:[outline-color:var(--field-ink)]',
                )}
              >
                {seccion.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};
