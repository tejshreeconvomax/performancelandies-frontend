import Icon from '../../components/ui/Icon';
import { useCart } from '../../components/cart/CartContext';
import Price from '../../components/catalog/Price';
import ProductImage from '../../components/catalog/ProductImage';
import { productPath } from '../../services/productService';
import { useWishlist } from '../../components/wishlist/WishlistContext';
import './WishlistPage.css';

export default function WishlistPage() {
  const { items, removeWishlist, clearWishlist } = useWishlist();
  const { addItem } = useCart();

  return (
    <main className="wishlist-page">
      <div className="container">
        <nav className="wishlist-breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><span>Wishlist</span></nav>
        <div className="wishlist-heading-row">
          <div><p className="eyebrow">Your saved gear</p><h1>My Wishlist</h1><p className="wishlist-subtitle">Keep your favourite parts and touring essentials close at hand.</p></div>
          {items.length > 0 && <button className="wishlist-clear" type="button" onClick={clearWishlist}>Clear wishlist</button>}
        </div>

        {items.length === 0 ? (
          <section className="wishlist-empty">
            <span className="wishlist-empty-icon"><Icon label="Wishlist" /></span>
            <h2>Your wishlist is waiting for a little adventure</h2>
            <p>Save products you like and they’ll be easy to find here.</p>
            <a className="wishlist-shop-button" href="/accessories">Explore accessories <span aria-hidden="true">→</span></a>
          </section>
        ) : (
          <section className="wishlist-list" aria-label="Saved products">
            {items.map((item) => (
              <article className="wishlist-item" key={item.id}>
                <a className="wishlist-item-image" href={productPath(item)}><ProductImage src={item.image} alt={item.name} /></a>
                <div className="wishlist-item-copy">
                  <a href={productPath(item)}><h2>{item.name}</h2></a>
                  <span className="wishlist-stock"><i />{item.stock}</span>
                  <span className="wishlist-price"><Price product={item} /></span>
                </div>
                <div className="wishlist-item-actions">
                  {item.can_add_to_cart
                    ? <button type="button" className="wishlist-add-button" onClick={() => addItem(item)}><Icon label="Cart" /> Add to cart</button>
                    : <a className="wishlist-add-button" href={productPath(item)}>View product</a>}
                  <button type="button" className="wishlist-remove-button" onClick={() => removeWishlist(item.id)}><Icon label="Wishlist" /> Remove</button>
                </div>
              </article>
            ))}
          </section>
        )}
      </div>
    </main>
  );
}
