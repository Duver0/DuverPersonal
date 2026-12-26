/** Experiencia laboral en acordeón, agrupada por empresa. */
import { EXPERIENCE } from '../content/profile.js';
import { Body, Display, Icon, Nano, Reveal, Section, Shell, Surface } from '../components/ui/index.js';

const CASAS = EXPERIENCE.reduce((casas, puesto) => {
  const casa = casas.find((item) => item.company === puesto.company);
  if (casa) casa.roles.push(puesto);
  else casas.push({ company: puesto.company, roles: [puesto] });
  return casas;
}, []);

const SEPARADOR_PERIODO = /\s*[-\u2013\u2014]\s*/;

const periodoDe = ({ roles }) => {
  if (roles.length === 1) return roles[0].period;
  const [arranque] = roles[roles.length - 1].period.split(SEPARADOR_PERIODO);
  const [, cierre] = roles[0].period.split(SEPARADOR_PERIODO);
  if (!arranque || !cierre) return roles[0].period;
  return `${arranque.trim()} \u2013 ${cierre.trim()}`;
};

const Trayectoria = () => (
  <Section id="trayectoria" tone="ground" labelledBy="trayectoria-titulo">
    <Shell>
      <div className="max-w-[640px] lg:max-w-none">
        <Reveal step={0}>
          <Display id="trayectoria-titulo">Trayectoria</Display>
        </Reveal>

        <Reveal step={1} className="mt-5 flex flex-col gap-1.5">
          {CASAS.map((casa, indice) => (
            <details key={casa.company} className="group" open={indice === 0 ? true : undefined}>
              <Surface
                as="summary"
                tone="surface"
                className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-4 px-[18px] transition-[transform,opacity] duration-[var(--dur-press)] ease-[var(--ease-out)] active:translate-y-px active:opacity-90 max-md:pr-[56px] sm:gap-6 lg:grid lg:grid-cols-12 lg:gap-[var(--shell-gap)] lg:px-6 xl:pr-[88px] min-[1440px]:pr-6 [&::-webkit-details-marker]:hidden"
              >
                <span className="flex flex-wrap items-baseline gap-x-5 gap-y-0.5 lg:col-span-5 lg:flex-nowrap lg:gap-x-6">
                  <Body as="span">{casa.company}</Body>
                  <Nano as="span" className="text-muted">
                    {periodoDe(casa)}
                  </Nano>
                </span>

                <span className="hidden lg:col-span-6 lg:col-start-6 lg:flex lg:min-w-0 lg:flex-col lg:gap-1">
                  <Body as="span">{casa.roles.map((rol) => rol.role).join(' · ')}</Body>
                  <Nano as="span" className="text-muted">
                    {[...new Set(casa.roles.flatMap((rol) => rol.stack))].join(' · ')}
                  </Nano>
                </span>

                <Icon
                  name="plus"
                  size={16}
                  className="self-center transition-transform duration-[var(--dur-hover)] ease-[var(--ease-out)] group-open:rotate-45 lg:col-span-1 lg:justify-self-end"
                />
              </Surface>

              <Surface tone="surface" className="px-[18px] pb-6 pt-2 lg:px-6">
                {casa.roles.map((rol, i) => (
                  <div
                    key={rol.role}
                    className={`lg:grid lg:grid-cols-12 lg:gap-[var(--shell-gap)] ${i > 0 ? 'mt-6 lg:mt-5' : ''}`}
                  >
                    <div className="lg:col-span-5">
                      <Body>{rol.role}</Body>
                      {casa.roles.length > 1 ? (
                        <Nano className="mt-1 text-muted">{rol.period}</Nano>
                      ) : null}
                    </div>
                    <Body className="mt-3 lg:col-span-7 lg:col-start-6 lg:mt-0">{rol.description}</Body>
                    <Nano className="mt-3 text-muted lg:hidden">{rol.stack.join(' · ')}</Nano>
                  </div>
                ))}
              </Surface>
            </details>
          ))}
        </Reveal>
      </div>
    </Shell>
  </Section>
);

export default Trayectoria;
