import puppeteer from 'puppeteer';

async function run() {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  
  page.on('console', msg => console.log('LOG:', msg.text()));
  page.on('pageerror', err => console.log('ERROR:', err.toString()));
  
  try {
      await page.goto('http://localhost:5173/products', { waitUntil: 'networkidle0', timeout: 15000 });
      
      const countText = await page.evaluate(() => {
          const el = document.querySelector('h2 + p');
          return el ? el.innerText : 'Count element not found';
      });
      
      const productCards = await page.evaluate(() => {
          return document.querySelectorAll('.group.relative.bg-white').length;
      });
      
      console.log("TEXT ON PAGE:", countText);
      console.log("CARDS RENDERED:", productCards);
      
  } catch (e) {
      console.log("Navigation error:", e.message);
  }

  await browser.close();
}

run();
