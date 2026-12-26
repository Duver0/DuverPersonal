/** Orden, filtro y paginación de proyectos. */
import { useCallback, useMemo, useState } from 'react';

export const POR_TIRADA = 8;

const CURADAS = ['JavaScript', 'TypeScript', 'Java', 'Gherkin', 'Python'];

const MINIMO = 3;

export const ordenarPorFecha = (proyectos) =>
  [...proyectos].sort(
    (a, b) =>
      Number(Boolean(b.featured)) - Number(Boolean(a.featured)) ||
      new Date(b.pushed_at || 0) - new Date(a.pushed_at || 0),
  );

const contarPorLenguaje = (proyectos) => {
  const cuenta = new Map();
  for (const proyecto of proyectos) {
    for (const lenguaje of proyecto.stack || []) {
      cuenta.set(lenguaje, (cuenta.get(lenguaje) || 0) + 1);
    }
  }
  return cuenta;
};

export const fichasDe = (proyectos) => {
  const cuenta = contarPorLenguaje(proyectos);
  const curadas = CURADAS.map((id, orden) => ({ id, label: id, n: cuenta.get(id) || 0, orden }))
    .filter((ficha) => ficha.n >= MINIMO)
    .sort((a, b) => b.n - a.n || a.orden - b.orden)
    .map(({ id, label, n }) => ({ id, label, n }));

  return [{ id: 'todos', label: 'Todos', n: proyectos.length }, ...curadas];
};

export const useProjectFilter = (proyectos) => {
  const orden = useMemo(() => ordenarPorFecha(proyectos), [proyectos]);
  const fichas = useMemo(() => fichasDe(orden), [orden]);

  const [ficha, setFicha] = useState('todos');
  const [tirada, setTirada] = useState(1);

  const filtrados = useMemo(
    () => (ficha === 'todos' ? orden : orden.filter((p) => (p.stack || []).includes(ficha))),
    [orden, ficha],
  );

  const totalTiradas = Math.max(1, Math.ceil(filtrados.length / POR_TIRADA));
  const tiradaActual = Math.min(tirada, totalTiradas);

  const filtrar = useCallback((id) => {
    setFicha(id);
    setTirada(1);
  }, []);

  const irATirada = useCallback(
    (n) => setTirada(Math.min(Math.max(1, n), totalTiradas)),
    [totalTiradas],
  );

  const enPliego = useCallback(
    (i) => Math.floor(i / POR_TIRADA) === tiradaActual - 1,
    [tiradaActual],
  );

  let visibles = 0;
  filtrados.forEach((_, i) => {
    if (enPliego(i)) visibles += 1;
  });

  return {
    fichas,
    ficha,
    filtrar,
    filtrados,
    total: orden.length,
    tirada: tiradaActual,
    totalTiradas,
    irATirada,
    enPliego,
    visibles,
  };
};

export default useProjectFilter;
