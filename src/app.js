const fs = require('node:fs');
const path = require('node:path');
const express = require('express');
const productRoutes = require('./routes/productRoutes');

const app = express();
const port = Number(process.env.PORT) || 3000;
const frontendDist = path.join(__dirname, '..', 'frontend', 'dist');
const frontendIndex = path.join(frontendDist, 'index.html');

app.use(express.json());
// Menyajikan hasil build frontend React (frontend/dist) setelah `npm run build:frontend`
app.use(express.static(frontendDist));

// SPA fallback: navigasi/reload langsung dari browser (Accept: text/html) diarahkan ke index.html
// agar route React Router (/products, /products/:id, /settings, 404) tetap bekerja.
app.use((req, res, next) => {
  if (
    req.method === 'GET' &&
    req.headers.accept &&
    req.headers.accept.includes('text/html') &&
    fs.existsSync(frontendIndex)
  ) {
    return res.sendFile(frontendIndex);
  }
  return next();
});

app.use('/products', productRoutes);

app.use((req, res) => {
  res.status(404).json({ message: 'Endpoint tidak ditemukan' });
});

// Error handler: JSON tidak valid -> 400, selain itu -> 500
app.use((err, req, res, next) => {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ message: 'Body request bukan JSON yang valid' });
  }
  console.error(err);
  return res.status(500).json({ message: 'Terjadi kesalahan pada server' });
});

if (require.main === module) {
  app.listen(port, () => {
    console.log(`Server berjalan di http://localhost:${port}`);
  });
}

module.exports = app;
