import { useState } from 'react';
import Icon from '../ui/Icon';
import { useCart } from '../cart/CartContext';
import { useWishlist } from '../wishlist/WishlistContext';
import { useCategories, withProducts } from '../catalog/CategoriesContext';
import { CatalogMessage } from '../catalog/CatalogMessage';
import { categoryPath } from '../../services/categoryService';
import shoppingCartImage from '../../assets/shopping-cart.png';
import wishlistImage from '../../assets/wishlist.png';

const media = '/media/';
// The menu is one line: categories are added until it is full, the rest are
// on the "All products" page.
const MENU_LETTERS = 105;
const MENU_ITEMS = 10;

function menuCategories(categories) {
  let letters = 0;
  return withProducts(categories).slice(0, MENU_ITEMS).filter((category) => {
    letters += category.name.length;
    return letters <= MENU_LETTERS;
  });
}

function TopBar() {
  return (
    <div className="topbar">
      <div className="container topbar-inner">
        <div className="utility-highlights">
          <span><Icon label="Shipping">▣</Icon>Fast Shipping Australia-Wide</span>
          <span><Icon label="Quality">♢</Icon>Genuine &amp; Quality Parts</span>
          <span><Icon label="Support">◉</Icon>Expert Support</span>
        </div>
        <nav aria-label="Utility navigation">
          <a href="/about-us">About Us</a>
          <a href="/contact-us">Contact Us</a>
          <a href="/blog">Blog</a>
          <a href="#footer">Wholesale Sign Up</a>
        </nav>
      </div>
    </div>
  );
}

function CategoryNav({ menuOpen }) {
  const { categories, loading, error, retry } = useCategories();
  return (
    <nav className={`category-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Product categories">
      <div className="container category-nav-inner">
        {loading && <CatalogMessage>Loading categories…</CatalogMessage>}
        {error && <CatalogMessage onRetry={retry}>Categories could not be loaded.</CatalogMessage>}
        {menuCategories(categories).map((category) => {
          const children = withProducts(category.subcategories);
          return (
            <div className="category-item" key={category.id}>
              <a href={categoryPath(category)}>
                {category.name}{children.length ? <span className="caret">▾</span> : null}
              </a>
              {children.length > 0 && (
                <div className={`category-dropdown ${children.length > 7 ? 'category-dropdown-wide' : ''}`}>
                  <strong className="category-dropdown-title">Shop {category.name.toLowerCase()}</strong>
                  {children.map((child) => <a href={categoryPath(category, child)} key={child.id}>{child.name}</a>)}
                </div>
              )}
            </div>
          );
        })}
        {!loading && <div className="category-item"><a href="/accessories">ALL PRODUCTS</a></div>}
      </div>
    </nav>
  );
}

export default function Header({ menuOpen, setMenuOpen }) {
  const { itemCount, openCart, isOpen } = useCart();
  const { count: wishlistCount } = useWishlist();
  const [searchQuery, setSearchQuery] = useState(new URLSearchParams(window.location.search).get('q') || '');
  const [searchOpen, setSearchOpen] = useState(false);
  const searchMatches = searchQuery.trim() ? searchProducts(searchQuery).slice(0, 6) : [];
  const submitSearch = (event) => {
    event.preventDefault();
    const query = searchQuery.trim();
    if (query) window.location.href = `/search?q=${encodeURIComponent(query)}`;
  };
  return (
    <>
      <TopBar />
      <header className="site-header">
        <div className="container header-main">
          <button className="mobile-menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation"><Icon label="Menu" /></button>
          <a className="brand" href="/" aria-label="Performance Landies home">
            <img src={`${media}plandies-logo.png`} alt="Performance Landies — The Road Ahead" />
          </a>
          <form className="search-box" action="/shop" role="search">
            <input type="search" name="search" defaultValue={new URLSearchParams(window.location.search).get('search') || ''} maxLength={100} required placeholder="Search Products..." aria-label="Search products" />
            <button type="submit" aria-label="Submit search"><Icon label="Search">⌕</Icon></button>
            {searchOpen && searchQuery.trim() && <div className="search-suggestions" aria-label="Product suggestions">
              {searchMatches.length ? <>
                {searchMatches.map((product) => <a className="search-suggestion" href={product.url} key={`${product.id}-${product.sku}`} onClick={() => setSearchOpen(false)}>
                  <img src={`${media}${product.image}`} alt="" />
                  <span className="search-suggestion-copy"><strong>{product.name}</strong><small>SKU {product.sku || 'Not listed'}</small></span>
                  <b>{formatPrice(product.price)}</b>
                </a>)}
                <button type="submit" className="search-all-results">See all {searchProducts(searchQuery).length} results <span aria-hidden="true">→</span></button>
              </> : <div className="search-no-suggestions">No products match “{searchQuery}”. Try a product name or SKU.</div>}
            </div>}
          </form>
          <div className="header-actions">
            <a className="phone-link" href="tel:0296791978"><Icon label="Phone">☎</Icon><strong>0296791978</strong></a>
            <a href="#footer" className="header-icon" aria-label="My account"><Icon label="Account">♙</Icon></a>
            <a href="/wishlist" className="header-icon wishlist-header-icon" aria-label={`Wishlist, ${wishlistCount} saved products`}><img src={wishlistImage} alt="" />{wishlistCount > 0 && <span>{wishlistCount}</span>}</a>
            <button type="button" onClick={openCart} className="header-icon cart-icon" aria-label={`Open cart, ${itemCount} items`} aria-expanded={isOpen}><img src={shoppingCartImage} alt="" /><span>{itemCount}</span></button>
          </div>
        </div>
      </header>
      <CategoryNav menuOpen={menuOpen} />
    </>
  );
}
