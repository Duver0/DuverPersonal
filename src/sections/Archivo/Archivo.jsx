/** Listado de proyectos (de data/projects.json) con filtro y paginación. */
import { useRef, useState } from 'react';
import { CONTACTO, PROJECTS } from '../../content/profile.js';
import { useProjectFilter } from '../../hooks/useProjectFilter.js';
import { Action, Body, Display, Nano, Reveal, Section, Shell } from '../../components/ui/index.js';
import { FilaProyecto } from './FilaProyecto.jsx';
import { Filtros } from './Filtros.jsx';
import { Paginacion } from './Paginacion.jsx';

/* Sin la clase `js` se muestran todos los proyectos, sin filtros. */
const hayScript = () =>
  typeof document !== 'undefined' && document.documentElement.classList.contains('js');

const Archivo = () => {
  const [conScript] = useState(hayScript);
  const {
    fichas,
    ficha,
    filtrar,
    filtrados,
    total,
    tirada,
    totalTiradas,
    irATirada,
    enPliego,
    visibles,
  } = useProjectFilter(PROJECTS);

  const pliegoRef = useRef(null);
  const etiqueta = fichas.find((f) => f.id === ficha)?.label ?? 'Todos';
  const mostradas = conScript ? visibles : filtrados.length;
  const lineaViva = `Mostrando ${mostradas} de ${total} · ${etiqueta}`;

  const moverTirada = (paso) => {
    irATirada(tirada + paso);
    requestAnimationFrame(() => {
      pliegoRef.current?.querySelector('li[data-en-pliego]')?.focus({ preventScroll: true });
    });
  };

  return (
    <Section id="archivo" tone="surface" labelledBy="archivo-titulo">
      <Shell>
        <Reveal step={0} className="flex flex-wrap items-baseline justify-between gap-x-10 gap-y-3">
          <Display id="archivo-titulo">Archivo</Display>
          <Nano aria-live="polite" className="text-muted">
            {lineaViva}
          </Nano>
        </Reveal>

        {conScript && fichas.length > 1 ? (
          <Filtros fichas={fichas} activa={ficha} onElegir={filtrar} />
        ) : null}

        <Reveal step={2} className="mt-10">
          {filtrados.length ? (
            <ul ref={pliegoRef} className="pliego flex flex-col gap-8">
              {filtrados.map((proyecto, i) => (
                <FilaProyecto
                  key={proyecto.repo || proyecto.title}
                  proyecto={proyecto}
                  enPliego={enPliego(i)}
                />
              ))}
            </ul>
          ) : (
            <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
              <Body className="text-muted">El archivo todavía no tiene entradas.</Body>
                <Action variant="link" href={CONTACTO.github} external icon="arrowUpRight" className="text-ink !min-h-[44px]">
                  Ver el perfil en GitHub
                </Action>
            </div>
          )}

          {conScript && filtrados.length ? (
            <Paginacion tirada={tirada} total={totalTiradas} onMover={moverTirada} />
          ) : null}
        </Reveal>
      </Shell>
    </Section>
  );
};

export default Archivo;
