const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config();
const Product = require('./models/Product');
const Category = require('./models/Category');

const seedScrapedData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/msco_rebuild');
    console.log('Connected to MongoDB');

    // Wipe existing data to prevent duplicates
    await Product.deleteMany({});
    console.log('Cleared existing dummy products');

    // Read the detailed products JSON
    const dataPath = path.join(__dirname, '../client/src/data/detailedProducts.json');
    const rawData = fs.readFileSync(dataPath, 'utf-8');
    const categoriesData = JSON.parse(rawData);

    let productsAdded = 0;

    for (const group of categoriesData) {
      const categoryName = group.category;
      
      for (const item of group.items) {
        
        // Parse the price if it exists (e.g. "₹ 2400 / Piece" -> 2400)
        let numericPrice = 0;
        if (item.price) {
          const matched = item.price.match(/\d+/);
          if (matched) numericPrice = parseInt(matched[0], 10);
        }
        
        // Transform the specs array into a list of "Key: Value" string features
        let featuresList = [];
        if (item.specs && Array.isArray(item.specs)) {
            item.specs.forEach(spec => {
                const key = Object.keys(spec)[0] || spec.key;
                const value = spec[key] || spec.value;
                if (key && value) {
                    featuresList.push(`${key}: ${value}`);
                }
            });
        }

        const newProduct = new Product({
          name: item.title || 'Unknown Product',
          description: item.description || `Premium industrial supply from ${categoryName}.`,
          price: numericPrice || Math.floor(Math.random() * 5000) + 100, // Fallback random price
          category: categoryName,
          images: item.image ? [item.image] : [],
          stock: Math.floor(Math.random() * 100) + 10,
          features: featuresList
        });

        await newProduct.save();
        productsAdded++;
      }
    }

    console.log(`Successfully seeded ${productsAdded} scraped products from JSON to MongoDB.`);
    
    // Also seed the categories
    const uniqueCategories = await Product.distinct('category');
    await Category.deleteMany({});
    for (const cat of uniqueCategories) {
      await new Category({ name: cat, slug: cat.toLowerCase().replace(/[^a-z0-9]+/g, '-') }).save();
    }
    console.log(`Seeded ${uniqueCategories.length} unique categories based on scraped data.`);

  } catch (error) {
    console.error('Seeding error:', error);
  } finally {
    mongoose.connection.close();
    process.exit(0);
  }
};

seedScrapedData();
