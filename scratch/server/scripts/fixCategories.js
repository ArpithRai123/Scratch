const mongoose = require('mongoose');
const Product = require('../models/Product');
require('dotenv').config({ path: '../.env' });

const MONGO_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/msco_rebuild';

// More refined and strictly ordered mapping logic.
// IMPORTANT: Place more specific/composite matches BEFORE general ones.
// e.g., "conduit pipe" before "frls", "cable tie" before "cable", "chicken wire" before "wire"
const CATEGORY_MAP = [
  // Exclusions that contain wire/cable but are NOT electrical wires
  { name: 'Door Locks & Hardware', keywords: ['chicken wire', 'wire mesh', 'cable tie', 'mesh', 'ladder', 'tarpaulin', 'lock', 'mortise', 'cylindrical', 'padlock', 'door closer', 'deadbolt', 'latch', 'godrej', 'yale', 'dorset'] },
  
  // Conduits should capture pipes before wires captures "frls"
  { name: 'Conduits & GI Boxes', keywords: ['conduit', 'gi box', 'junction box', 'casing', 'capping', 'circular box', 'bend'] },
  
  // Electrical
  { name: 'Switches & Sockets', keywords: ['switch', 'socket', 'modular ', 'plate', 'regulator', 'dimmer', 'bell push', 'mcb', 'rccb', 'distribution board', 'db ', 'indicator'] },
  { name: 'Lighting', keywords: ['led', 'panel', 'bulb', 'tube', 'luminaire', 'batten', 'downlighter', 'spotlight', 'street light', 'flood light', 'syska', 'philips'] },
  
  // Wiring & Cables (Now safe to match generic terms)
  { name: 'Wires', keywords: ['wire ', ' wire', 'frls', 'sq mm', 'sqmm', 'cable ', 'core ', 'core,'] },
  
  // Plumbing & Bath
  { name: 'Sanitary & Bath Fittings', keywords: ['sanitary', 'bath', 'faucet', 'shower', 'tap ', 'wash basin', 'commode', 'wc', 'urinal', 'cistern', 'jaquar', 'hindware'] },
  { name: 'Plumbing', keywords: ['plumbing', 'cpvc', 'upvc', 'pvc pipe', 'tank', 'fitting', 'elbow', 'tee', 'reducer', 'coupling', 'valve', 'ball valve', 'ashirvad'] },
  
  // Construction & Civil
  { name: 'Waterproofing', keywords: ['waterproof', 'damp', 'sealant', 'crack filler', 'roof coating', 'dr. fixit', 'fosroc'] },
  { name: 'Cement', keywords: ['cement', 'putty ', 'birla white', 'wall care', 'ultratech', 'dalmia'] },
  { name: 'Tiling', keywords: ['tile adhesive', 'grout', 'epoxy grout', 'spacer', 'kajaria', 'somany'] },
  
  // Hardware & Wood
  { name: 'Plywood', keywords: ['plywood', 'laminate', 'mdf', 'hdhmr', 'blockboard', 'veneer', 'mica', 'greenply', 'century'] },
  { name: 'Fevicol', keywords: ['fevicol', 'synthetic resin', 'wood adhesive', 'marine adhesive', 'heatx', 'sh', 'pidilite'] },
  { name: 'Painting', keywords: ['paint', 'enamel', 'distemper', 'primer', 'brush', 'roller', 'masking tape', 'thinner', 'emulsion', 'asian paints', 'berger'] },
  
  // Fittings & Kitchen
  { name: 'Kitchen Systems', keywords: ['kitchen', 'basket', 'tandem', 'pantry', 'cutlery', 'pull out', 'carousel'] },
  { name: 'Wardrobe & Bed Fittings', keywords: ['wardrobe', 'bed fitting', 'hydraulic', 'gas pump'] },
  { name: 'Hinges, Channels & Handles', keywords: ['hinge', 'channel', 'handle', 'telescopic', 'drawer slide', 'tower bolt', 'aldrop', 'stopper', 'knob', 'concealed hinge', 'hettich'] }
];

const BRAND_CATEGORY_HINT = {
    'polycab': 'Wires', 'finolex': 'Wires', 
    'anchor': 'Switches & Sockets', 'legrand': 'Switches & Sockets', 'roma': 'Switches & Sockets',
    'supreme': 'Plumbing', 'ebco': 'Hinges, Channels & Handles'
};

async function fixCategories() {
   await mongoose.connect(MONGO_URI);
   const products = await Product.find({});
   let updated = 0;
   
   for (let p of products) {
      const textToSearch = ` ${p.name.toLowerCase()} ${p.brand ? p.brand.toLowerCase() : ''} `;
      let matchedCategory = null;
      
      // 1. Strict keyword match (Order matters!)
      for (const cat of CATEGORY_MAP) {
         if (cat.keywords.some(k => textToSearch.includes(k.toLowerCase()))) {
            matchedCategory = cat.name;
            break;
         }
      }
      
      // 2. Brand hint
      if (!matchedCategory && p.brand) {
          const brandHint = Object.keys(BRAND_CATEGORY_HINT).find(b => textToSearch.includes(b));
          if (brandHint) matchedCategory = BRAND_CATEGORY_HINT[brandHint];
      }
      
      // 3. Fallbacks
      if (!matchedCategory) {
          if (p.category) {
              matchedCategory = p.category; // Keep existing
          } else {
              matchedCategory = 'Door Locks & Hardware'; 
          }
      }
      
      if (p.category !== matchedCategory) {
         p.category = matchedCategory;
         await p.save();
         updated++;
      }
   }
   console.log(`Re-categorized ${updated} products with STRICT rules.`);
   process.exit(0);
}

fixCategories().catch(console.error);
