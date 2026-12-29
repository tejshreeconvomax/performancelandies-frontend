import { useEffect, useState } from "react";
import Header from "../../components/layout/Header";
import Footer from "../../components/layout/Footer";
import Icon from "../../components/ui/Icon";
import { useCart } from "../../components/cart/CartContext";
import { useWishlist } from "../../components/wishlist/WishlistContext";
import { CatalogMessage } from "../../components/catalog/CatalogMessage";
import Price from "../../components/catalog/Price";
import ProductImage from "../../components/catalog/ProductImage";
import RichText from "../../components/catalog/RichText";
import useApi from "../../hooks/useApi";
import { categoryPath } from "../../services/categoryService";
import { getProduct, productPath } from "../../services/productService";
import "./SingleProductPage.css";

const STOCK_CLASS = { in_stock: "", on_backorder: "backorder", out_of_stock: "soldout" };
const STOCK_TEXT = { in_stock: "In Stock – Ready to Ship", on_backorder: "On Backorder", out_of_stock: "Out of Stock" };

/** Attributes first, then what the shop knows about size and codes. */
function specsOf(product) {
  const size = [product.length_cm, product.width_cm, product.height_cm];
  return [
    ...product.attributes.map(({ name, values }) => [name, values.join(", ")]),
    ["Brand", product.brands.map((brand) => brand.name).join(", ")],
    ["Weight", product.weight_kg && `${product.weight_kg} kg`],
    ["Dimensions (L × W × H)", size.every(Boolean) && `${size.join(" × ")} cm`],
    ["MPN", product.mpn],
    ["GTIN / UPC / EAN", product.gtin],
  ].filter(([, value]) => value);
}

