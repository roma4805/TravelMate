
import { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [chargement, setChargement] = useState(true);

  // Vérifier si un utilisateur était déjà connecté
  useEffect(() => {
    async function chargerSession() {
      const session = await AsyncStorage.getItem('session');

      if (session !== null) {
        setUser(JSON.parse(session));
      }

      setChargement(false);
    }

    chargerSession();
  }, []);

  // Créer un compte
  const register = async (nom, email, password) => {
    const data = await AsyncStorage.getItem('users');
    const users = data ? JSON.parse(data) : [];

    const existe = users.find((u) => u.email === email.toLowerCase());

    if (existe) {
      return 'Cet email existe déjà';
    }

    const nouveauCompte = {
      nom: nom,
      email: email.toLowerCase(),
      password: password
    };

    users.push(nouveauCompte);

    await AsyncStorage.setItem('users', JSON.stringify(users));

    const session = {
      nom: nom,
      email: email.toLowerCase()
    };

    await AsyncStorage.setItem('session', JSON.stringify(session));
    setUser(session);

    return null;
  };

  // Se connecter
  const login = async (email, password) => {
    const data = await AsyncStorage.getItem('users');
    const users = data ? JSON.parse(data) : [];

    const compte = users.find(
      (u) => u.email === email.toLowerCase() && u.password === password
    );

    if (!compte) {
      return 'Email ou mot de passe incorrect';
    }

    const session = {
      nom: compte.nom,
      email: compte.email
    };

    await AsyncStorage.setItem('session', JSON.stringify(session));
    setUser(session);

    return null;
  };

  // Se déconnecter
  const logout = async () => {
    await AsyncStorage.removeItem('session');
    setUser(null);
  };

  if (chargement) {
    return null;
  }

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
