import Icon from './Icon';

function Badge({ children, tone = 'neutral', icon, className = '' }) {
  const classes = ['ui-badge', `ui-badge--${tone}`, className].filter(Boolean).join(' ');

  return (
    <span className={classes}>
      {icon && <Icon name={icon} size={14} />}
      {children}
    </span>
  );
}

export default Badge;
