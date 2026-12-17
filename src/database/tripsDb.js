// Dev 3 le remplace par la vraie version qui lit la base SQLite,
// en gardant le même nom de fonction : getTrips(userEmail).

export async function getTrips(userEmail) {
  // Deux voyages d'exemple pour tester l'écran Accueil.
  return [
    { id: 1, userEmail, titre: 'Vacances à Agadir', pays: 'Maroc', dateDebut: '2027-02-10', dateFin: '2027-02-17', budget: 3000 },
    { id: 2, userEmail, titre: 'Week-end à Paris', pays: 'France', dateDebut: '2027-04-01', dateFin: '2027-04-04', budget: 5000 },
  ];
}
