import { createElement } from 'react';

function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  as: Heading = 'h2',
  className = '',
  id,
}) {
  return (
    <div className={`ui-section-heading ui-section-heading--${align} ${className}`.trim()} id={id}>
      {eyebrow && <span className="ui-section-heading__eyebrow">{eyebrow}</span>}
      {createElement(Heading, { className: 'ui-section-heading__title' }, title)}
      {description && <p className="ui-section-heading__description">{description}</p>}
    </div>
  );
}

export default SectionHeading;
