import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from './useAuth';

// Datos de usuario falsos para la simulación
const MOCK_USERS_INITIAL = {
  'paciente@equilibria.com': { password: '123', role: 'patient' },
  'luisa@equilibria.com': { password: '123', role: 'psychologist' },
};

// 2. Crear el Proveedor del Contexto
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [users, setUsers] = useState(MOCK_USERS_INITIAL);
  const navigate = useNavigate();

  const login = (email, password) => {
    const mockUser = users[email];

    if (mockUser && mockUser.password === password) {
      const userData = { email, role: mockUser.role };
      setUser(userData);
      // Redirigir al dashboard correspondiente
      navigate(mockUser.role === 'patient' ? '/dashboard-paciente' : '/dashboard-psicologa');
      return true;
    }
    // Si las credenciales son incorrectas
    return false;
  };

  const register = (email, password, role) => {
    if (users[email]) {
      return { success: false, message: 'El correo electrónico ya está en uso.' };
    }

    const newUser = { password, role };
    setUsers(prevUsers => ({
      ...prevUsers,
      [email]: newUser,
    }));

    // Iniciar sesión automáticamente después del registro
    login(email, password);
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    navigate('/login'); // Redirigir a la página de login al cerrar sesión
  };

  const value = { user, login, logout, register };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
