const fs = require('fs');
const mongoose = require('mongoose');
const Product = require('../models/Product');
const Category = require('../models/Category');
require('dotenv').config({ path: '../.env' });

const MONGO_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/msco_rebuild';

// The 16 Categories
const CATEGORY_MAP = [
  { name: 'Cement', keywords: ['cement', 'putty', 'birla white'] },
  { name: 'Tiling', keywords: ['tile', 'adhesive', 'grout', 'epoxy'] },
  { name: 'Plywood', keywords: ['plywood', 'laminate', 'mdf', 'hdhmr', 'liner', 'board'] },
  { name: 'Fevicol', keywords: ['fevicol', 'adhesive', 'glue', 'pidilite', 'synthetic resin'] },
  { name: 'Waterproofing', keywords: ['waterproof', 'dr. fixit', 'damp', 'sealant'] },
  { name: 'Painting', keywords: ['paint', 'asian paints', 'enamel', 'distemper', 'primer', 'brush', 'roller', 'masking tape', 'putty mixer'] },
  { name: 'Hinges, Channels & Handles', keywords: ['hinge', 'channel', 'handle', 'telescopic', 'drawer slide', 'tower bolt', 'aldrop', 'stopper'] },
  { name: 'Kitchen Systems', keywords: ['kitchen', 'basket', 'tandem', 'pantry', 'corner', 'cutlery'] },
  { name: 'Wardrobe & Bed Fittings', keywords: ['wardrobe', 'bed fitting', 'sliding', 'hydraulic', 'gas pump'] },
  { name: 'Door Locks & Hardware', keywords: ['lock', 'godrej', 'mortise', 'cylindrical', 'padlock', 'door closer', 'hardware'] },
  { name: 'Wires', keywords: ['wire', 'cable', 'polycab', 'finolex', 'havells', 'frls', 'sq mm'] },
  { name: 'Switches & Sockets', keywords: ['switch', 'socket', 'modular', 'plate', 'anchor', 'roma', 'legrand'] },
  { name: 'Conduits & GI Boxes', keywords: ['conduit', 'gi box', 'pvc pipe', 'junction box', 'casing', 'mcb box'] },
  { name: 'Lighting', keywords: ['light', 'led', 'panel', 'bulb', 'downlight', 'tube', 'philips', 'syska'] },
  { name: 'Plumbing', keywords: ['plumbing', 'cpvc', 'upvc', 'pvc', 'pipe', 'tank', 'sintex', 'ashirvad', 'supreme', 'fitting'] },
  { name: 'Sanitary & Bath Fittings', keywords: ['sanitary', 'bath', 'faucet', 'shower', 'tap', 'wash basin', 'commode', 'jaquar', 'hindware'] }
];

function assignCategory(title, tags, type, vendor) {
  const textToSearch = `${title} ${tags.join(' ')} ${type} ${vendor}`.toLowerCase();
  
  for (const cat of CATEGORY_MAP) {
    for (const keyword of cat.keywords) {
      if (textToSearch.includes(keyword)) {
        return cat.name;
      }
    }
  }
  
  // Default fallbacks if no keyword matches perfectly
  if (textToSearch.includes('mesh') || textToSearch.includes('ladder') || textToSearch.includes('tarpaulin')) {
      return 'Hardware';
  }
  return 'Door Locks & Hardware'; // Absolute generic fallback
}

// Quick utility to strip HTML for clean descriptions
function stripHtml(html) {
  if (!html) return '';
  // Basic regex to remove tags
  return html.replace(/<[^>]*>?/gm, ' ')
             .replace(/&nbsp;/g, ' ')
             .replace(/&amp;/g, '&')
             .replace(/\\s+/g, ' ')
             .trim()
             .substring(0, 300) + '...'; // Keep it short enough for grid cards
}

async function seedProducts() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('Connected to MongoDB.');

    // Ensure raw data exists
    if (!fs.existsSync('./homerun_raw.json')) {
        console.log("No homerun_raw.json found! Aborting. Please run scrapeHomeRun.js first.");
        process.exit(1);
    }
    
    console.log('Reading homerun_raw.json...');
    const rawData = JSON.parse(fs.readFileSync('./homerun_raw.json', 'utf-8'));
    const shopifyProducts = rawData.products || [];
    
    console.log(`Found ${shopifyProducts.length} products to process. Clearing old MongoDB products...`);
    await Product.deleteMany({});
    
    const productsToInsert = shopifyProducts.map(p => {
        const category = assignCategory(p.title, p.tags || [], p.product_type, p.vendor);
        const images = p.images ? p.images.map(img => img.src) : [];
        
        let minPrice = 0;
        if (p.variants && p.variants.length > 0) {
            minPrice = parseFloat(p.variants[0].price);
        }

        const variants = (p.variants || []).map(v => ({
            variantId: v.id.toString(),
            color: v.option1 !== 'Default Title' ? v.option1 : '',
            size: v.option2 || '',
            price: parseFloat(v.price) || 0,
            stock: 100 // Synthetic stock
        }));

        const options = (p.options || []).map(o => ({
            name: o.name,
            values: o.values || []
        }));

        // Some basic "features" if needed
        const features = [];
        if (p.vendor) features.push(`Brand: ${p.vendor}`);
        if (p.tags && p.tags.length > 0) features.push(`Tags: ${p.tags.slice(0,3).join(', ')}`);

        return {
            productId: p.id.toString(),
            name: p.title,
            brand: p.vendor,
            description: stripHtml(p.body_html),
            price: minPrice,
            category: category,
            images: images,
            stock: 100,
            features: features,
            options: options,
            variants: variants,
            isVisible: true
        };
    });

    console.log(`Inserting ${productsToInsert.length} mapped products into the database...`);
    await Product.insertMany(productsToInsert);
    console.log('✅ Successfully seeded all HomeRun products! Your catalog is now live.');
    
    process.exit(0);
  } catch (err) {
    console.error('Error during seeding:', err);
    process.exit(1);
  }
}

seedProducts();
