const sqlite3 = require("sqlite3").verbose();
const fs = require("fs");
const path = require("path");

// Ensure database folder exists
const dbDir = path.resolve(__dirname, "../../database");
if (!fs.existsSync(dbDir)) {
  fs.mkdirSync(dbDir, { recursive: true });
}

// Database file path
const dbPath = path.join(dbDir, "schema.db");

// Connect or create
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) console.error("Error connecting to database:", err.message);
  else console.log("✅ Connected to SQLite database.");
});

module.exports = db;
