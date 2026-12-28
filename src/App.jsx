import AboutPage from './pages/About/AboutPage';
import CategoryPage from './pages/Category/CategoryPage';
import SingleProductPage from './pages/SingleProduct/SingleProductPage';
import ContactPage from './pages/Contact/ContactPage';
import { useEffect, useMemo, useState } from 'react';
import './styles/App.css';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import Icon from './components/ui/Icon';
import CheckoutPage from './pages/Checkout/CheckoutPage';
import { CartDrawer, CartToast } from './components/cart/CartExperience';
import { useCart } from './components/cart/CartContext';
import { useWishlist } from './components/wishlist/WishlistContext';
import WishlistPage from './pages/Wishlist/WishlistPage';
import BlogPage from './pages/Blog/BlogPage';
import SearchPage from './pages/Search/SearchPage';
import './components/cart/CartExperience.css';

const media = '/media/';
const vehicles = [
  { name: 'Defender', image: 'defender.jpeg', detail: 'Built for the long way round' },
  { name: 'Discovery', image: 'about-1.jpg', detail: 'Adventure, better equipped' },
  { name: 'Range Rover', image: 'about-2.jpg', detail: 'Capability with composure' },
  { name: 'Freelander', image: 'about-3.jpg', detail: 'Ready for the weekend' },
];
const products = [
  { id: 'ute-canopy-oem-rack-kit', name: 'Ute Canopy or Trailer with OEM Rack Kit', price: '1,389.09', image: 'frontrunner-bsac003-1.jpg', rating: 4.9, ratingCount: 24, special: true },
  { id: 'ute-canopy-slimline-ii-rack-kit', name: 'Ute Canopy or Trailer Slimline II Rack Kit', price: '2,805.45', image: 'frontrunner-bsac008-12.jpg', rating: 4.9, ratingCount: 37 },
  { id: 'pickup-truck-canopy-rack-kit', name: 'Pickup Truck Canopy Rack Kit', price: '1,584.55', image: 'frontrunner-bsac008-14.jpg', rating: 4.8, ratingCount: 18, special: true },
  { id: 'ute-canopy-oem-rack-kit-tour', name: 'Ute Canopy or Trailer with OEM Rack Kit', price: '1,125.45', image: 'frontrunner-bsac008-15.jpg', rating: 4.9, ratingCount: 29, special: true },
  { id: 'defender-gullwing-box-shelf', name: 'Defender Gullwing Box Shelf', price: '144.55', image: 'frontrunner-bsac008-16_1.jpg', rating: 4.9, ratingCount: 16, special: true },
];
const heroSlides = [
  { eyebrow: "AUSTRALIA'S SPECIALIST IN", title: 'Land Rover Parts & Accessories', copy: 'Quality parts, expert support and all-road performance for your Land Rover.', image: 'defender.jpeg' },
  { eyebrow: 'GET MORE FROM EVERY TRIP', title: 'Built for the road ahead', copy: 'Roof racks, protection and touring gear selected for Australian conditions.', image: 'about-3.jpg' },
];
const benefits = [['✧', '30+ Years', 'of Experience'], ['⚒', 'High-Quality', 'Parts & Accessories'], ['⌁', 'Proudly Serving', 'Customers Australia-Wide'], ['♧', 'Trusted by', 'Land Rover Owners']];

function Hero() {
  const [activeSlide, setActiveSlide] = useState(0); const slide = heroSlides[activeSlide];
  useEffect(() => { const timer = window.setInterval(() => setActiveSlide((current) => (current + 1) % heroSlides.length), 6500); return () => window.clearInterval(timer); }, []);
  return <section className="hero" aria-label="Featured offers">{heroSlides.map((item, index) => <div key={item.title} className={`hero-image ${index === activeSlide ? 'is-active' : ''}`} style={{ backgroundImage: `url(${media}${item.image})` }} />)}<div className="hero-overlay" /><div className="container hero-content"><p className="eyebrow">{slide.eyebrow}</p><h1>{slide.title}</h1><p className="hero-copy">{slide.copy}</p><div className="hero-proof"><span><Icon label="Quality">✧</Icon> Genuine<br />quality parts</span><span><Icon label="Delivery">⌁</Icon> Fast<br />Australia-wide shipping</span><span><Icon label="Advice">⚒</Icon> Expert<br />advice &amp; support</span></div><a className="button button-orange" href="#vehicles">Shop by Vehicle <span>→</span></a></div><div className="hero-dots" aria-label="Hero slides">{heroSlides.map((item, index) => <button key={item.title} className={index === activeSlide ? 'is-active' : ''} onClick={() => setActiveSlide(index)} aria-label={`Show slide ${index + 1}`} />)}</div></section>;
}

function SectionHeading({ title }) { return <div className="section-heading"><span className="heading-rule" /><h2>{title}</h2><span className="heading-rule" /></div>; }

