
import { useContext, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet
} from 'react-native';

import { AuthContext } from '../context/AuthContext';

export default function ProfileScreen({ navigation }) {
  const { user, logout } = useContext(AuthContext);

  useEffect(() => {
    navigation.setOptions({ headerShown: false });
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.logo}>
        <Text style={styles.avion}>✈</Text>
      </View>

      <Text style={styles.titre}>TravelMate</Text>
      <Text style={styles.sousTitre}>Mon espace personnel</Text>

      <View style={styles.carte}>
        <View style={styles.avatar}>
          <Text style={styles.icone}>👤</Text>
        </View>

        <Text style={styles.titreProfil}>Mon Profil</Text>

        <Text style={styles.label}>Nom :</Text>
        <Text style={styles.info}>{user.nom}</Text>

        <Text style={styles.label}>E-mail :</Text>
        <Text style={styles.info}>{user.email}</Text>

        <TouchableOpacity style={styles.bouton} onPress={logout}>
          <Text style={styles.boutonTexte}>Se déconnecter</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
    justifyContent: 'center',
    padding: 20
  },
  logo: {
    backgroundColor: '#2563EB',
    width: 65,
    height: 65,
    borderRadius: 18,
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center'
  },
  avion: {
    color: 'white',
    fontSize: 38
  },
  titre: {
    fontSize: 30,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 15,
    color: '#171717'
  },
  sousTitre: {
    textAlign: 'center',
    color: '#777777',
    marginTop: 8,
    marginBottom: 30
  },
  carte: {
    backgroundColor: 'white',
    padding: 25,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: '#E5E5E5'
  },
  avatar: {
    backgroundColor: '#2563EB',
    width: 80,
    height: 80,
    borderRadius: 40,
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center'
  },
  icone: {
    fontSize: 35
  },
  titreProfil: {
    fontSize: 25,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 20
  },
  label: {
    color: '#777777',
    marginTop: 12
  },
  info: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#222222'
  },
  bouton: {
    backgroundColor: '#E85D68',
    padding: 16,
    borderRadius: 12,
    marginTop: 30
  },
  boutonTexte: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
    fontSize: 16
  }
});
