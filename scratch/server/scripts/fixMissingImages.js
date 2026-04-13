const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config();
const Product = require('../models/Product');

const seedImages = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/msco_rebuild');
    console.log('Connected to MongoDB');

    const products = await Product.find({});
    let updatedCount = 0;

    const baseDir = path.join(__dirname, '..');

    for (const product of products) {
      let needsUpdate = false;
      const newImages = [];

      for (const imgUrl of product.images) {
        // Remove query parameters or fragments if any
        const cleanUrl = imgUrl.split('?')[0].split('#')[0];
        
        // imgUrl is like /MahendraSales/images/1708072222752.png
        // mapped to real path: server/MahendraSales/images/...
        // Check if file physically exists
        const physicalPath = path.join(baseDir, cleanUrl);
        
        if (fs.existsSync(physicalPath)) {
          newImages.push(imgUrl);
        } else {
          needsUpdate = true;
          const searchStr = (product.name + ' ' + product.category).toLowerCase();
          let fallback = '/MahendraSales/images/product-500x500-1.jpeg';
          
          if (searchStr.includes('wire') || searchStr.includes('cable') || searchStr.includes('core')) {
            fallback = '/MahendraSales/images/wires-cable.png';
          } else if (searchStr.includes('mcb') || searchStr.includes('rccb') || searchStr.includes('breaker') || searchStr.includes('pole')) {
            fallback = '/MahendraSales/images/mcb.png';
          } else if (searchStr.includes('pipe') || searchStr.includes('plumb') || searchStr.includes('tank')) {
             fallback = '/MahendraSales/images/plumbing.jpg';
          } else if (searchStr.includes('fan') || searchStr.includes('regulator')) {
             fallback = '/MahendraSales/images/fans-removebg-preview.png';
          } else if (searchStr.includes('light') || searchStr.includes('led') || searchStr.includes('lamp') || searchStr.includes('bulb')) {
             fallback = '/MahendraSales/images/led_lights.png';
          } else if (searchStr.includes('motor') || searchStr.includes('pump') || searchStr.includes('starter')) {
             fallback = '/MahendraSales/images/motors.jpg';
          } else if (searchStr.includes('paint') || searchStr.includes('enamel') || searchStr.includes('primer')) {
             fallback = '/MahendraSales/images/paints.jpg';
          } else if (searchStr.includes('safet') || searchStr.includes('helmet') || searchStr.includes('shoe')) {
             fallback = '/MahendraSales/images/safety.jpg';
          } else if (searchStr.includes('switch') || searchStr.includes('socket') || searchStr.includes('plug') || searchStr.includes('plate') || searchStr.includes('modular')) {
             fallback = '/MahendraSales/images/switchgear-image-2.jpg';
          }
          
          newImages.push(fallback);
        }
      }

      if (needsUpdate || product.images.length === 0) {
        // If zero images, push generic
        if (newImages.length === 0) newImages.push('/MahendraSales/images/product-500x500-1.jpeg');
        product.images = newImages;
        await product.save();
        updatedCount++;
      }
    }

    console.log(`Successfully assigned category-specific placeholder images for ${updatedCount} products.`);
  } catch (error) {
    console.error('Missing image replacement error:', error);
  } finally {
    mongoose.connection.close();
    process.exit(0);
  }
};

seedImages();
