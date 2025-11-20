const express = require('express');
const router = express.Router();
const db = require('../db');
const validateUrl = require('../middleware/validateUrl');
const shortid = require('shortid');

// Helper: generate code matching [A-Za-z0-9]{6,8}
function generateCode() {
  // shortid gives a mixed string; we'll clean and trim to 7 chars, alnum only
  let raw = shortid.generate().replace(/[^A-Za-z0-9]/g, '');
  if (raw.length < 6) raw = raw + Math.random().toString(36).slice(2);
  return raw.slice(0, 7); // 7 chars between 6 and 8
}

// Create link
// POST /api/links
// body: { url: string, code?: string }
router.post('/', validateUrl, async (req, res) => {
  try {
    const { url, code: requestedCode } = req.body;
    let code = requestedCode ? String(requestedCode).trim() : null;
    // validate custom code if provided
    if (code) {
      if (!/^[A-Za-z0-9]{6,8}$/.test(code)) {
        return res.status(400).json({ error: "Custom code must match [A-Za-z0-9]{6,8}" });
      }
      // check existence
      const { rowCount } = await db.query('SELECT 1 FROM links WHERE code=$1', [code]);
      if (rowCount > 0) return res.status(409).json({ error: "Code already exists" });
    } else {
      // auto-generate and ensure unique
      let attempts = 0;
      do {
        code = generateCode();
        const { rowCount } = await db.query('SELECT 1 FROM links WHERE code=$1', [code]);
        if (rowCount === 0) break;
        attempts++;
      } while (attempts < 5);
    }

    await db.query(
      'INSERT INTO links(code, url) VALUES($1, $2)',
      [code, url]
    );

    const base = process.env.BASE_URL || `${req.protocol}://${req.get('host')}`;
    res.status(201).json({ code, shortUrl: `${base}/${code}`, url, clicks: 0 });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

// List all links
// GET /api/links
router.get('/', async (req, res) => {
  try {
    const { rows } = await db.query('SELECT code, url, clicks, last_clicked, created_at FROM links ORDER BY created_at DESC');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

// Get stats for one code
// GET /api/links/:code
router.get('/:code', async (req, res) => {
  try {
    const code = req.params.code;
    const { rows } = await db.query('SELECT code, url, clicks, last_clicked, created_at FROM links WHERE code=$1', [code]);
    if (rows.length === 0) return res.status(404).json({ error: "Not found" });
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

// Delete link
// DELETE /api/links/:code
router.delete('/:code', async (req, res) => {
  try {
    const code = req.params.code;
    const { rowCount } = await db.query('DELETE FROM links WHERE code=$1', [code]);
    if (rowCount === 0) return res.status(404).json({ error: "Not found" });
    res.status(204).send();
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
