const express = require('express');
const router = express.Router();

const validateApiKey = require('../middleware/validateApiKey');
const productController = require('../controllers/productController');

// PUBLIC
router.get('/public', validateApiKey, productController.getPublicProducts);

module.exports = router;
