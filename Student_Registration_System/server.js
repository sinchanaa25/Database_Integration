const express = require('express');
const path = require('path');
const db = require('./database');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static('public'));

app.post('/addStudent', (req, res) => {

    const { student_name, register_number } = req.body;

    const sql = `
        INSERT INTO students(student_name, register_number)
        VALUES (?, ?)
    `;

    db.run(sql, [student_name, register_number], function(err) {

        if (err) {
            return res.status(500).send("Error Adding Student");
        }

        res.send("Student Added Successfully");
    });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});