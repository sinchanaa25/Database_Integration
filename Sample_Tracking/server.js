const express = require("express");
const path = require("path");
const db = require("./database");

const app = express();

app.use(express.json());
app.use(express.static("public"));


// Insert Sample
app.post("/add-sample", (req, res) => {

    const { sample_id, organism, collection_date } = req.body;

    db.run(
        `INSERT INTO samples(sample_id, organism, collection_date)
         VALUES(?,?,?)`,
        [sample_id, organism, collection_date],
        function(err) {

            if(err){
                return res.status(500).json({error: err.message});
            }

            res.json({
                message: "Sample Added Successfully"
            });
        }
    );
});


// View All Samples
app.get("/samples", (req, res) => {

    db.all("SELECT * FROM samples", [], (err, rows) => {

        if(err){
            return res.status(500).json({error: err.message});
        }

        res.json(rows);
    });
});


app.listen(3000, () => {
    console.log("Server running on port 3000");
});