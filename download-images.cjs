const fs = require('fs');
const path = require('path');
const https = require('https');

const productsTs = fs.readFileSync('lib/data/products.ts', 'utf8');
const startIdx = productsTs.indexOf('export const products');
const arrStart = productsTs.indexOf('[', startIdx);
const arrEnd = productsTs.lastIndexOf(']');
const arrStr = productsTs.slice(arrStart, arrEnd + 1);
const products = eval(arrStr);

console.log('Products:', products.length);

const imageMap = new Map();
for (const p of products) {
  for (let i = 0; i < p.images.length; i++) {
    const orig = p.images[i];
    if (!imageMap.has(orig)) {
      const ext = (orig.match(/\.(jpg|jpeg|png|webp)(\?|$)/i) || [, 'jpg'])[1].toLowerCase();
      imageMap.set(orig, `/products/${p.id}-${i}.${ext}`);
    }
  }
}
console.log('Unique images:', imageMap.size);

const destDir = path.join(__dirname, 'public', 'products');
if (!fs.existsSync(destDir)) fs.mkdirSync(destDir, { recursive: true });

function download(url, dest) {
  return new Promise((resolve) => {
    const fullUrl = url.startsWith('http') ? url : 'https://' + url;
    const file = fs.createWriteStream(dest);
    const req = https.get(fullUrl, { timeout: 15000, headers: { 'User-Agent': 'Mozilla/5.0' } }, (res) => {
      if (res.statusCode !== 200) { file.close(); fs.unlink(dest, () => {}); resolve(false); return; }
      res.pipe(file);
      file.on('finish', () => { file.close(); resolve(true); });
    });
    req.on('error', () => { file.close(); fs.unlink(dest, () => {}); resolve(false); });
    req.on('timeout', () => { req.destroy(); file.close(); fs.unlink(dest, () => {}); resolve(false); });
  });
}

async function main() {
  const entries = [...imageMap.entries()];
  let success = 0, fail = 0;
  const failed = [];
  const succeeded = new Set();

  for (let i = 0; i < entries.length; i++) {
    const [origUrl, localPath] = entries[i];
    const filename = localPath.split('/').pop();
    const dest = path.join(destDir, filename);
    if (fs.existsSync(dest) && fs.statSync(dest).size > 1000) {
      success++; succeeded.add(origUrl);
    } else {
      const ok = await download(origUrl, dest);
      if (ok) { success++; succeeded.add(origUrl); }
      else { fail++; failed.push(origUrl); }
    }
    if (i % 20 === 0) process.stdout.write(`\rProgress: ${i}/${entries.length} | OK: ${success} | FAIL: ${fail}`);
    if (i % 5 === 0) await new Promise(r => setTimeout(r, 100));
  }

  console.log(`\n\nDone. Success: ${success}, Failed: ${fail}`);

  // Rewrite products.ts with local paths (only for successfully downloaded images)
  for (const p of products) {
    p.images = p.images.map(orig => {
      if (succeeded.has(orig)) return imageMap.get(orig);
      return orig; // keep CDN URL if download failed
    });
  }

  const ts = `// Auto-generated — images localized to /products/
// Total products: ${products.length}
// Generated: ${new Date().toISOString()}

export interface ProductVariant {
  id: string;
  title: string;
  price: number;
  available: boolean;
  material: string;
  size: string;
}

export interface Product {
  id: string;
  title: string;
  handle: string;
  price: number;
  compareAtPrice?: number;
  description: string;
  categorySlug: string;
  images: string[];
  rating: number;
  reviewCount: number;
  reviews: never[];
  variants: ProductVariant[];
  sku: string;
  materials: string[];
  specs: Record<string, string>;
  tags: string[];
}

export const products: Product[] = ${JSON.stringify(products, null, 2)};

export const allProducts = products;
`;

  fs.writeFileSync('lib/data/products.ts', ts);

  const verify = fs.readFileSync('lib/data/products.ts', 'utf8');
  const localCount = (verify.match(/\/products\//g) || []).length;
  const cdnCount = (verify.match(/cdn\.shopify\.com/g) || []).length;
  console.log('Local paths:', localCount);
  console.log('CDN refs remaining:', cdnCount);
}

main().catch(e => { console.error(e); process.exit(1); });
