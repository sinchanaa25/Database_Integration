const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");

const db = require("./database");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(bodyParser.json());
app.use(express.static("public"));

app.post("/addProtein", (req, res) => {

    const { proteinName, proteinFunction } = req.body;

    db.run(
        "INSERT INTO proteins (protein_name, protein_function) VALUES (?, ?)",
        [proteinName, proteinFunction],
        function(err) {
            if (err) {
                return res.status(500).send(err.message);
            }

            res.send("Protein Added Successfully");
        }
    );
});

app.get("/proteins", (req, res) => {

    db.all(
        "SELECT * FROM proteins",
        [],
        (err, rows) => {

            if (err) {
                return res.status(500).send(err.message);
            }

            res.json(rows);
        }
    );
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});