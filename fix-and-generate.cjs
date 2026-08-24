const fs = require('fs');
const path = require('path');

// Read raw products
const raw = JSON.parse(fs.readFileSync('raw-products.json', 'utf8'));
console.log(`Raw products: ${raw.length}`);

// More aggressive categorization for resistance bands
function categorize(product) {
  const t = (product.title + ' ' + (product.product_type || '')).toLowerCase();
  const body = (product.body_html || '').toLowerCase();

  // Resistance bands — check early, before generic "band" catches
  if (t.includes('resistance band') || t.includes('resistance loop') || t.includes('exercise band') ||
      t.includes('fitness band') || t.includes('workout band') || t.includes('loop band') ||
      t.includes('tube band') || t.includes('pull up band') || t.includes('pull-up band') ||
      t.includes('power band') || t.includes('stretch band') || t.includes('therapy band') ||
      (t.includes('band') && (t.includes('resistance') || t.includes('exercise') || t.includes('fitness') || t.includes('workout') || t.includes('loop')))) {
    return 'resistance-bands';
  }

  // Foam rollers & recovery
  if (t.includes('roller') || t.includes('massage ball') || t.includes('recovery') || t.includes('trigger point') || t.includes('myofascial')) {
    return 'foam-rollers';
  }

  // Yoga mats
  if ((t.includes('mat') && !t.includes('mat towel') && !t.includes('mat bag') && !t.includes('mat strap') && !t.includes('mat carrier') && !t.includes('format')) ||
      (t.includes('yoga mat') && !t.includes('towel'))) {
    return 'yoga-mats';
  }
  if (t.includes('mat towel')) return 'yoga-mats';

  // Props & blocks
  if (t.includes('block') || t.includes('strap') || t.includes('bolster') || t.includes('wheel') || t.includes('prop') || t.includes('brick') || t.includes('cushion') || t.includes('zafu') || t.includes('meditation')) {
    return 'props-blocks';
  }

  // Bags & accessories
  if (t.includes('bag') || t.includes('carrier') || t.includes('strap') || t.includes('towel') || t.includes('accessor') || t.includes('sock') || t.includes('grip') || t.includes('mitt') || t.includes('glove')) {
    return 'bags-accessories';
  }

  return null;
}

// Blacklist — relaxed for band/fitness items
const BLACKLIST = [
  'gift card', 'e-gift', 'digital', 'subscription', 'membership',
  'class pass', 'workshop', 'training course', 'certification',
  'apparel', 'legging', 'tank', 'shirt', 'pants', 'jacket',
  'hoodie', 'sports bra', 'top ', 'dress',
  'book', 'dvd', 'cd ', 'poster', 'sticker', 'decal',
  'jewelry', 'bracelet', 'necklace', 'earring', 'ring',
  'candle', 'incense', 'diffuser', 'oil', 'aromatherapy',
  'supplement', 'vitamin', 'protein', 'powder'
];

function isBlacklisted(title, productType) {
  const t = (title + ' ' + (productType || '')).toLowerCase();

  // Keep resistance bands even if "set" or "bundle"
  if (t.includes('resistance band') || t.includes('exercise band') || t.includes('loop band') || t.includes('fitness band')) {
    return false;
  }

  for (const bl of BLACKLIST) {
    if (t.includes(bl)) return true;
  }

  // Filter combined listings / combos that aren't bands
  if ((t.includes('combo') || t.includes('combined listing')) && !t.includes('band')) return true;

  return false;
}

