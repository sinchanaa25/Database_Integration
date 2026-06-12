const sqlite3 = require('sqlite3').verbose();

const db = new sqlite3.Database('students.db', (err) => {
    if (err) {
        console.log(err.message);
    } else {
        console.log("Connected to SQLite Database");
    }
});

db.serialize(() => {
    db.run(`
        CREATE TABLE IF NOT EXISTS students(
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            student_name TEXT,
            register_number TEXT
        )
    `);
});

module.exports = db;