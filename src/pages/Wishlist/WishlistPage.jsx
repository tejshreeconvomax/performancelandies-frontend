import Icon from '../../components/ui/Icon';
import { formatPrice, useCart } from '../../components/cart/CartContext';
import { useWishlist } from '../../components/wishlist/WishlistContext';
import './WishlistPage.css';

const media = '/media/';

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
                <a className="wishlist-item-image" href={`/product/${item.id}`}><img src={`${media}${item.image}`} alt={item.name} /></a>
                <div className="wishlist-item-copy">
                  <a href={`/product/${item.id}`}><h2>{item.name}</h2></a>
                  <span className="wishlist-stock"><i />{item.stock}</span>
                  <strong className="wishlist-price">{formatPrice(item.price)}</strong>
                </div>
                <div className="wishlist-item-actions">
                  <button type="button" className="wishlist-add-button" onClick={() => addItem(item)}><Icon label="Cart" /> Add to cart</button>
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
