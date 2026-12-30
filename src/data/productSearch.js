import { getProducts, productPath } from '../services/productService';

/** Search the live catalog by product name or SKU. */
export async function searchProducts(query, limit = 100) {
  const term = String(query || '').trim();
  if (!term) return [];

  const { products } = await getProducts({ search: term, per_page: limit });
  return products.map((product) => ({ ...product, url: productPath(product) }));
}
