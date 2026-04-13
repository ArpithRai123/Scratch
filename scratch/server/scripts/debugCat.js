const mongoose = require('mongoose');
const Product = require('../models/Product');
mongoose.connect('mongodb://localhost:27017/msco_rebuild').then(async () => {
    const products = await Product.find({ category: 'Wires' }).limit(10);
    for(let p of products) {
        console.log(`- [${p.category}] ${p.name} (Brand: ${p.brand})`);
    }
    process.exit(0);
});
