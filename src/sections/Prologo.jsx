/** Presentación y foto panorámica. */
import { EXPERIENCE_START_YEAR, HERO_PROFILE } from '../content/profile.js';
import { PROLOGO_FOTO } from '../content/archivo.js';
import { Body, Lead, Nano, Reveal, Section, Shell } from '../components/ui/index.js';

const Prologo = () => (
  <Section
    id="prologo"
    tone="surface"
    rhythm="none"
    labelledBy="prologo-statement"
    className="pb-[var(--space-block)] pt-[var(--space-section)]"
  >
    <Shell>
      <Reveal step={0}>
        <Lead id="prologo-statement">{HERO_PROFILE.summary}</Lead>
      </Reveal>
      <Reveal step={1}>
        <Body className="mt-7">{HERO_PROFILE.intro}</Body>
      </Reveal>
      <Reveal step={2} className="mt-7 flex flex-wrap gap-x-12 gap-y-4">
        <Nano className="max-w-[150px] text-muted">
          {HERO_PROFILE.location} · desde {EXPERIENCE_START_YEAR}
        </Nano>
        <Nano className="max-w-[150px] text-muted">
          {HERO_PROFILE.availability}
        </Nano>
      </Reveal>
    </Shell>

    <Reveal step={3} className="mt-10">
      <div className="marco aspect-[21/9] w-full">
        <img
          src={PROLOGO_FOTO.src}
          srcSet={PROLOGO_FOTO.srcSet}
          sizes={PROLOGO_FOTO.sizes}
          width={PROLOGO_FOTO.width}
          height={PROLOGO_FOTO.height}
          alt={PROLOGO_FOTO.alt}
          style={{ objectPosition: PROLOGO_FOTO.objectPosition }}
          loading="lazy"
          decoding="async"
        />
      </div>
      <Shell className="mt-3">
        <Nano className="text-muted">
          {`«${PROLOGO_FOTO.credit.title}»`} · {PROLOGO_FOTO.credit.author} ·{' '}
          {PROLOGO_FOTO.credit.license} ·{' '}
          <a
            href={PROLOGO_FOTO.credit.page}
            target="_blank"
            rel="noreferrer"
            className="u-link"
          >
            {PROLOGO_FOTO.credit.via}
          </a>
        </Nano>
      </Shell>
    </Reveal>
  </Section>
);

export default Prologo;
