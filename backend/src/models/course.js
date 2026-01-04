const db = require("../config/db");

// Create Courses table
db.run(`
  CREATE TABLE IF NOT EXISTS courses (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    courseName TEXT NOT NULL,
    description TEXT,
    instructor TEXT NOT NULL
  )
`, (err) => {
  if (err) {
    console.error("❌ Error creating courses table", err.message);
  } else {
    console.log("✅ Courses table ready");
  }
});