function VehicleSection() {
  return <section className="section vehicles-section" id="vehicles"><div className="container"><SectionHeading title="Shop by Vehicle" /><div className="vehicle-grid">{vehicles.map((vehicle) => <a className="vehicle-card" href="#hot-deals" key={vehicle.name}><div className="vehicle-card-image"><img src={`${media}${vehicle.image}`} alt={vehicle.name} loading="lazy" /></div><div className="vehicle-card-copy"><h3>{vehicle.name}</h3><span aria-hidden="true">→</span></div></a>)}</div></div></section>;
}

function ProductCard({ product }) {
  const { addItem } = useCart();
  const { isSaved, toggleWishlist } = useWishlist();
  const saved = isSaved(product.id);
  const productHref = `/product/${product.id}`;
  return <article className="product-card"><div className="product-image"><a className="product-media-link" href={productHref} aria-label={`View ${product.name}`}><img src={`${media}${product.image}`} alt={product.name} loading="lazy" /></a><button type="button" className={`heart-button ${saved ? 'is-saved' : ''}`} onClick={() => toggleWishlist(product)} aria-label={`${saved ? 'Remove' : 'Save'} ${product.name} ${saved ? 'from' : 'to'} wishlist`} aria-pressed={saved}><Icon label="Wishlist" /></button></div><div className="product-info"><a className="product-title-link" href={productHref}><h3>{product.name}</h3></a><div className="rating" aria-label={`${product.rating} out of 5 stars`}><span>★★★★★</span><small>({product.ratingCount})</small></div><div className="price-row"><strong>${product.price}</strong><button type="button" className="cart-button" onClick={() => addItem(product)} aria-label={`Add ${product.name} to cart`}><Icon label="Cart" /></button></div></div></article>;
}

function DealsSection() {
  const [activeTab, setActiveTab] = useState('Top Rated'); const [offset, setOffset] = useState(0); const tabs = ['Top Rated', 'Best Selling', 'Specials'];
  const sortedProducts = useMemo(() => {
    const selection = activeTab === 'Specials' ? products.filter((product) => product.special) : [...products];
    if (activeTab === 'Best Selling') return selection.sort((a, b) => b.ratingCount - a.ratingCount);
    if (activeTab === 'Top Rated') return selection.sort((a, b) => b.rating - a.rating || b.ratingCount - a.ratingCount);
    return selection;
  }, [activeTab]);
  const visibleProducts = useMemo(() => [...sortedProducts.slice(offset), ...sortedProducts.slice(0, offset)], [offset, sortedProducts]);
  const changeTab = (tab) => { setActiveTab(tab); setOffset(0); };
  return <section className="section deals-section" id="hot-deals"><div className="container deals-container"><div className="deals-heading"><div><h2>Hot Deals</h2></div><div className="deal-tabs" role="tablist" aria-label="Choose featured products">{tabs.map((tab) => <button key={tab} className={activeTab === tab ? 'is-active' : ''} onClick={() => changeTab(tab)} role="tab" aria-selected={activeTab === tab}>{tab}</button>)}</div></div><div className="product-slider-wrap"><button className="slider-arrow slider-arrow-left" onClick={() => setOffset((current) => (current - 1 + sortedProducts.length) % sortedProducts.length)} aria-label="Previous products">‹</button><div className="product-grid">{visibleProducts.slice(0, 4).map((product) => <ProductCard product={product} key={product.id} />)}</div><button className="slider-arrow slider-arrow-right" onClick={() => setOffset((current) => (current + 1) % sortedProducts.length)} aria-label="Next products">›</button></div><div className="slider-pips" aria-label="Product slider pages">{sortedProducts.map((product, index) => <button key={product.id} type="button" className={index === offset ? 'is-active' : ''} onClick={() => setOffset(index)} aria-label={`Show featured products starting with ${product.name}`} aria-current={index === offset ? 'true' : undefined} />)}</div></div></section>;
}

function BenefitsSection() { return <section className="benefits-section"><div className="container"><h2>Why Shop with Performance Landies?</h2><div className="benefit-grid">{benefits.map(([icon, title, copy]) => <div className="benefit" key={title}><Icon label={title}>{icon}</Icon><div><strong>{title}</strong><span>{copy}</span></div></div>)}</div></div></section>; }

function Testimonials() {
  const testimonials = [{ name: 'Peter Derrick', quote: 'Recently I purchased a TD5 Modified Injector Harness from you and wanted to congratulate you on a wonderful product.', detail: 'Since fitting the new harness the tell-tale drips have disappeared. A quality product backed by people who know Land Rovers.' }, { name: 'Sarah M.', quote: 'The advice was spot on and the rack arrived quickly. Everything fitted perfectly first time.', detail: 'Great service from a team that understands how we use our vehicles in the real world.' }];
  const [active, setActive] = useState(0); const testimonial = testimonials[active];
  return <section className="testimonials-section" id="testimonials"><div className="testimonial-overlay" /><div className="container testimonial-content"><h2 className="testimonial-heading">Trusted by Land Rover Owners</h2><div className="testimonial-inner"><button className="testimonial-arrow" onClick={() => setActive((current) => (current - 1 + testimonials.length) % testimonials.length)} aria-label="Previous testimonial">‹</button><article className="testimonial-card"><div className="quote-mark">“</div><p className="testimonial-quote">{testimonial.quote}</p><p className="testimonial-detail">{testimonial.detail}</p><div className="stars">★★★★★</div><strong>{testimonial.name}</strong></article><button className="testimonial-arrow" onClick={() => setActive((current) => (current + 1) % testimonials.length)} aria-label="Next testimonial">›</button></div></div></section>;
}

