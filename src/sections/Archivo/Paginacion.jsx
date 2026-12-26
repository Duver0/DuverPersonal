import { Body, Icon, Nano } from '../../components/ui/index.js';

const posicionDe = (tirada, total) => {
  if (total === 1) return 'Única · 1 de 1';
  if (tirada === 1) return `Primera · 1 de ${total}`;
  if (tirada === total) return `Última · ${total} de ${total}`;
  return `Tirada ${tirada} de ${total}`;
};

const BOTON =
  'inline-flex min-h-[44px] w-full items-center gap-1.5 text-ink transition-[opacity,transform] duration-[var(--dur-press)] ease-[var(--ease-out)] active:translate-y-px disabled:opacity-40 sm:w-auto';

/** Posición actual y botones anterior / siguiente. */
export const Paginacion = ({ tirada, total, onMover }) => (
  <div className="mt-12 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
    <Nano className="text-muted">{posicionDe(tirada, total)}</Nano>
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-8">
      <button type="button" onClick={() => onMover(-1)} disabled={tirada === 1} className={BOTON}>
        <Icon name="arrowLeft" size={14} />
        <Body as="span">Tirada anterior</Body>
      </button>
      <button type="button" onClick={() => onMover(1)} disabled={tirada === total} className={BOTON}>
        <Body as="span">Siguiente tirada</Body>
        <Icon name="arrowRight" size={14} />
      </button>
    </div>
  </div>
);
