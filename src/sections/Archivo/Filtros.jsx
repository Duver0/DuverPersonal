import { Nano, Reveal, cx } from '../../components/ui/index.js';

const Ficha = ({ ficha, activa, onElegir }) => (
  <button
    type="button"
    aria-pressed={activa}
    onClick={() => onElegir(ficha.id)}
    className={cx(
      'inline-flex min-h-[44px] items-center px-3.5 transition-[opacity,transform] duration-[var(--dur-press)] ease-[var(--ease-out)] active:translate-y-px',
      activa ? 'bg-accent text-accent-ink' : 'text-muted hover:text-ink',
    )}
  >
    <Nano as="span">
      {ficha.label} · {ficha.n}
    </Nano>
  </button>
);


/** Botones para filtrar por lenguaje. */
export const Filtros = ({ fichas, activa, onElegir }) => (
  <Reveal
    step={1}
    role="group"
    aria-label="Filtrar el archivo por lenguaje"
    className="mt-8 flex flex-wrap items-center"
  >
    {fichas.map((f) => (
      <Ficha key={f.id} ficha={f} activa={f.id === activa} onElegir={onElegir} />
    ))}
  </Reveal>
);