function inferMaterial(product) {
  const t = (product.title + ' ' + (product.variants || []).map(v => v.title).join(' ')).toLowerCase();
  const body = (product.body_html || '').toLowerCase();

  if (t.includes('cork')) return 'Cork';
  if (t.includes('rubber') || t.includes('natural rubber')) return 'Natural Rubber';
  if (t.includes('foam')) return 'EVA Foam';
  if (t.includes('cotton') || t.includes('organic cotton')) return 'Organic Cotton';
  if (t.includes('hemp')) return 'Hemp';
  if (t.includes('microfiber')) return 'Microfiber';
  if (t.includes('polyester')) return 'Polyester';
  if (t.includes('nylon')) return 'Nylon';
  if (t.includes('tpu')) return 'TPU';
  if (t.includes('silicone')) return 'Silicone';
  if (t.includes('bamboo')) return 'Bamboo';
  if (t.includes('latex')) return 'Natural Latex';
  if (t.includes('tpe')) return 'TPE';
  if (t.includes('polyurethane') || t.includes('pu ')) return 'Polyurethane';
  if (t.includes('pvc')) return 'PVC-Free TPE';

  if (body.includes('natural rubber')) return 'Natural Rubber';
  if (body.includes('cork')) return 'Cork';
  if (body.includes('eva foam') || body.includes('eva foam')) return 'EVA Foam';
  if (body.includes('organic cotton')) return 'Organic Cotton';
  if (body.includes('microfiber')) return 'Microfiber';
  if (body.includes('latex')) return 'Natural Latex';
  if (body.includes('polyurethane')) return 'Polyurethane';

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
    if (t.includes('block') || t.includes('brick')) {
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
    if (t.includes('cushion') || t.includes('zafu') || t.includes('meditation')) {
      specs['Type'] = 'Meditation Cushion';
      specs['Fill'] = 'Organic Buckwheat';
    }
  }

  if (cat === 'resistance-bands') {
    if (t.includes('loop')) specs['Type'] = 'Loop Band';
    else if (t.includes('tube')) specs['Type'] = 'Tube Band';
    else if (t.includes('pull')) specs['Type'] = 'Pull-Up Band';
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
    } else if (t.includes('sock') || t.includes('grip') || t.includes('mitt')) {
      specs['Type'] = 'Yoga Grip Socks';
      specs['Grip'] = 'Silicone Dots';
    }
  }

  return specs;
}

function getImages(product) {
  const imgs = (product.images || []).map(i => i.src).filter(s => s && s.includes('cdn.shopify.com'));
  return [...new Set(imgs)];
}

