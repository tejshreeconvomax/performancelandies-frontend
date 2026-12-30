import { useEffect, useState } from 'react';
import Icon from '../ui/Icon';
import { useCart } from '../cart/CartContext';
import { useWishlist } from '../wishlist/WishlistContext';
import { useCategories } from '../catalog/CategoriesContext';
import { CatalogMessage } from '../catalog/CatalogMessage';
import { categoryPath } from '../../services/categoryService';
import shoppingCartImage from '../../assets/shopping-cart.png';
import wishlistImage from '../../assets/wishlist.png';
import { searchProducts } from '../../data/productSearch';
import { formatPrice } from '../cart/CartContext';

const media = '/media/';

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

const categorySlugAliases = {
  'fuel-and-emissions': 'fuel-emisssions',
  'roof-load-bar-kits': 'roof-cross-bar-kits',
};

function categoryKey(value) {
  return String(value || '').toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

function findCategoryLink(label, categories, parentLabel) {
  const key = categoryKey(label);
  const aliasSlug = categorySlugAliases[key];
  const parents = parentLabel
    ? categories.filter((category) => categoryKey(category.name) === categoryKey(parentLabel))
    : [];
  for (const parent of parents) {
    const child = (parent.subcategories || []).find((category) => categoryKey(category.name) === key || category.slug === aliasSlug || (key === 'accessories' && category.slug === 'accessory'));
    if (child) return categoryPath(parent, child);
  }

  const root = categories.find((category) => categoryKey(category.name) === key || category.slug === aliasSlug);
  if (root) return categoryPath(root);
  for (const parent of categories) {
    const child = (parent.subcategories || []).find((category) => categoryKey(category.name) === key || category.slug === aliasSlug);
    if (child) return categoryPath(parent, child);
  }

  return `/?category=${encodeURIComponent(aliasSlug || key)}`;
}

function isCurrentCategoryLink(href) {
  const target = new URL(href, window.location.origin);
  const current = new URL(window.location.href);
  return target.pathname === current.pathname
    && target.searchParams.get('category') === current.searchParams.get('category')
    && target.searchParams.get('subcategory') === current.searchParams.get('subcategory');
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
  const [expandedCategory, setExpandedCategory] = useState(null);
  return (
    <nav className={`category-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Product categories">
      <div className="container category-nav-inner">
        {loading && <CatalogMessage>Loading categories…</CatalogMessage>}
        {error && <CatalogMessage onRetry={retry}>Categories could not be loaded.</CatalogMessage>}
        {!loading && !error && navItems.map((item) => {
          const expanded = expandedCategory === item.label;
          return (
            <div className={`category-item ${expanded ? 'is-expanded' : ''}`} key={item.label}>
              <a href={findCategoryLink(item.label, categories)}>
                {item.label}
              </a>
              {item.children && <button type="button" className="category-toggle" aria-label={`${expanded ? 'Hide' : 'Show'} ${item.label} subcategories`} aria-expanded={expanded} onClick={() => setExpandedCategory(expanded ? null : item.label)}>▾</button>}
              {item.children && (
                <div className={`category-dropdown ${item.children.length > 7 ? 'category-dropdown-wide' : ''}`}>
                  <strong className="category-dropdown-title">Shop {item.label.toLowerCase()}</strong>
                  {item.children.map((child) => {
                    const href = findCategoryLink(child, categories, item.label);
                    const active = isCurrentCategoryLink(href);
                    return <a href={href} key={child} className={active ? 'is-active' : undefined} aria-current={active ? 'page' : undefined}>{child}</a>;
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </nav>
  );
}

export default function Header({ menuOpen, setMenuOpen }) {
  const { itemCount, openCart, isOpen } = useCart();
  const { count: wishlistCount } = useWishlist();
  const [searchQuery, setSearchQuery] = useState(new URLSearchParams(window.location.search).get('q') || '');
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchMatches, setSearchMatches] = useState([]);
  const [searchLoading, setSearchLoading] = useState(false);
  useEffect(() => {
    let active = true;
    const query = searchQuery.trim();
    if (!searchOpen || !query) {
      setSearchMatches([]);
      setSearchLoading(false);
      return () => { active = false; };
    }
    const timer = window.setTimeout(async () => {
      setSearchLoading(true);
      try {
        const products = await searchProducts(query, 6);
        if (active) setSearchMatches(products);
      } catch {
        if (active) setSearchMatches([]);
      } finally {
        if (active) setSearchLoading(false);
      }
    }, 180);
    return () => { active = false; window.clearTimeout(timer); };
  }, [searchOpen, searchQuery]);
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
          <button className="mobile-menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation" aria-expanded={menuOpen}><Icon label="Menu" /></button>
          <a className="brand" href="/" aria-label="Performance Landies home">
            <img src={`${media}plandies-logo.png`} alt="Performance Landies — The Road Ahead" />
          </a>
          <form className="search-box" onSubmit={submitSearch} role="search">
            <input type="search" name="search" value={searchQuery} onChange={(event) => { setSearchQuery(event.target.value); setSearchOpen(true); }} onFocus={() => setSearchOpen(true)} maxLength={100} required placeholder="Search Products..." aria-label="Search products" />
            <button type="submit" aria-label="Submit search"><Icon label="Search">⌕</Icon></button>
            {searchOpen && searchQuery.trim() && <div className="search-suggestions" aria-label="Product suggestions">
              {searchLoading ? <div className="search-no-suggestions">Searching products…</div> : searchMatches.length ? <>
                {searchMatches.map((product) => <a className="search-suggestion" href={product.url} key={`${product.id}-${product.sku}`} onClick={() => setSearchOpen(false)}>
                  <img src={`${media}${product.image}`} alt="" />
                  <span className="search-suggestion-copy"><strong>{product.name}</strong><small>SKU {product.sku || 'Not listed'}</small></span>
                  <b>{formatPrice(product.price)}</b>
                </a>)}
                <button type="submit" className="search-all-results">See all results <span aria-hidden="true">→</span></button>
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
