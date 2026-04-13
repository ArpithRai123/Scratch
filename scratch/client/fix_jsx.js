const fs = require('fs');
const files = [
  'c:/Users/MICROSOFT/.gemini/antigravity/scratch/client/src/pages/Products.jsx',
];

files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  // replace backslash-backtick with backtick
  content = content.replace(/\\`/g, '`');
  // replace backslash-dollar with dollar
  content = content.replace(/\\\$/g, '$');
  fs.writeFileSync(file, content);
  console.log('Fixed', file);
});
