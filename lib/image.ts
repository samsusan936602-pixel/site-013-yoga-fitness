"use client";

/**
 * Optimize Shopify CDN image URLs by requesting smaller sizes.
 * Shopify supports _{width}x{height} suffix BEFORE the file extension.
 * Example: products/image_600x600.jpg?v=123
 */
export function shopifyImageUrl(url: string, width = 600, height?: number): string {
  if (!url || !url.includes("cdn.shopify.com")) return url;

  // Already has a size suffix like _600x600 or _100x
  if (url.match(/_\d+x\d*\.(jpg|jpeg|png|webp|gif)/i)) return url;

  // Shopify URL format: .../products/filename.jpg?v=123
  // Need to insert _{w}x{h} before the .jpg extension
  const extMatch = url.match(/\.(jpg|jpeg|png|webp|gif)(\?|$)/i);
  if (!extMatch) return url;

  const ext = extMatch[1].toLowerCase();
  const extIndex = extMatch.index!;
  const sizeSuffix = height ? `_${width}x${height}` : `_${width}x${width}`;

  const before = url.slice(0, extIndex);
  const after = url.slice(extIndex + extMatch[1].length);

  return `${before}${sizeSuffix}.${ext}${after}`;
}

/**
 * Generate a low-quality placeholder URL for blur-up loading.
 */
export function shopifyBlurUrl(url: string): string {
  return shopifyImageUrl(url, 20, 20);
}
