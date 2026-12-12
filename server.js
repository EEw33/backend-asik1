const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;

const routes = {
  '/': 'index.html',
  '/about': 'about.html',
  '/contact': 'contact.html',
};

function sendFile(res, filePath, contentType, statusCode) {
  fs.readFile(filePath, (err, data) => {
    if (err) {
      console.error('Cannot read file:', filePath);
      res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('500 Internal Server Error');
      return;
    }
    res.writeHead(statusCode, { 'Content-Type': contentType });
    res.end(data);
  });
}

const server = http.createServer((req, res) => {
  console.log(`${req.method} ${req.url}`);

  const url = req.url.split('?')[0];

  if (req.method !== 'GET') {
    res.writeHead(405, { 'Content-Type': 'text/plain; charset=utf-8', Allow: 'GET' });
    res.end('405 Method Not Allowed');
    return;
  }

  if (url === '/style.css') {
    sendFile(res, path.join(__dirname, 'public', 'style.css'), 'text/css; charset=utf-8', 200);
    return;
  }

  const page = routes[url];
  if (page) {
    sendFile(res, path.join(__dirname, 'views', page), 'text/html; charset=utf-8', 200);
  } else {
    sendFile(res, path.join(__dirname, 'views', '404.html'), 'text/html; charset=utf-8', 404);
  }
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
