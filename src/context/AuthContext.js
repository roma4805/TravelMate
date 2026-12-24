
import { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { getDb, initDatabase } from '../database/db';

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [chargement, setChargement] = useState(true);

  // Vérifier si un utilisateur était déjà connecté
  useEffect(() => {
    async function chargerSession() {
      try {
        await initDatabase();

        const session = await AsyncStorage.getItem('session');

        if (session !== null) {
          setUser(JSON.parse(session));
        }
      } catch (error) {
        console.log('Erreur de chargement :', error);
      } finally {
        setChargement(false);
      }
    }

    chargerSession();
  }, []);

  // Créer un compte
  const register = async (nom, email, password) => {
    try {
      await initDatabase();

      const db = await getDb();

      const emailNormalise = email.trim().toLowerCase();

      // Vérifier si l'email existe déjà
      const existe = await db.getFirstAsync(
        'SELECT * FROM users WHERE email = ?',
        [emailNormalise]
      );

      if (existe) {
        return 'Cet email existe déjà';
      }

      // Enregistrer le nouvel utilisateur
      await db.runAsync(
        `INSERT INTO users (nom, email, password)
         VALUES (?, ?, ?)`,
        [nom.trim(), emailNormalise, password]
      );

      // Créer la session
      const session = {
        nom: nom.trim(),
        email: emailNormalise
      };

      await AsyncStorage.setItem(
        'session',
        JSON.stringify(session)
      );

      setUser(session);

      return null;

    } catch (error) {
      console.log('Erreur inscription :', error);
      return 'Une erreur est survenue lors de l inscription';
    }
  };

  // Se connecter
  const login = async (email, password) => {
    try {
      await initDatabase();

      const db = await getDb();

      const emailNormalise = email.trim().toLowerCase();

      // Rechercher l'utilisateur dans SQLite
      const compte = await db.getFirstAsync(
        `SELECT * FROM users
         WHERE email = ? AND password = ?`,
        [emailNormalise, password]
      );

      if (!compte) {
        return 'Email ou mot de passe incorrect';
      }

      // Créer la session
      const session = {
        nom: compte.nom,
        email: compte.email
      };

      await AsyncStorage.setItem(
        'session',
        JSON.stringify(session)
      );

      setUser(session);

      return null;

    } catch (error) {
      console.log('Erreur connexion :', error);
      return 'Une erreur est survenue lors de la connexion';
    }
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
    <AuthContext.Provider
      value={{ user, login, register, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}
