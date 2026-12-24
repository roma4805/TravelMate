
import { useContext, useState } from 'react';
import { ScrollView, StyleSheet, Text, Pressable } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';

import { AuthContext } from '../context/AuthContext';
import { addTrip, updateTrip } from '../database/tripsDb';
import MyInput from '../components/MyInput';
import MyButton from '../components/MyButton';
import colors from '../styles/colors';

const validDate = (value) =>
  /^\d{4}-\d{2}-\d{2}$/.test(value) &&
  !Number.isNaN(Date.parse(`${value}T00:00:00`)) &&
  new Date(`${value}T00:00:00`).toISOString().slice(0, 10) === value;

export default function TripFormScreen({ navigation, route }) {
  const { user } = useContext(AuthContext);

  const trip = route.params?.trip;
  const country = route.params?.country;

  const [titre, setTitre] = useState(trip?.titre || '');
  const [pays, setPays] = useState(trip?.pays || country?.nom || country?.name?.common || '');
  const [drapeau, setDrapeau] = useState(trip?.drapeau || country?.drapeau || country?.flag || '');

  const [dateDebut, setDateDebut] = useState(trip?.dateDebut || '');
  const [dateFin, setDateFin] = useState(trip?.dateFin || '');

  const [budget, setBudget] = useState(trip?.budget == null ? '' : String(trip.budget));
  const [error, setError] = useState('');

  const [showStart, setShowStart] = useState(false);
  const [showEnd, setShowEnd] = useState(false);

  const save = async () => {
    const amount = Number(budget);

    if (!titre.trim()) return setError('Le titre est obligatoire.');

    if (!validDate(dateDebut) || !validDate(dateFin))
      return setError('Veuillez sélectionner des dates valides.');

    if (dateFin <= dateDebut)
      return setError('La date de fin doit être après la date de début.');

    if (!budget.trim() || !Number.isFinite(amount) || amount <= 0)
      return setError('Le budget doit être positif.');

    try {
      const data = {
        userEmail: user.email,
        titre: titre.trim(),
        pays: pays.trim(),
        drapeau,
        dateDebut,
        dateFin,
        budget: amount
      };

      if (trip) {
        await updateTrip({ ...data, id: trip.id });
      } else {
        await addTrip(data);
      }

      navigation.goBack();

    } catch {
      setError('Impossible d’enregistrer ce voyage.');
    }
  };

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.title}>
        {trip ? 'Modifier le voyage' : 'Nouveau voyage'}
      </Text>

      <MyInput
        label="Titre du voyage"
        value={titre}
        onChangeText={setTitre}
        placeholder="Ex. Vacances à Agadir"
      />

      <MyInput
        label="Pays"
        value={pays}
        onChangeText={setPays}
        placeholder="Pays visité"
      />

      <MyInput
        label="Drapeau (emoji, facultatif)"
        value={drapeau}
        onChangeText={setDrapeau}
        placeholder="🇲🇦"
      />

      {/* Date de début */}
      <Text style={styles.label}>Date de début</Text>

      <Pressable
        style={styles.dateInput}
        onPress={() => setShowStart(true)}
      >
        <Text style={dateDebut ? styles.dateText : styles.placeholder}>
          {dateDebut || 'JJ/MM/AAAA'}
        </Text>
      
      </Pressable>

      {showStart && (
        <DateTimePicker
          value={dateDebut ? new Date(dateDebut + 'T00:00:00') : new Date()}
          mode="date"
          display="default"
          onChange={(event, date) => {
            setShowStart(false);
            if (date) setDateDebut(date.toISOString().slice(0, 10));
          }}
        />
      )}

      {/* Date de fin */}
      <Text style={styles.label}>Date de fin</Text>

      <Pressable
        style={styles.dateInput}
        onPress={() => setShowEnd(true)}
      >
        <Text style={dateFin ? styles.dateText : styles.placeholder}>
          {dateFin || 'JJ/MM/AAAA'}
        </Text>
       
      </Pressable>

      {showEnd && (
        <DateTimePicker
          value={dateFin ? new Date(dateFin + 'T00:00:00') : new Date()}
          mode="date"
          display="default"
          minimumDate={dateDebut ? new Date(dateDebut + 'T00:00:00') : undefined}
          onChange={(event, date) => {
            setShowEnd(false);
            if (date) setDateFin(date.toISOString().slice(0, 10));
          }}
        />
      )}

      <MyInput
        label="Budget"
        value={budget}
        onChangeText={setBudget}
        placeholder="3000"
      />

      {!!error && (
        <Text style={styles.error}>{error}</Text>
      )}

      <MyButton
        title="Enregistrer"
        onPress={save}
      />

    </ScrollView>
  );
}
const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: colors.background,
    flexGrow: 1
  },

  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 18
  },

  label: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '600',
    marginTop: 10,
    marginBottom: 8
  },

  dateInput: {
    height: 50,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 10,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12
  },

  dateText: {
    color: colors.text,
    fontSize: 15
  },

  placeholder: {
    color: '#999',
    fontSize: 15
  },

  error: {
    color: colors.danger,
    marginBottom: 8
  }
});
