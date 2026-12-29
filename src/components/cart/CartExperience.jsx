import { useEffect, useRef } from 'react';
import Icon from '../ui/Icon';
import ProductImage from '../catalog/ProductImage';
import { formatPrice, useCart } from './CartContext';

export function CartDrawer() {
  const { items, itemCount, subtotal, isOpen, updateQuantity, removeItem, closeCart } = useCart();
  const closeButton = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;
    const previousOverflow = document.body.style.overflow;
    const onKeyDown = (event) => { if (event.key === 'Escape') closeCart(); };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    closeButton.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, closeCart]);

  if (!isOpen) return null;

  return <div className="cart-layer">
    <button className="cart-backdrop" onClick={closeCart} aria-label="Close cart" />
    <aside className="cart-drawer" role="dialog" aria-modal="true" aria-labelledby="cart-drawer-title">
      <header className="cart-drawer-header">
        <div><p className="cart-kicker">Your order</p><h2 id="cart-drawer-title">Shopping cart <span>{itemCount}</span></h2></div>
        <button ref={closeButton} className="cart-close" onClick={closeCart} aria-label="Close cart">×</button>
      </header>
      {items.length ? <>
        <div className="cart-drawer-items">
          {items.map((item) => <article className="cart-line" key={item.id}>
            <div className="cart-line-image"><ProductImage src={item.image} /></div>
            <div className="cart-line-main">
              <div className="cart-line-heading"><h3>{item.name}</h3><button onClick={() => removeItem(item.id)} aria-label={`Remove ${item.name} from cart`}>Remove</button></div>
              <strong>{formatPrice(item.price)}</strong>
              <div className="cart-line-bottom">
                <div className="cart-quantity" aria-label={`Quantity for ${item.name}`}>
                  <button onClick={() => updateQuantity(item.id, item.quantity - 1)} aria-label={`Decrease ${item.name} quantity`}>−</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, item.quantity + 1)} disabled={item.max !== null && item.quantity >= item.max} aria-label={`Increase ${item.name} quantity`}>+</button>
                </div>
                <strong>{formatPrice(item.price * item.quantity)}</strong>
              </div>
            </div>
          </article>)}
        </div>
        <div className="cart-drawer-footer">
          <div className="cart-subtotal"><span>Subtotal</span><strong>{formatPrice(subtotal)}</strong></div>
          <p>Shipping and taxes are calculated at checkout.</p>
          <a className="cart-checkout-button" href="/checkout">Proceed to checkout <span>→</span></a>
          <button className="cart-continue" onClick={closeCart}>Continue shopping</button>
        </div>
      </> : <div className="cart-empty">
        <span className="cart-empty-icon"><Icon label="Cart" /></span>
        <h3>Your cart is empty</h3>
        <p>Explore our accessories and find the right gear for your next trip.</p>
        <button className="cart-checkout-button" onClick={closeCart}>Continue shopping</button>
      </div>}
    </aside>
  </div>;
}

export function CartToast() {
  const { lastAdded, openCart } = useCart();
  if (!lastAdded) return null;
  return <div className="cart-toast" role="status" aria-live="polite">
    <span className="cart-toast-mark"><Icon label="Cart" /></span>
    <div className="cart-toast-copy"><strong>Added to your cart</strong><span>{lastAdded.name}</span></div>
    <button onClick={openCart}>View cart</button>
    <span className="cart-toast-check" aria-hidden="true">✓</span>
  </div>;
}
