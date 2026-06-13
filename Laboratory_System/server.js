const express = require("express");
const cors = require("cors");

const app = express();
const db = require("./database");

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

/* CREATE SAMPLE */
app.post("/samples", (req, res) => {

    const {
        sample_name,
        sample_type,
        collection_date,
        instrument_used
    } = req.body;

    db.run(
        `INSERT INTO samples
        (sample_name, sample_type, collection_date, instrument_used)
        VALUES(?,?,?,?)`,
        [
            sample_name,
            sample_type,
            collection_date,
            instrument_used
        ],
        function (err) {

            if (err) {
                return res.status(500).json(err.message);
            }

            res.json({
                message: "Sample Added Successfully"
            });
        }
    );
});

/* READ ALL SAMPLES */
app.get("/samples", (req, res) => {

    db.all(
        "SELECT * FROM samples",
        [],
        (err, rows) => {

            if (err) {
                return res.status(500).json(err.message);
            }

            res.json(rows);
        }
    );
});

/* READ SPECIFIC SAMPLE */
app.get("/samples/:id", (req, res) => {

    const id = req.params.id;

    db.get(
        "SELECT * FROM samples WHERE sample_id=?",
        [id],
        (err, row) => {

            if (err) {
                return res.status(500).json(err.message);
            }

            if (!row) {
                return res.json({
                    message: "Sample Not Found"
                });
            }

            res.json(row);
        }
    );
});

/* UPDATE SAMPLE */
app.put("/samples/:id", (req, res) => {

    const id = req.params.id;

    const {
        sample_name,
        sample_type,
        collection_date,
        instrument_used
    } = req.body;

    db.run(
        `UPDATE samples
         SET sample_name=?,
             sample_type=?,
             collection_date=?,
             instrument_used=?
         WHERE sample_id=?`,
        [
            sample_name,
            sample_type,
            collection_date,
            instrument_used,
            id
        ],
        function (err) {

            if (err) {
                return res.status(500).json(err.message);
            }

            res.json({
                message: "Sample Updated Successfully"
            });
        }
    );
});

/* DELETE SAMPLE */
app.delete("/samples/:id", (req, res) => {

    const id = req.params.id;

    db.run(
        "DELETE FROM samples WHERE sample_id=?",
        [id],
        function (err) {

            if (err) {
                return res.status(500).json(err.message);
            }

            res.json({
                message: "Sample Deleted Successfully"
            });
        }
    );
});

app.listen(3000, () => {
    console.log("Server Running at Port 3000");
});