const express = require('express');
const router = express.Router();
const api = require('../controllers/apiController');
const { getInfo, getExternal } = require('../controllers/infoController');

router.get('/info', getInfo);
router.get('/external', getExternal);

router.get('/categories', api.getCategories);
router.get('/products', api.getItems);
router.get('/products/:id', api.getItem);
router.post('/products', api.createItem);
router.put('/products/:id', api.updateItem);
router.delete('/products/:id', api.deleteItem);

// Unknown /api/... routes get JSON, pages still get the HTML 404.
router.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

module.exports = router;