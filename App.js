import { useEffect, useState } from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { FavoritesProvider } from './src/context/FavoritesContext';
import AppNavigator from './src/navigation/AppNavigator';
import { AuthProvider } from './src/context/AuthContext';
import { initDatabase } from './src/database/db';

function DatabaseInitializer({ children }) {
  const [state, setState] = useState({ ready: false, error: null });
  useEffect(() => {
    initDatabase().then(() => setState({ ready: true, error: null }))
      .catch((error) => setState({ ready: false, error }));
  }, []);
  if (state.error) return <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 }}><Text>Erreur SQLite : {String(state.error.message || state.error)}</Text></View>;
  if (!state.ready) return <View style={{ flex: 1, justifyContent: 'center' }}><ActivityIndicator /></View>;
  return children;
}

// Les "Provider" partagent leurs données (useContext) avec tous les écrans qui sont à l'intérieur.
export default function App() {
  return (
    <AuthProvider>
      <FavoritesProvider>
        <DatabaseInitializer>
          <NavigationContainer><AppNavigator /></NavigationContainer>
        </DatabaseInitializer>
      </FavoritesProvider>
    </AuthProvider>
  );
}
