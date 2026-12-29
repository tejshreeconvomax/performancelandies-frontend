import { get } from './api';

export const AVAILABILITY = {
  in_stock: 'In stock',
  on_backorder: 'On backorder',
  out_of_stock: 'Out of stock',
};

// The website knows a product by its slug: links, cart and wishlist use `id`.
function toProduct(data) {
  return { ...data, id: data.slug, stock: AVAILABILITY[data.availability] };
}

/**
 * params: category, subcategory, brand, model, availability (each a value or a
 * list), search, min_price, max_price, featured, on_sale, page, per_page and
 * sort (default, latest, price_asc, price_desc, name).
 */
export async function getProducts(params) {
  const { data, meta } = await get('/products', params);
  return { products: data.map(toProduct), total: meta.total, page: meta.current_page, pages: meta.last_page, from: meta.from || 0, to: meta.to || 0 };
}

/** What the products of a category or search can be filtered by. */
export async function getProductFilters(params) {
  const { data } = await get('/products/filters', params);
  return data;
}

/** One product, by slug or number, with `related` products. */
export async function getProduct(slug) {
  const { data, related } = await get(`/products/${encodeURIComponent(slug)}`);
  return {
    ...toProduct(data),
    variants: data.variants.map((variant) => ({ ...variant, stock: AVAILABILITY[variant.availability] })),
    related: related.map(toProduct),
  };
}

export function productPath(product) {
  return `/product/${encodeURIComponent(product.id)}`;
}
