import { createContext, useContext } from 'react';

// Contexto y hook para consumirlo, separados del proveedor.
export const AuthContext = createContext();

export function useAuth() {
  return useContext(AuthContext);
}
