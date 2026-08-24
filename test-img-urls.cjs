const fs = require('fs');
const https = require('https');

function shopifyImageUrl(url, width, height) {
  if (!url || !url.includes('cdn.shopify.com')) return url;
  if (url.match(/_\d+x\d*\.(jpg|jpeg|png|webp|gif)/i)) return url;
  var extMatch = url.match(/\.(jpg|jpeg|png|webp|gif)(\?|$)/i);
  if (!extMatch) return url;
  var ext = extMatch[1].toLowerCase();
  var extIndex = extMatch.index;
  var sizeSuffix = height ? '_' + width + 'x' + height : '_' + width + 'x' + width;
  var before = url.slice(0, extIndex);
  var after = url.slice(extIndex + extMatch[1].length);
  return before + sizeSuffix + '.' + ext + after;
}

var c = fs.readFileSync('lib/data/products.ts', 'utf8');
var m = c.match(/cdn\.shopify\.com[^"\\]+/g);
if (!m) { console.log('No URLs found'); process.exit(1); }

var testUrls = m.slice(0, 5).map(function(u) {
  return shopifyImageUrl('https://' + u, 600);
});

console.log('Optimized URLs:');
testUrls.forEach(function(u) { console.log('  ', u); });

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
  for (var i = 0; i < testUrls.length; i++) {
    var r = await checkUrl(testUrls[i]);
    console.log(r.status, r.error || '', testUrls[i].substring(0, 120));
  }
}
main();
