// Dev 3 remplace tout le contenu de ce fichier par le vrai écran (sans changer le nom du fichier).

import { View, Text, StyleSheet } from 'react-native';
import MyButton from '../components/MyButton';
import colors from '../styles/colors';

export default function TripDetailScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Détail du voyage</Text>
      <Text style={styles.text}>Écran à faire par Dev 3</Text>
      <MyButton title="Ajouter une activité" onPress={() => navigation.navigate('ActivityForm', { tripId: 1 })} />
      <MyButton title="Ajouter une dépense" onPress={() => navigation.navigate('ExpenseForm', { tripId: 1 })} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: colors.background },
  title: { fontSize: 22, fontWeight: 'bold', color: colors.text },
  text: { color: colors.grey, marginBottom: 16 },
});
