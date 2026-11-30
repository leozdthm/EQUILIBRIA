import { lazy, Suspense, useState } from 'react';
import { Link } from 'react-router-dom';
import Badge from '../../shared/components/Badge';
import Button from '../../shared/components/Button';
import Card from '../../shared/components/Card';
import Field from '../../shared/components/Field';
import Icon from '../../shared/components/Icon';
import logo from '../../shared/assets/logo.jpeg';
import { useAuth } from './useAuth';

const AmbientDepth = lazy(() => import('../../shared/visuals/AmbientDepth'));

function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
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
            <span className="auth-page__eyebrow">Acceso de usuarios</span>
            <h1>Bienvenido a Equilibria</h1>
            <p>Inicia sesión para continuar.</p>
          </div>

          <form className="auth-page__form" onSubmit={handleLogin}>
            <Field label="Correo electrónico" required>
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="nombre@correo.com"
                autoComplete="email"
                required
              />
            </Field>
            <Field label="Contraseña" required>
              <input
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Contraseña"
                autoComplete="current-password"
                required
              />
            </Field>
            {error && (
              <p className="auth-page__error" role="alert">
                <Icon name="alert" size={18} /> {error}
              </p>
            )}
            <Button type="submit" size="lg" fullWidth>Iniciar sesión</Button>
          </form>

          <div className="auth-page__notice">
            <Badge tone="example" icon="alert">Datos de ejemplo</Badge>
            <p>Este prototipo usa usuarios ficticios. No ingreses datos reales de pacientes.</p>
          </div>

          <div className="auth-page__links">
            <p>
              ¿No tienes una cuenta?{' '}
              <Link to="/register">Regístrate aquí</Link>
            </p>
            <Link className="auth-page__back" to="/">
              <Icon name="arrowLeft" size={16} /> Volver al inicio
            </Link>
          </div>
        </Card>
      </div>
    </main>
  );
}

export default LoginPage;
