const sqlite3 = require("sqlite3").verbose();
const { open } = require("sqlite");

async function initDb() {
  const db = await open({
    filename: "ecommerce.db",
    driver: sqlite3.Database,
  });

  await db.exec(`
    CREATE TABLE IF NOT EXISTS products (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        trade TEXT,
        model TEXT,
        year INTEGER,
        price REAL,
        specifications TEXT,
        thumb TEXT,
        quantity INTEGER
        );
  `);

  await db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      password TEXT NOT NULL,
      user_type TEXT NOT NULL
    );
  `);

  return db;
}

module.exports = initDb;
