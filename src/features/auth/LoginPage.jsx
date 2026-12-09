import { lazy, Suspense, useState } from 'react';
import { Link } from 'react-router-dom';
import Button from '../../shared/components/Button';
import Card from '../../shared/components/Card';
import Icon from '../../shared/components/Icon';
import logo from '../../shared/assets/logo.jpeg';
import { useAuth } from './useAuth';

const AmbientDepth = lazy(() => import('../../shared/visuals/AmbientDepth'));

function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const { login } = useAuth();

  const handleLogin = (event) => {
    event.preventDefault();
    setError('');
    const success = login(email, password);
    if (!success) {
      setError('Email o contraseña incorrectos.');
    }
  };

  return (
    <main className="auth-page">
      <div className="auth-page__shell">
        <aside className="auth-page__panel auth-page__panel--depth" aria-labelledby="login-panel-title">
          <span className="auth-page__logo-chip">
            <img src={logo} alt="Logo de EquilibrIA" />
          </span>
          <h2 id="login-panel-title">Un espacio para sentirte mejor, a tu propio ritmo</h2>
          <p>
            EquilibrIA acerca la atención psicológica ética y continua desde cualquier lugar.
          </p>
          <ul className="auth-page__highlights">
            <li><Icon name="user" size={18} /> Elige y conserva al profesional de tu confianza.</li>
            <li><Icon name="shield" size={18} /> Confidencialidad como compromiso del proyecto.</li>
            <li><Icon name="video" size={18} /> Videollamadas <b className="auth-page__soon">Próximamente</b></li>
            <li><Icon name="sparkles" size={18} /> Asistente de IA supervisado <b className="auth-page__soon">Próximamente</b></li>
          </ul>
          <div className="ambient-depth-slot ambient-depth-slot--login" aria-hidden="true">
            <Suspense fallback={<div className="ambient-depth ambient-depth--login ambient-depth--fallback" aria-hidden="true" />}>
              <AmbientDepth variant="login" />
            </Suspense>
          </div>
        </aside>

        <Card as="section" tone="default" className="auth-page__form-card">
          <div className="auth-page__form-heading">
            <span className="auth-page__eyebrow auth-page__reveal" style={{ '--reveal-delay': '0ms' }}>
              <Icon name="user" size={14} />
              Acceso de usuarios
            </span>
            <h1 className="auth-page__reveal" style={{ '--reveal-delay': '70ms' }}>
              Bienvenido a <span className="auth-page__brand-mark">EquilibrIA</span>
            </h1>
            <p className="auth-page__subtitle auth-page__reveal" style={{ '--reveal-delay': '140ms' }}>
              Inicia sesión para continuar.
            </p>
          </div>

          <form className="auth-page__form" onSubmit={handleLogin}>
            <div className="ui-field auth-page__field auth-page__reveal" style={{ '--reveal-delay': '210ms' }}>
              <label className="ui-field__label" htmlFor="login-email">
                Correo electrónico <span aria-hidden="true">*</span>
              </label>
              <div className="auth-page__input-shell">
                <Icon name="mail" size={18} className="auth-page__input-icon" />
                <input
                  id="login-email"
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
              <label className="ui-field__label" htmlFor="login-password">
                Contraseña <span aria-hidden="true">*</span>
              </label>
              <div className="auth-page__input-shell auth-page__input-shell--password">
                <Icon name="lock" size={18} className="auth-page__input-icon" />
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Contraseña"
                  autoComplete="current-password"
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

            {error && (
              <p className="auth-page__error auth-page__reveal" style={{ '--reveal-delay': '320ms' }} role="alert">
                <Icon name="alert" size={18} /> {error}
              </p>
            )}

            <div className="auth-page__reveal" style={{ '--reveal-delay': '350ms' }}>
              <Button type="submit" size="lg" fullWidth className="auth-page__submit">
                <span>Iniciar sesión</span>
                <Icon name="arrowRight" size={18} className="auth-page__submit-arrow" />
              </Button>
            </div>
          </form>

          <div className="auth-page__notice auth-page__reveal" style={{ '--reveal-delay': '420ms' }}>
            <p className="auth-page__notice-chip">
              <Icon name="alert" size={16} />
              <span>Datos de ejemplo</span>
            </p>
            <p>Este prototipo usa usuarios ficticios. No ingreses datos reales de pacientes.</p>
          </div>

          <div className="auth-page__links auth-page__reveal" style={{ '--reveal-delay': '490ms' }}>
            <p>
              ¿No tienes una cuenta?{' '}
              <Link className="auth-page__link" to="/register">
                <span>Regístrate aquí</span>
              </Link>
            </p>
            <Link className="auth-page__back auth-page__link" to="/">
              <Icon name="arrowLeft" size={16} />
              <span>Volver al inicio</span>
            </Link>
          </div>
        </Card>
      </div>
    </main>
  );
}

export default LoginPage;
