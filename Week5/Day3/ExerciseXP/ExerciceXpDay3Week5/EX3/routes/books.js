const router = require('express').Router();

const books = [];
let idCounter = 0;

router.get('/', (req, res) => {
    res.json(books);
});

router.post('/', (req, res) => {
    const newBook = { ...req.body, id: idCounter++ };
    books.push(newBook);
    res.status(201).json(newBook);
});

router.put('/:id', (req, res) => {
    const bookId = Number(req.params.id);
    const book = books.find(b => b.id === bookId);
    if (!book) {
        return res.status(404).json({ message: 'Book not found' });
    }

    Object.assign(book, req.body, { id: bookId });
    res.json(book);
});

router.delete('/:id', (req, res) => {
    const bookId = Number(req.params.id);
    const book = books.find(b => b.id === bookId);
    if (!book) {
        return res.status(404).json({ message: 'Book not found' });
    }

    books.splice(books.indexOf(book), 1);
    res.json({ message: 'Book deleted' });
});

module.exports = router;
