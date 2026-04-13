import { chromium } from 'playwright';
import fs from 'fs';

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  
  let currentUrl = '';
  const pageAssets = {};

  page.on('response', response => {
    const url = response.url();
    if (url.includes('_assets/media/') || url.includes('.jpg') || url.includes('.png') || url.includes('.webp')) {
       if (url.startsWith('https://') && !url.includes('favicon')) {
          if (!pageAssets[currentUrl]) pageAssets[currentUrl] = new Set();
          pageAssets[currentUrl].add(url);
       }
    }
  });

  for(let i=1; i<=7; i++) {
    currentUrl = `page-${i}`;
    console.log(`Scraping ${currentUrl}...`);
    try {
       await page.goto(i === 1 ? 'https://inshastyle.my.canva.site/' : `https://inshastyle.my.canva.site/page-${i}`, { waitUntil: 'networkidle' });
       // scroll down to trigger lazy loads
       await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
       await page.waitForTimeout(3000); 
    } catch (e) {}
  }

  let out = '';
  for(const p in pageAssets) {
    out += `\n--- ${p} ---\n`;
    out += [...pageAssets[p]].join('\n');
  }
  fs.writeFileSync('canva_mapped_assets.txt', out);
  console.log('Mapping complete.');
  await browser.close();
})();
