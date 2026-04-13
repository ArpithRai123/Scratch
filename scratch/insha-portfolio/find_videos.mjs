import { chromium } from 'playwright';
import fs from 'fs';

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  
  page.on('response', response => {
    const url = response.url();
    if (url.match(/\.(mp4|webm|mov|gif)/i) || response.headers()['content-type']?.includes('video')) {
       console.log(`FOUND VIDEO ON PAGE:`, url);
       fs.appendFileSync('canva_videos.txt', url + '\n');
    }
  });

  for(let i=1; i<=7; i++) {
    const target = (i === 1) ? 'https://inshastyle.my.canva.site/' : `https://inshastyle.my.canva.site/page-${i}`;
    console.log(`Checking ${target}...`);
    try {
       await page.goto(target, { waitUntil: 'networkidle' });
       await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
       await page.waitForTimeout(2000); 
    } catch (e) {}
  }

  console.log('Video scan complete.');
  await browser.close();
})();
