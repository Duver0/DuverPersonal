import { useEffect, useState } from 'react';

/** Evalúa `medir` al hacer scroll o redimensionar (una vez por frame). */
export const useMedicionEnScroll = (medir) => {
  const [valor, setValor] = useState(false);

  useEffect(() => {
    let raf = 0;
    const actualizar = () => {
      raf = 0;
      setValor(medir());
    };
    const programar = () => {
      if (!raf) raf = requestAnimationFrame(actualizar);
    };
    actualizar();
    window.addEventListener('scroll', programar, { passive: true });
    window.addEventListener('resize', programar);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', programar);
      window.removeEventListener('resize', programar);
    };
  }, [medir]);

  return valor;
};
