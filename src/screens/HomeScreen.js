import { useContext, useEffect, useMemo, useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';

import { AuthContext } from '../context/AuthContext';
import { FavoritesContext } from '../context/FavoritesContext';
import { getTrips } from '../database/tripsDb';
import MyButton from '../components/MyButton';
import colors from '../styles/colors';

export default function HomeScreen({ navigation }) {
  // useContext : on récupère l'utilisateur connecté et ses favoris
  const { user } = useContext(AuthContext);
  const { favorites } = useContext(FavoritesContext);

  // useState : la liste des voyages
  const [trips, setTrips] = useState([]);

  // useEffect : charger les voyages à chaque fois qu'on revient sur l'écran Accueil
  useEffect(() => {
    const loadTrips = async () => {
      const data = await getTrips(user.email);
      setTrips(data);
    };

    loadTrips();
    const unsubscribe = navigation.addListener('focus', loadTrips);
    return unsubscribe; // on arrête d'écouter quand l'écran est fermé
  }, [navigation, user]);

  // useMemo : trouver le prochain voyage, seulement quand la liste change
  const nextTrip = useMemo(() => {
    const today = new Date().toISOString().slice(0, 10); // ex. "2026-12-15"
    const futureTrips = trips.filter((t) => t.dateFin >= today);
    futureTrips.sort((a, b) => (a.dateDebut > b.dateDebut ? 1 : -1));
    return futureTrips.length > 0 ? futureTrips[0] : null;
  }, [trips]);

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.hello}>Bonjour {user.nom} 👋</Text>
      <Text style={styles.subtitle}>Prêt pour votre prochain voyage ?</Text>

      {/* Les chiffres */}
      <View style={styles.row}>
        <View style={styles.box}>
          <Text style={styles.number}>{trips.length}</Text>
          <Text style={styles.label}>Voyages</Text>
        </View>
        <View style={styles.box}>
          <Text style={styles.number}>{favorites.length}</Text>
          <Text style={styles.label}>Favoris</Text>
        </View>
      </View>

      {/* Le prochain voyage */}
      <Text style={styles.title}>Prochain voyage</Text>
      {nextTrip == null ? (
        <Text style={styles.empty}>Aucun voyage prévu.</Text>
      ) : (
        <View style={styles.card}>
          <Text style={styles.tripTitle}>{nextTrip.titre}</Text>
          <Text style={styles.label}>{nextTrip.pays}</Text>
          <Text style={styles.label}>
            Du {nextTrip.dateDebut} au {nextTrip.dateFin}
          </Text>
        </View>
      )}

      {/* Les raccourcis */}
      <MyButton title="Nouveau voyage" onPress={() => navigation.navigate('Voyages', { screen: 'TripForm' })} />
      <MyButton title="Explorer des destinations" onPress={() => navigation.navigate('Explorer')} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: colors.background,
  },
  hello: {
    fontSize: 26,
    fontWeight: 'bold',
    color: colors.text,
  },
  subtitle: {
    fontSize: 15,
    color: colors.grey,
    marginBottom: 20,
  },
  row: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  box: {
    flex: 1,
    alignItems: 'center',
    padding: 16,
    marginHorizontal: 4,
    borderRadius: 12,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
  },
  number: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.primary,
  },
  label: {
    fontSize: 14,
    color: colors.grey,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 8,
  },
  empty: {
    color: colors.grey,
    marginBottom: 16,
  },
  card: {
    padding: 16,
    borderRadius: 12,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: 16,
  },
  tripTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: colors.text,
  },
});
