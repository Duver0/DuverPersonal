/** Pie: llamada final, enlaces y créditos de las fotos. */
import { CIERRE, CONTACTO, CTA_PRINCIPAL, HERO_PROFILE } from '../content/profile.js';
import { ARCHIVO } from '../content/archivo.js';
import { Action, Body, Display, Monument, Nano, Reveal, Section, Shell } from '../components/ui/index.js';

const ENLACES = [
  { label: 'Email', href: CONTACTO.mailto },
  { label: 'LinkedIn', href: CONTACTO.linkedin, external: true },
  { label: 'GitHub', href: CONTACTO.github, external: true },
  { label: 'CV', href: CONTACTO.cv },
];

/* Solo las fotos que la página usa. */
const CREDITOS = [
  ARCHIVO.inicio[0],
  ARCHIVO.prologo,
  ARCHIVO.inicio[1],
  ARCHIVO.inicio[2],
  ARCHIVO.cifras,
];

const COMMONS = 'https://commons.wikimedia.org/';

const credito = (pieza, i) => {
  const c = pieza.credit;
  return (
    <span key={pieza.id}>
      {i > 0 ? '; ' : null}
      <a href={c.page} target="_blank" rel="noreferrer" className="u-link">
        {`«${c.title}»`}
      </a>
      {` by ${c.author}, `}
      <a href={c.licenseUrl} target="_blank" rel="noreferrer" className="u-link">
        {c.license}
      </a>
      {', via '}
      <a href={COMMONS} target="_blank" rel="noreferrer" className="u-link">
        {c.via}
      </a>
    </span>
  );
};

const PlacaFinal = () => (
  <Section
    as="footer"
    id="placa-final"
    tone="field"
    rhythm="none"
    labelledBy="placa-titular"
    className="z-10 pt-[var(--space-section)]"
  >
    <Shell grid>
      <Reveal step={0} className="col-span-12 lg:col-span-7">
        <Display id="placa-titular" className="max-w-[14ch]">
          {CIERRE.titulo}
        </Display>
      </Reveal>

      <Reveal step={1} className="col-span-12 mt-6 lg:col-span-7">
        <Body className="max-w-[45ch]">
          {CIERRE.texto}
        </Body>
        <Action variant="solid" href={CTA_PRINCIPAL.href} icon="arrowUpRight" className="mt-8">
          {CTA_PRINCIPAL.label}
        </Action>
      </Reveal>

      <Reveal step={2} className="col-span-12 mt-10 lg:col-span-3 lg:col-start-10 lg:mt-0">
        <ul className="flex flex-col">
          {ENLACES.map((enlace) => (
            <li key={enlace.label}>
              <Action
                variant="bare"
                href={enlace.href}
                external={enlace.external}
                className="min-h-[44px] py-2.5 text-[length:var(--t-body)]"
              >
                <span className="u-link">{enlace.label}</span>
              </Action>
            </li>
          ))}
        </ul>
      </Reveal>
    </Shell>

    <Shell className="mt-[var(--space-block)]">
      <Reveal
        step={2}
        className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between"
      >
        <Nano className="max-w-[78ch]">Pictures: {CREDITOS.map(credito)}</Nano>
        <div className="flex shrink-0 flex-col gap-1 md:items-end">
          <Nano>Bodoni Moda · OFL</Nano>
          <Nano>React · Vite · Tailwind</Nano>
        </div>
      </Reveal>
    </Shell>

    <div className="mt-[var(--space-block)]">
      <Monument as="p" className="monumento-portada pb-[0.33em] pl-[var(--pad-x)]">
        {HERO_PROFILE.name}
      </Monument>
    </div>
  </Section>
);

export default PlacaFinal;
