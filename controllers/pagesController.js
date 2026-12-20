const fs = require('fs');
const path = require('path');

const viewsDir = path.join(__dirname, '..', 'views');
const itemsFile = path.join(__dirname, '..', 'data', 'items.json');

function readItems() {
  if (!fs.existsSync(itemsFile)) return [];
  const text = fs.readFileSync(itemsFile, 'utf8').trim();
  if (!text) return [];
  const data = JSON.parse(text);
  return Array.isArray(data) ? data : data.items || [];
}

function home(req, res) {
  res.sendFile(path.join(viewsDir, 'index.html'));
}

function about(req, res) {
  res.sendFile(path.join(viewsDir, 'about.html'));
}

function search(req, res) {
  const q = typeof req.query.q === 'string' ? req.query.q.trim() : '';
  if (!q) {
    return res.status(400).json({ error: 'Missing required query parameter: q' });
  }

  let items;
  try {
    items = readItems();
  } catch (err) {
    console.error('Cannot parse', itemsFile, err.message);
    return res.status(500).json({ error: 'Failed to read items data' });
  }

  const needle = q.toLowerCase();
  const results = items.filter((item) => {
    const title = String(item.title || item.name || '').toLowerCase();
    const desc = String(item.description || '').toLowerCase();
    return title.includes(needle) || desc.includes(needle);
  });

  return res.status(200).json({ query: q, count: results.length, results });
}

function itemById(req, res) {
  let items;
  try {
    items = readItems();
  } catch (err) {
    console.error('Cannot parse', itemsFile, err.message);
    return res.status(500).json({ error: 'Failed to read items data' });
  }

  const item = items.find((entry) => String(entry.id) === String(req.params.id));
  if (!item) {
    return res.status(404).sendFile(path.join(viewsDir, '404.html'));
  }

  return res.status(200).json(item);
}

function notFound(req, res) {
  res.status(404).sendFile(path.join(viewsDir, '404.html'));
}

module.exports = { home, about, search, itemById, notFound };