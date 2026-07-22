const path = require('path');
const fs = require('fs');
const express = require('express');
const { DatabaseSync } = require('node:sqlite');

const app = express();
app.use(express.json({ limit: '16kb' }));

// Resolve a writable data directory.
// On Zeabur a persistent volume is mounted at /data; locally we fall back to ./data.
function resolveDataDir() {
  const candidates = [process.env.DATA_DIR, '/data', path.join(__dirname, 'data')].filter(Boolean);
  for (const dir of candidates) {
    try {
      fs.mkdirSync(dir, { recursive: true });
      fs.accessSync(dir, fs.constants.W_OK);
      return dir;
    } catch (e) {
      /* not writable — try next candidate */
    }
  }
  return __dirname;
}

const dataDir = resolveDataDir();
const dbPath = path.join(dataDir, 'guestbook.db');
const db = new DatabaseSync(dbPath);
db.exec('PRAGMA journal_mode = WAL');
db.exec(`CREATE TABLE IF NOT EXISTS messages (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  message TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
)`);

const insertStmt = db.prepare('INSERT INTO messages (name, message) VALUES (?, ?)');
const getStmt = db.prepare('SELECT id, name, message, created_at FROM messages WHERE id = ?');
const listStmt = db.prepare('SELECT id, name, message, created_at FROM messages ORDER BY id DESC LIMIT 200');

const NAME_MAX = 40;
const MSG_MAX = 200;

app.get('/api/messages', (req, res) => {
  res.json(listStmt.all());
});

app.post('/api/messages', (req, res) => {
  const body = req.body || {};
  let name = (typeof body.name === 'string' ? body.name : '').trim();
  let message = (typeof body.message === 'string' ? body.message : '').trim();
  if (!name || !message) {
    return res.status(400).json({ error: '名字和留言都要填寫' });
  }
  name = name.slice(0, NAME_MAX);
  message = message.slice(0, MSG_MAX);
  const info = insertStmt.run(name, message);
  res.status(201).json(getStmt.get(info.lastInsertRowid));
});

// Static site (index.html and assets). Repo is public, so nothing secret is exposed here.
app.use(express.static(__dirname, { extensions: ['html'] }));

const port = process.env.PORT || 8080;
app.listen(port, () => {
  console.log(`Guestbook server listening on ${port} — db at ${dbPath}`);
});
