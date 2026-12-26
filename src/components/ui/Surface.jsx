import { cx } from './cx.js';
import { TONES } from './tones.js';

const Surface = ({ tone = 'surface', as: Tag = 'div', className = '', children, ...rest }) => {
  if (import.meta.env.DEV && !TONES[tone]) {
    console.warn(`Surface: tono «${tone}» desconocido. Usa uno de: ${Object.keys(TONES).join(', ')}.`);
  }

  return (
    <Tag {...rest} data-tone={tone} className={cx(TONES[tone] ?? TONES.surface, className)}>
      {children}
    </Tag>
  );
};

export default Surface;
