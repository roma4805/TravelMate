// Dev 2 remplace tout le contenu de ce fichier par le vrai écran (sans changer le nom du fichier).

import { useContext } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { AuthContext } from '../context/AuthContext';
import MyButton from '../components/MyButton';
import colors from '../styles/colors';

export default function ProfileScreen({ navigation }) {
  const { logout } = useContext(AuthContext);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Profil</Text>
      <Text style={styles.text}>Écran à faire par Dev 2</Text>
      <MyButton title="Déconnexion de test" color={colors.danger} onPress={() => logout()} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: colors.background },
  title: { fontSize: 22, fontWeight: 'bold', color: colors.text },
  text: { color: colors.grey, marginBottom: 16 },
});