function AboutSection() { return <section className="section about-section" id="about"><div className="container about-grid"><div className="about-image-frame"><img src={`${media}about-1.jpg`} alt="Land Rover Defender on an Australian road" loading="lazy" /></div><div className="about-copy"><p className="eyebrow">The road ahead</p><h2>About Performance Landies</h2><p>With over 30 years of experience, Performance Landies is a trusted Australian source for Land Rover parts and accessories. We supply genuine and quality aftermarket products, expert advice and reliable service to keep your Land Rover performing at its best.</p><a className="button button-outline" href="/about-us">Learn More <span>→</span></a></div></div></section>; }

function Newsletter() {
  const [email, setEmail] = useState(''); const [submitted, setSubmitted] = useState(false); const submit = (event) => { event.preventDefault(); if (email.trim()) setSubmitted(true); };
  return <section className="newsletter" id="newsletter"><div className="container newsletter-grid"><div className="newsletter-block"><Icon label="Email" /><div><p className="eyebrow">Exclusive discounts</p><h2>Stay Connected</h2><p>Subscribe to our news and get a 10% discount coupon!</p><form onSubmit={submit}><input type="email" value={email} onChange={(event) => { setEmail(event.target.value); setSubmitted(false); }} placeholder="Enter your email address" aria-label="Email address" required /><button type="submit">{submitted ? 'Subscribed' : 'Subscribe'}</button></form></div></div><div className="social-block"><p className="eyebrow">Join us in the group</p><h2>Get Social</h2><p>Follow along for product news, promotions and offers.</p><div className="social-links"><a href="https://www.facebook.com/performancelandies" aria-label="Facebook"><Icon label="Facebook" /></a><a href="https://www.instagram.com/performancelandies/" aria-label="Instagram"><Icon label="Instagram" /></a></div></div></div></section>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = window.location.pathname;
  const params = new URLSearchParams(window.location.search);
  const isAboutPage = pathname === '/about-us' || window.location.hash === '#about-us';
  const isContactPage = pathname === '/contact-us' || pathname === '/contact';
  const isCheckoutPage = pathname === '/checkout';
  const isWishlistPage = pathname === '/wishlist';
  const isSearchPage = pathname === '/search';
  const blogMatch = pathname.match(/^\/blog(?:\/([^/]+))?\/?$/);
  const productMatch = pathname.match(/^\/product\/([^/]+)\/?$/);
  const productSlug = productMatch?.[1] || params.get('product');
  const categoryMatch = pathname.match(/^\/(?:category|product-category)\/([^/]+)\/?$/);
  const categorySlug = categoryMatch?.[1] || (pathname === '/accessories' ? 'accessories' : params.get('category'));
  const categoryTitle = categorySlug ? decodeURIComponent(categorySlug).replace(/-/g, ' ').replace(/\b\w/g, (char) => char.toUpperCase()) : '';

  let page;
  if (productSlug) page = <SingleProductPage slug={productSlug} menuOpen={menuOpen} setMenuOpen={setMenuOpen} />;
  else if (isCheckoutPage) page = <CheckoutPage menuOpen={menuOpen} setMenuOpen={setMenuOpen} />;
  else if (isWishlistPage) page = <div className="site" id="top"><Header menuOpen={menuOpen} setMenuOpen={setMenuOpen} /><WishlistPage /><Footer /></div>;
  else if (isSearchPage) page = <div className="site" id="top"><Header menuOpen={menuOpen} setMenuOpen={setMenuOpen} /><SearchPage query={params.get('q') || ''} /><Footer /></div>;
  else if (blogMatch) page = <div className="site" id="top"><Header menuOpen={menuOpen} setMenuOpen={setMenuOpen} /><BlogPage slug={blogMatch[1]} /><Footer /></div>;
  else if (isContactPage) page = <ContactPage menuOpen={menuOpen} setMenuOpen={setMenuOpen} />;
  else if (categorySlug) page = <div className="site category-site" id="top"><Header menuOpen={menuOpen} setMenuOpen={setMenuOpen} /><CategoryPage categoryTitle={categoryTitle} /><Footer /></div>;
  else if (isAboutPage) page = <AboutPage menuOpen={menuOpen} setMenuOpen={setMenuOpen} />;
  else page = <div className="site" id="top"><Header menuOpen={menuOpen} setMenuOpen={setMenuOpen} /><main><Hero /><VehicleSection /><DealsSection /><BenefitsSection /><Testimonials /><AboutSection /><Newsletter /></main><Footer /></div>;
  return <>{page}<CartDrawer /><CartToast /></>;
}
export default App;
