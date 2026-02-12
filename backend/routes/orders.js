const express = require('express');
const router = express.Router();
const Order = require('../models/Order');



// Create order
router.post('/', async (req, res) => {
const { items, total, customerName, address } = req.body;
if (!items || items.length === 0) return res.status(400).json({ message: 'Cart empty' });
const order = new Order({ items, total, customerName, address });
await order.save();
res.status(201).json(order);
});


// List orders (dev/admin) or filter by customer name
router.get('/', async (req, res) => {
  const { customerName } = req.query;
  const filter = customerName ? { customerName } : {};
  const orders = await Order.find(filter).sort({ createdAt: -1 });
  res.json(orders);
});

// 🟢 Get single order (Customer)
router.get('/:id', async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (!order) return res.status(404).json({ message: 'Order not found' });
  res.json(order);
});

// 🟡 Update order status (Admin)
router.put('/:id/status', async (req, res) => {
  const { status } = req.body;
  const order = await Order.findByIdAndUpdate(req.params.id, { status }, { new: true });
  res.json(order);
});

// Update order (Admin) - for general updates including status
router.put('/:id', async (req, res) => {
try {
const order = await Order.findByIdAndUpdate(req.params.id, req.body, { new: true });
if (!order) return res.status(404).json({ message: 'Order not found' });
res.json(order);
} catch (error) {
res.status(400).json({ message: error.message });
}
});

// Delete order (Admin)
router.delete('/:id', async (req, res) => {
try {
const order = await Order.findByIdAndDelete(req.params.id);
if (!order) return res.status(404).json({ message: 'Order not found' });
res.json({ message: 'Order deleted successfully' });
} catch (error) {
res.status(400).json({ message: error.message });
}
});


module.exports = router;