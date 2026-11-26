const express = require('express');
const router = express.Router();
const {
  getProducts,
  createOrder,
  getAllOrders,
  getOrderById,
} = require('../controllers/orderController');

// Product routes
router.get('/products', getProducts);

// Order routes
router.post('/orders', createOrder);
router.get('/orders', getAllOrders);
router.get('/orders/:orderId', getOrderById);

module.exports = router;
