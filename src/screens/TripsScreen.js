import { useCallback, useContext, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { AuthContext } from '../context/AuthContext';
import { getTrips } from '../database/tripsDb';
import MyButton from '../components/MyButton';
import colors from '../styles/colors';

export default function TripsScreen({ navigation }) {
  const { user } = useContext(AuthContext);
  const [trips, setTrips] = useState([]);
  const [error, setError] = useState('');
  const loadTrips = useCallback(async () => {
    try { setTrips(await getTrips(user.email)); setError(''); }
    catch { setError('Impossible de charger les voyages.'); }
  }, [user.email]);
  useFocusEffect(useCallback(() => { loadTrips(); }, [loadTrips]));

  return <View style={styles.container}>
    <Text style={styles.title}>Mes voyages</Text>
    {error ? <Text style={styles.error}>{error}</Text> : null}
    <FlatList data={trips} keyExtractor={(item) => String(item.id)} contentContainerStyle={trips.length ? styles.list : styles.emptyList}
      ListEmptyComponent={<Text style={styles.empty}>Aucun voyage</Text>}
      renderItem={({ item }) => <Pressable accessibilityRole="button" style={styles.card} onPress={() => navigation.navigate('TripDetail', { tripId: item.id })}>
        <Text style={styles.tripTitle}>{item.drapeau ? `${item.drapeau} ` : ''}{item.titre}</Text>
        <Text style={styles.meta}>{item.pays} · {item.dateDebut} — {item.dateFin}</Text>
        <Text style={styles.meta}>Budget : {Number(item.budget || 0).toLocaleString()} </Text>
      </Pressable>} />
    <MyButton title="+ Nouveau voyage" onPress={() => navigation.navigate('TripForm')} />
  </View>;
}

const styles = StyleSheet.create({ container: { flex: 1, padding: 16, backgroundColor: colors.background }, title: { fontSize: 24, fontWeight: 'bold', color: colors.text, marginBottom: 12 }, list: { paddingBottom: 12 }, emptyList: { flexGrow: 1, justifyContent: 'center' }, empty: { textAlign: 'center', color: colors.grey, fontSize: 16 }, card: { backgroundColor: colors.white, borderRadius: 12, padding: 16, marginBottom: 12, borderWidth: 1, borderColor: colors.border }, tripTitle: { color: colors.text, fontSize: 18, fontWeight: 'bold' }, meta: { color: colors.grey, marginTop: 5 }, error: { color: colors.danger, marginBottom: 8 } });
