require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const mongoose = require('mongoose');

const MONGO_URI = 'mongodb://localhost:27017/msco_rebuild';

async function fixHomerunBrand() {
  await mongoose.connect(MONGO_URI);
  console.log('Connected to MongoDB');

  const db = mongoose.connection.db;
  const collection = db.collection('products');

  // Find all HomeRun variants (case-insensitive)
  const before = await collection.countDocuments({
    brand: { $regex: /homerun/i }
  });
  console.log(`Found ${before} products with HomeRun brand`);

  // Replace all HomeRun variants with MSCO
  const result = await collection.updateMany(
    { brand: { $regex: /homerun/i } },
    { $set: { brand: 'MSCO' } }
  );

  console.log(`Updated ${result.modifiedCount} products from HomeRun → MSCO`);

  // Also fix any "home run" (with space)
  const result2 = await collection.updateMany(
    { brand: { $regex: /home\s+run/i } },
    { $set: { brand: 'MSCO' } }
  );
  if (result2.modifiedCount > 0) {
    console.log(`Also updated ${result2.modifiedCount} products with "Home Run" (spaced)`);
  }

  await mongoose.disconnect();
  console.log('Done!');
}

fixHomerunBrand().catch(err => {
  console.error(err);
  process.exit(1);
});
