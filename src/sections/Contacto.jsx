/** Filas de contacto a todo el ancho. */
import { CONTACTO } from '../content/profile.js';
import { Icon, Reveal, Section, Shell, TONES } from '../components/ui/index.js';

const FILAS = [
  { id: 'correo', label: CONTACTO.email, href: CONTACTO.mailto, tone: 'surface' },
  { id: 'linkedin', label: 'LinkedIn', href: CONTACTO.linkedin, tone: 'ground', external: true },
  { id: 'github', label: 'GitHub', href: CONTACTO.github, tone: 'surface', external: true },
  { id: 'cv', label: 'Descargar CV', href: CONTACTO.cv, tone: 'ground' },
  { id: 'lugar', label: CONTACTO.lugar, tone: 'surface' },
];

/* Permite partir el correo justo después de la @ en móvil. */
const conQuiebres = (texto) =>
  texto.split('@').flatMap((parte, i) => (i === 0 ? [parte] : ['@', <wbr key={`w${i}`} />, parte]));

const Contacto = () => (
  <Section id="contacto" tone="ground" rhythm="none" aria-label="Contacto">
    <Reveal step={0}>
      <ul className="flex flex-col">
        {FILAS.map((fila) => (
          <li key={fila.id}>
            <div data-tone={fila.tone} className={TONES[fila.tone]}>
              <Shell className="flex min-h-[88px] items-end pb-5 md:min-h-[110px] md:pb-6">
                {fila.href ? (
                  <a
                    href={fila.href}
                    {...(fila.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                    className="inline-flex min-h-[44px] min-w-0 max-w-full items-end"
                  >
                    <span className="u-link t-head block min-w-0 max-w-none [overflow-wrap:anywhere] leading-[1]">
                      {conQuiebres(fila.label)}
                    </span>
                  </a>
                ) : (
                  <span className="t-head block min-w-0 max-w-none [overflow-wrap:anywhere] leading-[1]">
                    {conQuiebres(fila.label)}
                  </span>
                )}
              </Shell>
            </div>
          </li>
        ))}

        <li>
          <div data-tone="accent" className={TONES.accent}>
            <a href={CONTACTO.mailto} className="block">
              <Shell className="flex min-h-[88px] items-end pb-5 md:min-h-[110px] md:pb-6">
                <span className="flex items-center gap-6">
                  <span className="t-head block max-w-none leading-[1]">Escríbeme</span>
                  <span
                    aria-hidden="true"
                    className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-accent-ink text-accent"
                  >
                    <Icon name="arrowUpRight" size={16} />
                  </span>
                </span>
              </Shell>
            </a>
          </div>
        </li>
      </ul>
    </Reveal>
  </Section>
);

export default Contacto;
