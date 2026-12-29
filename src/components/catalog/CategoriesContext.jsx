import { createContext, useContext } from 'react';
import useApi from '../../hooks/useApi';
import { getCategories } from '../../services/categoryService';

const CategoriesContext = createContext(null);

/** Loads the categories once for the menu, homepage and category pages. */
export function CategoriesProvider({ children }) {
  const { data, ...request } = useApi(getCategories);
  return <CategoriesContext.Provider value={{ ...request, categories: data || [] }}>{children}</CategoriesContext.Provider>;
}

export function useCategories() {
  const context = useContext(CategoriesContext);
  if (!context) throw new Error('useCategories must be used inside CategoriesProvider');
  return context;
}

/** Links to an empty page help nobody. */
export const withProducts = (list = []) => list.filter((item) => item.products_count > 0);
