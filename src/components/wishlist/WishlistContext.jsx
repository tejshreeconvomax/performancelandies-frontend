import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

const WishlistContext = createContext(null);
// v2: older lists hold demo products that are not in the shop.
const STORAGE_KEY = 'performance-landies-wishlist-v2';

function readWishlist() {
  try {
    const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || '[]');
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

export function WishlistProvider({ children }) {
  const [items, setItems] = useState(readWishlist);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const isSaved = useCallback((id) => items.some((item) => String(item.id) === String(id)), [items]);
  const toggleWishlist = useCallback((product) => {
    const id = String(product.id || product.slug || product.name).toLowerCase();
    setItems((current) => {
      if (current.some((item) => String(item.id) === id)) return current.filter((item) => String(item.id) !== id);
      return [...current, {
        id,
        name: product.name,
        sku: product.sku,
        price: product.price,
        image: product.image,
        stock: product.stock,
        max_quantity: product.max_quantity,
        can_add_to_cart: product.can_add_to_cart,
      }];
    });
  }, []);
  const removeWishlist = useCallback((id) => setItems((current) => current.filter((item) => String(item.id) !== String(id))), []);
  const clearWishlist = useCallback(() => setItems([]), []);

  const value = useMemo(() => ({ items, count: items.length, isSaved, toggleWishlist, removeWishlist, clearWishlist }), [items, isSaved, toggleWishlist, removeWishlist, clearWishlist]);
  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}

export function useWishlist() {
  const context = useContext(WishlistContext);
  if (!context) throw new Error('useWishlist must be used inside WishlistProvider');
  return context;
}
