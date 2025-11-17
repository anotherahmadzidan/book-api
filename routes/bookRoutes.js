const express = require('express');
const router = express.Router();

const validateBook = require('../middleware/validateBook');

let books = [
    { id: 1, title: "Clean Code", author: "Robert C. Martin", cover: "/images/clean_code.jpg" },
    { id: 2, title: "You Don't Know JS", author: "Kyle Simpson", cover: "/images/ydkjs.jpg" }
];
let nextId = books.length + 1;

// GET /books -> semua buku
router.get('/', (req, res, next) => {
    res.json(books);
});

// GET /books/:id -> buku by id
router.get('/:id', (req, res, next) => {
    const id = parseInt(req.params.id, 10);
    const book = books.find(b => b.id === id);
    if (!book) return res.status(404).json({ message: 'Buku tidak ditemukan' });
    res.json(book);
});

// POST /books -> buat buku baru (validateBook memastikan title & author ada)
router.post('/', validateBook, (req, res, next) => {
    const { title, author, cover } = req.body;
    const newBook = { id: nextId++, title, author, cover: cover || null };
    books.push(newBook);
    res.status(201).json(newBook);
});

// PUT /books/:id -> update buku (partial/full)
router.put('/:id', (req, res, next) => {
    const id = parseInt(req.params.id, 10);
    const idx = books.findIndex(b => b.id === id);
    if (idx === -1) return res.status(404).json({ message: 'Buku tidak ditemukan' });

    // optional: kita bisa juga validasi title/author jika ingin
    const { title, author, cover } = req.body;
    if (title !== undefined) books[idx].title = title;
    if (author !== undefined) books[idx].author = author;
    if (cover !== undefined) books[idx].cover = cover;

    res.json(books[idx]);
});

// DELETE /books/:id -> hapus buku
router.delete('/:id', (req, res, next) => {
    const id = parseInt(req.params.id, 10);
    const idx = books.findIndex(b => b.id === id);
    if (idx === -1) return res.status(404).json({ message: 'Buku tidak ditemukan' });

    const removed = books.splice(idx, 1)[0];
    res.json({ message: 'Buku dihapus', book: removed });
});

module.exports = router;
