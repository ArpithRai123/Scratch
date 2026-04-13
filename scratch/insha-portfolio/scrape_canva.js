const https = require('https');
const fs = require('fs');

https.get('https://inshastyle.my.canva.site/', res => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    // Canva sometimes uses _assets/media/ or other patterns
    const urls = data.match(/https:\/\/inshastyle\.my\.canva\.site\/_assets\/media\/[^"'\s]+\.(jpg|jpeg|png|webp)/gi) || [];
    const unique = [...new Set(urls)];
    fs.writeFileSync('canva_latest.txt', unique.join('\n'));
    console.log('done, found ' + unique.length + ' images');
  });
});
