import { useMemo, useState } from "react";
import Icon from "../../components/ui/Icon";
import { useCart } from "../../components/cart/CartContext";
import { useWishlist } from "../../components/wishlist/WishlistContext";
import "./CategoryPage.css";

// Demo catalog; replace with the WooCommerce/API response when available.
const seed = [
  [
    "4in LED Light Square",
    61.82,
    "Lighting",
    "Front Runner",
    "frontrunner-bsac003-1.jpg",
    "Add to cart",
  ],
  [
    "BBQ/Fire Pit AND Wolf Pack Pro Kit",
    390,
    "Camp Kitchen",
    "Wolf Pack",
    "frontrunner-bsac008-12.jpg",
    "Read more",
  ],
  [
    "Camp Kitchen Utensil Set",
    90,
    "Camp Kitchen",
    "Front Runner",
    "frontrunner-bsac008-14.jpg",
    "Add to cart",
  ],
  [
    "Cargo Bed Slide / Large",
    2813.64,
    "Cargo & Storage",
    "Front Runner",
    "frontrunner-bsac008-15.jpg",
    "Read more",
  ],
  [
    "Cargo Bed Slide / Medium",
    2453.64,
    "Cargo & Storage",
    "Front Runner",
    "frontrunner-bsac008-15.jpg",
    "Add to cart",
  ],
  [
    "Cargo Bed Slide / Small",
    2362.73,
    "Cargo & Storage",
    "Cruiser",
    "frontrunner-bsac008-16_1.jpg",
    "Read more",
  ],
  [
    "Cruiser Duo Front Armrest / Walnut Black",
    200,
    "Hardware",
    "Cruiser",
    "about-1.jpg",
    "Add to cart",
  ],
  [
    "Expander Camping Chair Repair Kit",
    9.09,
    "Camp Kitchen",
    "Performance Landies",
    "frontrunner-bsac008-16_1.jpg",
    "Read more",
  ],
  [
    "Flat Pack",
    63.64,
    "Cargo & Storage",
    "Front Runner",
    "about-2.jpg",
    "Add to cart",
  ],
  [
    "Hose Kit For Tap Extension Bracket",
    123.64,
    "Water Systems",
    "Performance Landies",
    "frontrunner-bsac008-12.jpg",
    "Read more",
  ],
  [
    "LED Motion Sensor Headlamp",
    21.82,
    "Lighting",
    "Front Runner",
    "frontrunner-bsac003-1.jpg",
    "Add to cart",
  ],
  [
    "Potjie Pot/Dutch Oven AND Carrier",
    320,
    "Camp Kitchen",
    "Wolf Pack",
    "frontrunner-bsac008-14.jpg",
    "Read more",
  ],
];
const extraNames = [
  "Slimline II Rack Accessory Kit",
  "Recovery Board Mounting Bracket",
  "Wolf Pack Storage Box",
  "40L Slimline Water Tank",
  "Camp Table Leg Set",
  "LED Strip Light 1m",
  "Rear Door Ladder Step",
  "Universal Anderson Cable",
  "Spare Wheel Carrier Plate",
  "Rubber Molle Panel",
  "Roof Rack Tie Down Kit",
  "Jerry Can Holder",
  "Ducting Hose",
  "Kitchen Sink Drain Kit",
  "12V Power Distribution Block",
];
const categories = [
  "Lighting",
  "Cargo & Storage",
  "Camp Kitchen",
  "Water Systems",
  "Recovery & Exterior",
  "Electrical",
  "Hardware",
];
export const accessoryProducts = [
  ...seed.map((p, i) => ({
    id: i + 1,
    name: p[0],
    price: p[1],
    category: p[2],
    brand: p[3],
    image: p[4],
    action: p[5],
    status: i > 8 ? "On backorder" : "In stock",
    fitment: ["Land Rover", "Toyota Landcruiser", "Universal 4x4"][i % 3],
    rating: 4.6 + (i % 4) / 10,
  })),
  ...extraNames.map((name, i) => ({
    id: i + 13,
    name,
    price: [
      179, 146.36, 109.09, 399, 85.45, 74.55, 249, 56.36, 299, 135, 44.55,
      189.09, 38.18, 61.82, 149.09,
    ][i],
    category: categories[i % categories.length],
    brand: ["Front Runner", "Performance Landies", "Cruiser", "Wolf Pack"][
      i % 4
    ],
    image: seed[i % seed.length][4],
    action: i % 2 ? "Read more" : "Add to cart",
    status: i > 11 ? "On backorder" : "In stock",
    fitment: ["Land Rover", "Toyota Landcruiser", "Universal 4x4"][i % 3],
    rating: 4.6 + (i % 4) / 10,
  })),
];
const money = (n) =>
  `$${n.toLocaleString("en-AU", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const quick = [
  "All Accessories",
  "Lighting",
  "Cargo & Storage",
  "Camp Kitchen",
  "Water Systems",
  "Recovery & Exterior",
  "Electrical",
  "Hardware",
];
const brands = ["Front Runner", "Performance Landies", "Cruiser", "Wolf Pack"];
const fitments = ["Land Rover", "Toyota Landcruiser", "Universal 4x4"];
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

export default function CategoryPage({ categoryTitle = "Accessories" }) {
  const { addItem } = useCart();
  const { isSaved, toggleWishlist } = useWishlist();
  const [chip, setChip] = useState("All Accessories"),
    [availability, setAvailability] = useState(["In stock", "On backorder"]),
    [cats, setCats] = useState([]),
    [selectedBrands, setBrands] = useState([]),
    [fit, setFit] = useState([]),
    [min, setMin] = useState(9),
    [max, setMax] = useState(2813.64),
    [sort, setSort] = useState("default"),
    [view, setView] = useState("grid"),
    [page, setPage] = useState(1),
    [drawer, setDrawer] = useState(false);
  const toggle = (arr, set, value) =>
    set(arr.includes(value) ? arr.filter((x) => x !== value) : [...arr, value]);
  const filtered = useMemo(
    () =>
      accessoryProducts
        .filter(
          (p) =>
            (chip === "All Accessories" || p.category === chip) &&
            availability.includes(p.status) &&
            (!cats.length ||
              cats.some(
                (c) =>
                  c === p.category ||
                  (c === "Storage Solutions" &&
                    p.category === "Cargo & Storage") ||
                  (c === "Camping Gear" && p.category === "Camp Kitchen") ||
                  (c === "Water Tanks & Fittings" &&
                    p.category === "Water Systems") ||
                  (c === "Slides & Mounts" && p.category === "Cargo & Storage"),
              )) &&
            (!selectedBrands.length || selectedBrands.includes(p.brand)) &&
            (!fit.length || fit.includes(p.fitment)) &&
            p.price >= min &&
            p.price <= max,
        )
        .sort((a, b) =>
          sort === "low"
            ? a.price - b.price
            : sort === "high"
              ? b.price - a.price
              : sort === "name"
                ? a.name.localeCompare(b.name)
                : 0,
        ),
    [chip, availability, cats, selectedBrands, fit, min, max, sort],
  );
  const pages = Math.max(2, Math.ceil(filtered.length / 12)),
    current = Math.min(page, pages),
    shown = filtered.slice((current - 1) * 12, current * 12);
  const clear = () => {
    setChip("All Accessories");
    setAvailability(["In stock", "On backorder"]);
    setCats([]);
    setBrands([]);
    setFit([]);
    setMin(9);
    setMax(2813.64);
    setPage(1);
  };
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
        {["In stock", "On backorder"].map((x, i) => (
          <Check
            key={x}
            label={x}
            count={i ? 3 : 24}
            checked={availability.includes(x)}
            onChange={() => {
              toggle(availability, setAvailability, x);
              setPage(1);
            }}
          />
        ))}
      </div>
      <div className="cat-filter-group">
        <h3>Category</h3>
        {[
          "Lighting",
          "Storage Solutions",
          "Camping Gear",
          "Water Tanks & Fittings",
          "Slides & Mounts",
        ].map((x) => (
          <Check
            key={x}
            label={x}
            checked={cats.includes(x)}
            onChange={() => {
              toggle(cats, setCats, x);
              setPage(1);
            }}
          />
        ))}
      </div>
      <div className="cat-filter-group">
        <h3>Price Range</h3>
        <p className="cat-price">
          {money(min)} – {money(max)}
        </p>
        <div className="cat-range">
          <span
            style={{
              left: `${((min - 9) / (2813.64 - 9)) * 100}%`,
              right: `${100 - ((max - 9) / (2813.64 - 9)) * 100}%`,
            }}
          />
          <input
            aria-label="Minimum price"
            type="range"
            min="9"
            max="2813.64"
            step=".01"
            value={min}
            onChange={(e) => {
              setMin(Math.min(+e.target.value, max - 1));
              setPage(1);
            }}
          />
          <input
            aria-label="Maximum price"
            type="range"
            min="9"
            max="2813.64"
            step=".01"
            value={max}
            onChange={(e) => {
              setMax(Math.max(+e.target.value, min + 1));
              setPage(1);
            }}
          />
        </div>
      </div>
      <div className="cat-filter-group">
        <h3>Brand</h3>
        {brands.map((x) => (
          <Check
            key={x}
            label={x}
            checked={selectedBrands.includes(x)}
            onChange={() => {
              toggle(selectedBrands, setBrands, x);
              setPage(1);
            }}
          />
        ))}
      </div>
      <div className="cat-filter-group">
        <h3>Vehicle Fitment</h3>
        <div className="cat-fit-tags">
          {fitments.map((x) => (
            <button
              className={fit.includes(x) ? "selected" : ""}
              key={x}
              onClick={() => {
                toggle(fit, setFit, x);
                setPage(1);
              }}
            >
              {x}
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
  return (
    <main className="accessories-page">
      <div className="accessories-wrap">
        <header className="accessories-intro">
          <p className="accessories-crumb">
            <a href="/">Home</a>
            <span>/</span>
            {categoryTitle}
          </p>
          <div className="accessories-heading">
            <h1>{categoryTitle}</h1>
            <span>{filtered.length} products</span>
          </div>
          <div className="accessories-chips">
            {quick.map((name) => (
              <button
                key={name}
                className={chip === name ? "active" : ""}
                onClick={() => {
                  setChip(name);
                  setPage(1);
                }}
              >
                <Icon label={name} />
                {name}
              </button>
            ))}
          </div>
        </header>
        <div className="accessories-layout">
          <div
            className={`cat-backdrop ${drawer ? "open" : ""}`}
            onClick={() => setDrawer(false)}
          />
          <div className={`cat-drawer ${drawer ? "open" : ""}`}>{panel}</div>
          <section className="accessories-results">
            <div className="accessories-toolbar">
              <p>
                Showing {filtered.length ? (current - 1) * 12 + 1 : 0}–
                {Math.min(current * 12, filtered.length)} of {filtered.length}{" "}
                results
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
                  <option value="low">Price: low to high</option>
                  <option value="high">Price: high to low</option>
                  <option value="name">Name: A–Z</option>
                </select>
              </div>
            </div>
            <div
              className={`accessories-grid ${view === "list" ? "list" : ""}`}
            >
              {shown.map((p) => (
                <article className="accessory-card" key={p.id}>
                  <div className="accessory-image">
                    <a href={`/?product=${p.id}`}>
                      <img
                        src={`/media/${p.image}`}
                        alt={p.name}
                        loading="lazy"
                      />
                    </a>
                    <span
                      className={
                        p.status === "In stock" ? "stock" : "backorder"
                      }
                    >
                      <i />
                      {p.status}
                    </span>
                    <button
                      className={isSaved(p.id) ? "saved" : ""}
                      aria-label={`${isSaved(p.id) ? "Remove" : "Save"} ${p.name} ${isSaved(p.id) ? "from" : "to"} wishlist`}
                      aria-pressed={isSaved(p.id)}
                      onClick={() => toggleWishlist(p)}
                    >
                      ♡
                    </button>
                  </div>
                  <div className="accessory-info">
                    <a
                      className="accessory-product-link"
                      href={`/?product=${p.id}`}
                    >
                      <h2>{p.name}</h2>
                    </a>
                    <strong>{money(p.price)}</strong>
                    <div className="accessory-bottom">
                      <span aria-label={`${p.rating} out of 5 stars`}>
                        ★★★★★
                      </span>
                      {p.action === "Add to cart" ? (
                        <button type="button" onClick={() => addItem(p)}><Icon label="Cart" /> Add to cart</button>
                      ) : (
                        <a href={`/?product=${p.id}`}>Read more</a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
            {!shown.length && (
              <p className="accessories-empty">
                No products match these filters.{" "}
                <button onClick={clear}>Clear filters</button>
              </p>
            )}
            <nav className="accessories-pagination" aria-label="Product pages">
              <button
                className={current === 1 ? "active" : ""}
                onClick={() => setPage(1)}
              >
                1
              </button>
              <button
                className={current === 2 ? "active" : ""}
                onClick={() => setPage(2)}
              >
                2
              </button>
              <button
                aria-label="Next page"
                onClick={() => setPage(Math.min(page + 1, pages))}
              >
                →
              </button>
            </nav>
          </section>
        </div>
      </div>
    </main>
  );
}
