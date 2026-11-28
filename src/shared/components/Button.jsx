import { createElement } from 'react';

function Button({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  as: Component = 'button',
  className = '',
  ...props
}) {
  const classes = [
    'ui-button',
    `ui-button--${variant}`,
    `ui-button--${size}`,
    fullWidth && 'ui-button--full',
    className,
  ].filter(Boolean).join(' ');

  return createElement(Component, { className: classes, ...props }, children);
}

export default Button;
