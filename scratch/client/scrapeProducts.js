import fs from 'fs';
async function run() {
  try {
    const url = 'https://www.mahendrasalescorp.com/products-and-services.html';
    const res = await fetch(url);
    const html = await res.text();
    fs.writeFileSync('products_raw.html', html);
    console.log('Saved products_raw.html, length: ' + html.length);
  } catch (e) {
    console.error(e);
  }
}
run();
