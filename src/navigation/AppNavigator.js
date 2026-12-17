import { useContext } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import { AuthContext } from '../context/AuthContext';
import colors from '../styles/colors';

// Écrans de Dev 2
import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';
import ProfileScreen from '../screens/ProfileScreen';
// Écran de Dev 1
import HomeScreen from '../screens/HomeScreen';
// Écrans de Dev 3
import TripsScreen from '../screens/TripsScreen';
import TripFormScreen from '../screens/TripFormScreen';
import TripDetailScreen from '../screens/TripDetailScreen';
// Écrans de Dev 4
import ActivityFormScreen from '../screens/ActivityFormScreen';
import ExpenseFormScreen from '../screens/ExpenseFormScreen';
// Écrans de Dev 5
import ExploreScreen from '../screens/ExploreScreen';
import CountryDetailScreen from '../screens/CountryDetailScreen';
import FavoritesScreen from '../screens/FavoritesScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// 1) Écrans quand on n'est PAS connecté
function AuthStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Login" component={LoginScreen} options={{ title: 'Connexion' }} />
      <Stack.Screen name="Register" component={RegisterScreen} options={{ title: 'Inscription' }} />
    </Stack.Navigator>
  );
}

// 2) Onglet « Voyages » : liste -> détail -> formulaires
function TripsStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Trips" component={TripsScreen} options={{ title: 'Mes voyages' }} />
      <Stack.Screen name="TripDetail" component={TripDetailScreen} options={{ title: 'Détail du voyage' }} />
      <Stack.Screen name="TripForm" component={TripFormScreen} options={{ title: 'Voyage' }} />
      <Stack.Screen name="ActivityForm" component={ActivityFormScreen} options={{ title: 'Activité' }} />
      <Stack.Screen name="ExpenseForm" component={ExpenseFormScreen} options={{ title: 'Dépense' }} />
    </Stack.Navigator>
  );
}

// 3) Onglet « Explorer » : recherche -> détail d'un pays
function ExploreStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Explore" component={ExploreScreen} options={{ title: 'Explorer' }} />
      <Stack.Screen name="CountryDetail" component={CountryDetailScreen} options={{ title: 'Destination' }} />
    </Stack.Navigator>
  );
}

// 4) Onglet « Favoris » : liste des favoris -> détail d'un pays
function FavoritesStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Favorites" component={FavoritesScreen} options={{ title: 'Mes favoris' }} />
      <Stack.Screen name="CountryDetail" component={CountryDetailScreen} options={{ title: 'Destination' }} />
    </Stack.Navigator>
  );
}

// Icône de chaque onglet
const icons = {
  Home: 'home',
  Voyages: 'airplane',
  Explorer: 'search',
  Favoris: 'heart',
  Profile: 'person',
};

// 5) Les 5 onglets du bas, quand on EST connecté
function Tabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarActiveTintColor: colors.primary,
        tabBarIcon: ({ color, size }) => <Ionicons name={icons[route.name]} size={size} color={color} />,
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} options={{ title: 'Accueil' }} />
      <Tab.Screen name="Voyages" component={TripsStack} options={{ headerShown: false }} />
      <Tab.Screen name="Explorer" component={ExploreStack} options={{ headerShown: false }} />
      <Tab.Screen name="Favoris" component={FavoritesStack} options={{ headerShown: false }} />
      <Tab.Screen name="Profile" component={ProfileScreen} options={{ title: 'Profil' }} />
    </Tab.Navigator>
  );
}

// Navigation conditionnelle : on choisit les écrans selon la connexion
export default function AppNavigator() {
  const { user } = useContext(AuthContext);

  if (user == null) {
    return <AuthStack />; // pas connecté : Connexion / Inscription
  }
  return <Tabs />; // connecté : les 5 onglets
}
