require('dotenv').config();
const express = require('express');
const path = require('path');

const { initDb } = require('./db');
const logger = require('./middleware/logger');
const pagesRoutes = require('./routes/pages');
const contactRoutes = require('./routes/contact');
const apiRoutes = require('./routes/api');
const { notFound } = require('./controllers/pagesController');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(logger);
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use('/api', apiRoutes);
app.use('/', pagesRoutes);
app.use('/', contactRoutes);

app.use(notFound);

// Broken JSON in the request body: answer API clients with a JSON error.
app.use((err, req, res, next) => {
  if (req.originalUrl.startsWith('/api') && err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Invalid JSON' });
  }
  next(err);
});

initDb()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server running at http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Failed to initialize database:', err);
    process.exit(1);
  });