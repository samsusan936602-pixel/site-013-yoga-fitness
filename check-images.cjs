const fs = require('fs');
const https = require('https');

const c = fs.readFileSync('lib/data/products.ts', 'utf8');
const m = c.match(/cdn\.shopify\.com[^"\\]+/g);
if (!m) { console.log('No Shopify URLs found'); process.exit(1); }

console.log('Total image URLs:', m.length);
console.log('\nFirst 5 original URLs:');
m.slice(0, 5).forEach(u => console.log(' ', u));

// Test the shopifyImageUrl function
function shopifyImageUrl(url, width, height) {
  if (!url || !url.includes('cdn.shopify.com')) return url;
  if (url.match(/_\d+x\d*\./)) return url;
  var sizeSuffix = height ? '_' + width + 'x' + height : '_' + width + 'x' + width;
  var extMatch = url.match(/\.(jpg|jpeg|png|webp|gif|svg)(\?|$)/i);
  if (!extMatch) return url;
  var ext = extMatch[1];
  var queryStart = extMatch.index + extMatch[0].length;
  var base = url.slice(0, extMatch.index + extMatch[0].lastIndexOf(ext) + ext.length);
  var query = url.slice(queryStart);
  return base + sizeSuffix + '.' + ext + query;
}

console.log('\nFirst 5 optimized URLs (600x600):');
m.slice(0, 5).forEach(u => console.log(' ', shopifyImageUrl(u, 600)));

// Test if a few URLs actually load
function checkUrl(url) {
  return new Promise(function(resolve) {
    var req = https.get(url, { timeout: 10000, headers: { 'User-Agent': 'Mozilla/5.0' } }, function(res) {
      resolve({ status: res.statusCode, url: url });
    });
    req.on('error', function(e) { resolve({ status: 0, error: e.message, url: url }); });
    req.on('timeout', function() { req.destroy(); resolve({ status: 0, error: 'timeout', url: url }); });
  });
}

async function main() {
  console.log('\n=== Testing URL accessibility ===');
  
  // Test original URLs
  for (var i = 0; i < 3; i++) {
    var url = 'https://' + m[i];
    var result = await checkUrl(url);
    console.log('ORIGINAL:', result.status, result.error || '', url.substring(0, 80));
  }
  
  // Test optimized URLs
  for (var i = 0; i < 3; i++) {
    var opt = shopifyImageUrl('https://' + m[i], 600);
    var result = await checkUrl(opt);
    console.log('OPTIMIZED:', result.status, result.error || '', opt.substring(0, 80));
  }
  
  // Check URL pattern — some Shopify URLs have format like:
  // cdn.shopify.com/s/files/1/XXXX/XXXX/files/image.jpg
  // cdn.shopify.com/s/files/1/XXXX/XXXX/products/image.jpg
  console.log('\nURL path patterns:');
  var patterns = {};
  m.forEach(function(u) {
    var p = u.replace(/cdn\.shopify\.com/, '');
    var seg = p.split('/').slice(0, 5).join('/');
    patterns[seg] = (patterns[seg] || 0) + 1;
  });
  Object.entries(patterns).forEach(function(e) { console.log('  ' + e[1] + 'x  ' + e[0]); });
}

main();
