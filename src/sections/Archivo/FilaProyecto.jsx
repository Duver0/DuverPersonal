import { Action, Body, Lead, Nano, cx } from '../../components/ui/index.js';

const TIPO = { pages: 'Pages', repo: 'Repo' };

/** Enlace de una fila: la demo destaca; el código va más discreto. */
const Salida = ({ href, tinta, tipo, etiqueta, children }) => {
  const Texto = tipo === 'nano' ? Nano : Body;
  return (
    <Action
      href={href}
      variant="bare"
      external
      icon="arrowUpRight"
      aria-label={etiqueta}
      className={cx('salida !min-h-[44px]', tinta)}
    >
      <Texto as="span">{children}</Texto>
    </Action>
  );
};

/** Un proyecto del listado. */
export const FilaProyecto = ({ proyecto, enPliego }) => {
  const destacado = proyecto.featured === true;
  const stack = (proyecto.stack || []).join(' · ');
  const anio = (proyecto.pushed_at || '').slice(0, 4);
  const tipo = TIPO[proyecto.kind] ?? proyecto.kind ?? '';
  const meta = [anio, tipo].filter(Boolean).join(' · ');
  const demo = typeof proyecto.link === 'string' && proyecto.link.trim() ? proyecto.link : null;
  const repo = typeof proyecto.repo === 'string' && proyecto.repo.trim() ? proyecto.repo : null;

  let descripcion = (proyecto.description || '').replace(/[*_`#]/g, '').trim();
  if (descripcion.toLowerCase().startsWith(proyecto.title.toLowerCase())) {
    descripcion = descripcion.slice(proyecto.title.length).replace(/^[\s—–:.-]+/, '');
  }

  return (
    <li
      data-en-pliego={enPliego ? 'true' : undefined}
      tabIndex={-1}
      className={cx(
        'relative flex flex-col gap-3 md:flex-row md:items-start md:justify-between md:gap-10',
        destacado && 'pl-[18px]',
      )}
    >
      {destacado ? (
        <span aria-hidden="true" className="absolute left-0 top-0 h-full w-[3px] bg-ink" />
      ) : null}

      <div className="flex min-w-0 flex-col gap-1">
        <Lead className="tracking-[-0.01em]">{proyecto.title}</Lead>
        {descripcion ? <Body className="line-clamp-2 text-muted">{descripcion}</Body> : null}
        {stack ? <Nano className="text-muted">{stack}</Nano> : null}
        {meta ? <Nano className="text-muted">{meta}</Nano> : null}
      </div>

      <div className="flex shrink-0 flex-wrap items-center gap-x-6 md:flex-col md:items-end md:gap-x-0">
        {demo ? (
          <Salida href={demo} tinta="text-ink" etiqueta={`Demo de ${proyecto.title}`}>
            Demo
          </Salida>
        ) : null}
        {repo ? (
          <Salida
            href={repo}
            tinta="text-muted"
            tipo="nano"
            etiqueta={`Código de ${proyecto.title}`}
          >
            Código
          </Salida>
        ) : null}
      </div>
    </li>
  );
};
