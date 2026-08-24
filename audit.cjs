const fs = require('fs');
const c = fs.readFileSync('lib/data/products.ts', 'utf8');

// Count products
const idMatches = c.match(/"id":\s*"pranam-/g);
const productCount = idMatches ? idMatches.length : 0;
console.log('Product count:', productCount);

// Count per category
const catMatches = c.match(/"categorySlug":\s*"([^"]+)"/g);
const cats = {};
if (catMatches) {
  catMatches.forEach(m => {
    const cat = m.match(/"([^"]+)"/)[1];
    cats[cat] = (cats[cat] || 0) + 1;
  });
}
console.log('Category counts:', JSON.stringify(cats));

// Sold out
const soldOut = c.match(/"available":\s*false/g);
console.log('Sold out variants:', soldOut ? soldOut.length : 0);

// Shopify CDN
const cdnRefs = c.match(/cdn\.shopify\.com/g);
console.log('Shopify CDN refs:', cdnRefs ? cdnRefs.length : 0);

// Unsplash
const unsplash = c.match(/unsplash/g);
console.log('Unsplash refs:', unsplash ? unsplash.length : 0);

// reviewCount === reviews.length
const reviewCount0 = c.match(/"reviewCount":\s*0/g);
console.log('reviewCount:0 count:', reviewCount0 ? reviewCount0.length : 0);
const reviewsEmpty = c.match(/"reviews":\s*\[\]/g);
console.log('reviews:[] count:', reviewsEmpty ? reviewsEmpty.length : 0);

// SKUs
const skus = c.match(/"sku":\s*"PR-/g);
console.log('SKU count:', skus ? skus.length : 0);

// Materials
const materials = c.match(/"materials":\s*\[/g);
console.log('Materials array count:', materials ? materials.length : 0);

// Default Title
const defaultTitle = c.match(/Default Title/g);
console.log('Default Title:', defaultTitle ? defaultTitle.length : 0);

// Low price items
const prices = c.match(/"price":\s*([\d.]+)/g);
let lowPrice = 0;
let under10 = 0;
if (prices) {
  prices.forEach(p => {
    const val = parseFloat(p.match(/[\d.]+/)[0]);
    if (val >= 3.99 && val <= 6.99) lowPrice++;
    if (val < 10) under10++;
  });
}
console.log('Low price ($3.99-$6.99):', lowPrice);
console.log('Under $10:', under10);

// Image dedup
const imgUrls = c.match(/cdn\.shopify\.com\/[^"\\]+/g);
const imgSet = new Set();
let dupes = 0;
if (imgUrls) {
  imgUrls.forEach(u => {
    if (imgSet.has(u)) dupes++;
    else imgSet.add(u);
  });
}
console.log('Total image URLs:', imgUrls ? imgUrls.length : 0);
console.log('Image duplicates:', dupes);

console.log('\n=== AUDIT RESULT ===');
const issues = [];
if (productCount < 80) issues.push('FAIL: Product count < 80');
if (soldOut && soldOut.length > 0) issues.push('WARN: ' + soldOut.length + ' sold out variants');
if (unsplash && unsplash.length > 0) issues.push('FAIL: Unsplash images found');
if (defaultTitle && defaultTitle.length > 0) issues.push('FAIL: Default Title found');
if (dupes > 0) issues.push('WARN: ' + dupes + ' duplicate images');
if (lowPrice === 0) issues.push('WARN: No $3.99-$6.99 items');
if (issues.length === 0) console.log('ALL PASS');
else issues.forEach(i => console.log(i));
