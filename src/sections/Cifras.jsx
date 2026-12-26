/** Métricas calculadas a partir de la experiencia y los proyectos. */
import { STATS } from '../content/profile.js';
import { CIFRAS_INSERTO } from '../content/archivo.js';
import { Body, Display, Nano, Reveal, Section, Shell } from '../components/ui/index.js';

const Cifras = () => {
  const inserto = CIFRAS_INSERTO;

  return (
    <Section id="cifras" tone="ground" labelledBy="cifras-titulo">
      <Shell grid>
        <Reveal step={0} className="col-span-12 lg:col-start-2 lg:col-span-6">
          <Display id="cifras-titulo" className="ml-[156px]">
            Cifras
          </Display>
        </Reveal>

        <Reveal
          as="dl"
          step={1}
          className="col-span-12 mt-8 flex flex-col gap-7 lg:col-start-2 lg:col-span-6"
        >
          {STATS.map((cifra) => (
            <div key={cifra.label} className="grid grid-cols-[132px_minmax(0,1fr)] gap-x-6">
              <Display as="dt" className="max-w-none text-right tabular-nums">
                {cifra.value}
              </Display>
              <Body as="dd" className="text-muted">
                {cifra.label}
              </Body>
            </div>
          ))}
        </Reveal>

        <Reveal
          as="figure"
          step={2}
          className="col-span-12 mt-8 lg:col-start-9 lg:col-span-3"
        >
          <div className="marco aspect-[4/5] w-full max-w-[200px]">
            <img
              src={inserto.src}
              srcSet={inserto.srcSet}
              sizes={inserto.sizes}
              width={inserto.width}
              height={inserto.height}
              alt={inserto.alt}
              style={{ objectPosition: inserto.objectPosition }}
              loading="lazy"
              decoding="async"
            />
          </div>
          <figcaption className="mt-3">
            <Nano className="text-muted">
              Archivo · {inserto.credit.author} ·{' '}
              <a href={inserto.credit.page} target="_blank" rel="noreferrer" className="u-link">
                {inserto.credit.via}
              </a>
            </Nano>
          </figcaption>
        </Reveal>
      </Shell>
    </Section>
  );
};

export default Cifras;
