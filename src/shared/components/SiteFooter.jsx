import Icon from './Icon';
import logo from '../assets/logo.jpeg';

function SiteFooter({
  emergencyLine = 'por confirmar con el cliente',
  links = [],
  className = '',
}) {
  return (
    <footer className={`ui-footer ${className}`.trim()}>
      <div className="ui-footer__inner">
        <div className="ui-footer__brand">
          <img src={logo} alt="Logo de EquilibrIA" />
          <p>Atención psicológica ética, accesible y continua desde cualquier lugar.</p>
        </div>

        <div className="ui-footer__crisis" role="note">
          <strong><Icon name="heartPulse" size={18} /> Si estás en crisis</strong>
          <span>Línea de emergencia: {emergencyLine}</span>
        </div>

        {links.length > 0 && (
          <nav className="ui-footer__links" aria-label="Enlaces del pie de página">
            {links.map((link) => (
              <a href={link.href} key={link.href}>{link.label}</a>
            ))}
          </nav>
        )}
      </div>
      <p className="ui-footer__legal">EquilibrIA · Salud mental con ciencia y humanidad.</p>
    </footer>
  );
}

export default SiteFooter;
