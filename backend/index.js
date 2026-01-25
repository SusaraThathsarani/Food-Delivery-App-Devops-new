const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const app = express();
const PORT = 4000;

// Connect to MongoDB. In Docker Compose we set `MONGO_URL` to the service
// name (e.g. `mongodb`). For local development MongoDB is published on
// host port 27030 (see `docker-compose.yaml`) so default to that.
const mongoUrl = process.env.MONGO_URL || 'mongodb://localhost:27030/mydatabase';
console.log('Using MongoDB URL:', mongoUrl);
mongoose.connect(mongoUrl)
  .then(() => console.log('Connected to MongoDB'))
  .catch((err) => console.error('MongoDB connection error:', err));

app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// Import routes
const productRoutes = require('./routes/products');
const orderRoutes = require('./routes/orders');
const User = require('./models/User');

// Use routes
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);

// Login endpoint: only login existing users
app.post('/api/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) return res.status(400).json({ message: 'Username and password required' });

    const user = await User.findOne({ username });

    if (!user) {
      return res.status(401).json({ message: 'User not found. Please register first.' });
    }

    // verify password
    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(401).json({ message: 'Invalid credentials' });

    return res.json({ message: 'Login successful', username: user.username });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
});

// Explicit register endpoint
app.post('/api/register', async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) return res.status(400).json({ message: 'Username and password required' });

    const existing = await User.findOne({ username });
    if (existing) return res.status(409).json({ message: 'Username already taken' });

    const hashed = await bcrypt.hash(password, 10);
    const user = new User({ username, password: hashed });
    await user.save();
    return res.status(201).json({ message: 'User registered', username: user.username });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Server error' });
  }
});

// Users endpoints (admin)
app.get('/api/users', async (req, res) => {
try {
const users = await User.find().select('-password').sort({ createdAt: -1 });
res.json(users);
} catch (error) {
res.status(500).json({ message: error.message });
}
});

app.delete('/api/users/:id', async (req, res) => {
try {
const user = await User.findByIdAndDelete(req.params.id);
if (!user) return res.status(404).json({ message: 'User not found' });
res.json({ message: 'User deleted successfully' });
} catch (error) {
res.status(400).json({ message: error.message });
}
});

app.get('/', (req, res) => res.send('Backend running!'));

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
