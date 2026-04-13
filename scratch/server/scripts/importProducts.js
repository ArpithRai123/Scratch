require('dotenv').config();
const fs = require('fs');
const path = require('path');
const csv = require('csv-parser');
const mongoose = require('mongoose');
const Product = require('../models/Product');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/msco_rebuild';

const cleanString = (str) => {
  if (str == null || str === '') return '';
  const trimmed = String(str).trim();
  return (trimmed.toLowerCase() === 'null' || trimmed.toLowerCase() === 'undefined') ? '' : trimmed;
};

const cleanNumber = (num) => {
  if (num == null || num === '') return 0;
  const parsed = Number(num);
  return isNaN(parsed) ? 0 : parsed;
};

const readCSV = (filePath) => {
  return new Promise((resolve, reject) => {
    const results = [];
    if (!fs.existsSync(filePath)) {
      console.warn(`File not found: ${filePath}`);
      return resolve([]);
    }
    fs.createReadStream(filePath)
      .pipe(csv({ mapHeaders: ({ header }) => header.trim() }))
      .on('data', (data) => results.push(data))
      .on('end', () => resolve(results))
      .on('error', (err) => reject(err));
  });
};

const importData = async () => {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB.');
    console.log('Reading CSV files...');

    const productsFile = path.join(__dirname, '../navcolour_products_20260221_114426.csv');
    const variantsFile = path.join(__dirname, '../navcolour_raw_variants_20260221_114426.csv');
    const pricesFile = path.join(__dirname, '../navcolour_price_details_20260221_114426.csv');

    const [rawProducts, rawVariants, rawPrices] = await Promise.all([
      readCSV(productsFile),
      readCSV(variantsFile),
      readCSV(pricesFile)
    ]);

    const priceMap = new Map();
    for (const p of rawPrices) {
      const pId = cleanString(p.productId);
      const vId = cleanString(p.variantId);
      if (!pId || !vId) continue;
      
      const key = `${pId}_${vId}`;
      if (!priceMap.has(key)) {
        priceMap.set(key, {
          mrp: cleanNumber(p.mrp || p.MRP),
          price: cleanNumber(p.price || p.Price),
          discount: cleanNumber(p.discount || p.Discount)
        });
      }
    }

    const variantMap = new Map();
    for (const v of rawVariants) {
      const pId = cleanString(v.productId);
      const vId = cleanString(v.variantId);
      if (!pId || !vId) continue;

      const priceInfo = priceMap.get(`${pId}_${vId}`) || { mrp: 0, price: 0, discount: 0 };
      
      const variantDoc = {
        variantId: vId,
        color: cleanString(v.color),
        size: cleanString(v.size),
        barcode: cleanString(v.barcode),
        mrp: priceInfo.mrp,
        price: priceInfo.price,
        discount: priceInfo.discount,
        stock: cleanNumber(v.stock || v.Stock)
      };

      if (!variantMap.has(pId)) {
        variantMap.set(pId, new Map());
      }
      
      if (!variantMap.get(pId).has(vId)) {
        variantMap.get(pId).set(vId, variantDoc);
      }
    }

    const processedProductIds = new Set();
    const bulkoPs = [];

    for (const p of rawProducts) {
      const pId = cleanString(p.productId);
      if (!pId) continue;

      if (processedProductIds.has(pId)) continue;
      processedProductIds.add(pId);

      const rawImages = cleanString(p.imageSource);
      const imagesArray = rawImages
        .split(',')
        .map(img => cleanString(img))
        .filter(img => img.length > 0);

      const uniqueImages = [...new Set(imagesArray)];
      const productVariantsMap = variantMap.get(pId);
      const variantsArray = productVariantsMap ? Array.from(productVariantsMap.values()) : [];

      const productName = cleanString(p.name);
      
      // Calculate features and base price/stock
      let basePrice = 0;
      let totalStock = 0;
      const colors = new Set();
      const sizes = new Set();

      variantsArray.forEach(v => {
        if (basePrice === 0 || (v.price > 0 && v.price < basePrice)) {
           basePrice = v.price;
        }
        totalStock += v.stock;
        if (v.color) colors.add(v.color);
        if (v.size) sizes.add(v.size);
      });

      const brandName = cleanString(p.brand);
      const features = [];
      if (brandName) features.push(`Brand: ${brandName}`);
      if (colors.size > 0) features.push(`Colors: ${Array.from(colors).join(', ')}`);
      if (sizes.size > 0) features.push(`Sizes: ${Array.from(sizes).join(', ')}`);
      if (pId) features.push(`Model ID: ${pId}`);
      
      const optionalSpecs = [
         { key: 'Product Details', label: 'Details' },
         { key: 'Warranty', label: 'Warranty' },
         { key: 'Model', label: 'Model' },
         { key: 'Manufacturer', label: 'Manufacturer' },
         { key: 'Manufacturer Customer Care', label: 'Support' },
         { key: 'Conductor Type', label: 'Conductor Type' },
         { key: 'Insulation Type', label: 'Insulation' },
         { key: 'Number Of Cores', label: 'Cores' },
         { key: 'Conductor Material', label: 'Material' },
         { key: 'packing', label: 'Packaging' },
         { key: 'HSNCode', label: 'HSN Code' },
         { key: 'mrp', label: 'MRP' }
      ];

      optionalSpecs.forEach(spec => {
         const val = cleanString(p[spec.key]);
         if (val) features.push(`${spec.label}: ${val}`);
      });

      if (basePrice === 0) {
        basePrice = cleanNumber(p.price1) || cleanNumber(p.mrp) || 0;
      }

      console.log(`Processing product: ${productName || pId}...`);

      const productDoc = {
        productId: pId,
        name: productName,
        description: cleanString(p.description),
        brand: brandName,
        category: cleanString(p.category),
        images: uniqueImages,
        price: basePrice,
        stock: totalStock,
        features: features,
        variants: variantsArray
      };

      // Clean empty root-level fields dynamically
      Object.keys(productDoc).forEach(key => {
        if (productDoc[key] === '' && key !== 'name' && key !== 'category') {
            delete productDoc[key];
        }
      });

      bulkoPs.push({
        updateOne: {
          filter: { productId: pId },
          update: { $set: productDoc },
          upsert: true
        }
      });
    }

    if (bulkoPs.length > 0) {
      console.log(`Executing bulk operation for ${bulkoPs.length} valid products...`);
      // Warning: we didn't specify strict mode bypass here if schema is restrictive. 
      // But Mongoose handles fields well.
      const result = await Product.bulkWrite(bulkoPs);
      console.log('Import completed successfully!');
      console.log(`Matched: ${result.matchedCount} | Inserted: ${result.upsertedCount} | Modified: ${result.modifiedCount}`);
    } else {
      console.log('No valid products found to import.');
    }

    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error('Error during data import:', error);
    await mongoose.connection.close();
    process.exit(1);
  }
};

importData();
