import { Link } from 'react-router-dom';
import logo from '../assets/logo.jpeg';
import autodevLogo from '../assets/brand/autodev/autodev-logo-mono.svg';

function SiteFooter({
  navItems = [],
  accessItems = [],
  emergencyLine = 'por confirmar con el cliente',
  onNavigate,
  className = '',
}) {
  const handleLinkClick = (event, href) => {
    if (!onNavigate) return;
    event.preventDefault();
    onNavigate(href);
  };

  return (
    <footer className={`ui-footer ${className}`.trim()}>
      <div className="ui-footer__inner">
        <div className="ui-footer__brand">
          <span className="ui-footer__logo-chip">
            <img src={logo} alt="Logo de EquilibrIA" />
          </span>
          <p>Atención psicológica ética, accesible y continua desde cualquier lugar.</p>
        </div>

        {navItems.length > 0 && (
          <nav aria-label="Navegación del pie de página">
            <h2 className="ui-footer__heading">Navegación</h2>
            <ul className="ui-footer__list">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a href={item.href} onClick={(event) => handleLinkClick(event, item.href)}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}

        {accessItems.length > 0 && (
          <nav aria-label="Accesos del pie de página">
            <h2 className="ui-footer__heading">Accesos</h2>
            <ul className="ui-footer__list">
              {accessItems.map((item) => (
                <li key={item.to}>
                  <Link to={item.to}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        )}

        <div className="ui-footer__contact">
          <h2 className="ui-footer__heading">Contacto y legales</h2>
          <ul className="ui-footer__list">
            <li>Correo de contacto <span className="ui-footer__placeholder">Próximamente</span></li>
            <li>Política de privacidad <span className="ui-footer__placeholder">Próximamente</span></li>
            <li>Términos y condiciones <span className="ui-footer__placeholder">Próximamente</span></li>
            <li>
              Línea de emergencia{' '}
              <span className="ui-footer__placeholder">{emergencyLine}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="ui-footer__bottom">
        <p className="ui-footer__legal">© 2026 EquilibrIA</p>
        <p className="ui-footer__credit">
          <span>Desarrollado por</span>
          <img src={autodevLogo} alt="AutoDev" />
        </p>
      </div>
    </footer>
  );
}

export default SiteFooter;
