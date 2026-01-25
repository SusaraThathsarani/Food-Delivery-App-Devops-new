const express = require('express');
const router = express.Router();
const Product = require('../models/Product');


// Seed route (for dev) to add example fruits
router.post('/seed', async (req, res) => {
const seed = [
{ name: 'Apple', description: 'Fresh red apples', price: 1.2, image: '', stock: 50 },
{ name: 'Banana', description: 'Ripe bananas', price: 0.5, image: '', stock: 100 },
{ name: 'Orange', description: 'Juicy oranges', price: 0.8, image: '', stock: 80 }
];
await Product.deleteMany({});
const docs = await Product.insertMany(seed);
res.json(docs);
});


// List products
router.get('/', async (req, res) => {
const products = await Product.find();
res.json(products);
});


// Create product (admin / dev)
router.post('/', async (req, res) => {
try {
const p = new Product(req.body);
await p.save();
res.status(201).json(p);
} catch (error) {
console.error('Error creating product:', error);
res.status(400).json({ message: error.message });
}
});

// Update product (admin)
router.put('/:id', async (req, res) => {
try {
const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
if (!product) return res.status(404).json({ message: 'Product not found' });
res.json(product);
} catch (error) {
res.status(400).json({ message: error.message });
}
});

// Delete product (admin)
router.delete('/:id', async (req, res) => {
try {
const product = await Product.findByIdAndDelete(req.params.id);
if (!product) return res.status(404).json({ message: 'Product not found' });
res.json({ message: 'Product deleted successfully' });
} catch (error) {
res.status(400).json({ message: error.message });
}
});


module.exports = router;