import { useId, useState } from 'react';
import Icon from './Icon';
import logo from '../assets/logo.jpeg';

function SiteHeader({ navItems = [], action, className = '' }) {
  const [isOpen, setIsOpen] = useState(false);
  const navId = useId();

  return (
    <header className={`ui-header ${className}`.trim()}>
      <div className="ui-header__inner">
        <a className="ui-header__brand" href="#inicio" aria-label="EquilibrIA, volver al inicio">
          <img className="ui-header__logo" src={logo} alt="Logo de EquilibrIA" />
          <span>EquilibrIA</span>
        </a>

        {navItems.length > 0 && (
          <nav className={`ui-header__nav ${isOpen ? 'is-open' : ''}`.trim()} id={navId} aria-label="Navegación principal">
            {navItems.map((item) => (
              <a
                className="ui-header__link"
                href={item.href}
                key={item.href}
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </nav>
        )}

        {action && <div className="ui-header__actions">{action}</div>}

        {navItems.length > 0 && (
          <button
            type="button"
            className="ui-header__toggle"
            aria-expanded={isOpen}
            aria-controls={navId}
            onClick={() => setIsOpen((open) => !open)}
          >
            <Icon name={isOpen ? 'x' : 'menu'} size={22} />
            <span className="sr-only">{isOpen ? 'Cerrar menú' : 'Abrir menú'}</span>
          </button>
        )}
      </div>
    </header>
  );
}

export default SiteHeader;
