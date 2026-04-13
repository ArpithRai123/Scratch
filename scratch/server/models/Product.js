Mongoose = require('mongoose');

const variantSchema = new Mongoose.Schema({
  variantId: { type: String, required: true },
  color: { type: String, default: '' },
  size: { type: String, default: '' },
  barcode: { type: String, default: '' },
  mrp: { type: Number, default: 0 },
  price: { type: Number, default: 0 },
  discount: { type: Number, default: 0 },
  stock: { type: Number, default: 0 }
}, { _id: false });

const productSchema = new Mongoose.Schema({
  productId: { type: String, unique: true, sparse: true },
  brand: { type: String },
  name: { type: String, required: true },
  description: { type: String },
  price: { type: Number },
  category: { type: String, required: true }, // Simple string reference for MVP matching
  images: [{ type: String }],
  stock: { type: Number, default: 0 },
  features: [{ type: String }],
  options: [{
    name: { type: String, required: true }, // e.g., 'Size', 'Wattage', 'Length'
    values: [{ type: String }] // e.g., ['1.5 sq mm', '2.5 sq mm']
  }],
  variants: [variantSchema],
  isVisible: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now }
});

module.exports = Mongoose.model('Product', productSchema);
