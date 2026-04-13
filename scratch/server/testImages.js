const mongoose = require('mongoose');
mongoose.connect('mongodb://localhost:27017/msco_rebuild').then(async () => {
  const products = await mongoose.connection.db.collection('products').find({ 'images.0': { $exists: true } }).limit(2).toArray();
  products.forEach(p => {
    console.log('Product ID:', p.productId);
    console.log('Images:', p.images);
  });
  process.exit(0);
});
