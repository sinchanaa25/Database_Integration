const express = require('express');
const cors = require('cors');
const db = require('./database');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static('public'));


// CREATE POST
app.post('/posts', (req, res) => {

    const { title, content } = req.body;

    db.run(
        'INSERT INTO posts(title, content) VALUES (?,?)',
        [title, content],
        function(err){
            if(err){
                return res.status(500).json(err.message);
            }

            res.json({
                message: "Post Created Successfully",
                id: this.lastID
            });
        }
    );
});


// READ ALL POSTS
app.get('/posts', (req, res) => {

    db.all('SELECT * FROM posts', [], (err, rows) => {

        if(err){
            return res.status(500).json(err.message);
        }

        res.json(rows);
    });

});


// UPDATE POST
app.put('/posts/:id', (req, res) => {

    const { title, content } = req.body;
    const id = req.params.id;

    db.run(
        'UPDATE posts SET title=?, content=? WHERE id=?',
        [title, content, id],
        function(err){

            if(err){
                return res.status(500).json(err.message);
            }

            res.json({
                message: "Post Updated Successfully"
            });

        }
    );

});


// DELETE POST
app.delete('/posts/:id', (req, res) => {

    const id = req.params.id;

    db.run(
        'DELETE FROM posts WHERE id=?',
        [id],
        function(err){

            if(err){
                return res.status(500).json(err.message);
            }

            res.json({
                message: "Post Deleted Successfully"
            });

        }
    );

});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});