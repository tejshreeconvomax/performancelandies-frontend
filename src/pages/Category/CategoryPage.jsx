import { useEffect, useRef, useState } from "react";
import Icon from "../../components/ui/Icon";
import { formatPrice, useCart } from "../../components/cart/CartContext";
import { useCategories, withProducts } from "../../components/catalog/CategoriesContext";
import { CardSkeletons, CatalogMessage } from "../../components/catalog/CatalogMessage";
import Price from "../../components/catalog/Price";
import ProductImage from "../../components/catalog/ProductImage";
import { useWishlist } from "../../components/wishlist/WishlistContext";
import useApi from "../../hooks/useApi";
import { categoryPath } from "../../services/categoryService";
import { AVAILABILITY, getProductFilters, getProducts, productPath } from "../../services/productService";
import "./CategoryPage.css";

const PER_PAGE = 12;
const STOCK_CLASS = { in_stock: "stock", on_backorder: "backorder", out_of_stock: "soldout" };

function Check({ label, count, checked, onChange }) {
  return (
    <label className="cat-check">
      <input type="checkbox" checked={checked} onChange={onChange} />
      <i />
      {label}
      {count ? ` (${count})` : ""}
    </label>
  );
}

function ProductCard({ product }) {
  const { addItem } = useCart();
  const { isSaved, toggleWishlist } = useWishlist();
  const saved = isSaved(product.id);
  const href = productPath(product);
  return (
    <article className="accessory-card">
      <div className="accessory-image">
        <a href={href}>
          <ProductImage src={product.image} alt={product.name} loading="lazy" />
        </a>
        <span className={STOCK_CLASS[product.availability]}>
          <i />
          {product.stock}
        </span>
        <button
          className={saved ? "saved" : ""}
          aria-label={`${saved ? "Remove" : "Save"} ${product.name} ${saved ? "from" : "to"} wishlist`}
          aria-pressed={saved}
          onClick={() => toggleWishlist(product)}
        >
          ♡
        </button>
      </div>
      <div className="accessory-info">
        <a className="accessory-product-link" href={href}>
          <h2>{product.name}</h2>
        </a>
        <Price product={product} />
        <div className="accessory-bottom">
          <span className="product-sku">{product.sku}</span>
          {product.can_add_to_cart ? (
            <button type="button" onClick={() => addItem(product)}><Icon label="Cart" /> Add to cart</button>
          ) : (
            <a href={href}>Read more</a>
          )}
        </div>
      </div>
    </article>
  );
}

/** 1 … 4 5 6 … 20, with null for the gaps. */
function pageNumbers(current, pages) {
  const numbers = [];
  for (let page = 1; page <= pages; page += 1) {
    if (page === 1 || page === pages || Math.abs(page - current) <= 1) numbers.push(page);
    else if (numbers[numbers.length - 1] !== null) numbers.push(null);
  }
  return numbers;
}

/** Finds the category of the address; everything below knows it exists. */
export default function CategoryPage({ categorySlug, subcategorySlug, search }) {
  const { categories, loading, error, retry } = useCategories();
  const category = categories.find((item) => item.slug === categorySlug);
  const subcategory = category?.subcategories.find((item) => item.slug === subcategorySlug);
  const missing = (categorySlug && !category) || (subcategorySlug && !subcategory);

  if (missing) {
    return (
      <main className="accessories-page">
        <div className="accessories-wrap">
          {loading && <CatalogMessage>Loading…</CatalogMessage>}
          {error && <CatalogMessage onRetry={retry}>{error.message}</CatalogMessage>}
          {!loading && !error && (
            <CatalogMessage>
              This category does not exist or is no longer available. <a href="/accessories"><strong>See all products</strong></a>
            </CatalogMessage>
          )}
        </div>
      </main>
    );
  }
  return <ProductListing category={category} subcategory={subcategory} search={search.trim()} />;
}

