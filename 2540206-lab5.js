const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

//In-memory array
let books =[];

// Your routes here
/* GET /whoami returns your student number 	*/
app.get('/whoami', (req, res) => {
    res.status(200).json({
        studentNumber: "2540206"
    });
});

/* GET /books returns all books */
app.get('/books', (req, res) => {
    res.status(200).json(books);
});

/* GET /books/:id returns specific book */
app.get('/books/:id', (req, res) => {

    const book = books.find(b => b.id === req.params.id);

    if (!book) {
        return res.status(404).json({
            error: "Book not found"
        });
    }

    res.status(200).json(book);
});



/* POST /books creates a new book */
app.post('/books', (req, res) => {

    const { id, title, details } = req.body;

    if (!id || !title) {
        return res.status(400).json({
            error: "Missing required fields"
        });
    }

    const newBook = {
        id,
        title,
        details: details || []
    };

    books.push(newBook);

    res.status(201).json(newBook);
});

/* PUT /books/:id updates a book */
app.put('/books/:id', (req, res) => {

    const book = books.find(b => b.id === req.params.id);

    if (!book) {
        return res.status(404).json({
            error: "Book not found"
        });
    }

    const { title } = req.body;

    if (title) {
        book.title = title;
    }

    res.status(200).json(book);
});


/* DELETE /books/:id deletes a book */
app.delete('/books/:id', (req, res) => {

    const index = books.findIndex(b => b.id === req.params.id);

    if (index === -1) {
        return res.status(404).json({
            error: "Book not found"
        });
    }

    books.splice(index, 1);

    res.status(200).json({
        message: "Book deleted"
    });
});


/* POST /books/:id/details adds detail to book */
app.post('/books/:id/details', (req, res) => {

    const book = books.find(b => b.id === req.params.id);

    if (!book) {
        return res.status(404).json({
            error: "Book not found"
        });
    }

    const { id, author, genre, publicationYear } = req.body;

    const newDetail = {
        id,
        author,
        genre,
        publicationYear
    };

    book.details.push(newDetail);

    res.status(201).json(book);
});

/* DELETE /books/:id/details/:detailId removes detail */
app.delete('/books/:id/details/:detailId', (req, res) => {

    const book = books.find(b => b.id === req.params.id);

    if (!book) {
        return res.status(404).json({
            error: "Book or detail not found"
        });
    }

    const detailIndex = book.details.findIndex(
        d => d.id === req.params.detailId
    );

    if (detailIndex === -1) {
        return res.status(404).json({
            error: "Book or detail not found"
        });
    }

    book.details.splice(detailIndex, 1);

    res.status(200).json({
        message: "Detail removed"
    });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});