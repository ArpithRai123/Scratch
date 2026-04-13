const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config();
const Product = require('./models/Product');
const Category = require('./models/Category');

// Image extensions to look for
const VALID_EXTENSIONS = ['.jpg', '.jpeg', '.png', '.svg'];

// Known brand images to ignore from product seeding (they might be logos or banners)
const LOGOS_AND_BANNERS = [
  'ABB.jpg', 'ALMONARD.jpg', 'AMERICAN.jpg', 'AUTOMBERG.jpg', 'Berger.jpg', 'Bosch-1.jpg', 'Bosch-2.jpg',
  'Brands_logos.jpg', 'Brands_logos-1.jpg', 'Brands_logos-2.jpg', 'CRI_pumps.jpg', 'Chint-Industrial-Controls.jpg',
  'Dormakaba.jpg', 'Dorset.jpg', 'Dunex.jpg', 'Ebco.jpg', 'JK.jpg', 'LAPP_Kable.jpg', 'LS.jpg', 'Ozone.jpg',
  'Polycab.jpg', 'RRKabel.jpg', 'Sugatsune.jpg', 'TC.jpg', 'USHA.jpg', 'allen-cooper.jpg', 'anchor.jpg', 
  'ashirvad.jpg', 'asian_paints.jpg', 'assa.jpg', 'astral.jpg', 'bajaj.jpg', 'bosch.jpg', 'cera.jpg', 
  'crompton.jpg', 'dulux-paints.jpg', 'duravit.jpg', 'esab.jpg', 'euronics.jpg', 'finolex.jpg', 'finolexlogo.jpg', 
  'fluke.jpg', 'godrej.jpg', 'grohe.jpg', 'grundfos.jpg', 'hafele.jpg', 'havells.jpg', 'havells_new.jpg', 
  'hindware.jpg', 'honeywell.jpg', 'indigo.jpg', 'indoasean.jpg', 'jaquar.jpg', 'kajaria.jpg', 'karam.jpg', 
  'kei-cable.jpg', 'kimberly.jpg', 'kirloskar.jpg', 'klite.jpg', 'kohler.jpg', 'legrand.jpg', 'midas.jpg', 
  'nippon.jpg', 'osram.jpg', 'parryware.jpg', 'philips.jpg', 'prince.jpg', 'roca.jpg', 'schneider.jpg', 
  'siemens.jpg', 'stanley.jpg', 'suguna.jpg', 'supreme.jpg', 'syska.jpg', 'taparia.jpg', 'teamc.jpg', 
  'tiger.jpg', 'venus.jpg', 'yale.jpg', 'Banner', 'banner', 'slider', 'logo', 'bg'
];

// Helper to check if file is likely a product image
const isProductImage = (filename) => {
  const ext = path.extname(filename).toLowerCase();
  if (!VALID_EXTENSIONS.includes(ext)) return false;
  
  // Exclude known logos/banners
  for (const lb of LOGOS_AND_BANNERS) {
    if (filename.toLowerCase().includes(lb.toLowerCase())) {
      return false;
    }
  }
  
  // Exclude generic/structural images
  const excludes = ['001-', '404', 'JJ-', 'cert', 'img', 'v1', 'v2', 'v3', 'v4', 'v5', 'veneer'];
  for (const ex of excludes) {
    if (filename.startsWith(ex)) return false;
  }
  
  return true;
};

// Simple heuristic to assign a category based on keywords in filename
const determineCategory = (filename) => {
  const lowerName = filename.toLowerCase();
  if (lowerName.includes('light') || lowerName.includes('bulb') || lowerName.includes('led')) return 'LED Lights';
  if (lowerName.includes('wire') || lowerName.includes('cabl') || lowerName.includes('pvc')) return 'Wires and Cables';
  if (lowerName.includes('switch') || lowerName.includes('mc') || lowerName.includes('rc') || lowerName.includes('db')) return 'Protection Devices';
  if (lowerName.includes('pipe') || lowerName.includes('plumb') || lowerName.includes('sanitar') || lowerName.includes('tap')) return 'Plumbing & Pipes';
  if (lowerName.includes('paint') || lowerName.includes('brush') || lowerName.includes('color')) return 'Paints & Finishes';
  if (lowerName.includes('fan')) return 'Fans';
  if (lowerName.includes('motor') || lowerName.includes('pump')) return 'Motors & Pumps';
  if (lowerName.includes('safe') || lowerName.includes('glove') || lowerName.includes('helmet')) return 'Safety Equipment';
  if (lowerName.includes('tool') || lowerName.includes('drill')) return 'Power Tools';
  return 'Uncategorized infrastructure';
};

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/msco_rebuild');
    console.log('Connected to MongoDB');

    // Wipe existing data (optional, but good for clean start)
    await Product.deleteMany({});
    console.log('Cleared existing products');

    const imageDir = path.join(__dirname, 'MahendraSales', 'images');
    const files = fs.readdirSync(imageDir);

    console.log(`Found ${files.length} total files in directory.`);
    
    let productsAdded = 0;

    for (const file of files) {
      if (isProductImage(file)) {
        // Base name without extension, e.g., "mcb-miniature-circuit-breaker"
        const baseName = path.parse(file).name;
        
        // Convert to readable name: "Mcb Miniature Circuit Breaker"
        const readableName = baseName
          .split(/[-_]/)
          .map(word => word.charAt(0).toUpperCase() + word.slice(1))
          .join(' ');
          
        const categoryMatch = determineCategory(baseName);

        const newProduct = new Product({
          name: readableName || 'Generic Industrial Product',
          description: `High quality ${categoryMatch.toLowerCase()} sourced directly from certified manufacturers. Ideal for commercial and residential infrastructure projects.`,
          price: Math.floor(Math.random() * 5000) + 100, // Dummy pricing
          category: categoryMatch,
          images: [`/MahendraSales/images/${file}`], // Path frontend will fetch from
          stock: Math.floor(Math.random() * 100) + 10,
          features: [
            'Durable construction',
            'ISO certified quality standard',
            '1-year manufacturer warranty'
          ]
        });

        await newProduct.save();
        productsAdded++;
      }
    }

    console.log(`Successfully seeded ${productsAdded} products from local images.`);
    
    // Also seed the categories to ensure they exist for the frontend filter
    const uniqueCategories = await Product.distinct('category');
    await Category.deleteMany({});
    for (const cat of uniqueCategories) {
      await new Category({ name: cat, slug: cat.toLowerCase().replace(/[^a-z0-9]+/g, '-') }).save();
    }
    console.log(`Seeded ${uniqueCategories.length} categories.`);

  } catch (error) {
    console.error('Seeding error:', error);
  } finally {
    mongoose.connection.close();
    process.exit(0);
  }
};

seedDatabase();
