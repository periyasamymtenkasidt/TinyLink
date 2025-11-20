require('dotenv').config();
const express = require('express');
const cors = require('cors');
const db = require('./db');
const linksRouter = require('./routes/links');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Health check
app.get('/healthz', (req, res) => {
  res.json({ ok: true, version: "1.0" });
});

// API routes
app.use('/api/links', linksRouter);

// Redirect route (must be after API routes)
app.get('/:code', async (req, res) => {
  const code = req.params.code;
  try {
    const { rows } = await db.query('SELECT url FROM links WHERE code=$1', [code]);
    if (rows.length === 0) return res.status(404).send('Not found');
    const url = rows[0].url;
    // update clicks and last_clicked
    await db.query('UPDATE links SET clicks = clicks + 1, last_clicked = NOW() WHERE code=$1', [code]);
    res.redirect(302, url);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
});

// Optionally serve frontend in production if you build it into ../frontend/build
if (process.env.NODE_ENV === 'production') {
  const path = require('path');
  app.use(express.static(path.join(__dirname, '../../frontend/build')));
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../../frontend/build', 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`TinyLink backend listening on port ${PORT}`);
});
