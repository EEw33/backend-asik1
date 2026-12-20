const path = require('path');

const viewsDir = path.join(__dirname, '..', 'views');

function home(req, res) {
  res.sendFile(path.join(viewsDir, 'index.html'));
}

function notFound(req, res) {
  res.status(404).sendFile(path.join(viewsDir, '404.html'));
}

module.exports = { home, notFound };