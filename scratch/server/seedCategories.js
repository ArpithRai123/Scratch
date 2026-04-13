require('dotenv').config();
const mongoose = require('mongoose');
const Category = require('./models/Category');

const MONGO_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/msco_rebuild';

const CATEGORIES = [
  { name: 'Cement', slug: 'cement', description: 'Top brand cements for solid foundations' },
  { name: 'Tiling', slug: 'tiling', description: 'Premium tiles and adhesives' },
  { name: 'Plywood', slug: 'plywood', description: 'High-quality Plywood, MDF & HDHMR' },
  { name: 'Fevicol', slug: 'fevicol', description: 'Industrial and carpentry adhesives' },
  { name: 'Waterproofing', slug: 'waterproofing', description: 'Advanced waterproofing solutions' },
  { name: 'Painting', slug: 'painting', description: 'Paints, primers, and wall care putty' },
  { name: 'Hinges, Channels & Handles', slug: 'hinges-channels-handles', description: 'Heavy duty architectural hardware' },
  { name: 'Kitchen Systems', slug: 'kitchen-systems', description: 'Kitchen accessories and fittings' },
  { name: 'Wardrobe & Bed Fittings', slug: 'wardrobe-bed-fittings', description: 'Reliable wardrobe mechanisms' },
  { name: 'Door Locks & Hardware', slug: 'door-locks-hardware', description: 'Secure locks and door accessories' },
  { name: 'Wires', slug: 'wires', description: 'Fire retardant electrical wires' },
  { name: 'Switches & Sockets', slug: 'switches-sockets', description: 'Modular switches and cover plates' },
  { name: 'Conduits & GI Boxes', slug: 'conduits-gi-boxes', description: 'Pipes and conceal boxes' },
  { name: 'Lighting', slug: 'lighting', description: 'LED panels and exterior lighting' },
  { name: 'Plumbing', slug: 'plumbing', description: 'CPVC Pipes & Fittings' },
  { name: 'Sanitary & Bath Fittings', slug: 'sanitary-bath-fittings', description: 'Faucets, showers, and sanitaryware' }
];

async function seedCategories() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('Connected to MongoDB.');

    await Category.deleteMany({});
    console.log('Cleared existing categories.');

    const result = await Category.insertMany(CATEGORIES);
    console.log(`Successfully seeded ${result.length} categories.`);
    
    process.exit(0);
  } catch (error) {
    console.error('Error seeding categories:', error);
    process.exit(1);
  }
}

seedCategories();
