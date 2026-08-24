const http = require('http');
const routes = [
  '/', '/shop', '/shop?cat=yoga-mats', '/cart', '/checkout', '/search',
  '/login', '/register', '/account', '/about', '/contact', '/faq',
  '/practice-guides', '/privacy', '/terms', '/shipping', '/returns',
  '/refund', '/warranty', '/cookie-policy', '/prop65', '/accessibility',
  '/api/products', '/api/categories', '/api/search?q=mat',
  '/sitemap.xml', '/robots.txt'
];
let done = 0;
let fail = 0;
routes.forEach(function(r) {
  const req = http.get({hostname:'127.0.0.1', port:3213, path:r, timeout:30000}, function(res) {
    if (res.statusCode !== 200) { fail++; console.log('FAIL ' + res.statusCode + ' ' + r); }
    else { console.log('OK ' + res.statusCode + ' ' + r); }
    res.on('data', function(){});
    res.on('end', function() {
      done++;
      if (done === routes.length) { console.log('\nTotal: ' + routes.length + ' Failed: ' + fail); process.exit(0); }
    });
  });
  req.on('timeout', function() { fail++; console.log('TIMEOUT ' + r); req.destroy(); done++; if (done === routes.length) { console.log('\nTotal: ' + routes.length + ' Failed: ' + fail); process.exit(0); } });
  req.on('error', function(e) { fail++; console.log('ERROR ' + r + ' ' + e.message); done++; if (done === routes.length) { console.log('\nTotal: ' + routes.length + ' Failed: ' + fail); process.exit(0); } });
});
