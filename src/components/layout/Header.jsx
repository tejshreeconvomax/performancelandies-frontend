import { useState } from 'react';
import Icon from '../ui/Icon';
import { useCart } from '../cart/CartContext';
import { useWishlist } from '../wishlist/WishlistContext';
import { formatPrice } from '../cart/CartContext';
import { searchProducts } from '../../data/productSearch';
import shoppingCartImage from '../../assets/shopping-cart.png';
import wishlistImage from '../../assets/wishlist.png';

const media = '/media/';
const categoryPath = (label) => `/?category=${encodeURIComponent(label.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''))}`;

const navItems = [
  { label: 'LANDROVER', children: ['Performance', 'Engine', 'Cooling & Heating', 'Fuel & Emissions', 'Brakes', 'Drivetrain', 'Axle Parts', 'Steering & Suspension', 'Body & Chassis', 'Electrical'] },
  { label: 'RACKS', children: ['Accessories', 'All Roof Racks', 'Canopy/Cap/Trailer Racks', 'Expedition Rails', 'Factory/OEM Rail Roof Racks', 'Pick-up Truck Bed Racks', 'Rack Components', 'Roll Top / Hard Top Rack Kits', 'Slimline II Racks', 'Slimsport Racks', 'Sport Utility Rack Kits', 'Storage', 'Van Racks', 'Vehicle Specific Gear'] },
  { label: 'RACK ACCESSORIES', children: ['Sport', 'Lighting & Accessories', 'Power Accessories', 'Ladders', 'Water'] },
  { label: 'LOAD BARS', children: ['Pick-up Bed Load Bar Kits', 'Roof Load Bar Kits'] },
  { label: 'CAMPING', children: ['Chairs & Tables', 'Tents & Awnings', 'Tools & Other', 'Battery Brackets', 'Recovery'] },
  { label: 'MERCH' },
  { label: 'PROTECTION & TRIM' },
  { label: 'SECOND HAND ITEMS' },
  { label: 'SPARE WHEEL CARRIERS' },
  { label: 'SPECIALS' },
  { label: 'LANDCRUISER' },
];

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
  return (
    <nav className={`category-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Product categories">
      <div className="container category-nav-inner">
        {navItems.map((item) => (
          <div className="category-item" key={item.label}>
            <a href={categoryPath(item.label)}>
              {item.label}{item.children ? <span className="caret">▾</span> : null}
            </a>
            {item.children && (
              <div className={`category-dropdown ${item.children.length > 7 ? 'category-dropdown-wide' : ''}`}>
                <strong className="category-dropdown-title">Shop {item.label.toLowerCase()}</strong>
                {item.children.map((child) => <a href={categoryPath(child)} key={child}>{child}</a>)}
              </div>
            )}
          </div>
        ))}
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
          <form className={`search-box${searchOpen ? ' search-is-open' : ''}`} onSubmit={submitSearch} role="search">
            <input type="search" placeholder="Search products by name or SKU..." aria-label="Search products by name or SKU" value={searchQuery} onChange={(event) => setSearchQuery(event.target.value)} onFocus={() => setSearchOpen(true)} onBlur={() => window.setTimeout(() => setSearchOpen(false), 160)} aria-autocomplete="list" />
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
