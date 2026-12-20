const express = require('express');
const router = express.Router();
const { home, about, search, itemById } = require('../controllers/pagesController');

router.get('/', home);
router.get('/about', about);
router.get('/search', search);
router.get('/item/:id', itemById);

module.exports = router;