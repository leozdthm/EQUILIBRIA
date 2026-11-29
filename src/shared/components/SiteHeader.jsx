import { useEffect, useId, useRef, useState } from 'react';
import Icon from './Icon';
import logo from '../assets/logo.jpeg';

function SiteHeader({ navItems = [], actions, activeId = '', onNavigate, className = '' }) {
  const [isOpen, setIsOpen] = useState(false);
  const navId = useId();
  const toggleRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key !== 'Escape') return;
      setIsOpen(false);
      toggleRef.current?.focus();
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const handleLinkClick = (event, href) => {
    if (onNavigate) {
      event.preventDefault();
      onNavigate(href);
    }
    setIsOpen(false);
  };

  return (
    <header className={`ui-header ${className}`.trim()}>
      <a
        className="skip-link"
        href="#contenido"
        onClick={(event) => handleLinkClick(event, '#contenido')}
      >
        Saltar al contenido
      </a>

      <div className="ui-header__inner">
        <a
          className="ui-header__brand"
          href="#inicio"
          aria-label="EquilibrIA, volver al inicio"
          onClick={(event) => handleLinkClick(event, '#inicio')}
        >
          <img className="ui-header__logo" src={logo} alt="Logo de EquilibrIA" />
          <span className="ui-header__brand-name">EquilibrIA</span>
        </a>

        {navItems.length > 0 && (
          <nav
            className={`ui-header__nav ${isOpen ? 'is-open' : ''}`.trim()}
            id={navId}
            aria-label="Navegación principal"
          >
            {navItems.map((item) => {
              const id = item.id ?? item.href.replace('#', '');
              const isActive = activeId === id;

              return (
                <a
                  className={`ui-header__link ${isActive ? 'is-active' : ''}`.trim()}
                  href={item.href}
                  key={item.href}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={(event) => handleLinkClick(event, item.href)}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
        )}

        {actions && <div className="ui-header__actions">{actions}</div>}

        {navItems.length > 0 && (
          <button
            ref={toggleRef}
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
