import { formatPrice } from '../cart/CartContext';

/** The current price; during a sale the old one is crossed out next to it. */
export default function Price({ product }) {
  if (product.price === null) return <strong>Price on request</strong>;
  return <strong>
    {product.price_varies && 'From '}{formatPrice(product.price)}
    {product.on_sale && product.regular_price > product.price && <del className="price-was">{formatPrice(product.regular_price)}</del>}
  </strong>;
}
