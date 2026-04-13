import * as cheerio from 'cheerio';
import fs from 'fs';

async function deepScrape() {
    console.log("Reading categories from led-flood-light.html...");
    const rawHTML = fs.readFileSync('led-flood-light.html', 'utf-8');
    const $ = cheerio.load(rawHTML);
    
    const categoryLinks = [];
    $('.sbar > li > div > a').each((i, el) => {
        const catNode = $(el);
        const url = catNode.attr('href');
        let catName = catNode.text().trim();
        // Remove trailing numbers in parentheses like "LED Flood Light (6)"
        catName = catName.replace(/\s*\(\d+\)$/, '');
        
        if (url && url.endsWith('.html') && catName) {
            categoryLinks.push({ name: catName, url: 'https://www.mahendrasalescorp.com/' + url });
        }
    });

    console.log(`Found ${categoryLinks.length} categories.`);
    
    // Deduplicate array
    const uniqueCats = Array.from(new Map(categoryLinks.map(c => [c.url, c])).values());
    console.log(`Unique categories: ${uniqueCats.length}`);

    const allDetailedProducts = [];

    // Process them
    for (const cat of uniqueCats) {
        try {
            console.log(`Fetching ${cat.name} (${cat.url})...`);
            const res = await fetch(cat.url);
            const html = await res.text();
            const $page = cheerio.load(html);
            
            const detailedItems = [];
            
            // Look for products on the page (section.pdp_img_txt)
            $page('section.pdp_img_txt').each((i, el) => {
                const section = $page(el);
                
                // Get title
                const title = section.find('h3 span').text().trim() || section.find('h3').text().trim();
                
                // Get image
                let image = "";
                const imgNode = section.find('.pdp_img_pic img');
                if (imgNode.length > 0) {
                    image = imgNode.attr('data-bimg') || imgNode.attr('dataimg') || imgNode.attr('src');
                }
                
                // Get price if available
                const priceMatch = section.find('.pdp_prc_cta .fw-price').text().replace(/\s+/g, ' ').trim();
                const price = priceMatch || null;
                
                // Get specifications table
                const specs = [];
                section.find('table.tbl tbody tr').each((j, tr) => {
                    const key = $page(tr).find('td').eq(0).text().trim();
                    const value = $page(tr).find('td').eq(1).text().trim();
                    if (key && value) {
                        specs.push({ key, value });
                    }
                });
                
                // Get description paragraph
                let desc = section.find('.tbl_dn').text().trim();
                // cleanup weird invisible characters
                desc = desc.replace(/[\u00A0-\u9999<>\&]/g, function(i) { return ''; }).replace(/\s\s+/g, ' ');
                
                if (title && image) {
                    detailedItems.push({
                        title,
                        image,
                        price,
                        specs,
                        description: desc || "Premium industrial electrical supply suitable for high-durability projects."
                    });
                }
            });
            
            if (detailedItems.length > 0) {
                allDetailedProducts.push({
                    category: cat.name,
                    url: cat.url,
                    items: detailedItems
                });
                console.log(` -> Found ${detailedItems.length} items for ${cat.name}`);
            } else {
                console.log(` -> No items found for ${cat.name}`);
            }
            
        } catch (err) {
            console.error(`Error scraping ${cat.url}`, err.message);
        }
    }
    
    console.log("Writing to src/data/detailedProducts.json ...");
    fs.writeFileSync('src/data/detailedProducts.json', JSON.stringify(allDetailedProducts, null, 2));
    console.log("Deep Scrape complete!");
}

deepScrape();
