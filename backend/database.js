
const Database = require("better-sqlite3");
const path = require("path");

const db = new Database(
    path.join(__dirname, "database.db")
);

// Enable foreign key support
db.pragma("foreign_keys = ON");

// Create users table
db.exec(`
    CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT NOT NULL UNIQUE,
        password TEXT NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
`);

console.log("AETHRON database connected successfully!");

module.exports = db;
