import { getDb } from './db';

export async function getTrips(userEmail) {
  const db = await getDb();
  return db.getAllAsync('SELECT * FROM trips WHERE userEmail = ? ORDER BY dateDebut', [userEmail]);
}

export async function getTripById(id) {
  const db = await getDb();
  return db.getFirstAsync('SELECT * FROM trips WHERE id = ?', [Number(id)]);
}

export async function addTrip(trip) {
  const db = await getDb();
  const result = await db.runAsync(
    `INSERT INTO trips (userEmail, titre, pays, drapeau, dateDebut, dateFin, budget)
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [trip.userEmail, trip.titre, trip.pays, trip.drapeau, trip.dateDebut, trip.dateFin, trip.budget],
  );
  return result.lastInsertRowId;
}

export async function updateTrip(trip) {
  const db = await getDb();
  await db.runAsync(
    `UPDATE trips SET titre = ?, pays = ?, drapeau = ?, dateDebut = ?, dateFin = ?, budget = ?
     WHERE id = ? AND userEmail = ?`,
    [trip.titre, trip.pays, trip.drapeau, trip.dateDebut, trip.dateFin, trip.budget, trip.id, trip.userEmail],
  );
}

export async function deleteTrip(id) {
  const db = await getDb();
  await db.withTransactionAsync(async () => {
    await db.runAsync('DELETE FROM activities WHERE tripId = ?', [Number(id)]);
    await db.runAsync('DELETE FROM expenses WHERE tripId = ?', [Number(id)]);
    await db.runAsync('DELETE FROM trips WHERE id = ?', [Number(id)]);
  });
}
