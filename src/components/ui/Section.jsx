import { cx } from './cx.js';
import { TONES } from './tones.js';

const RITMOS = {
  section: 'py-[var(--space-section)]',
  block: 'py-[var(--space-block)]',
  none: '',
};

const Section = ({
  id,
  tone = 'ground',
  rhythm = 'section',
  labelledBy,
  as: Tag = 'section',
  className = '',
  children,
  ...rest
}) => {
  if (import.meta.env.DEV && !TONES[tone]) {
    console.warn(`Section: tono «${tone}» desconocido. Usa uno de: ${Object.keys(TONES).join(', ')}.`);
  }

  return (
    <Tag
      id={id}
      data-tone={tone}
      aria-labelledby={labelledBy}
      className={cx('relative', TONES[tone] ?? TONES.ground, RITMOS[rhythm], className)}
      {...rest}
    >
      {children}
    </Tag>
  );
};

export default Section;
