const fs = require('fs');
const https = require('https');

async function scrapeShopify() {
    let allProducts = [];
    let page = 1;
    let hasMore = true;
    
    console.log("Starting to fetch products from home-run.co...");
    
    while (hasMore && page <= 5) { // Limit to 5 pages (1250 products) to be safe
        try {
            const url = `https://home-run.co/products.json?limit=250&page=${page}`;
            console.log(`Fetching ${url}`);
            
            const req = await fetch(url);
            if (!req.ok) throw new Error(`HTTP error! status: ${req.status}`);
            
            const data = await req.json();
            
            if (data.products && data.products.length > 0) {
                allProducts = allProducts.concat(data.products);
                console.log(`Fetched ${data.products.length} products on page ${page}. Total: ${allProducts.length}`);
                page++;
            } else {
                hasMore = false;
            }
        } catch (error) {
            console.error("Error fetching data:", error);
            hasMore = false;
        }
    }
    
    fs.writeFileSync('./homerun_raw.json', JSON.stringify({products: allProducts}, null, 2));
    console.log(`Saved ${allProducts.length} products to homerun_raw.json`);
}

scrapeShopify();
