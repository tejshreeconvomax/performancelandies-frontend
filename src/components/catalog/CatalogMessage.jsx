/** Loading, empty and error messages of the catalog. */
export function CatalogMessage({ children, onRetry }) {
  return <div className="catalog-message" role={onRetry ? 'alert' : 'status'}>
    <p>{children}</p>
    {onRetry && <button type="button" onClick={onRetry}>Try again</button>}
  </div>;
}

/** Grey cards in place of products that are on their way. */
export function CardSkeletons({ count, className }) {
  return Array.from({ length: count }, (_, index) => <div className={`${className} card-skeleton`} key={index} aria-hidden="true"><i /><b /><b /></div>);
}
