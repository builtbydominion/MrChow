const express = require('express');
const router = express.Router();
const { getOrders, createOrder } = require('../controller/ordercontroller');

router.get('/', getOrders);
router.post('/', createOrder);

module.exports = router;