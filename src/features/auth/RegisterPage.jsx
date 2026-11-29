import { useState } from 'react';
import { Link } from 'react-router-dom';
import Badge from '../../shared/components/Badge';
import Button from '../../shared/components/Button';
import Card from '../../shared/components/Card';
import Field from '../../shared/components/Field';
import Icon from '../../shared/components/Icon';
import logo from '../../shared/assets/logo.jpeg';
import { useAuth } from './useAuth';

function RegisterPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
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
            <span className="auth-page__eyebrow">Crear cuenta</span>
            <h1>Crear una Cuenta</h1>
            <p>Regístrate para empezar a usar Equilibria.</p>
          </div>

          <form className="auth-page__form" onSubmit={handleRegister}>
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
                autoComplete="new-password"
                required
              />
            </Field>

            <fieldset className="auth-page__roles">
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
              <p className="auth-page__error" role="alert">
                <Icon name="alert" size={18} /> {error}
              </p>
            )}
            <Button type="submit" size="lg" fullWidth>Registrarse</Button>
          </form>

          <div className="auth-page__notice">
            <Badge tone="example" icon="alert">Datos de ejemplo</Badge>
            <p>Este prototipo usa usuarios ficticios. No ingreses datos reales de pacientes.</p>
          </div>

          <div className="auth-page__links">
            <p>
              ¿Ya tienes una cuenta?{' '}
              <Link to="/login">Inicia sesión</Link>
            </p>
          </div>
        </Card>
      </div>
    </main>
  );
}

export default RegisterPage;
