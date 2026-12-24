import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

const WishlistContext = createContext(null);
const STORAGE_KEY = 'performance-landies-wishlist';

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
        price: Number(String(product.price || 0).replace(/[^\d.]/g, '')) || 0,
        image: product.image || product.gallery?.[0] || '',
        stock: product.stock || product.status || 'In stock',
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
