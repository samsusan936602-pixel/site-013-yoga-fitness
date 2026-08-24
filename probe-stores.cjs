const http = require('https');
const fs = require('fs');
const path = require('path');

const stores = [
  'manduka.com', 'yogaoutlet.com', 'gaiam.com', 'yogadesignlab.com',
  'scoria.co', 'bujayoga.com', 'khayayoga.com', 'yogarat.com',
  'crownourcompany.com', 'zenspaproducts.com', 'dristiyoga.com',
  'asanasyoga.com', 'wakelateyoga.com', 'yogapaws.com',
  'liforme.com', 'byoga.com', 'feetup.com', 'yogabody.com',
  'truenorthfloat.com', 'healthandyoga.com', 'yogasuperstore.com',
  'aurorae.com', 'jadeyoga.com', 'huggermugger.com',
  'prana.com', 'victoriasport.com', 'yogainternational.com'
];

function fetchProducts(domain) {
  return new Promise((resolve) => {
    const url = `https://${domain}/products.json?limit=250`;
    const req = http.get(url, { timeout: 15000, headers: { 'User-Agent': 'Mozilla/5.0' } }, (res) => {
      let data = '';
      res.on('data', (c) => data += c);
      res.on('end', () => {
        try {
          const json = JSON.parse(data);
          const count = json.products ? json.products.length : 0;
          console.log(`${domain}: ${res.statusCode} — ${count} products`);
          if (count > 0) {
            const cats = {};
            json.products.forEach(p => {
              const pt = p.product_type || 'unknown';
              cats[pt] = (cats[pt] || 0) + 1;
            });
            const topCats = Object.entries(cats).sort((a,b) => b[1]-a[1]).slice(0, 8).map(([k,v]) => `${k}(${v})`).join(', ');
            console.log(`  Types: ${topCats}`);
          }
          resolve({ domain, status: res.statusCode, count });
        } catch (e) {
          console.log(`${domain}: ${res.statusCode} — parse error: ${e.message}`);
          resolve({ domain, status: res.statusCode, count: 0 });
        }
      });
    });
    req.on('error', (e) => {
      console.log(`${domain}: ERROR — ${e.message}`);
      resolve({ domain, status: 0, count: 0, error: e.message });
    });
    req.on('timeout', () => {
      console.log(`${domain}: TIMEOUT`);
      req.destroy();
      resolve({ domain, status: 0, count: 0, error: 'timeout' });
    });
  });
}

async function main() {
  const results = [];
  // Fetch in batches of 5
  for (let i = 0; i < stores.length; i += 5) {
    const batch = stores.slice(i, i + 5);
    const batchResults = await Promise.all(batch.map(s => fetchProducts(s)));
    results.push(...batchResults);
    await new Promise(r => setTimeout(r, 2000));
  }

  const good = results.filter(r => r.status === 200 && r.count > 10);
  console.log('\n=== GOOD STORES ===');
  good.forEach(s => console.log(`${s.domain}: ${s.count} products`));
}

main();
