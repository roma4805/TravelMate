// Dev 2 le remplace par la vraie version (avec AsyncStorage),
// en gardant les mêmes noms : user, login, register, logout.

import { createContext, useState } from 'react';

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  // Utilisateur de test : déjà connecté au démarrage.
  const [user, setUser] = useState({ nom: 'Test', email: 'test@test.com' });

  const login = async () => {
    setUser({ nom: 'Test', email: 'test@test.com' });
    return null;
  };

  const register = async (nom, email) => {
    setUser({ nom: nom, email: email });
    return null;
  };

  const logout = async () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
