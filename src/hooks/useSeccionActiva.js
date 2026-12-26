import { useEffect, useState } from 'react';
import { SECCIONES } from '../content/secciones.js';

/** `id` de la sección que ocupa la banda central de la pantalla. */
export const useSeccionActiva = () => {
  const [activa, setActiva] = useState(SECCIONES[0].id);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return undefined;
    const observador = new IntersectionObserver(
      (entradas) =>
        entradas.forEach((e) => {
          if (e.isIntersecting) setActiva(e.target.id);
        }),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    SECCIONES.map((s) => document.getElementById(s.id))
      .filter(Boolean)
      .forEach((nodo) => observador.observe(nodo));
    return () => observador.disconnect();
  }, []);

  return activa;
};
