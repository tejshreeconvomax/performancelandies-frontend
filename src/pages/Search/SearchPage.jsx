import { useEffect, useState } from 'react';
import { formatPrice } from '../../components/cart/CartContext';
import { searchProducts } from '../../data/productSearch';
import './SearchPage.css';

export default function SearchPage({ query = '' }) {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(Boolean(query));
  const [error, setError] = useState('');
  useEffect(() => {
    let active = true;
    if (!query.trim()) {
      setResults([]);
      setLoading(false);
      setError('');
      return () => { active = false; };
    }
    setLoading(true);
    setError('');
    searchProducts(query)
      .then((products) => { if (active) setResults(products); })
      .catch((reason) => { if (active) setError(reason.message || 'Search is unavailable. Please try again.'); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [query]);
  return (
    <main className="search-results-page">
      <div className="container">
        <nav className="search-breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><span>Search</span></nav>
        <header className="search-results-heading">
          <p className="eyebrow">Find the right gear</p>
          <h1>Search results</h1>
          <p>{query ? <>Showing {loading ? '…' : results.length} {results.length === 1 ? 'result' : 'results'} for <strong>“{query}”</strong></> : 'Search by product name or SKU.'}</p>
        </header>
        {loading ? <section className="search-empty"><h2>Searching products…</h2></section> : error ? <section className="search-empty"><h2>Search unavailable</h2><p>{error}</p></section> : results.length ? (
          <div className="search-results-grid">
            {results.map((product) => (
              <article className="search-result-card" key={`${product.id}-${product.sku}`}>
                <a className="search-result-image" href={product.url}><img src={`/media/${product.image}`} alt={product.name} /></a>
                <div className="search-result-copy">
                  <span className="search-result-sku">SKU {product.sku || 'Not listed'}</span>
                  <h2><a href={product.url}>{product.name}</a></h2>
                  <strong>{formatPrice(product.price)}</strong>
                  <a className="search-result-cta" href={product.url}>View product <span aria-hidden="true">→</span></a>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <section className="search-empty">
            <h2>{query ? 'No matching products found' : 'What are you looking for?'}</h2>
            <p>{query ? 'Try another product name or SKU, or browse our accessories.' : 'Enter a product name or SKU in the search field above.'}</p>
            <a href="/accessories">Browse accessories <span aria-hidden="true">→</span></a>
          </section>
        )}
      </div>
    </main>
  );
}
