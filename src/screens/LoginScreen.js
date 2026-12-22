
import { useContext, useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet
} from 'react-native';

import { AuthContext } from '../context/AuthContext';

export default function LoginScreen({ navigation }) {
  const { login } = useContext(AuthContext);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [erreur, setErreur] = useState('');

  useEffect(() => {
    navigation.setOptions({ headerShown: false });
  }, []);

  const seConnecter = async () => {
    const message = await login(email, password);
    setErreur(message || '');
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.logo}>
        <Text style={styles.avion}>✈</Text>
      </View>

      <Text style={styles.titre}>TravelMate</Text>
      <Text style={styles.sousTitre}>
        Organisez tous vos voyages au même endroit
      </Text>

      <View style={styles.carte}>
        <Text style={styles.titreFormulaire}>Connexion</Text>

        <Text style={styles.label}>E-mail</Text>
        <TextInput
          style={styles.input}
          placeholder="exemple@mail.com"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
        />

        <Text style={styles.label}>Mot de passe</Text>
        <TextInput
          style={styles.input}
          placeholder="6 caractères minimum"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        <Text style={styles.erreur}>{erreur}</Text>

        <TouchableOpacity style={styles.bouton} onPress={seConnecter}>
          <Text style={styles.boutonTexte}>Se connecter</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.bas}>
        Pas encore de compte ?
        <Text
          style={styles.lien}
          onPress={() => navigation.navigate('Register')}
        >
          {' '}Créer un compte
        </Text>
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#F5F7FA',
    justifyContent: 'center',
    padding: 20
  },
  logo: {
    backgroundColor: '#2563EB',
    width: 80,
    height: 80,
    borderRadius: 20,
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center'
  },
  avion: {
    color: 'white',
    fontSize: 45
  },
  titre: {
    fontSize: 35,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#171717',
    marginTop: 25
  },
  sousTitre: {
    fontSize: 16,
    color: '#777777',
    textAlign: 'center',
    marginTop: 10,
    marginBottom: 35
  },
  carte: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: '#E5E5E5'
  },
  titreFormulaire: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#171717',
    marginBottom: 25
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
    marginTop: 10,
    color: '#222222'
  },
  input: {
    borderWidth: 1,
    borderColor: '#DDDDDD',
    borderRadius: 12,
    padding: 15,
    fontSize: 16
  },
  erreur: {
    color: '#B45353',
    marginTop: 15
  },
  bouton: {
    backgroundColor: '#2563EB',
    padding: 17,
    borderRadius: 12,
    marginTop: 15
  },
  boutonTexte: {
    color: 'white',
    textAlign: 'center',
    fontSize: 17,
    fontWeight: 'bold'
  },
  bas: {
    textAlign: 'center',
    color: '#777777',
    fontSize: 16,
    marginTop: 25
  },
  lien: {
    color: '#2563EB',
    fontWeight: 'bold'
  }
});
