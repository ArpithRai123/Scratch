require('dotenv').config();
const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');
const Product = require('../models/Product');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/msco_rebuild';
const SOURCE_FILE = path.join(__dirname, '../homerun_raw.json');

const BRAND_KEYWORDS = [
  'Asian Paints',
  'Birla White',
  'MYK Laticrete',
  'Dr. Fixit',
  'UltraTech',
  'Ashirvad',
  'Philips',
  'Hettich',
  'Greenply',
  'Archidply',
  'Action Tesa',
  'Bathla',
  'Merino',
  'Polycab',
  'Finolex',
  'Legrand',
  'Anchor',
  'Supreme',
  'Godrej',
  'Century',
  'Jaquar',
  'Ebco',
  'Roff',
  'VIP',
  'JSW',
  'Ramco',
  'Maha',
  'WD 40',
  'DOWSIL',
  'Tenax',
  'Futura',
  'Viking',
  'Fevicol',
  'Araldite',
];

const ENTITY_MAP = {
  '&nbsp;': ' ',
  '&amp;': '&',
  '&quot;': '"',
  '&#39;': "'",
  '&rsquo;': "'",
  '&lsquo;': "'",
  '&ndash;': '-',
  '&mdash;': '-',
  '&hellip;': '...',
};

function decodeHtmlEntities(value) {
  let output = String(value || '');
  Object.entries(ENTITY_MAP).forEach(([entity, replacement]) => {
    output = output.split(entity).join(replacement);
  });
  return output;
}

