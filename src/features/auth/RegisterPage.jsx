import { useState } from 'react';
import { Link } from 'react-router-dom';
import Button from '../../shared/components/Button';
import Card from '../../shared/components/Card';
import Icon from '../../shared/components/Icon';
import logo from '../../shared/assets/logo.jpeg';
import { useAuth } from './useAuth';

function RegisterPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState('patient');
  const [error, setError] = useState('');
  const { register } = useAuth();

  const handleRegister = (event) => {
    event.preventDefault();
    setError('');
    const result = register(email, password, role);
    if (!result.success) {
      setError(result.message);
    }
  };

  return (
    <main className="auth-page">
      <div className="auth-page__shell">
        <aside className="auth-page__panel" aria-labelledby="register-panel-title">
          <span className="auth-page__logo-chip">
            <img src={logo} alt="Logo de EquilibrIA" />
          </span>
          <h2 id="register-panel-title">Empieza a tu propio ritmo</h2>
          <p>
            Crea tu cuenta para acercarte a una atención psicológica ética, accesible y continua.
          </p>
          <ul className="auth-page__highlights">
            <li><Icon name="user" size={18} /> Elige y conserva al profesional de tu confianza.</li>
            <li><Icon name="shield" size={18} /> Confidencialidad como compromiso del proyecto.</li>
            <li><Icon name="video" size={18} /> Videollamadas <b className="auth-page__soon">Próximamente</b></li>
            <li><Icon name="sparkles" size={18} /> Asistente de IA supervisado <b className="auth-page__soon">Próximamente</b></li>
          </ul>
        </aside>

        <Card as="section" tone="default" className="auth-page__form-card">
          <div className="auth-page__form-heading">
            <span className="auth-page__eyebrow auth-page__reveal" style={{ '--reveal-delay': '0ms' }}>
              <Icon name="user" size={14} />
              Crear cuenta
            </span>
            <h1 className="auth-page__reveal" style={{ '--reveal-delay': '70ms' }}>
              Crea tu cuenta en <span className="auth-page__brand-mark">EquilibrIA</span>
            </h1>
            <p className="auth-page__subtitle auth-page__reveal" style={{ '--reveal-delay': '140ms' }}>
              Regístrate para empezar a usar EquilibrIA.
            </p>
          </div>

          <form className="auth-page__form" onSubmit={handleRegister}>
            <div className="ui-field auth-page__field auth-page__reveal" style={{ '--reveal-delay': '210ms' }}>
              <label className="ui-field__label" htmlFor="register-email">
                Correo electrónico <span aria-hidden="true">*</span>
              </label>
              <div className="auth-page__input-shell">
                <Icon name="mail" size={18} className="auth-page__input-icon" />
                <input
                  id="register-email"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="nombre@correo.com"
                  autoComplete="email"
                  required
                />
              </div>
            </div>

            <div className="ui-field auth-page__field auth-page__reveal" style={{ '--reveal-delay': '280ms' }}>
              <label className="ui-field__label" htmlFor="register-password">
                Contraseña <span aria-hidden="true">*</span>
              </label>
              <div className="auth-page__input-shell auth-page__input-shell--password">
                <Icon name="lock" size={18} className="auth-page__input-icon" />
                <input
                  id="register-password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Contraseña"
                  autoComplete="new-password"
                  required
                />
                <button
                  type="button"
                  className="auth-page__toggle-password"
                  aria-pressed={showPassword}
                  aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                  onClick={() => setShowPassword((current) => !current)}
                >
                  <Icon name={showPassword ? 'eyeOff' : 'eye'} size={18} />
                </button>
              </div>
            </div>

            <fieldset className="auth-page__roles auth-page__reveal" style={{ '--reveal-delay': '340ms' }}>
              <legend>Selecciona tu rol:</legend>
              <label className="auth-page__role">
                <input
                  type="radio"
                  name="role"
                  value="patient"
                  checked={role === 'patient'}
                  onChange={(event) => setRole(event.target.value)}
                />
                Soy Paciente
              </label>
              <label className="auth-page__role">
                <input
                  type="radio"
                  name="role"
                  value="psychologist"
                  checked={role === 'psychologist'}
                  onChange={(event) => setRole(event.target.value)}
                />
                Soy Psicóloga
              </label>
            </fieldset>

            {error && (
              <p className="auth-page__error auth-page__reveal" style={{ '--reveal-delay': '380ms' }} role="alert">
                <Icon name="alert" size={18} /> {error}
              </p>
            )}

            <div className="auth-page__reveal" style={{ '--reveal-delay': '410ms' }}>
              <Button type="submit" size="lg" fullWidth className="auth-page__submit">
                <span>Registrarse</span>
                <Icon name="arrowRight" size={18} className="auth-page__submit-arrow" />
              </Button>
            </div>
          </form>

          <div className="auth-page__notice auth-page__reveal" style={{ '--reveal-delay': '480ms' }}>
            <p className="auth-page__notice-chip">
              <Icon name="alert" size={16} />
              <span>Datos de ejemplo</span>
            </p>
            <p>Este prototipo usa usuarios ficticios. No ingreses datos reales de pacientes.</p>
          </div>

          <div className="auth-page__links auth-page__reveal" style={{ '--reveal-delay': '540ms' }}>
            <p>
              ¿Ya tienes una cuenta?{' '}
              <Link className="auth-page__link" to="/login">
                <span>Inicia sesión</span>
              </Link>
            </p>
          </div>
        </Card>
      </div>
    </main>
  );
}

export default RegisterPage;
