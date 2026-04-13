const https = require('https');
const fs = require('fs');

https.get('https://msco.co.in/', res => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    const urls = data.match(/https:\/\/msco\.co\.in\/wp-content\/uploads\/[^"'\s]+\.(jpg|jpeg|png|webp)/gi);
    const unique = [...new Set(urls)];
    fs.writeFileSync('assets.txt', unique.join('\n'));
    console.log('done');
  });
});
