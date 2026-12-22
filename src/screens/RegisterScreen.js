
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

export default function RegisterScreen({ navigation }) {
  const { register } = useContext(AuthContext);

  const [nom, setNom] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmation, setConfirmation] = useState('');
  const [erreur, setErreur] = useState('');

  useEffect(() => {
    navigation.setOptions({ headerShown: false });
  }, []);

  const creerCompte = async () => {
    if (nom === '' || email === '' || password === '' || confirmation === '') {
      setErreur('Remplissez tous les champs');
      return;
    }

    if (!email.includes('@')) {
      setErreur('E-mail invalide');
      return;
    }

    if (password.length < 6) {
      setErreur('6 caractères minimum');
      return;
    }

    if (password !== confirmation) {
      setErreur('Les mots de passe sont différents');
      return;
    }

    const message = await register(nom, email, password);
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
        <Text style={styles.titreFormulaire}>Inscription</Text>

        <Text style={styles.label}>Nom complet</Text>
        <TextInput
          style={styles.input}
          placeholder="Votre nom"
          value={nom}
          onChangeText={setNom}
        />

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

        <Text style={styles.label}>Confirmer le mot de passe</Text>
        <TextInput
          style={styles.input}
          placeholder="Répéter le mot de passe"
          value={confirmation}
          onChangeText={setConfirmation}
          secureTextEntry
        />

        <Text style={styles.erreur}>{erreur}</Text>

        <TouchableOpacity style={styles.bouton} onPress={creerCompte}>
          <Text style={styles.boutonTexte}>Créer mon compte</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.bas}>
        Déjà un compte ?
        <Text
          style={styles.lien}
          onPress={() => navigation.navigate('Login')}
        >
          {' '}Se connecter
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
    color: '#171717',
    marginTop: 15
  },
  sousTitre: {
    fontSize: 15,
    color: '#777777',
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 25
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
    marginBottom: 15,
    color: '#171717'
  },
  label: {
    fontSize: 15,
    fontWeight: 'bold',
    marginTop: 10,
    marginBottom: 7,
    color: '#222222'
  },
  input: {
    borderWidth: 1,
    borderColor: '#DDDDDD',
    borderRadius: 12,
    padding: 13,
    fontSize: 16
  },
  erreur: {
    color: '#B45353',
    marginTop: 12
  },
  bouton: {
    backgroundColor: '#2563EB',
    padding: 16,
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
    marginTop: 20
  },
  lien: {
    color: '#2563EB',
    fontWeight: 'bold'
  }
});
