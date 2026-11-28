import { createElement } from 'react';

function Card({
  children,
  as: Component = 'section',
  tone = 'default',
  interactive = false,
  className = '',
  ...props
}) {
  const classes = [
    'ui-card',
    `ui-card--${tone}`,
    interactive && 'ui-card--interactive',
    className,
  ].filter(Boolean).join(' ');

  return createElement(Component, { className: classes, ...props }, children);
}

export default Card;
