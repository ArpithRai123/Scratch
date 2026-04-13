import fs from 'fs';

async function scrape() {
  const res = await fetch('https://inshastyle.my.canva.site/');
  const text = await res.text();
  const urls = text.match(/https:\/\/inshastyle\.my\.canva\.site\/_assets\/media\/[^"'\s]+\.(jpg|jpeg|png|webp)/gi) || [];
  const unique = [...new Set(urls)];
  fs.writeFileSync('canva_latest.txt', unique.join('\n'));
  console.log('done, found ' + unique.length + ' images');
}

scrape();
