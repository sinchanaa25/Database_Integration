const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("gene.db", (err) => {
    if (err) {
        console.log(err.message);
    } else {
        console.log("Connected to SQLite Database");
    }
});

db.serialize(() => {
    db.run(`
        CREATE TABLE IF NOT EXISTS annotations (
            gene_id TEXT PRIMARY KEY,
            gene_name TEXT,
            organism TEXT,
            chr_number TEXT,
            functional_annotation TEXT
        )
    `);
});

module.exports = db;