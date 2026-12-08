// All product and category loading goes through this file.
//
// Today the shop uses the product list bundled with the site
// (src/variables/products.js and categories.js).
//
// To load products from a server instead (for example the Mac server),
// set REACT_APP_CATALOG_API_URL in the hosting settings (Netlify/Vercel) or in a
// .env file, e.g.
//
//   REACT_APP_CATALOG_API_URL=https://shop-api.example.com
//
// The server should then answer:
//   GET {URL}/products    -> JSON array of products
//   GET {URL}/categories  -> JSON array of categories
// using the same fields as products.js and categories.js
// (id, image, title, description, price, isAvailable, category / id, title, description, images).
// Image paths can be full URLs (https://...) so photos can be served from the server too.
//
// If the server cannot be reached, the shop falls back to the bundled list
// so the site never shows an empty page.

import localProducts from '../variables/products';
import localCategories from '../variables/categories';

export const CATALOG_API_URL = (process.env.REACT_APP_CATALOG_API_URL || '').replace(/\/+$/, '');

export const usesRemoteCatalog = CATALOG_API_URL !== '';

export const bundledCatalog = {
  products: localProducts,
  categories: localCategories,
};

const fetchJson = async (path, signal) => {
  const response = await fetch(`${CATALOG_API_URL}${path}`, { signal });
  if (!response.ok) {
    throw new Error(`Request to ${path} failed with status ${response.status}`);
  }
  const data = await response.json();
  if (!Array.isArray(data)) {
    throw new Error(`Expected a list from ${path}`);
  }
  return data;
};

// Returns { products, categories, source } where source is 'server' or 'bundled'.
export const loadCatalog = async ({ signal, timeoutMs = 8000 } = {}) => {
  if (!usesRemoteCatalog) {
    return { ...bundledCatalog, source: 'bundled' };
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  if (signal) {
    signal.addEventListener('abort', () => controller.abort());
  }

  try {
    const [products, categories] = await Promise.all([
      fetchJson('/products', controller.signal),
      fetchJson('/categories', controller.signal),
    ]);
    return { products, categories, source: 'server' };
  } catch (error) {
    if (signal && signal.aborted) {
      throw error;
    }
    console.warn('Could not load the catalogue from the server; using the bundled list.', error);
    return { ...bundledCatalog, source: 'bundled' };
  } finally {
    clearTimeout(timer);
  }
};
