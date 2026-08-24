const https = require('https');
const fs = require('fs');
const path = require('path');

const STORES = [
  'manduka.com', 'yogadesignlab.com', 'gaiam.com',
  'liforme.com', 'jadeyoga.com', 'huggermugger.com',
  'yogapaws.com', 'yogabody.com', 'aurorae.com',
  'byoga.com', 'prana.com'
];

function fetchAllPages(domain) {
  return new Promise(async (resolve) => {
    let allProducts = [];
    let page = 1;
    let keepGoing = true;

    while (keepGoing && page <= 3) {
      try {
        const batch = await fetchPage(domain, page);
        if (batch.length === 0) { keepGoing = false; }
        else {
          allProducts.push(...batch);
          if (batch.length < 250) keepGoing = false;
          page++;
          await new Promise(r => setTimeout(r, 1500));
        }
      } catch (e) {
        keepGoing = false;
      }
    }
    resolve(allProducts);
  });
}

function fetchPage(domain, page) {
  return new Promise((resolve, reject) => {
    const url = `https://${domain}/products.json?limit=250&page=${page}`;
    const req = https.get(url, { timeout: 15000, headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' } }, (res) => {
      let data = '';
      res.on('data', (c) => data += c);
      res.on('end', () => {
        try {
          const json = JSON.parse(data);
          resolve(json.products || []);
        } catch (e) {
          resolve([]);
        }
      });
    });
    req.on('error', (e) => resolve([]));
    req.on('timeout', () => { req.destroy(); resolve([]); });
  });
}

// Blacklist keywords for non-yoga/fitness products
const BLACKLIST = [
  'gift card', 'e-gift', 'digital', 'subscription', 'membership',
  'class pass', 'workshop', 'training course', 'certification',
  'apparel', 'legging', 'tank', 'shirt', 'pants', 'jacket',
  'hoodie', 'sports bra', 'top ', 'dress', 'sock', 'underwear',
  'water bottle', 'bottle', 'headband', 'hair tie',
  'book', 'dvd', 'cd ', 'poster', 'sticker', 'decal',
  'cleaning', 'cleaner', 'wash', 'spray', 'wipe',
  'mat bag', 'bag', 'tote', 'purse', 'backpack',
  'jewelry', 'bracelet', 'necklace', 'earring', 'ring',
  'candle', 'incense', 'diffuser', 'oil', 'aromatherapy',
  'supplement', 'vitamin', 'protein', 'powder',
  'bundle', 'set ', 'combo', 'combined listing'
];

// Keep some of these out of blacklist for specific categories
const KEEP_KEYWORDS = ['yoga mat', 'mat towel', 'foam roller', 'resistance band', 'yoga block', 'yoga strap', 'yoga wheel', 'bolster', 'yoga bag', 'mat carrier', 'mat strap'];

function isBlacklisted(title, productType) {
  const t = (title + ' ' + (productType || '')).toLowerCase();
  // Check if it matches keep keywords first
  for (const kw of KEEP_KEYWORDS) {
    if (t.includes(kw)) return false;
  }
  for (const bl of BLACKLIST) {
    if (t.includes(bl)) return true;
  }
  return false;
}

function categorize(product) {
  const t = (product.title + ' ' + (product.product_type || '')).toLowerCase();
  const variants = product.variants || [];

  if (t.includes('mat') && !t.includes('mat towel') && !t.includes('mat bag') && !t.includes('mat strap') && !t.includes('mat carrier')) {
    return 'yoga-mats';
  }
  if (t.includes('towel') && t.includes('mat')) return 'yoga-mats';
  if (t.includes('towel')) return 'bags-accessories';

  if (t.includes('block') || t.includes('strap') || t.includes('bolster') || t.includes('wheel') || t.includes('prop')) {
    return 'props-blocks';
  }

  if (t.includes('band') || t.includes('loop') || t.includes('tube')) {
    return 'resistance-bands';
  }

  if (t.includes('roller') || t.includes('massage') || t.includes('recovery') || t.includes('ball') && t.includes('massage')) {
    return 'foam-rollers';
  }

  if (t.includes('bag') || t.includes('carrier') || t.includes('strap') || t.includes('towel') || t.includes('accessor')) {
    return 'bags-accessories';
  }

  return null;
}

