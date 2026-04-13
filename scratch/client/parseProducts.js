import fs from 'fs';

const html = fs.readFileSync('products_raw.html', 'utf8');

const categoryRegex = /<div class="ps-section__product">[\s\S]*?dataimg="([^"]+)" alt="([^"]+)"[\s\S]*?<h2><a[^>]+>([^<]+)<\/a><\/h2>[\s\S]*?<div class="jk-banner-product-list-info[^>]+>[\s\S]*?<ul>([\s\S]*?)<\/ul>/g;

const products = [];
let match;

while ((match = categoryRegex.exec(html)) !== null) {
  const image = match[1];
  // const altAttr = match[2];
  const categoryName = match[3];
  const ulHtml = match[4];
  
  const itemRegex = /<li[^>]*><a[^>]+>([^<]+)<\/a><\/li>/g;
  const items = [];
  let itemMatch;
  while ((itemMatch = itemRegex.exec(ulHtml)) !== null) {
    items.push(itemMatch[1].trim());
  }
  
  products.push({
    category: categoryName.trim(),
    image: image,
    items: items
  });
}

// Add the 3 explicit products with details/prices at the bottom
const dataRefRegex = /dataref1\s*=\s*eval\(\[(.*?)\]\);/s;
const dataRefMatch = dataRefRegex.exec(html);
if (dataRefMatch) {
  try {
    // The eval contains trailing commas before closing brackets which makes strict JSON.parse fail
    let jsonStr = '[' + dataRefMatch[1] + ']';
    // Fix trailing commas
    jsonStr = jsonStr.replace(/,\]/g, ']').replace(/,\s*}/g, '}');
    const parsed = JSON.parse(jsonStr);
    
    products.push({
      category: "Featured Deals",
      image: parsed[0].img_path1,
      items: parsed.map(p => p.prd_name + (p.prd_price ? " (" + p.prd_price.replace(/&nbsp;/g, ' ') + ")" : ""))
    });
  } catch(e) { console.error("Could not parse dataref", e); }
}

fs.writeFileSync('src/data/mockProducts.json', JSON.stringify(products, null, 2));
console.log('Saved src/data/mockProducts.json with ' + products.length + ' categories.');