function normalizeText(value) {
  return decodeHtmlEntities(value)
    .replace(/\u00a0/g, ' ')
    .replace(/Â/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function toPlainText(html) {
  if (!html) return '';

  return normalizeText(
    decodeHtmlEntities(html)
      .replace(/<\s*br\s*\/?>/gi, '\n')
      .replace(/<\/(p|div|li|h1|h2|h3|h4|h5|h6|tr|ul|ol|table)>/gi, '\n')
      .replace(/<li[^>]*>/gi, '\n')
      .replace(/<\/td>\s*<td[^>]*>/gi, ': ')
      .replace(/<\/th>\s*<th[^>]*>/gi, ': ')
      .replace(/<[^>]+>/g, ' ')
      .replace(/\r/g, '')
  );
}

function uniqueStrings(items) {
  return [...new Set(items.filter(Boolean).map((item) => normalizeText(item)).filter(Boolean))];
}

function inferBrand(product) {
  const haystack = normalizeText([product.title, ...(product.tags || [])].join(' ')).toLowerCase();

  for (const brand of BRAND_KEYWORDS) {
    if (new RegExp(`\\b${escapeRegex(brand.toLowerCase())}\\b`, 'i').test(haystack)) {
      return brand === 'WD 40' ? 'WD-40' : brand;
    }
  }

  return normalizeText(product.vendor) || '';
}

function inferCategory(product) {
  const tags = (product.tags || []).map((tag) => normalizeText(tag).toLowerCase());
  const haystack = normalizeText([product.title, ...(product.tags || [])].join(' ')).toLowerCase();
  const has = (...terms) => terms.some((term) => haystack.includes(term));
  const hasTag = (...terms) => terms.some((term) => tags.includes(term.toLowerCase()));

  if (hasTag('hidden') || has('unloading service')) return null;
  if (
    hasTag('Tiling') ||
    has('tile adhesive', 'tile grout', 'grout', 'tiling', 'tile accessories', 'tile trim', 'spacer', 'notch trowel', 'levelling clip', 'wedge', 'soft-face mallet', 'soft face mallet')
  ) return 'Tiling';
  if (
    hasTag('Waterproofing') ||
    has('waterproof', 'water proof', 'damp proof', 'damp-proof', 'wp primer', 'dr. fixit', 'terracotta damp', 'weather proofing', 'protection sheet')
  ) return 'Waterproofing';
  if (
    hasTag('Painting', 'Paint') ||
    has('paint', 'primer', 'putty', 'emulsion', 'enamel', 'wall care', 'putty mixer', 'painting', 'plaster trowel')
  ) return 'Painting';
  if (
    hasTag('Fevicol') ||
    has('fevicol', 'araldite', 'wood adhesive', 'adhesive', 'epoxy adhesive', 'super glue', 'sealant', 'mastic', 'metal paste', 'silicone', 'wd 40')
  ) return 'Fevicol';
  if (
    hasTag('Plywood') ||
    has('plywood', 'mdf', 'hdhmr', 'laminate', 'laminates', 'liner', 'boilo', 'board', 'veneer', 'greenply', 'merino', 'archidply', 'action tesa', 'pvc skirting')
  ) return 'Plywood';
  if (
    hasTag('Cement') ||
    has('cement', 'opc 53', 'ppc', 'white cement', 'birla white', 'ultratech', 'ramco', 'jsw', 'maha')
  ) return 'Cement';
  if (
    hasTag('Switches & Sockets') ||
    has('switches & sockets', 'switch socket', 'modular switch', 'socket', 'bell push', 'switches')
  ) return 'Switches & Sockets';
  if (
    hasTag('Conduits & Accessories') ||
    has('conduit', 'gi box', 'junction box', 'pvc tube', 'cable tie', 'mcb', 'distribution', 'rccb', 'surface box', 'back box', 'mounting plate', 'casing capping', 'spot light box', 'fan box', 'bar saddle')
  ) return 'Conduits & GI Boxes';
  if (
    hasTag('Wires & Electrical') ||
    has('wire', 'wires', 'cable', 'speaker cable', 'speaker / av cable', 'frls', 'frls-h', 'house wire', 'electrical spring')
  ) return 'Wires';
  if (
    hasTag('Kitchen Systems') ||
    has('kitchen systems', 'waste bin', 'tandem box', 'bottle pull out', 'wicker basket', 'cutlery tray', 'thali basket', 'plate basket', 'corner unit', 'pantry', 'pullout', 'drip tray', 'cup & saucer', 'kitchen basket', 'magic corner', 'larder', 'cargo', 'pulldown system', 'shutter grill', 'anti skid mat', 'plate/glass tray')
  ) return 'Kitchen Systems';
  if (
    hasTag('Wardrobe Fittings', 'Wardrobe Accessories') ||
    has('wardrobe', 'bed fitting', 'wardrobe rail', 'liftor', 'hanger lift', 'trouser', 'tie rack', 'bi-fold door system', 'eurolift')
  ) return 'Wardrobe & Bed Fittings';
  if (
    hasTag('Door Locks', 'Door Hardware') ||
    has('door lock', 'main door lock', 'deadbolt', 'cylindrical lock', 'door hardware', 'door viewer', 'door stopper', 'tower bolt', 'door closer', 'ladder', 'spirit level', 'hacksaw blade', 'chakka')
  ) return 'Door Locks & Hardware';
  if (
    hasTag('Hardware & Fittings') ||
    has('hinge', 'channel', 'drawer runner', 'drawer channel', 'handle', 'profile handle', 'cabinet hinge', 'soft close hinge', 'telescopic', 'hinges', 'handles & profiles', 'gas pump', 'shelf support', 'door stiffener', 'support pin', 'bracket', 'cabinet edge', 'push open', 'screws', 'nails')
  ) return 'Hinges, Channels & Handles';
  if (
    has('cpvc', 'upvc', 'plumbing', 'ball valve', 'elbow', 'tee', 'pipe', 'pipes and fittings', 'solvent cement', 'tank', 'ashirvad', 'adapter', 'end cap', 'end plug', 'vip pvc solvent')
  ) return 'Plumbing';
  if (
    has('sanitary', 'bath fitting', 'faucet', 'shower', 'wash basin', 'closet', 'urinal', 'toilet', 'health faucet', 'tap', 'sink', 'drain', 'stop cock', 'flush cock', 'tissue paper holder', 'bottle trap')
  ) return 'Sanitary & Bath Fittings';
  if (
    has('lighting', 'led', 'panel light', 'bulb', 'flood light', 'batten', 'downlight', 'strip light', 'exhaust fan', 'heat sink profile', 'luminor', 'cob light', 'surface light', 'astraspot', 'fan cover', 'light linear')
  ) return 'Lighting';

  return null;
}

function truncateDescription(value, maxLength = 1800) {
  if (value.length <= maxLength) return value;
  const cutoff = value.slice(0, maxLength);
  const lastBreak = Math.max(cutoff.lastIndexOf('. '), cutoff.lastIndexOf('! '), cutoff.lastIndexOf('? '));
  return `${cutoff.slice(0, lastBreak > 400 ? lastBreak + 1 : maxLength).trim()}...`;
}

function extractFeatures(html, product, brand, category, options) {
  const lines = toPlainText(html)
    .split('\n')
    .map((line) => normalizeText(line))
    .filter(Boolean);

  const features = [];
  const seen = new Set();

  const addFeature = (value) => {
    const feature = normalizeText(value);
    if (!feature || seen.has(feature.toLowerCase())) return;
    seen.add(feature.toLowerCase());
    features.push(feature);
  };

  lines.forEach((line) => {
    if (!line.includes(':')) return;
    const [rawKey, ...rawValueParts] = line.split(':');
    const key = normalizeText(rawKey.replace(/[^a-zA-Z0-9 /&()-]/g, ''));
    const value = normalizeText(rawValueParts.join(':'));

    if (!key || !value) return;
    if (key.length > 40 || value.length > 160) return;
    if (/^(quick answer|why buy from|returns|exchange policy|faq|product highlights)$/i.test(key)) return;

    addFeature(`${key}: ${value}`);
  });

  if (brand && !/^home[\s-]?run$/i.test(brand)) {
    addFeature(`Brand: ${brand}`);
  }

  addFeature(`Category: ${category}`);

  const firstVariant = (product.variants || [])[0];
  if (firstVariant?.sku) {
    addFeature(`SKU: ${normalizeText(firstVariant.sku)}`);
  }

  options.forEach((option) => {
    addFeature(`${option.name}: ${option.values.slice(0, 8).join(', ')}`);
  });

  return features.slice(0, 12);
}

function parseNumber(value) {
  const numeric = Number(value);
  return Number.isFinite(numeric) ? numeric : 0;
}

function buildOptions(rawOptions) {
  return (rawOptions || [])
    .map((option) => ({
      name: normalizeText(option.name),
      values: uniqueStrings(option.values || []),
    }))
    .filter((option) => option.name && option.values.length > 0)
    .filter(
      (option) =>
        !(
          option.name.toLowerCase() === 'title' &&
          option.values.length === 1 &&
          option.values[0].toLowerCase() === 'default title'
        )
    );
}

function buildVariants(product, options) {
  const rawVariants = product.variants || [];

  if (!rawVariants.length) return [];
  if (!options.length && rawVariants.length === 1) return [];

  return rawVariants
    .map((variant) => {
      let size = '';
      let color = '';
      const rawValues = [variant.option1, variant.option2, variant.option3].map((value) => normalizeText(value));

      options.forEach((option, index) => {
        const optionValue = rawValues[index];
        if (!optionValue || optionValue.toLowerCase() === 'default title') return;

        const optionName = option.name.toLowerCase();
        if (/color|colour|finish|shade/.test(optionName)) {
          color = color || optionValue;
        } else if (!size) {
          size = optionValue;
        } else if (!color) {
          color = optionValue;
        }
      });

      if (!size && !color && rawValues[0] && rawValues[0].toLowerCase() !== 'default title') {
        size = rawValues[0];
      }

      const price = parseNumber(variant.price);
      const mrp = parseNumber(variant.compare_at_price) || price;
      const discount = mrp > price && price > 0 ? Math.round(((mrp - price) / mrp) * 100) : 0;

      return {
        variantId: String(variant.id),
        color,
        size,
        barcode: normalizeText(variant.sku),
        mrp,
        price,
        discount,
        stock: variant.available === false ? 0 : 1,
      };
    })
    .filter((variant) => variant.variantId);
}

function collectImages(product) {
  const topLevel = (product.images || []).map((image) => image?.src);
  const variantImages = (product.variants || []).map((variant) => variant?.featured_image?.src);
  return uniqueStrings([...topLevel, ...variantImages]);
}

async function importHomeRunProducts() {
  try {
    if (!fs.existsSync(SOURCE_FILE)) {
      throw new Error(`Source file not found: ${SOURCE_FILE}`);
    }

    const raw = JSON.parse(fs.readFileSync(SOURCE_FILE, 'utf8'));
    const products = Array.isArray(raw.products) ? raw.products : [];

    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB.');
    console.log(`Preparing ${products.length} HomeRun products...`);

    await Product.deleteMany({});
    console.log('Cleared existing products.');

    const operations = [];
    let importedCount = 0;
    let skippedCount = 0;

    products.forEach((product) => {
      const category = inferCategory(product);
      if (!category) {
        skippedCount += 1;
        return;
      }

      const name = normalizeText(product.title);
      if (!name) {
        skippedCount += 1;
        return;
      }

      const brand = inferBrand(product);
      const options = buildOptions(product.options);
      const variants = buildVariants(product, options);
      const images = collectImages(product);
      const description = truncateDescription(toPlainText(product.body_html));

      const fallbackPrice = parseNumber((product.variants || [])[0]?.price);
      const priceCandidates = variants.map((variant) => variant.price).filter((price) => price > 0);
      const price = priceCandidates.length ? Math.min(...priceCandidates) : fallbackPrice;
      const stock = variants.length
        ? variants.reduce((total, variant) => total + (variant.stock || 0), 0)
        : (product.variants || []).some((variant) => variant.available !== false) ? 1 : 0;

      const productDoc = {
        productId: String(product.id),
        brand,
        name,
        description,
        price,
        category,
        images,
        stock,
        features: extractFeatures(product.body_html, product, brand, category, options),
        options,
        variants,
      };

      operations.push({
        insertOne: {
          document: productDoc,
        },
      });
      importedCount += 1;
    });

    if (!operations.length) {
      console.log('No valid HomeRun products were found to import.');
      return;
    }

    const result = await Product.bulkWrite(operations, { ordered: false });
    console.log(`Imported ${result.insertedCount || importedCount} products.`);
    console.log(`Skipped ${skippedCount} products.`);
  } catch (error) {
    console.error('HomeRun import failed:', error);
    process.exitCode = 1;
  } finally {
    await mongoose.connection.close().catch(() => {});
  }
}

importHomeRunProducts();
