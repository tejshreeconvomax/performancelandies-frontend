import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

const CartContext = createContext(null);
const STORAGE_KEY = 'performance-landies-cart';

function readSavedCart() {
  try {
    const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || '[]');
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function numericPrice(value) {
  if (typeof value === 'number') return value;
  return Number(String(value || '').replace(/[^\d.]/g, '')) || 0;
}

export function formatPrice(value) {
  return new Intl.NumberFormat('en-AU', { style: 'currency', currency: 'AUD' }).format(value || 0);
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(readSavedCart);
  const [isOpen, setIsOpen] = useState(false);
  const [lastAdded, setLastAdded] = useState(null);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  useEffect(() => {
    if (!lastAdded) return undefined;
    const timer = window.setTimeout(() => setLastAdded(null), 4800);
    return () => window.clearTimeout(timer);
  }, [lastAdded]);

  const addItem = useCallback((product, quantity = 1) => {
    const id = String(product.id || product.slug || product.name).toLowerCase();
    const item = {
      id,
      name: product.name,
      price: numericPrice(product.price),
      image: product.image || product.gallery?.[0] || '',
      quantity: Math.max(1, Number(quantity) || 1),
    };
    setItems((current) => {
      const existing = current.find((entry) => entry.id === id);
      if (!existing) return [...current, item];
      return current.map((entry) => entry.id === id ? { ...entry, quantity: entry.quantity + item.quantity } : entry);
    });
    setLastAdded(item);
  }, []);

  const updateQuantity = useCallback((id, quantity) => {
    setItems((current) => current.map((item) => item.id === id ? { ...item, quantity: Math.max(1, Number(quantity) || 1) } : item));
  }, []);

  const removeItem = useCallback((id) => setItems((current) => current.filter((item) => item.id !== id)), []);
  const openCart = useCallback(() => { setLastAdded(null); setIsOpen(true); }, []);
  const closeCart = useCallback(() => setIsOpen(false), []);
  const itemCount = items.reduce((total, item) => total + item.quantity, 0);
  const subtotal = items.reduce((total, item) => total + item.price * item.quantity, 0);

  const value = useMemo(() => ({ items, itemCount, subtotal, isOpen, lastAdded, addItem, updateQuantity, removeItem, openCart, closeCart }), [items, itemCount, subtotal, isOpen, lastAdded, addItem, updateQuantity, removeItem, openCart, closeCart]);
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used inside CartProvider');
  return context;
}
