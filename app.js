const express = require('express');
const path = require('path');

const logger = require('./middleware/logger');
const pagesRoutes = require('./routes/pages');
const contactRoutes = require('./routes/contact');
const { notFound } = require('./controllers/pagesController');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(logger);
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));

app.use('/', pagesRoutes);
app.use('/', contactRoutes);

app.use(notFound);

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});