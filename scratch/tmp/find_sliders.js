const https = require('https');

https.get('https://msco.co.in/', res => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    const urls = data.match(/https:\/\/[^"\s]+\.(jpg|jpeg|png|webp)/gi) || [];
    const unique = [...new Set(urls)];
    const slidersAndLogos = unique.filter(u => u.toLowerCase().includes('slider') || u.toLowerCase().includes('banner') || u.toLowerCase().includes('logo'));
    console.log(slidersAndLogos.join('\n'));
  });
});
