import { useEffect } from 'react';
import { cx } from './cx.js';

export const Monument = ({ as: Tag = 'h1', className = '', children, ...rest }) => {
  useEffect(() => {
    if (!import.meta.env.DEV) return;
    const cuantos = document.querySelectorAll('.t-monument').length;
    if (cuantos > 2) {
      console.warn(
        `Monument: ${cuantos} elementos a --t-monument. se reserva para dos: portada y pie.`,
      );
    }
  }, []);

  return (
    <Tag className={cx('t-monument', className)} {...rest}>
      {children}
    </Tag>
  );
};

export const Display = ({ as: Tag = 'h2', className = '', children, ...rest }) => (
  <Tag className={cx('t-head', className)} {...rest}>
    {children}
  </Tag>
);

export const Lead = ({ as: Tag = 'p', className = '', children, ...rest }) => (
  <Tag className={cx('t-lead', className)} {...rest}>
    {children}
  </Tag>
);

export const Body = ({ as: Tag = 'p', className = '', children, ...rest }) => (
  <Tag className={cx('t-body', className)} {...rest}>
    {children}
  </Tag>
);

export const Nano = ({ as: Tag = 'p', className = '', children, ...rest }) => (
  <Tag className={cx('t-nano', className)} {...rest}>
    {children}
  </Tag>
);