function getVariants(product) {
  const variants = (product.variants || []).filter(v => {
    const title = (v.title || '').toLowerCase();
    return !title.includes(' uk') && !title.includes(' de') && !title.includes(' nordic') &&
           !title.includes(' fr') && !title.includes(' nd') && !title.includes(' iso');
  });

  if (variants.length === 0) {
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

    if (vTitle.includes('small') || vTitle.includes(' sm')) size = 'Small';
    else if (vTitle.includes('medium') || vTitle.includes(' md')) size = 'Medium';
    else if (vTitle.includes('large') || vTitle.includes(' lg')) size = 'Large';
    else if (vTitle.includes('x-large') || vTitle.includes('xl')) size = 'X-Large';
    else if (vTitle.match(/\d+\s*(mm|inch|in|cm)/)) {
      const m = vTitle.match(/\d+\s*(mm|inch|in|cm)/);
      if (m) size = m[0];
    }

    if (vTitle.includes('cork')) material = 'Cork';
    else if (vTitle.includes('rubber')) material = 'Natural Rubber';
    else if (vTitle.includes('foam')) material = 'EVA Foam';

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

// Process all raw products
const processed = [];
const seenHandles = new Set();
const globalImgSet = new Set(); // Track all image URLs globally

for (const p of raw) {
  if (seenHandles.has(p.handle)) continue;
  seenHandles.add(p.handle);

  // Filter sold out
  const variants = p.variants || [];
  if (variants.length > 0 && variants.every(v => v.available === false)) continue;

  // Filter blacklisted
  if (isBlacklisted(p.title, p.product_type)) continue;

  // Must have images
  const imgs = getImages(p);
  if (imgs.length < 1) continue;

  // Must have price > 0
  const prices = variants.map(v => parseFloat(v.price || '0')).filter(p => p > 0);
  if (prices.length === 0) continue;
  const minPrice = Math.min(...prices);

  // Must categorize
  const cat = categorize(p);
  if (!cat) continue;

  // Deduplicate images globally — remove URLs already used by another product
  const uniqueImgs = imgs.filter(img => {
    if (globalImgSet.has(img)) return false;
    globalImgSet.add(img);
    return true;
  });

  // If all images were dupes, skip this product
  if (uniqueImgs.length < 1) continue;

  processed.push({
    ...p,
    _category: cat,
    _images: uniqueImgs.slice(0, 5),
    _minPrice: minPrice
  });
}

console.log(`\nAfter filtering: ${processed.length}`);
const catCount = {};
processed.forEach(p => { catCount[p._category] = (catCount[p._category] || 0) + 1; });
Object.entries(catCount).sort((a,b) => b[1]-a[1]).forEach(([k,v]) => console.log(`  ${k}: ${v}`));

// Check low price items
const lowPrice = processed.filter(p => p._minPrice >= 3.99 && p._minPrice <= 6.99);
console.log(`\nLow price items ($3.99-$6.99): ${lowPrice.length}`);
lowPrice.slice(0, 10).forEach(p => console.log(`  $${p._minPrice} — ${p.title} (${p._store})`));

// Check items under $10
const under10 = processed.filter(p => p._minPrice < 10);
console.log(`\nUnder $10 items: ${under10.length}`);
under10.slice(0, 10).forEach(p => console.log(`  $${p._minPrice} — ${p.title} (${p._store})`));

// Cap at 30 per category, prioritize lower-price items to get low-price items in
const capped = [];
const catCounter = {};

// Sort: put low-price items first for categories that need them
// Also ensure at least a few low-price items make it in
const sorted = [...processed].sort((a, b) => {
  // Prefer products with 2+ images
  const imgDiff = b._images.length - a._images.length;
  if (Math.abs(imgDiff) >= 2) return imgDiff;
  return a._minPrice - b._minPrice; // cheaper first to get low-price items in
});

for (const p of sorted) {
  if ((catCounter[p._category] || 0) >= 30) continue;
  catCounter[p._category] = (catCounter[p._category] || 0) + 1;
  capped.push(p);
}

console.log(`\nAfter capping: ${capped.length}`);

// Final category counts
const finalCatCount = {};
capped.forEach(p => { finalCatCount[p._category] = (finalCatCount[p._category] || 0) + 1; });
console.log('Final counts:');
Object.entries(finalCatCount).forEach(([k,v]) => console.log(`  ${k}: ${v}`));

// Low price in final
const finalLow = capped.filter(p => p._minPrice >= 3.99 && p._minPrice <= 6.99);
console.log(`\nFinal low-price items ($3.99-$6.99): ${finalLow.length}`);
finalLow.forEach(p => console.log(`  $${p._minPrice} — ${p.title}`));

// Under $10 in final
const finalUnder10 = capped.filter(p => p._minPrice < 10);
console.log(`Final under $10: ${finalUnder10.length}`);

// Build final products
const skuPrefixes = {
  'yoga-mats': 'YM',
  'props-blocks': 'PB',
  'resistance-bands': 'RB',
  'foam-rollers': 'FR',
  'bags-accessories': 'BA'
};

// Sort by category for clean SKU numbering
const catOrder = ['yoga-mats', 'props-blocks', 'resistance-bands', 'foam-rollers', 'bags-accessories'];
capped.sort((a, b) => catOrder.indexOf(a._category) - catOrder.indexOf(b._category));

const final = capped.map((p, idx) => {
  const cat = p._category;
  const skuPrefix = skuPrefixes[cat];
  const variants = getVariants(p);
  const availableVariants = variants.filter(v => v.available);

  let desc = (p.body_html || '').replace(/<[^>]+>/g, ' ').replace(/\n/g, ' ').replace(/\s+/g, ' ').trim();
  if (desc.length < 100) {
    desc = `${p.title}. Designed for yoga and fitness practice with quality materials. ${p._store} product with full quality assurance.`;
  }

  const compareAt = p.variants?.find(v => parseFloat(v.compare_at_price || '0') > p._minPrice);
  const compareAtPrice = compareAt ? parseFloat(compareAt.compare_at_price) : undefined;

  return {
    id: `pranam-${String(idx + 1).padStart(4, '0')}`,
    title: p.title,
    handle: p.handle,
    price: p._minPrice,
    ...(compareAtPrice ? { compareAtPrice } : {}),
    description: desc,
    categorySlug: cat,
    images: p._images,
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
const ts = `// Auto-generated by fix-and-generate.cjs
// Do not edit manually.
// Generated: ${new Date().toISOString()}
// Total products: ${final.length}
// Source stores: manduka.com, yogadesignlab.com, gaiam.com, liforme.com, jadeyoga.com, huggermugger.com, yogapaws.com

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

// Final checks
const dupes = [];
const imgSet = new Set();
for (const p of final) {
  for (const img of p.images) {
    if (imgSet.has(img)) dupes.push(img);
    else imgSet.add(img);
  }
}
console.log(`Image duplicates: ${dupes.length}`);
console.log(`Sold-out products: ${final.filter(p => p.variants.every(v => !v.available)).length}`);
console.log(`reviewCount === reviews.length: ${final.every(p => p.reviewCount === p.reviews.length)}`);
console.log(`Products with <2 images: ${final.filter(p => p.images.length < 2).length}`);
console.log(`Products with 1 image: ${final.filter(p => p.images.length === 1).length}`);
