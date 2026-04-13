require('dotenv').config();
const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');
const Product = require('../models/Product');
const Category = require('../models/Category');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/msco_rebuild';

const unslugify = (str) => {
    return str.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
};

const importData = async () => {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB.');

    // Read the scraped json
    const rawData = fs.readFileSync(path.join(__dirname, '../homerun_raw.json'), 'utf8');
    const data = JSON.parse(rawData);
    const shopifyProducts = data.products || [];

    console.log(`Found ${shopifyProducts.length} Shopify products. Clearing existing database...`);
    
    // Clear existing
    await Product.deleteMany({});
    await Category.deleteMany({});
    console.log('Database cleared.');

    const bulkoPs = [];
    const categorySet = new Set();

    for (const p of shopifyProducts) {
      if (!p.title) continue;

      let productName = p.title || '';
      productName = productName.replace(/HomeRun/gi, 'MSCO').replace(/Home Run/gi, 'MSCO');
      const description = p.body_html ? p.body_html.replace(/(<([^>]+)>)/gi, "") : ""; 
      
      let brandName = p.vendor || "";
      brandName = brandName.replace(/HomeRun/gi, 'MSCO').replace(/Home Run/gi, 'MSCO');

      let category = p.product_type || "Building Materials";
      const titleLower = productName.toLowerCase();
      if (titleLower.includes('wire') || titleLower.includes('cable')) category = 'Wires & Cables';
      else if (titleLower.includes('cement') || titleLower.includes('putty') || titleLower.includes('adhesive')) category = 'Cement & Putty';
      else if (titleLower.includes('plywood') || titleLower.includes('ply') || titleLower.includes('blockboard')) category = 'Plywood & Boards';
      else if (titleLower.includes('paint') || titleLower.includes('enamel') || titleLower.includes('primer')) category = 'Painting';
      else if (titleLower.includes('light') || titleLower.includes('led') || titleLower.includes('bulb')) category = 'Lighting';
      else if (titleLower.includes('hinge') || titleLower.includes('drawer') || titleLower.includes('hardware') || titleLower.includes('tandem') || titleLower.includes('channel')) category = 'Hardware';
      else if (titleLower.includes('switch') || titleLower.includes('mcb') || titleLower.includes('breaker') || titleLower.includes('socket')) category = 'Electricals';
      else if (titleLower.includes('pipe') || titleLower.includes('cpvc') || titleLower.includes('upvc') || titleLower.includes('pvc')) category = 'Pipes & Plumbing';
      else if (titleLower.includes('motor') || titleLower.includes('pump')) category = 'Motors & Pumps';
      else if (titleLower.includes('fan') || titleLower.includes('exhaust')) category = 'Fans';

      categorySet.add(category);
      
      const images = p.images ? p.images.map(img => img.src) : [];
      let basePrice = 0;
      let totalStock = 0;
      const variantsArray = [];
      const features = [];

      if (brandName) features.push(`Brand: ${brandName}`);

      // Extract bullet points and key-values out of raw Shopify HTML
      if (p.body_html) {
          const listItems = p.body_html.match(/<li>(.*?)<\/li>/gi);
          if (listItems) {
              listItems.forEach(li => {
                  const cleanText = li.replace(/(<([^>]+)>)/gi, "").trim();
                  if (cleanText && cleanText.length > 2 && cleanText.length < 150) {
                      features.push(cleanText.includes(':') ? cleanText : `Feature: ${cleanText}`);
                  }
              });
          }
          
          const strongPairs = p.body_html.match(/<strong>([^<]+)<\/strong>\s*([^<]+)/gi);
          if (strongPairs) {
              strongPairs.forEach(pair => {
                  let clean = pair.replace(/(<([^>]+)>)/gi, "").replace(/&nbsp;/gi, " ").trim();
                  clean = clean.replace(/:\s*:/g, ':').replace(/:\s*$/, '');
                  if (clean && clean.length > 5 && clean.length < 100 && !features.includes(clean)) {
                      features.push(clean.includes(':') ? clean : `Spec: ${clean}`);
                  }
              });
          }
      }

      if (p.variants && p.variants.length > 0) {
          p.variants.forEach(v => {
              const price = Number(v.price) || 0;
              if (basePrice === 0 || (price > 0 && price < basePrice)) {
                  basePrice = price;
              }
              const qty = typeof v.inventory_quantity === 'number' ? v.inventory_quantity : 10;
              totalStock += qty;
              
              variantsArray.push({
                  variantId: v.id ? v.id.toString() : "",
                  color: v.option1 || "",
                  size: v.option2 || "",
                  barcode: v.sku || "",
                  mrp: Number(v.compare_at_price) || price,
                  price: price,
                  discount: 0,
                  stock: qty
              });
          });
      }

      // Map dynamic options
      const optionsArray = [];
      if (p.options && p.options.length > 0) {
          p.options.forEach(opt => {
              if (opt && opt.name && opt.name !== "Title" && opt.values && opt.values.length > 0) {
                  optionsArray.push({
                      name: String(opt.name),
                      values: opt.values.map(v => String(v))
                  });
              }
          });
      }

      const productDoc = {
        productId: p.id.toString(),
        name: productName,
        description: description,
        brand: brandName,
        category: category,
        images: images,
        price: basePrice,
        stock: totalStock > 0 ? totalStock : 50, // default if missing
        features: features,
        variants: variantsArray,
        options: optionsArray
      };

      bulkoPs.push({
        insertOne: {
          document: productDoc
        }
      });
    }

    // Insert Products
    if (bulkoPs.length > 0) {
      console.log(`Executing bulk insert for ${bulkoPs.length} valid products...`);
      const result = await Product.bulkWrite(bulkoPs);
      console.log(`Inserted: ${result.insertedCount} products.`);
    }

    // Insert Categories
    console.log(`Found ${categorySet.size} unique categories. Seeding Category collection...`);
    const categoryDocs = Array.from(categorySet).map(c => ({
        name: c,
        slug: c.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
        description: `Premium materials for ${c}`,
        image: '' // Will use fallback in UI
    }));
    await Category.insertMany(categoryDocs);
    console.log(`Inserted ${categoryDocs.length} categories.`);

    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error('Error during data import:', error.message);
    if (error.writeErrors) {
       console.error(JSON.stringify(error.writeErrors, null, 2));
    }
    await mongoose.connection.close();
    process.exit(1);
  }
};

importData();
