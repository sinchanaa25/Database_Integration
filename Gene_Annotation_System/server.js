const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const db = require("./database");

const app = express();

app.use(cors());
app.use(bodyParser.json());
app.use(express.static("public"));

/* POST - Add Gene Annotation */
app.post("/annotations", (req, res) => {

    const {
        gene_id,
        gene_name,
        organism,
        chr_number,
        functional_annotation
    } = req.body;

    const sql = `
        INSERT INTO annotations
        VALUES (?, ?, ?, ?, ?)
    `;

    db.run(
        sql,
        [
            gene_id,
            gene_name,
            organism,
            chr_number,
            functional_annotation
        ],
        function(err) {

            if (err) {
                return res.json({
                    success: false,
                    message: err.message
                });
            }

            res.json({
                success: true,
                message: "Gene annotation added successfully"
            });
        }
    );
});

/* GET - Retrieve All Records */
app.get("/annotations", (req, res) => {

    db.all(
        "SELECT * FROM annotations",
        [],
        (err, rows) => {

            if (err) {
                return res.json({
                    success: false,
                    message: err.message
                });
            }

            res.json(rows);
        }
    );
});

/* PUT - Update Record Using Gene ID */
app.put("/annotations/:gene_id", (req, res) => {

    const gene_id = req.params.gene_id;

    const {
        gene_name,
        organism,
        chr_number,
        functional_annotation
    } = req.body;

    const sql = `
        UPDATE annotations
        SET gene_name=?,
            organism=?,
            chr_number=?,
            functional_annotation=?
        WHERE gene_id=?
    `;

    db.run(
        sql,
        [
            gene_name,
            organism,
            chr_number,
            functional_annotation,
            gene_id
        ],
        function(err) {

            if (err) {
                return res.json({
                    success: false,
                    message: err.message
                });
            }

            if (this.changes === 0) {
                return res.json({
                    success: false,
                    message: "Gene ID not found"
                });
            }

            res.json({
                success: true,
                message: "Record updated successfully"
            });
        }
    );
});

/* DELETE - Delete Using Gene ID */
app.delete("/annotations/:gene_id", (req, res) => {

    const gene_id = req.params.gene_id;

    db.run(
        "DELETE FROM annotations WHERE gene_id=?",
        [gene_id],
        function(err) {

            if (err) {
                return res.json({
                    success: false,
                    message: err.message
                });
            }

            if (this.changes === 0) {
                return res.json({
                    success: false,
                    message: "Gene ID not found"
                });
            }

            res.json({
                success: true,
                message: "Record deleted successfully"
            });
        }
    );
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});