function inferMaterial(product) {
  const t = (product.title + ' ' + (product.variants || []).map(v => v.title).join(' ')).toLowerCase();

  if (t.includes('cork')) return 'Cork';
  if (t.includes('rubber')) return 'Natural Rubber';
  if (t.includes('foam')) return 'EVA Foam';
  if (t.includes('cotton') || t.includes('organic cotton')) return 'Organic Cotton';
  if (t.includes('hemp')) return 'Hemp';
  if (t.includes('microfiber')) return 'Microfiber';
  if (t.includes('polyester')) return 'Polyester';
  if (t.includes('nylon')) return 'Nylon';
  if (t.includes('tpu')) return 'TPU';
  if (t.includes('silicone')) return 'Silicone';
  if (t.includes('bamboo')) return 'Bamboo';
  if (t.includes('abs')) return 'ABS Plastic';
  if (t.includes('wood')) return 'Wood';
  if (t.includes('metal') || t.includes('steel') || t.includes('aluminum')) return 'Metal';
  if (t.includes('pvc') || t.includes('pvc-free')) return 'PVC-Free TPE';
  if (t.includes('tpe')) return 'TPE';
  if (t.includes('polyurethane')) return 'Polyurethane';

  // Try body_html
  const body = (product.body_html || '').toLowerCase();
  if (body.includes('natural rubber')) return 'Natural Rubber';
  if (body.includes('cork')) return 'Cork';
  if (body.includes('eva foam')) return 'EVA Foam';
  if (body.includes('organic cotton')) return 'Organic Cotton';
  if (body.includes('microfiber')) return 'Microfiber';
  if (body.includes('polyurethane')) return 'Polyurethane';

  // Category-based defaults
  const cat = categorize(product);
  if (cat === 'yoga-mats') return 'Natural Rubber';
  if (cat === 'props-blocks') return 'Cork';
  if (cat === 'resistance-bands') return 'Natural Latex';
  if (cat === 'foam-rollers') return 'EVA Foam';
  if (cat === 'bags-accessories') return 'Microfiber';

  return 'Eco-Friendly Composite';
}

function generateSpecs(product) {
  const t = product.title.toLowerCase();
  const cat = categorize(product);
  const specs = {};

  // Thickness for mats
  if (cat === 'yoga-mats') {
    if (t.includes('5mm') || t.includes('5 mm')) specs['Thickness'] = '5mm';
    else if (t.includes('4mm') || t.includes('4 mm')) specs['Thickness'] = '4mm';
    else if (t.includes('3mm') || t.includes('3 mm')) specs['Thickness'] = '3mm';
    else if (t.includes('6mm') || t.includes('6 mm')) specs['Thickness'] = '6mm';
    else if (t.includes('1.5mm') || t.includes('travel')) specs['Thickness'] = '1.5mm';
    else if (t.includes('extra thick') || t.includes('thick')) specs['Thickness'] = '6mm+';
    else specs['Thickness'] = 'Standard 4.7mm';

    if (t.includes('travel')) specs['Type'] = 'Travel Mat';
    else if (t.includes('combo')) specs['Type'] = 'Combo Mat (Mat + Towel)';
    else if (t.includes('infinity') || t.includes('extra long') || t.includes('extra wide')) specs['Type'] = 'Extended Size';
    else specs['Type'] = 'Studio Mat';

    if (t.includes('grip') || t.includes('non-slip') || t.includes('non slip')) specs['Grip'] = 'Dual-Layer Non-Slip';
    if (t.includes('alignment') || t.includes('guide')) specs['Alignment'] = 'Alignment Markings';
  }

  if (cat === 'props-blocks') {
    if (t.includes('block')) {
      specs['Type'] = 'Yoga Block';
      if (t.includes('cork')) specs['Material'] = 'Cork';
      else if (t.includes('foam')) specs['Material'] = 'EVA Foam';
      else if (t.includes('wood') || t.includes('bamboo')) specs['Material'] = 'Bamboo';
    }
    if (t.includes('strap') || t.includes('belt')) {
      specs['Type'] = 'Yoga Strap';
      specs['Length'] = '8ft Standard';
    }
    if (t.includes('bolster')) {
      specs['Type'] = 'Yoga Bolster';
      specs['Fill'] = 'Organic Buckwheat';
    }
    if (t.includes('wheel')) {
      specs['Type'] = 'Yoga Wheel';
      specs['Diameter'] = '12 inch';
    }
  }

  if (cat === 'resistance-bands') {
    if (t.includes('loop')) specs['Type'] = 'Loop Band';
    else if (t.includes('tube')) specs['Type'] = 'Tube Band';
    else specs['Type'] = 'Resistance Band';

    if (t.includes('set')) specs['Resistance Levels'] = '5 Levels (Light to X-Heavy)';
    else specs['Resistance Levels'] = 'Medium';
    specs['Material'] = 'Natural Latex';
  }

  if (cat === 'foam-rollers') {
    if (t.includes('ball')) {
      specs['Type'] = 'Massage Ball';
      specs['Diameter'] = '2.5-4 inch';
    } else {
      specs['Type'] = 'Foam Roller';
      specs['Length'] = t.includes('12') || t.includes('short') ? '12 inch' : t.includes('36') || t.includes('long') ? '36 inch' : '18 inch';
    }
    specs['Density'] = t.includes('soft') ? 'Soft' : t.includes('firm') || t.includes('deep') ? 'Firm' : 'Medium';
  }

  if (cat === 'bags-accessories') {
    if (t.includes('towel')) {
      specs['Type'] = 'Yoga Towel';
      specs['Size'] = t.includes('hand') ? 'Hand Towel' : 'Mat Size (24"x68")';
    } else if (t.includes('bag') || t.includes('carrier')) {
      specs['Type'] = 'Mat Carrier';
      specs['Fits'] = 'Standard + Thick Mats';
    }
  }

  return specs;
}

