const https = require('https');

https.get('https://msco.co.in/', (res) => {
  let data = '';
  res.on('data', (chunk) => { data += chunk; });
  res.on('end', () => {
    const urls = data.match(/https:\/\/msco\.co\.in\/wp-content\/uploads\/[^\s"'\)]+\.(jpg|jpeg|png|webp|svg)/gi);
    if (urls) {
      const uniqueUrls = [...new Set(urls)];
      console.log("FOUND URLS:");
      uniqueUrls.forEach(u => console.log(u));
    } else {
      console.log("No URLs found!");
    }
  });
}).on('error', console.error);
