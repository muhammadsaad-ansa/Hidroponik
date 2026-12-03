// Server sederhana untuk menayangkan folder docs/ (HTML + video).
// express.static sudah mendukung HTTP Range, jadi video bisa di-seek.
const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.static(path.join(__dirname, 'docs'), { maxAge: '1h' }));
app.get('*', (req, res) => res.sendFile(path.join(__dirname, 'docs', 'index.html')));
app.listen(PORT, '0.0.0.0', () => console.log('Berjalan di port ' + PORT));
