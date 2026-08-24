const fs = require('fs');
const path = require('path');
const https = require('https');

// Read current products.ts
const productsTs = fs.readFileSync('lib/data/products.ts', 'utf8');
const startIdx = productsTs.indexOf('export const products');
const arrStart = productsTs.indexOf('[', startIdx);
const arrEnd = productsTs.lastIndexOf(']');
const products = eval(productsTs.slice(arrStart, arrEnd + 1));

console.log('Products:', products.length);

// Check what's already downloaded
const destDir = path.join(__dirname, 'public', 'products');
const existing = new Set();
if (fs.existsSync(destDir)) {
  for (const f of fs.readdirSync(destDir)) {
    if (fs.statSync(path.join(destDir, f)).size > 1000) {
      existing.add(f);
    }
  }
}
console.log('Already downloaded:', existing.size);

// Build mapping and find what needs downloading
const imageMap = new Map(); // origUrl -> localPath
const toDownload = []; // [url, filename]

for (const p of products) {
  for (let i = 0; i < p.images.length; i++) {
    const orig = p.images[i];
    if (imageMap.has(orig)) continue;
    const ext = (orig.match(/\.(jpg|jpeg|png|webp)(\?|$)/i) || [, 'jpg'])[1].toLowerCase();
    const filename = `${p.id}-${i}.${ext}`;
    imageMap.set(orig, `/products/${filename}`);
    if (!existing.has(filename)) {
      toDownload.push([orig, filename]);
    }
  }
}

console.log('Need to download:', toDownload.length);

function download(url, dest) {
  return new Promise((resolve) => {
    const fullUrl = url.startsWith('http') ? url : 'https://' + url;
    const file = fs.createWriteStream(dest);
    const req = https.get(fullUrl, { timeout: 15000, headers: { 'User-Agent': 'Mozilla/5.0' } }, (res) => {
      if (res.statusCode !== 200) { file.close(); fs.unlink(dest, () => {}); resolve(false); return; }
      res.pipe(file);
      file.on('finish', () => { file.close(); resolve(true); });
    });
    req.on('error', () => { try { file.close(); fs.unlink(dest, () => {}); } catch(e){} resolve(false); });
    req.on('timeout', () => { req.destroy(); try { file.close(); fs.unlink(dest, () => {}); } catch(e){} resolve(false); });
  });
}

async function main() {
  let ok = 0, fail = 0;

  // Download in batches of 8
  for (let i = 0; i < toDownload.length; i += 8) {
    const batch = toDownload.slice(i, i + 8);
    const results = await Promise.all(batch.map(async ([url, filename]) => {
      const dest = path.join(destDir, filename);
      const r = await download(url, dest);
      return r;
    }));
    for (const r of results) { if (r) ok++; else fail++; }
    process.stdout.write(`\r${i + batch.length}/${toDownload.length} | OK:${ok} FAIL:${fail}`);
    await new Promise(r => setTimeout(r, 300));
  }

  console.log(`\nDownload: ${ok} ok, ${fail} fail`);

  // Now rewrite products.ts — replace CDN URLs with local paths where file exists
  for (const p of products) {
    p.images = p.images.map(orig => {
      const localPath = imageMap.get(orig);
      if (!localPath) return orig;
      const filename = localPath.split('/').pop();
      if (existing.has(filename) || fs.existsSync(path.join(destDir, filename))) {
        return localPath;
      }
      return orig; // keep CDN if no local file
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

  // Stats
  const verify = fs.readFileSync('lib/data/products.ts', 'utf8');
  const localCount = (verify.match(/\/products\//g) || []).length;
  const cdnCount = (verify.match(/cdn\.shopify\.com/g) || []).length;
  console.log('Local paths:', localCount);
  console.log('CDN refs remaining:', cdnCount);
  console.log('DONE');
}

main().catch(e => { console.error(e); process.exit(1); });