function getImages(product) {
  const imgs = (product.images || []).map(i => i.src).filter(s => s && s.includes('cdn.shopify.com'));
  return [...new Set(imgs)]; // dedupe
}

function getVariants(product) {
  const cat = categorize(product);
  const variants = (product.variants || []).filter(v => {
    const title = (v.title || '').toLowerCase();
    // Filter out international variants
    return !title.includes(' uk') && !title.includes(' de') && !title.includes(' nordic') &&
           !title.includes(' fr') && !title.includes(' nd') && !title.includes(' iso');
  });

  if (variants.length === 0) {
    // Create single variant
    return [{
      id: `${product.id}-0`,
      title: 'One Size',
      price: parseFloat(product.variants?.[0]?.price || '0'),
      available: true,
      material: inferMaterial(product),
      size: 'One Size'
    }];
  }

  return variants.map((v, idx) => {
    const vTitle = (v.title || '').toLowerCase();
    let size = 'One Size';
    let material = inferMaterial(product);

    // Try to extract size from variant title
    if (vTitle.includes('small') || vTitle.includes(' sm')) size = 'Small';
    else if (vTitle.includes('medium') || vTitle.includes(' md')) size = 'Medium';
    else if (vTitle.includes('large') || vTitle.includes(' lg')) size = 'Large';
    else if (vTitle.includes('x-large') || vTitle.includes('xl')) size = 'X-Large';
    else if (vTitle.match(/\d+\s*(mm|inch|in|cm)/)) {
      const m = vTitle.match(/\d+\s*(mm|inch|in|cm)/);
      if (m) size = m[0];
    }

    // Try to extract material from variant title
    if (vTitle.includes('cork')) material = 'Cork';
    else if (vTitle.includes('rubber')) material = 'Natural Rubber';
    else if (vTitle.includes('foam')) material = 'EVA Foam';
    else if (vTitle.includes('teal') || vTitle.includes('blue') || vTitle.includes('black') || vTitle.includes('purple') || vTitle.includes('grey') || vTitle.includes('gray') || vTitle.includes('green') || vTitle.includes('pink') || vTitle.includes('red') || vTitle.includes('orange') || vTitle.includes('yellow')) {
      // Color variant — material stays as product-level
      // but if title has color, could be a colorway
    }

    return {
      id: `${product.id}-${idx}`,
      title: v.title === 'Default Title' ? 'One Size' : (v.title || 'One Size'),
      price: parseFloat(v.price || '0'),
      available: v.available !== false,
      material,
      size
    };
  });
}

