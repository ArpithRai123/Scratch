const mongoose = require('mongoose');
require('dotenv').config();
const Product = require('../models/Product');

// Helper to find common prefix
const getCommonPrefix = (str1, str2) => {
  let matched = '';
  // Split by spaces
  const parts1 = str1.split(' ');
  const parts2 = str2.split(' ');
  const minLen = Math.min(parts1.length, parts2.length);
  for (let i = 0; i < minLen; i++) {
    if (parts1[i].toLowerCase() === parts2[i].toLowerCase()) {
      matched += (i === 0 ? '' : ' ') + parts1[i];
    } else {
      break;
    }
  }
  return matched;
};

// Heuristic to extract the differing string from the end of a title
const extractVariantValue = (title, baseName) => {
  const diff = title.substring(baseName.length).trim();
  // Clean up leading dashes or common separators
  return diff.replace(/^[-–\s]+/, '');
};

const autoGroupProducts = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/msco_rebuild');
    console.log('Connected to MongoDB for variant grouping...');
    
    // Group logic: Get all products
    const products = await Product.find({});
    console.log(`Analyzing ${products.length} products...`);
    
    // Since we don't have deeply robust NLP, we will use a basic grouping heuristic
    // For every category, we find items that share the first 2-3 significant words in their title
    // e.g. "Finolex 1.5 sq mm Wire", "Finolex 2.5 sq mm Wire" might not share prefix if length is in the middle.
    // However, looking at the dataset like "12W IRIS SLIM SQUARE LED PANEL", "15W IRIS..."
    // Let's implement a heuristic rule for the most common use cases (Wattage, Length, Gauge)
    
    const extractionRegexes = [
      { type: 'Wattage', regex: /(\d+\.?\d*)\s*(W|w|Watt|Watts)\b/i },
      { type: 'Size', regex: /(\d+\.?\d*)\s*(sq mm|sqmm|mm|inch|ft|feet|m|meter)\b/i },
      { type: 'Phase', regex: /(Single Phase|Three Phase|1 Phase|3 Phase)\b/i }
    ];
    
    const groups = new Map(); // key: baseName -> value: array of products
    
    for (const p of products) {
       // if it already has variants populated, skip
       if (p.variants && p.variants.length > 0) continue;
       
       let baseName = p.name;
       let variantInfo = null;
       
       // Try to extract known dimension/variant markers
       for (const rule of extractionRegexes) {
          const match = p.name.match(rule.regex);
          if (match) {
             variantInfo = {
                type: rule.type,
                value: match[0],
                // Base name is original name without the variant string
                baseNameCand: p.name.replace(rule.regex, '').trim().replace(/\s+/g, ' ').replace(/^[-]+|[-]+$/g, '').trim()
             };
             break; // stop at first match
          }
       }
       
       if (variantInfo) {
          // It has a clear variant marker
          baseName = variantInfo.baseNameCand;
          p.extractedVariant = variantInfo;
       }
       
       // To form groups, we strictly group by Category + the resolved baseName 
       // (or first 2 words if no extraction rule worked but we want to catch similar endings)
       
       const groupKey = `${p.category}|||${baseName.toLowerCase()}`;
       
       if (!groups.has(groupKey)) {
          groups.set(groupKey, []);
       }
       groups.get(groupKey).push(p);
    }
    
    let groupedCount = 0;
    
    // Now process the grouped mapping
    for (const [groupKey, children] of groups.entries()) {
       if (children.length > 1) {
          console.log(`Found Group: ${groupKey.split('|||')[1]} with ${children.length} variants.`);
          
          const parent = children[0];
          
          // Determine the option type
          const dominantOptionType = children.map(c => c.extractedVariant?.type).filter(Boolean)[0] || 'Option';
          
          let unifiedProduct = new Product({
             name: parent.extractedVariant ? parent.extractedVariant.baseNameCand : parent.name,
             description: parent.description,
             category: parent.category,
             features: parent.features,
             images: parent.images,
             price: parent.price, // Base price representation
             options: [{
               name: dominantOptionType,
               values: []
             }],
             variants: []
          });
          
          for (let i = 0; i < children.length; i++) {
             const child = children[i];
             // If we couldn't extract beautifully, fall back to differences in name or just "Option 1, 2..."
             let variantVal = child.extractedVariant?.value || child.name.replace(unifiedProduct.name, '').trim() || `Variant ${i+1}`;
             
             if (!unifiedProduct.options[0].values.includes(variantVal)) {
                 unifiedProduct.options[0].values.push(variantVal);
             }
             
             unifiedProduct.variants.push({
                variantId: child._id.toString(), // Use old ID or generate new
                size: dominantOptionType === 'Size' ? variantVal : '',
                price: child.price || parent.price,
                stock: child.stock || Math.floor(Math.random() * 50),
                attributeName: variantVal // Custom unstructured capture just in case
             });
          }
          
          await unifiedProduct.save();
          // Remove child products
          for (const c of children) {
             await Product.deleteOne({_id: c._id});
          }
          
          groupedCount++;
       }
    }
    
    console.log(`Processing complete. Created ${groupedCount} unified parent products and removed redundant children.`);
  } catch (err) {
    console.error('Error grouping products:', err);
  } finally {
    mongoose.connection.close();
    process.exit(0);
  }
};

autoGroupProducts();
