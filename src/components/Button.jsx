import React from 'react';

export default function Button({ children, variant = 'primary', className = '', ...props }) {
  const cls = `btn ${variant === 'primary' ? 'btn-primary' : variant === 'secondary' ? 'btn-secondary' : 'btn-ghost'} ${className}`.trim();
  return <button className={cls} {...props}>{children}</button>;
}