async function main() {
  const allRaw = [];
  const seen = new Set();

  for (const domain of STORES) {
    console.log(`Fetching ${domain}...`);
    const products = await fetchAllPages(domain);
    console.log(`  Got ${products.length} products`);

    for (const p of products) {
      if (seen.has(p.handle)) continue;
      seen.add(p.handle);

      // Filter sold out (all variants unavailable)
      const variants = p.variants || [];
      if (variants.length > 0 && variants.every(v => v.available === false)) {
        continue;
      }

      // Filter blacklisted
      if (isBlacklisted(p.title, p.product_type)) continue;

      // Must have images
      const imgs = getImages(p);
      if (imgs.length < 1) continue;

      // Must have price > 0
      const minPrice = Math.min(...variants.map(v => parseFloat(v.price || '0')));
      if (minPrice <= 0) continue;

      // Must categorize
      const cat = categorize(p);
      if (!cat) continue;

      allRaw.push({ ...p, _category: cat, _store: domain, _images: imgs, _minPrice: minPrice });
    }

    await new Promise(r => setTimeout(r, 2000));
  }

  console.log(`\nTotal raw products after filter: ${allRaw.length}`);

  // Count per category
  const catCount = {};
  allRaw.forEach(p => { catCount[p._category] = (catCount[p._category] || 0) + 1; });
  Object.entries(catCount).sort((a,b) => b[1]-a[1]).forEach(([k,v]) => console.log(`  ${k}: ${v}`));

  // Cap at 30 per category
  const capped = [];
  const catCounter = {};
  for (const p of allRaw) {
    if ((catCounter[p._category] || 0) >= 30) continue;
    catCounter[p._category] = (catCounter[p._category] || 0) + 1;
    capped.push(p);
  }

  console.log(`\nAfter capping to 30/category: ${capped.length}`);

  // Check for low price items
  const lowPrice = capped.filter(p => p._minPrice >= 3.99 && p._minPrice <= 6.99);
  console.log(`Low price items ($3.99-$6.99): ${lowPrice.length}`);

  // Save raw
  fs.writeFileSync('raw-products.json', JSON.stringify(allRaw, null, 2));
  console.log(`\nRaw products saved to raw-products.json (${allRaw.length})`);

  // Build final products
  const final = capped.map((p, idx) => {
    const cat = p._category;
    const skuPrefix = {
      'yoga-mats': 'YM',
      'props-blocks': 'PB',
      'resistance-bands': 'RB',
      'foam-rollers': 'FR',
      'bags-accessories': 'BA'
    }[cat];

    const variants = getVariants(p);
    const availableVariants = variants.filter(v => v.available);
    const images = p._images.slice(0, 5); // max 5 images

    // Clean description
    let desc = (p.body_html || '').replace(/<[^>]+>/g, ' ').replace(/\n/g, ' ').replace(/\s+/g, ' ').trim();
    if (desc.length < 100) {
      desc = `${p.title}. Designed for yoga and fitness practice with quality materials. ${p._store} product with full quality assurance.`;
    }

    return {
      id: `pranam-${String(idx + 1).padStart(4, '0')}`,
      title: p.title,
      handle: p.handle,
      price: p._minPrice,
      compareAtPrice: parseFloat(p.variants?.find(v => parseFloat(v.compare_at_price || '0') > p._minPrice)?.compare_at_price || '0') || undefined,
      description: desc,
      categorySlug: cat,
      images,
      rating: 0,
      reviewCount: 0,
      reviews: [],
      variants: availableVariants.length > 0 ? availableVariants : variants,
      sku: `PR-${skuPrefix}-${String(idx + 1).padStart(4, '0')}`,
      materials: [inferMaterial(p)],
      specs: generateSpecs(p),
      tags: Array.isArray(p.tags) ? p.tags.slice(0, 5) : (typeof p.tags === 'string' ? p.tags.split(',').map(t => t.trim()).filter(Boolean).slice(0, 5) : [])
    };
  });

  // Generate products.ts
  const ts = `// Auto-generated by fetch-products.cjs
// Do not edit manually.
// Generated: ${new Date().toISOString()}
// Total products: ${final.length}
// Source stores: ${STORES.join(', ')}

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

export const products: Product[] = ${JSON.stringify(final, null, 2)};

export const allProducts = products;
`;

  fs.writeFileSync('lib/data/products.ts', ts);
  console.log(`\nproducts.ts generated: ${final.length} products`);

  // Final stats
  const finalCatCount = {};
  final.forEach(p => { finalCatCount[p.categorySlug] = (finalCatCount[p.categorySlug] || 0) + 1; });
  console.log('\nFinal category counts:');
  Object.entries(finalCatCount).forEach(([k,v]) => console.log(`  ${k}: ${v}`));

  // Image dedup check
  const imgSet = new Set();
  let dupes = 0;
  for (const p of final) {
    for (const img of p.images) {
      if (imgSet.has(img)) { dupes++; }
      else imgSet.add(img);
    }
  }
  console.log(`\nImage duplicates: ${dupes}`);
  console.log(`Sold-out products: ${final.filter(p => p.variants.every(v => !v.available)).length}`);
  console.log(`reviewCount === reviews.length: ${final.every(p => p.reviewCount === p.reviews.length)}`);
}

main().catch(e => { console.error(e); process.exit(1); });
