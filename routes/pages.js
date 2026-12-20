const express = require('express');
const router = express.Router();
const { home } = require('../controllers/pagesController');

router.get('/', home);

module.exports = router;