function ProductListing({ category, subcategory, search }) {
  const { categories } = useCategories();
  const [selected, setSelected] = useState([]),
    [availability, setAvailability] = useState([]),
    [selectedBrands, setBrands] = useState([]),
    [models, setModels] = useState([]),
    [price, setPrice] = useState(null),
    [priceQuery, setPriceQuery] = useState(null),
    [sort, setSort] = useState("default"),
    [view, setView] = useState("grid"),
    [page, setPage] = useState(1),
    [drawer, setDrawer] = useState(false);
  const results = useRef(null);

  const title = subcategory?.name || category?.name || (search ? `Results for “${search}”` : "All Products");
  useEffect(() => {
    document.title = `${title} | Performance Landies`;
  }, [title]);

  // Ask for products once the price slider rests, not for every step.
  useEffect(() => {
    const timer = setTimeout(() => setPriceQuery(price), 350);
    return () => clearTimeout(timer);
  }, [price]);

  // Inside a category you choose from its subcategories, elsewhere from all categories.
  const choices = subcategory ? [] : withProducts(category ? category.subcategories : categories);
  const place = { category: category?.slug, subcategory: subcategory?.slug, search };
  const query = {
    ...place,
    ...(selected.length && { [category ? "subcategory" : "category"]: selected }),
    availability,
    brand: selectedBrands,
    model: models,
    min_price: priceQuery?.[0],
    max_price: priceQuery?.[1],
    sort,
    page,
    per_page: PER_PAGE,
  };
  const list = useApi(() => getProducts(query), JSON.stringify(query));
  const { data: filters } = useApi(() => getProductFilters(place), JSON.stringify(place));

  const lowest = Math.floor(filters?.price.min ?? 0),
    highest = Math.ceil(filters?.price.max ?? 0);
  const [min, max] = price || [lowest, highest];
  const percent = (value) => ((value - lowest) / (highest - lowest)) * 100;

  const toggle = (values, set, value) => {
    set(values.includes(value) ? values.filter((x) => x !== value) : [...values, value]);
    setPage(1);
  };
  const choose = (values) => {
    setSelected(values);
    setPage(1);
  };
  const changePrice = (range) => {
    setPrice(range);
    setPage(1);
  };
  const goTo = (number) => {
    setPage(number);
    results.current?.scrollIntoView({ block: "start" });
  };
  const clear = () => {
    choose([]);
    setAvailability([]);
    setBrands([]);
    setModels([]);
    setPrice(null);
    setPriceQuery(null);
  };
  const isFiltered = Boolean(selected.length || availability.length || selectedBrands.length || models.length || price);
  const { products = [], total = 0, pages = 1, from = 0, to = 0 } = list.data || {};

  const panel = (
    <aside className="cat-filter-panel">
      <div className="cat-filter-head">
        <b>Filters</b>
        <button onClick={clear}>Clear All</button>
        <button
          className="cat-close"
          onClick={() => setDrawer(false)}
          aria-label="Close filters"
        >
          ×
        </button>
      </div>
      <div className="cat-filter-group">
        <h3>Availability</h3>
        {(filters?.availability || []).map(({ value, count }) => (
          <Check
            key={value}
            label={AVAILABILITY[value]}
            count={count}
            checked={availability.includes(value)}
            onChange={() => toggle(availability, setAvailability, value)}
          />
        ))}
      </div>
      {choices.length > 0 && (
        <div className="cat-filter-group">
          <h3>Category</h3>
          <div className="cat-filter-list">
            {choices.map((item) => (
              <Check
                key={item.id}
                label={item.name}
                count={search ? 0 : item.products_count}
                checked={selected.includes(item.slug)}
                onChange={() => toggle(selected, setSelected, item.slug)}
              />
            ))}
          </div>
        </div>
      )}
      {highest > lowest && (
        <div className="cat-filter-group">
          <h3>Price Range</h3>
          <p className="cat-price">
            {formatPrice(min)} – {formatPrice(max)}
          </p>
          <div className="cat-range">
            <span style={{ left: `${percent(min)}%`, right: `${100 - percent(max)}%` }} />
            <input
              aria-label="Minimum price"
              type="range"
              min={lowest}
              max={highest}
              value={min}
              onChange={(e) => changePrice([Math.min(+e.target.value, max), max])}
            />
            <input
              aria-label="Maximum price"
              type="range"
              min={lowest}
              max={highest}
              value={max}
              onChange={(e) => changePrice([min, Math.max(+e.target.value, min)])}
            />
          </div>
        </div>
      )}
      {filters?.brands.length > 0 && (
        <div className="cat-filter-group">
          <h3>Brand</h3>
          <div className="cat-filter-list">
            {filters.brands.map((brand) => (
              <Check
                key={brand.slug}
                label={brand.name}
                count={brand.count}
                checked={selectedBrands.includes(brand.slug)}
                onChange={() => toggle(selectedBrands, setBrands, brand.slug)}
              />
            ))}
          </div>
        </div>
      )}
      {filters?.models.length > 0 && (
        <div className="cat-filter-group">
          <h3>Vehicle Fitment</h3>
          <div className="cat-fit-tags">
            {filters.models.map((model) => (
              <button
                className={models.includes(model) ? "selected" : ""}
                key={model}
                onClick={() => toggle(models, setModels, model)}
              >
                {model}
              </button>
            ))}
          </div>
        </div>
      )}
    </aside>
  );
  return (
    <main className="accessories-page">
      <div className="accessories-wrap">
        <header className="accessories-intro">
          <p className="accessories-crumb">
            <a href="/">Home</a>
            <span>/</span>
            {subcategory && (
              <>
                <a href={categoryPath(category)}>{category.name}</a>
                <span>/</span>
              </>
            )}
            {title}
          </p>
          <div className="accessories-heading">
            <h1>{title}</h1>
            {list.data && <span>{total} {total === 1 ? "product" : "products"}</span>}
          </div>
          {choices.length > 0 && (
            <div className="accessories-chips">
              <button className={selected.length ? "" : "active"} onClick={() => choose([])}>
                <Icon label={title} />
                All {category?.name || "Products"}
              </button>
              {choices.slice(0, 12).map((item) => (
                <button
                  key={item.id}
                  className={selected.includes(item.slug) ? "active" : ""}
                  onClick={() => choose([item.slug])}
                >
                  <Icon label={item.name} />
                  {item.name}
                </button>
              ))}
            </div>
          )}
        </header>
        <div className="accessories-layout">
          <div
            className={`cat-backdrop ${drawer ? "open" : ""}`}
            onClick={() => setDrawer(false)}
          />
          <div className={`cat-drawer ${drawer ? "open" : ""}`}>{panel}</div>
          <section className="accessories-results" ref={results} aria-busy={list.loading}>
            <div className="accessories-toolbar">
              <p>
                {list.data ? `Showing ${from}–${to} of ${total} results` : list.loading ? "Loading products…" : ""}
              </p>
              <div className="accessories-controls">
                <button
                  className="cat-mobile-filter"
                  onClick={() => setDrawer(true)}
                >
                  ☷ Filters
                </button>
                <div className="cat-view">
                  <button
                    className={view === "grid" ? "active" : ""}
                    onClick={() => setView("grid")}
                    aria-label="Grid view"
                  >
                    ▦
                  </button>
                  <button
                    className={view === "list" ? "active" : ""}
                    onClick={() => setView("list")}
                    aria-label="List view"
                  >
                    ☷
                  </button>
                </div>
                <select
                  aria-label="Sort products"
                  value={sort}
                  onChange={(e) => {
                    setSort(e.target.value);
                    setPage(1);
                  }}
                >
                  <option value="default">Default sorting</option>
                  <option value="latest">Latest</option>
                  <option value="price_asc">Price: low to high</option>
                  <option value="price_desc">Price: high to low</option>
                  <option value="name">Name: A–Z</option>
                </select>
              </div>
            </div>
            <div
              className={`accessories-grid ${view === "list" ? "list" : ""} ${list.loading && products.length ? "is-refreshing" : ""}`}
            >
              {list.loading && !products.length && <CardSkeletons count={6} className="accessory-card" />}
              {products.map((product) => <ProductCard product={product} key={product.id} />)}
            </div>
            {list.error && <CatalogMessage onRetry={list.retry}>{list.error.message}</CatalogMessage>}
            {list.data && !list.loading && !products.length && (
              <p className="accessories-empty">
                {isFiltered ? (
                  <>No products match these filters. <button onClick={clear}>Clear filters</button></>
                ) : search ? (
                  "No products match your search. Try a shorter name or the SKU."
                ) : (
                  "There are no products here yet."
                )}
              </p>
            )}
            {pages > 1 && (
              <nav className="accessories-pagination" aria-label="Product pages">
                {pageNumbers(page, pages).map((number, index) => number === null ? (
                  <span key={`gap-${index}`}>…</span>
                ) : (
                  <button
                    key={number}
                    className={page === number ? "active" : ""}
                    aria-current={page === number ? "page" : undefined}
                    onClick={() => goTo(number)}
                  >
                    {number}
                  </button>
                ))}
                {page < pages && (
                  <button aria-label="Next page" onClick={() => goTo(page + 1)}>
                    →
                  </button>
                )}
              </nav>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}
