import { get } from './api';

/** Active categories, each with its active `subcategories`. */
export async function getCategories() {
  const { data } = await get('/categories');
  return data;
}

export function categoryPath(category, subcategory) {
  const path = `/?category=${encodeURIComponent(category.slug)}`;
  return subcategory ? `${path}&subcategory=${encodeURIComponent(subcategory.slug)}` : path;
}
