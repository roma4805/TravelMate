import { useCallback, useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import MyButton from '../components/MyButton';
import colors from '../styles/colors';
import { deleteTrip, getTripById } from '../database/tripsDb';

export default function TripDetailScreen({ navigation, route }) {
  const { tripId } = route.params;
  const [trip, setTrip] = useState(null);
  const [confirm, setConfirm] = useState(false);
  const [error, setError] = useState('');
  const load = useCallback(async () => {
    try { setTrip(await getTripById(tripId)); setError(''); }
    catch { setError('Impossible de charger ce voyage.'); }
  }, [tripId]);
  useFocusEffect(useCallback(() => { load(); }, [load]));
  const remove = async () => {
    try { await deleteTrip(tripId); setConfirm(false); navigation.goBack(); }
    catch { setConfirm(false); setError('Impossible de supprimer ce voyage.'); }
  };
  if (!trip) return <View style={styles.container}><Text style={styles.error}>{error || 'Chargement…'}</Text></View>;
  return <View style={styles.container}>
    <Text style={styles.title}>{trip.titre}</Text>
    <Text style={styles.country}>{trip.drapeau ? `${trip.drapeau} ` : ''}{trip.pays}</Text>
    <Text style={styles.info}>Du {trip.dateDebut} au {trip.dateFin}</Text>
    <Text style={styles.info}>Budget : {Number(trip.budget || 0).toLocaleString()}</Text>
    {!!error && <Text style={styles.error}>{error}</Text>}
    <MyButton title="Modifier" onPress={() => navigation.navigate('TripForm', { trip })} />
    <MyButton title="Supprimer" color={colors.danger} onPress={() => setConfirm(true)} />
    <View style={styles.section}><Text style={styles.sectionTitle}>Activités et dépenses</Text><Text style={styles.info}>Ces espaces seront complétés avec vos activités et dépenses.</Text>
      <MyButton title="Ajouter une activité" onPress={() => navigation.navigate('ActivityForm', { tripId })} />
      <MyButton title="Ajouter une dépense" onPress={() => navigation.navigate('ExpenseForm', { tripId })} />
    </View>
    <Modal transparent visible={confirm} animationType="fade" onRequestClose={() => setConfirm(false)}>
      <View style={styles.overlay}><View style={styles.dialog}><Text style={styles.dialogTitle}>Supprimer ce voyage ?</Text><Text style={styles.info}>Ses activités et dépenses seront également supprimées.</Text>
        <MyButton title="Confirmer la suppression" color={colors.danger} onPress={remove} />
        <Pressable accessibilityRole="button" onPress={() => setConfirm(false)} style={styles.cancel}><Text style={styles.cancelText}>Annuler</Text></Pressable>
      </View></View>
    </Modal>
  </View>;
}
const styles = StyleSheet.create({ container: { flex: 1, padding: 16, backgroundColor: colors.background }, title: { color: colors.text, fontSize: 26, fontWeight: 'bold' }, country: { color: colors.text, fontSize: 19, marginTop: 8 }, info: { color: colors.grey, marginTop: 8 }, section: { backgroundColor: colors.white, padding: 16, borderRadius: 12, marginTop: 24 }, sectionTitle: { color: colors.text, fontSize: 18, fontWeight: 'bold' }, error: { color: colors.danger, marginTop: 12 }, overlay: { flex: 1, backgroundColor: '#0008', justifyContent: 'center', padding: 24 }, dialog: { backgroundColor: colors.white, borderRadius: 12, padding: 20 }, dialogTitle: { color: colors.text, fontSize: 20, fontWeight: 'bold' }, cancel: { alignItems: 'center', padding: 12 }, cancelText: { color: colors.primary, fontWeight: 'bold' } });
