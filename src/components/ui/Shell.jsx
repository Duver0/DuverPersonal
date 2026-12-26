import { cx } from './cx.js';

const Shell = ({ as: Tag = 'div', grid = false, className = '', children, ...rest }) => (
  <Tag
    className={cx(
      'mx-auto w-full max-w-[var(--shell-max)] px-[var(--pad-x)]',
      grid && 'grid grid-cols-12 gap-[var(--shell-gap)]',
      className,
    )}
    {...rest}
  >
    {children}
  </Tag>
);

export default Shell;
