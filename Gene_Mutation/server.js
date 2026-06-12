const express = require("express");
const cors = require("cors");
const db = require("./database");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

app.post("/add-mutation", (req, res) => {

    const { gene_name, mutation_type } = req.body;

    db.run(
        "INSERT INTO mutation (gene_name, mutation_type) VALUES (?, ?)",
        [gene_name, mutation_type],
        function(err) {

            if (err) {
                return res.status(500).send(err.message);
            }

            res.send("Mutation Added Successfully");
        }
    );
});

app.get("/mutations", (req, res) => {

    db.all("SELECT * FROM mutation", [], (err, rows) => {

        if (err) {
            return res.status(500).json({ error: err.message });
        }

        res.json(rows);
    });
});

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});