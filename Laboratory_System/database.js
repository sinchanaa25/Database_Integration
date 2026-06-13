const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("laboratory.db", (err) => {
    if (err) {
        console.log(err.message);
    } else {
        console.log("Database Connected");
    }
});

db.run(`
CREATE TABLE IF NOT EXISTS samples(
    sample_id INTEGER PRIMARY KEY AUTOINCREMENT,
    sample_name TEXT,
    sample_type TEXT,
    collection_date TEXT,
    instrument_used TEXT
)
`);

module.exports = db;