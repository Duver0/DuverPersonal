/** Frase con las herramientas, sobre fondo oscuro. */
import { DISCIPLINAS } from '../content/profile.js';
import { Lead, Reveal, Section, Shell } from '../components/ui/index.js';

const Disciplinas = () => (
  <Section id="disciplinas" tone="field" labelledBy="disciplinas-frase">
    <Shell>
      <Reveal step={0}>
        <Lead id="disciplinas-frase">{DISCIPLINAS.estructura}</Lead>
      </Reveal>
    </Shell>
  </Section>
);

export default Disciplinas;
