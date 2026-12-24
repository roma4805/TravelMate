
import * as SQLite from 'expo-sqlite';

let db = null;
let opening = null;

// Ouvrir la base une seule fois
export async function getDb() {
  if (db === null) {
    if (opening === null) {
      opening = SQLite.openDatabaseAsync('travelmate.db');
    }

    try {
      db = await opening;
    } catch (error) {
      opening = null;
      throw error;
    }
  }

  return db;
}

// Créer les quatre tables
export async function initDatabase() {
  const database = await getDb();

  await database.execAsync(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nom TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      password TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS trips (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      userEmail TEXT,
      titre TEXT,
      pays TEXT,
      drapeau TEXT,
      dateDebut TEXT,
      dateFin TEXT,
      budget REAL
    );

    CREATE TABLE IF NOT EXISTS activities (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      tripId INTEGER,
      titre TEXT,
      lieu TEXT,
      date TEXT,
      faite INTEGER DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS expenses (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      tripId INTEGER,
      libelle TEXT,
      montant REAL,
      categorie TEXT,
      date TEXT
    );
  `);
}
