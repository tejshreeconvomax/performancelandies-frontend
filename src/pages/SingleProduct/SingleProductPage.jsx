import { useState } from "react";
import Header from "../../components/layout/Header";
import Footer from "../../components/layout/Footer";
import Icon from "../../components/ui/Icon";
import { useCart } from "../../components/cart/CartContext";
import { useWishlist } from "../../components/wishlist/WishlistContext";
import { getProduct, productsBySlug } from "../../data/products";
import { accessoryProducts } from "../Category/CategoryPage";
import "./SingleProductPage.css";

const media = "/media/";
const money = (value) =>
  `$${value.toLocaleString("en-AU", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

function ProductCard({ product }) {
  const href = `/?product=${product.id}`;
  return (
    <article className="sp-related-card">
      <a href={href}>
        <div className="sp-related-image">
          <img
            src={`${media}${product.image}`}
            alt={product.name}
            loading="lazy"
          />
        </div>
        <h3>{product.name}</h3>
      </a>
      <div
        className="sp-related-rating"
        aria-label={`${product.rating} out of 5 stars`}
      >
        ★★★★★ <small>({product.reviewCount})</small>
      </div>
      <strong>{money(product.price)}</strong>
      <span className="sp-related-stock">
        <i /> {product.stock}
      </span>
      <a className="sp-related-button" href={href}>
        View product
      </a>
    </article>
  );
}

export default function SingleProductPage({ slug, menuOpen, setMenuOpen }) {
  const { addItem } = useCart();
  const { isSaved, toggleWishlist } = useWishlist();
  const baseProduct = getProduct(slug);
  const demoProduct = accessoryProducts.find(
    (item) => String(item.id) === String(slug),
  );
  const product = demoProduct
    ? {
        ...baseProduct,
        id: String(demoProduct.id),
        name: demoProduct.name,
        price: demoProduct.price,
        sku: `PL-${String(demoProduct.id).padStart(3, "0")}`,
        categories: [demoProduct.category],
        stock:
          demoProduct.status === "In stock"
            ? "In Stock – Ready to Ship"
            : "On Backorder",
        image: demoProduct.image,
        gallery: [demoProduct.image],
      }
    : baseProduct;
  const [image, setImage] = useState(product.gallery[0]);
  const [quantity, setQuantity] = useState(1);
  const [tab, setTab] = useState("description");
  const [added, setAdded] = useState(false);
  const [variation, setVariation] = useState("Standard");
  const related = product.related
    .map((id) => productsBySlug[id])
    .filter(Boolean);
  const changeQuantity = (delta) =>
    setQuantity((current) => Math.max(1, current + delta));
  return (
    <div className="site">
      <Header menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <main className="sp-page">
        <div className="sp-container">
          <nav className="sp-breadcrumb" aria-label="Breadcrumb">
            <a href="/">Home</a>
            <span>/</span>
            <a href="/accessories">{product.categories[0]}</a>
            <span>/</span>
            <span>{product.name}</span>
          </nav>
          <section className="sp-hero">
            <div className="sp-gallery">
              <div className="sp-main-image">
                <span className="sp-shipping-badge">
                  ♧ Free Shipping Over $150
                </span>
                <span className="sp-toprated-badge">✦ Top Rated</span>
                <img src={`${media}${image}`} alt={product.name} />
              </div>
              <div className="sp-thumbnails">
                {product.gallery.map((src, index) => (
                  <button
                    key={src}
                    className={image === src ? "active" : ""}
                    onClick={() => setImage(src)}
                    aria-label={`Show product image ${index + 1}`}
                  >
                    <img src={`${media}${src}`} alt="" />
                  </button>
                ))}
              </div>
            </div>
            <div className="sp-buybox">
              <div className="sp-category">
                {product.categories.map((category, index) => (
                  <span key={category}>
                    <a href="/accessories">{category}</a>
                    {index < product.categories.length - 1 ? " · " : ""}
                  </span>
                ))}
              </div>
              <h1>{product.name}</h1>
              <div
                className="sp-rating"
                aria-label={`${product.rating} out of 5 stars`}
              >
                ★★★★★ <small>({product.reviewCount} reviews)</small>
              </div>
              <div className="sp-price-row">
                <strong>{money(product.price)}</strong>
                <span className="sp-stock">
                  <i />
                  {product.stock}
                </span>
              </div>
              {product.variations && (
                <label className="sp-variation">
                  Option
                  <select
                    value={variation}
                    onChange={(e) => setVariation(e.target.value)}
                  >
                    {product.variations.map((item) => (
                      <option key={item}>{item}</option>
                    ))}
                  </select>
                </label>
              )}
              <ul className="sp-highlights">
                {product.highlights.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <div className="sp-cart-row">
                <div className="sp-qty">
                  <button
                    onClick={() => changeQuantity(-1)}
                    aria-label="Decrease quantity"
                  >
                    −
                  </button>
                  <input
                    type="number"
                    min="1"
                    value={quantity}
                    onChange={(e) =>
                      setQuantity(Math.max(1, Number(e.target.value) || 1))
                    }
                    aria-label="Quantity"
                  />
                  <button
                    onClick={() => changeQuantity(1)}
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>
                <button className="sp-add-cart" onClick={() => { addItem(product, quantity); setAdded(true); }}>
                  <Icon label="Cart" /> {added ? "Added to Cart" : "Add to Cart"}
                </button>
              </div>
              <div className="sp-secondary-actions">
                <button onClick={() => setAdded(false)}>Buy Now</button>
                <button
                  className={isSaved(product.id) ? "saved" : ""}
                  aria-pressed={isSaved(product.id)}
                  onClick={() => toggleWishlist(product)}
                >
                  <Icon label="Wishlist" /> &nbsp;{isSaved(product.id) ? "Saved to Wishlist" : "Add to Wishlist"}
                </button>
              </div>
              <div className="sp-trust-grid">
                <div><Icon label="Fast shipping" /> &nbsp;1–3 Day Fast Shipping</div>
                <div><Icon label="Warranty" /> &nbsp;2-Year Warranty</div>
                <div><Icon label="Secure checkout" /> &nbsp;Secure Checkout</div>
                <div><Icon label="Returns" /> &nbsp;30-Day Easy Returns</div>
              </div>
              <div className="sp-meta">
                <p><strong>SKU</strong><span>{product.sku}</span></p>
                <p><strong>Categories</strong><span>{product.categories.join(", ")}</span></p>
              </div>
            </div>
          </section>
          <section className="sp-details">
            <div className="sp-tabs" role="tablist">
              {[
                ["description", "Description"],
                ["specifications", "Specifications"],
                ["reviews", "Reviews"],
                ["installation", "Installation Guide"],
              ].map(([key, label]) => (
                <button
                  key={key}
                  role="tab"
                  aria-selected={tab === key}
                  className={tab === key ? "active" : ""}
                  onClick={() => setTab(key)}
                >
                  {label}
                  {key === "reviews" ? ` (${product.reviewCount})` : ""}
                </button>
              ))}
            </div>
            <div className="sp-tab-panel">
              {tab === "description" && (
                <>
                  <h2>Description</h2>
                  <p>{product.summary}</p>
                  <h2>Specifications</h2>
                  <dl className="sp-specs">
                    {product.specs.map(([name, value]) => (
                      <div key={name}>
                        <dt>{name}</dt>
                        <dd>{value}</dd>
                      </div>
                    ))}
                  </dl>
                </>
              )}
              {tab === "specifications" && (
                <dl className="sp-specs">
                  {product.specs.map(([name, value]) => (
                    <div key={name}>
                      <dt>{name}</dt>
                      <dd>{value}</dd>
                    </div>
                  ))}
                </dl>
              )}
              {tab === "reviews" && (
                <>
                  <h2>Customer reviews</h2>
                  <p>
                    {product.reviewCount
                      ? `${product.rating} out of 5 based on ${product.reviewCount} customer reviews.`
                      : "There are no reviews yet."}
                  </p>
                  <button className="sp-review-button">Write a review</button>
                </>
              )}
              {tab === "installation" && (
                <>
                  <h2>Installation Guide</h2>
                  <p>
                    Refer to the product instructions supplied with your item.
                    Contact Performance Landies if you need help confirming
                    fitment before installation.
                  </p>
                </>
              )}
            </div>
          </section>
          <section className="sp-related">
            <h2>Related Off-Road Gear &amp; Lighting</h2>
            <div className="sp-related-grid">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
