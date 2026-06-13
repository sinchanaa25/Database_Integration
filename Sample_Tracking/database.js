const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("samples.db", (err) => {
    if (err) {
        console.log(err.message);
    } else {
        console.log("Connected to SQLite Database");
    }
});

db.run(`
CREATE TABLE IF NOT EXISTS samples (
    sample_id TEXT PRIMARY KEY,
    organism TEXT,
    collection_date TEXT
)
`);

module.exports = db;