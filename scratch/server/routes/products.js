const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

// Setup upload directory
const uploadDir = path.join(__dirname, '../MahendraSales/images');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    // Generate a unique cleaned filename
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + '-' + file.originalname.replace(/[^a-zA-Z0-9.-]/g, '_'));
  }
});

const upload = multer({ storage });

// GET all products (optionally filtered by category)
router.get('/', async (req, res) => {
  try {
    // Base query excludes the 'navacolour' brand
    let query = {
      brand: { $not: { $regex: /navacolour/i } }
    };
    
    // Hide disabled products unless ?all=true is requested (Admin Panel)
    if (req.query.all !== 'true') {
      query.isVisible = { $ne: false };
    }

    if (req.query.category) {
      // Allow 'All' to mean no category format
      if (req.query.category !== 'All') {
         query.category = req.query.category;
      }
    }
    if (req.query.brand && req.query.brand !== 'All') {
      // Regex for case-insensitive exact string match
      query.brand = { $regex: new RegExp(`^${req.query.brand.replace(/[.*+?^${}()|[\\]\\\\]/g, '\\\\$&')}$`, 'i') };
    }
    if (req.query.search) {
      query.$or = [
        { name: { $regex: req.query.search, $options: 'i' } },
        { description: { $regex: req.query.search, $options: 'i' } }
      ];
    }
    
    if (req.query.all === 'true') {
      const allProducts = await Product.find(query).sort({ createdAt: -1 });
      return res.json(allProducts);
    }

    // Implement basic pagination
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 50;
    const skip = (page - 1) * limit;

    const totalProducts = await Product.countDocuments(query);
    const totalPages = Math.ceil(totalProducts / limit) || 1;

    const products = await Product.find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);
      
    res.json({
      products,
      totalPages,
      currentPage: page,
      totalProducts
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET distinct brands optionally filtered by category
router.get('/brands', async (req, res) => {
  try {
    let query = {
      brand: { $not: { $regex: /navacolour|homerun|home[\s-]?run/i } },
      isVisible: { $ne: false }
    };
    if (req.query.category && req.query.category !== 'All') {
      query.category = req.query.category;
    }
    const brands = await Product.distinct('brand', query);
    const validBrands = brands
      .filter(b => b && b.trim().length > 0)
      .filter(b => !/^home[\s-]?run$/i.test(b.trim()))
      .sort();
    res.json(validBrands);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET distinct option values grouped by option name (e.g. Size, Height, Length, Wattage)
router.get('/options', async (req, res) => {
  try {
    let query = {
      brand: { $not: { $regex: /navacolour/i } },
      isVisible: { $ne: false },
      'options.0': { $exists: true }
    };
    if (req.query.category && req.query.category !== 'All') {
      query.category = req.query.category;
    }
    if (req.query.brand && req.query.brand !== 'All') {
      query.brand = { $regex: new RegExp(`^${req.query.brand.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`, 'i') };
    }
    const products = await Product.find(query, { options: 1 });

    // Aggregate option name → unique sorted values
    const optionMap = {};
    products.forEach(p => {
      (p.options || []).forEach(opt => {
        if (!opt.name || !opt.values?.length) return;
        const key = opt.name;
        if (!optionMap[key]) optionMap[key] = new Set();
        opt.values.forEach(v => v && optionMap[key].add(v.trim()));
      });
    });

    const result = Object.entries(optionMap)
      .map(([name, vals]) => ({ name, values: [...vals].sort() }))
      .filter(o => o.values.length > 0);

    res.json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


// GET single product
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST to create product (Admin) with multipart Multer processing
router.post('/', upload.single('imageFile'), async (req, res) => {
  try {
    const payload = { ...req.body };
    
    // If a physical file was uploaded, assign it to the images array dynamically
    if (req.file) {
      payload.images = [`/MahendraSales/images/${req.file.filename}`];
    } else if (payload.image) {
      // Fallback if they passed a plain string URL instead of a file
      payload.images = [payload.image];
    }
    
    // Convert price string to number just in case
    if (payload.price) {
       payload.price = Number(payload.price);
    }

    const product = new Product(payload);
    const savedProduct = await product.save();
    res.status(201).json(savedProduct);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// PUT to bulk update products (Admin)
router.put('/bulk-update', async (req, res) => {
  try {
    const { updates } = req.body;
    if (!updates || !Array.isArray(updates)) {
      return res.status(400).json({ message: 'Invalid updates payload' });
    }
    
    const bulkOps = updates.map(update => {
      // Clean up numbers based on schema
      if (update.changes.price !== undefined) update.changes.price = Number(update.changes.price);
      if (update.changes.stock !== undefined) update.changes.stock = Number(update.changes.stock);
      
      return {
        updateOne: {
          filter: { _id: update.id },
          update: { $set: update.changes }
        }
      };
    });
    
    const result = await Product.bulkWrite(bulkOps);
    res.json(result);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// PUT to update product (Admin) with multipart Multer processing
router.put('/:id', upload.single('imageFile'), async (req, res) => {
  try {
    const payload = { ...req.body };
    
    // If a new physical file was uploaded, overwrite the images array
    if (req.file) {
      payload.images = [`/MahendraSales/images/${req.file.filename}`];
    } else if (payload.image) {
      payload.images = [payload.image];
    }
    
    if (payload.price) {
       payload.price = Number(payload.price);
    }

    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id, 
      payload, 
      { new: true, runValidators: true }
    );
    if (!updatedProduct) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json(updatedProduct);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// DELETE a product (Admin)
router.delete('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found' });
    await product.deleteOne();
    res.json({ message: 'Product removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
