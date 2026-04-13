process.on('uncaughtException', err => { console.error('Uncaught Exception:', err); });
process.on('unhandledRejection', err => { console.error('Unhandled Rejection:', err); });

require('dotenv').config({ path: require('path').join(__dirname, '.env') });
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');

const productRoutes = require('./routes/products');
const categoryRoutes = require('./routes/categories');

const app = express();
const PORT = process.env.PORT || 5000;

console.log('Starting server on port', PORT);

// Middleware
app.use(cors());
app.use(express.json());

// Static images
app.use('/MahendraSales/images', express.static(path.join(__dirname, 'MahendraSales/images')));

// API Routes
app.use('/api/products', productRoutes);
app.use('/api/categories', categoryRoutes);

// Database Connection
const MONGO_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/msco_rebuild';
console.log('Connecting to MongoDB:', MONGO_URI);

mongoose.connect(MONGO_URI)
  .then(() => {
    console.log('Connected to MongoDB');
    app.listen(PORT, '0.0.0.0', () => {
      console.log('Server running on port ' + PORT);
    });
  })
  .catch(err => {
    console.error('MongoDB connection error:', err.message);
    process.exit(1);
  });
