import { productsBySlug } from './products';
import { accessoryProducts } from '../pages/Category/CategoryPage';

function normalise(value) {
  return String(value || '').trim().toLowerCase();
}

const coreProducts = Object.values(productsBySlug).map((product) => ({
  ...product,
  sku: product.sku || '',
  url: `/product/${product.id}`,
  searchKey: `${product.name} ${product.sku || ''}`,
}));

const categoryProducts = accessoryProducts.map((product) => {
  const sku = `PL-${String(product.id).padStart(3, '0')}`;
  return {
    ...product,
    sku,
    url: `/product/${product.id}`,
    searchKey: `${product.name} ${sku}`,
  };
});

const seen = new Set();
export const searchableProducts = [...coreProducts, ...categoryProducts].filter((product) => {
  const key = `${normalise(product.name)}|${Number(product.price) || 0}`;
  if (seen.has(key)) return false;
  seen.add(key);
  return true;
});

export function searchProducts(query) {
  const term = normalise(query);
  if (!term) return [];
  return searchableProducts
    .filter((product) => normalise(product.searchKey).includes(term))
    .sort((a, b) => {
      const aSku = normalise(a.sku) === term ? 0 : 1;
      const bSku = normalise(b.sku) === term ? 0 : 1;
      if (aSku !== bSku) return aSku - bSku;
      const aStart = normalise(a.name).startsWith(term) ? 0 : 1;
      const bStart = normalise(b.name).startsWith(term) ? 0 : 1;
      return aStart - bStart || a.name.localeCompare(b.name);
    });
}