function Specs({ specs }) {
  return (
    <dl className="sp-specs">
      {specs.map(([name, value]) => (
        <div key={name}>
          <dt>{name}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

function ProductCard({ product }) {
  const href = productPath(product);
  return (
    <article className="sp-related-card">
      <a href={href}>
        <div className="sp-related-image">
          <ProductImage src={product.image} alt={product.name} loading="lazy" />
        </div>
        <h3>{product.name}</h3>
      </a>
      <div className="product-sku">{product.sku}</div>
      <Price product={product} />
      <span className={`sp-related-stock ${STOCK_CLASS[product.availability]}`}>
        <i /> {product.stock}
      </span>
      <a className="sp-related-button" href={href}>
        View product
      </a>
    </article>
  );
}

export default function SingleProductPage({ slug, menuOpen, setMenuOpen }) {
  const { data: product, loading, error, retry } = useApi(() => getProduct(slug), slug);
  return (
    <div className="site">
      <Header menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <main className="sp-page">
        <div className="sp-container">
          {loading && <CatalogMessage>Loading product…</CatalogMessage>}
          {error?.status === 404 && (
            <CatalogMessage>
              This product does not exist or is no longer available. <a href="/accessories"><strong>See all products</strong></a>
            </CatalogMessage>
          )}
          {error && error.status !== 404 && <CatalogMessage onRetry={retry}>{error.message}</CatalogMessage>}
          {product && <ProductDetails product={product} key={product.id} />}
        </div>
      </main>
      <Footer />
    </div>
  );
}

function ProductDetails({ product }) {
  const { addItem } = useCart();
  const { isSaved, toggleWishlist } = useWishlist();
  const [image, setImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [tab, setTab] = useState("description");
  const [added, setAdded] = useState(false);
  const [variantId, setVariantId] = useState(
    () => (product.variants.find((variant) => variant.can_add_to_cart) || product.variants[0])?.id,
  );
  useEffect(() => {
    document.title = `${product.meta_title || product.name} | Performance Landies`;
  }, [product]);

  const variant = product.variants.find((item) => item.id === variantId);
  // Price, SKU and stock are those of the chosen variant, if there is one.
  const offer = variant || product;
  const most = offer.max_quantity ?? Infinity;
  const picture = product.images[image];
  const specs = specsOf(product);
  const [firstCategory] = product.categories;
  const changeQuantity = (value) => {
    setQuantity(Math.max(1, Math.min(value, most)));
    setAdded(false);
  };
  const canBuy = offer.can_add_to_cart;
  const addToCart = () => {
    addItem(
      variant
        ? { ...product, ...variant, id: `${product.id}--${variant.id}`, name: `${product.name} – ${variant.name}` }
        : product,
      quantity,
    );
    setAdded(true);
  };
  return (
    <>
      <nav className="sp-breadcrumb" aria-label="Breadcrumb">
        <a href="/">Home</a>
        <span>/</span>
        <a href={firstCategory ? categoryPath(firstCategory) : "/accessories"}>{firstCategory?.name || "All Products"}</a>
        <span>/</span>
        <span>{product.name}</span>
      </nav>
      <section className="sp-hero">
        <div className="sp-gallery">
          <div className="sp-main-image">
            <span className="sp-shipping-badge">
              ♧ Free Shipping Over $150
            </span>
            {(offer.on_sale || product.is_featured) && (
              <span className="sp-toprated-badge">✦ {offer.on_sale ? "Sale" : "Featured"}</span>
            )}
            <ProductImage src={picture?.url} alt={picture?.alt || product.name} />
          </div>
          {product.images.length > 1 && <div className="sp-thumbnails">
            {product.images.map(({ url }, index) => (
              <button
                key={url}
                className={image === index ? "active" : ""}
                onClick={() => setImage(index)}
                aria-label={`Show product image ${index + 1}`}
              >
                <ProductImage src={url} />
              </button>
            ))}
          </div>}
        </div>
        <div className="sp-buybox">
          <div className="sp-category">
            {product.categories.map((category, index) => (
              <span key={category.slug}>
                <a href={categoryPath(category)}>{category.name}</a>
                {index < product.categories.length - 1 ? " · " : ""}
              </span>
            ))}
          </div>
          <h1>{product.name}</h1>
          <div className="sp-price-row">
            <Price product={{ ...offer, price_varies: false }} />
            <span className={`sp-stock ${STOCK_CLASS[offer.availability]}`}>
              <i />
              {STOCK_TEXT[offer.availability]}
            </span>
          </div>
          {product.variants.length > 0 && (
            <label className="sp-variation">
              Option
              <select
                value={variantId}
                onChange={(e) => {
                  setVariantId(Number(e.target.value));
                  setQuantity(1);
                  setAdded(false);
                }}
              >
                {product.variants.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name}{item.can_add_to_cart ? "" : ` (${item.stock.toLowerCase()})`}
                  </option>
                ))}
              </select>
            </label>
          )}
          {variant && Object.keys(variant.options).length > 0 && (
            <ul className="sp-highlights">
              {Object.entries(variant.options).map(([name, value]) => (
                <li key={name}><strong>{name.charAt(0).toUpperCase() + name.slice(1)}:</strong> {[].concat(value).join(", ")}</li>
              ))}
            </ul>
          )}
          <RichText html={product.short_description} className="sp-summary" />
          <div className="sp-cart-row">
            <div className="sp-qty">
              <button
                onClick={() => changeQuantity(quantity - 1)}
                aria-label="Decrease quantity"
              >
                −
              </button>
              <input
                type="number"
                min="1"
                value={quantity}
                onChange={(e) => changeQuantity(Math.floor(Number(e.target.value)) || 1)}
                aria-label="Quantity"
              />
              <button
                onClick={() => changeQuantity(quantity + 1)}
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>
            <button className="sp-add-cart" disabled={!canBuy} onClick={addToCart}>
              <Icon label="Cart" /> {!canBuy ? (offer.availability === "out_of_stock" ? "Out of Stock" : "Contact Us to Order") : added ? "Added to Cart" : "Add to Cart"}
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
            <p><strong>SKU</strong><span>{offer.sku || "—"}</span></p>
            <p><strong>Categories</strong><span>{[...product.categories, ...product.subcategories].map((item) => item.name).join(", ") || "—"}</span></p>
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
            </button>
          ))}
        </div>
        <div className="sp-tab-panel">
          {tab === "description" && (
            <>
              <h2>Description</h2>
              {product.description || product.short_description ? (
                <RichText html={product.description || product.short_description} />
              ) : (
                <p>There is no description for this product yet.</p>
              )}
              {specs.length > 0 && (
                <>
                  <h2>Specifications</h2>
                  <Specs specs={specs} />
                </>
              )}
            </>
          )}
          {tab === "specifications" && (
            specs.length ? <Specs specs={specs} /> : <p>There are no specifications for this product yet.</p>
          )}
          {tab === "reviews" && (
            <>
              <h2>Customer reviews</h2>
              <p>There are no reviews yet.</p>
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
      {product.related.length > 0 && (
      <section className="sp-related">
        <h2>Related Products</h2>
        <div className="sp-related-grid">
          {product.related.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>
      )}
    </>
  );
}
