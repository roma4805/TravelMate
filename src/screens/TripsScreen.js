// Dev 3 remplace tout le contenu de ce fichier par le vrai écran (sans changer le nom du fichier).

import { View, Text, StyleSheet } from 'react-native';
import MyButton from '../components/MyButton';
import colors from '../styles/colors';

export default function TripsScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mes voyages</Text>
      <Text style={styles.text}>Écran à faire par Dev 3</Text>
      <MyButton title="Ouvrir un voyage" onPress={() => navigation.navigate('TripDetail', { tripId: 1 })} />
      <MyButton title="Nouveau voyage" onPress={() => navigation.navigate('TripForm')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: colors.background },
  title: { fontSize: 22, fontWeight: 'bold', color: colors.text },
  text: { color: colors.grey, marginBottom: 16 },
});
