const Order = require('../models/Order');
const { products, rawProducts, calculateProductPrice } = require('../models/productsData');
const mongoose = require('mongoose');

// In-memory fallback buffer in case MongoDB connection is temporarily unavailable
const inMemoryOrders = [];

/**
 * Generate a unique, professional Order ID
 * Example: MVS-2026-84920
 */
function generateOrderId() {
  const year = new Date().getFullYear();
  const randomNum = Math.floor(10000 + Math.random() * 90000);
  return `MVS-${year}-${randomNum}`;
}

/**
 * @desc Get all 12 product categories with full price breakdown
 * @route GET /api/products
 */
exports.getProducts = async (req, res) => {
  try {
    return res.status(200).json({
      success: true,
      count: products.length,
      data: products,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Failed to retrieve products',
      error: error.message,
    });
  }
};

/**
 * @desc Create a new order and save to MongoDB
 * @route POST /api/orders
 */
exports.createOrder = async (req, res) => {
  try {
    const { customerName, email, phone, productId, productQuantity = 1 } = req.body;

    // 1. Validation
    const errors = [];
    if (!customerName || customerName.trim().length < 2) {
      errors.push('Full name is required (minimum 2 characters)');
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email.trim())) {
      errors.push('A valid email address is required');
    }

    const phoneRegex = /^[0-9]{10}$/;
    const cleanPhone = phone ? phone.toString().replace(/\D/g, '') : '';
    if (!cleanPhone || !phoneRegex.test(cleanPhone)) {
      errors.push('A valid 10-digit phone number is required');
    }

    if (!productId) {
      errors.push('Product ID is required');
    }

    // Find product from master catalog
    const product = rawProducts.find(
      (p) => p.id === productId || p.name.toLowerCase() === (req.body.productName || '').toLowerCase()
    );

    if (!product) {
      errors.push('Selected product not found in catalog');
    }

    if (errors.length > 0) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors,
      });
    }

    // 2. Server-side trusted price calculation
    const qty = Math.max(1, parseInt(productQuantity, 10) || 1);
    const pricing = calculateProductPrice(product, qty);
    const orderId = generateOrderId();

    const orderData = {
      orderId,
      customerName: customerName.trim(),
      email: email.trim().toLowerCase(),
      phone: cleanPhone,
      productId: product.id,
      productName: product.name,
      productQuantity: qty,
      originalPrice: pricing.originalPrice,
      discount: pricing.discount,
      discountedPrice: pricing.discountedPrice,
      gst: pricing.gst,
      gstAmount: pricing.gstAmount,
      finalPrice: pricing.finalPrice,
      orderDate: new Date(),
    };

    let savedOrder;

    // Check if Mongoose connection is ready
    if (mongoose.connection.readyState === 1) {
      // Primary storage in MongoDB
      savedOrder = await Order.create(orderData);
      console.log(`[MongoDB] Successfully saved Order #${orderId} to MongoDB!`);
    } else {
      // Fallback in-memory storage if MongoDB is not active
      orderData._id = 'mock_' + Date.now();
      inMemoryOrders.unshift(orderData);
      savedOrder = orderData;
      console.warn(`[Order System] Saved Order #${orderId} in memory (MongoDB not currently connected)`);
    }

    return res.status(201).json({
      success: true,
      message: 'Order placed successfully!',
      orderId: savedOrder.orderId,
      data: savedOrder,
    });
  } catch (error) {
    console.error('Error creating order:', error);
    return res.status(500).json({
      success: false,
      message: 'Server error while processing your order',
      error: error.message,
    });
  }
};

/**
 * @desc Get all orders from MongoDB (for live order history table)
 * @route GET /api/orders
 */
exports.getAllOrders = async (req, res) => {
  try {
    let orders = [];

    if (mongoose.connection.readyState === 1) {
      orders = await Order.find({}).sort({ orderDate: -1, createdAt: -1 });
    } else {
      orders = [...inMemoryOrders];
    }

    return res.status(200).json({
      success: true,
      count: orders.length,
      isDbConnected: mongoose.connection.readyState === 1,
      data: orders,
    });
  } catch (error) {
    console.error('Error fetching orders:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to retrieve orders from database',
      error: error.message,
    });
  }
};

/**
 * @desc Get single order by orderId
 * @route GET /api/orders/:orderId
 */
exports.getOrderById = async (req, res) => {
  try {
    const { orderId } = req.params;
    let order;

    if (mongoose.connection.readyState === 1) {
      order = await Order.findOne({ orderId });
    } else {
      order = inMemoryOrders.find((o) => o.orderId === orderId);
    }

    if (!order) {
      return res.status(404).json({
        success: false,
        message: `Order with ID ${orderId} not found`,
      });
    }

    return res.status(200).json({
      success: true,
      data: order,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Error retrieving order',
      error: error.message,
    });
  }
};
