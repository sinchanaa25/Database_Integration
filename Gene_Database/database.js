const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("genes.db", (err) => {
    if (err) {
        console.log(err.message);
    } else {
        console.log("Connected to SQLite");
    }
});

db.run(`
CREATE TABLE IF NOT EXISTS genes(
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    gene_name TEXT,
    sequence TEXT
)
`);

module.exports = db;