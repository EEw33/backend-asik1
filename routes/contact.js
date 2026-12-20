const express = require('express');
const router = express.Router();
const { showContact, submitContact } = require('../controllers/contactController');

router.get('/contact', showContact);
router.post('/contact', submitContact);

module.exports = router;
