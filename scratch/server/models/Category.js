const Mongoose = require('mongoose');

const categorySchema = new Mongoose.Schema({
  name: { type: String, required: true, unique: true },
  slug: { type: String, required: true, unique: true },
  description: { type: String },
  image: { type: String },
  createdAt: { type: Date, default: Date.now }
});

module.exports = Mongoose.model('Category', categorySchema);
