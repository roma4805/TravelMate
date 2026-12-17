// Dev 5 remplace tout le contenu de ce fichier par le vrai écran (sans changer le nom du fichier).

import { View, Text, StyleSheet } from 'react-native';
import colors from '../styles/colors';

export default function FavoritesScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mes favoris</Text>
      <Text style={styles.text}>Écran à faire par Dev 5</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: colors.background },
  title: { fontSize: 22, fontWeight: 'bold', color: colors.text },
  text: { color: colors.grey, marginBottom: 16 },
});
