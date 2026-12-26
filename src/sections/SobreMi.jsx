/** Retrato y forma de trabajar. */
import { ABOUT_TAGS, HERO_PROFILE, SOBRE_MI } from '../content/profile.js';
import { Body, Display, Nano, Reveal, Section, Shell } from '../components/ui/index.js';

const SobreMi = () => (
  <Section
    id="sobre-mi"
    tone="ground"
    rhythm="none"
    labelledBy="sobre-mi-titulo"
    className="pt-[var(--space-section)]"
  >
    <Shell className="md:grid md:grid-cols-12">
      <div
        data-banda="sobre-mi"
        className="md:sticky md:top-[40svh] md:z-10 md:col-span-6 md:self-start md:bg-ground md:py-2.5 lg:static lg:col-span-5 lg:bg-transparent lg:py-0"
      >
        <Reveal step={0}>
          <Display
            id="sobre-mi-titulo"
            className="lg:max-w-[22ch] lg:[text-wrap:pretty]"
          >
            {SOBRE_MI.titulo}
          </Display>
        </Reveal>

        <Reveal step={1} className="hidden lg:mt-10 lg:block">
          <Body>{SOBRE_MI.parrafo}</Body>
          <Nano className="mt-6 text-muted">{ABOUT_TAGS.join(' · ')}</Nano>
        </Reveal>
      </div>

      <div className="md:col-span-6 md:col-start-7 lg:col-span-6 lg:col-start-7">
        <Reveal step={1} className="mt-10 md:mt-0">
          <figure className="lg:ml-auto lg:w-full lg:max-w-[480px] lg:bg-surface lg:p-8 xl:p-10">
            <div className="lg:mx-auto lg:max-w-[313px]">
              <div
                data-retrato="sobre-mi"
                className="marco aspect-square w-[min(56vw,156px)] lg:w-full"
              >
                <img
                  src={HERO_PROFILE.photo}
                  width={313}
                  height={313}
                  alt="Retrato de Duver Betancur."
                  style={{ objectPosition: '50% 50%' }}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <figcaption className="hidden lg:mt-6 lg:block">
                <Nano>{HERO_PROFILE.name}</Nano>
                <Nano className="text-muted">{HERO_PROFILE.headline}</Nano>
              </figcaption>
            </div>
          </figure>
        </Reveal>

        <Reveal step={2} className="mt-8 lg:hidden">
          <Nano>{HERO_PROFILE.name}</Nano>
          <Nano className="text-muted">{HERO_PROFILE.headline}</Nano>

          <Body className="mt-6">{SOBRE_MI.parrafo}</Body>

          <Nano className="mt-6 text-muted">{ABOUT_TAGS.join(' · ')}</Nano>
        </Reveal>
      </div>

      <div className="h-[12svh] md:col-span-12 lg:hidden" aria-hidden="true" />
    </Shell>
  </Section>
);

export default SobreMi;
