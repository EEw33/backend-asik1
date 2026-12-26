const express = require('express');
const router = express.Router();
const api = require('../controllers/apiController');
const { getInfo, getExternal } = require('../controllers/infoController');

router.get('/info', getInfo);
router.get('/external', getExternal);

router.get('/categories', api.getCategories);
router.get('/items', api.getItems);
router.get('/items/:id', api.getItem);
router.post('/items', api.createItem);
router.put('/items/:id', api.updateItem);
router.delete('/items/:id', api.deleteItem);

// Unknown /api/... routes get JSON, pages still get the HTML 404.
router.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

module.exports = router;