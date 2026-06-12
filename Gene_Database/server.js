const express = require("express");
const cors = require("cors");
const db = require("./database");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public"));


// GET ROUTE

app.get("/genes", (req, res) => {

    db.all("SELECT * FROM genes", [], (err, rows) => {

        if (err) {
            return res.status(500).json({
                error: err.message
            });
        }

        res.json(rows);
    });

});


app.listen(3000, () => {
    console.log("Server running on port 3000");
});