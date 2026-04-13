const mongoose = require('mongoose');

mongoose.connect('mongodb://localhost:27017/mahendra-sales').then(async () => {
  const Product = require('./models/Product');

  const allCats = await Product.aggregate([
    { $group: { _id: '$category', count: { $sum: 1 } } },
    { $sort: { count: -1 } }
  ]);
  console.log('=== All Categories ===');
  allCats.forEach(c => console.log(`  "${c._id}": ${c.count}`));

  // sample products
  const sample = await Product.find({}).limit(5).lean();
  console.log('\n=== Sample Products ===');
  sample.forEach(p => console.log(JSON.stringify({
    name: (p.name || '').substring(0, 60),
    brand: p.brand,
    category: p.category,
    subCategory: p.subCategory
  })));

  // Check for anything theroly-related (broader search)
  const theroly = await Product.find({
    $or: [
      { name: { $regex: /ther/i } },
      { category: { $regex: /ther/i } }
    ]
  }).limit(5).lean();
  console.log('\n=== Ther* matches ===');
  theroly.forEach(p => console.log(JSON.stringify({ name: (p.name||'').substring(0,60), cat: p.category })));

  mongoose.disconnect();
});
