const express = require('express');
const path = require('path');

const bookRoutes = require('./routes/bookRoutes');
const logger = require('./middleware/logger');
const errorHandler = require('./middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use(logger);

app.use('/images', express.static(path.join(__dirname, 'images')));

app.use('/books', bookRoutes);


app.get('/', (req, res) => {
    res.json({ message: 'Selamat datang — cek /books untuk daftar buku' });
});

// Kalau route tidak ditemukan -> 404
app.use((req, res, next) => {
    res.status(404).json({ message: 'Endpoint tidak ditemukan' });
});

// Error handler 
app.use(errorHandler);

app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
});
