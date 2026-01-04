const sqlite3 = require("sqlite3").verbose();

// Create / connect to SQLite database
const db = new sqlite3.Database("./database.sqlite", (err) => {
  if (err) {
    console.error("❌ Database connection failed:", err.message);
  } else {
    console.log("✅ SQLite database connected");
  }
});

module.exports = db;
