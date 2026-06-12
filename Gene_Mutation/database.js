const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("mutations.db", (err) => {
    if (err) {
        console.log(err.message);
    } else {
        console.log("Connected to SQLite Database");
    }
});

db.serialize(() => {
    db.run(`
        CREATE TABLE IF NOT EXISTS mutation (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            gene_name TEXT,
            mutation_type TEXT
        )
    `);
});

module.exports = db;