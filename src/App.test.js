import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import App from './App.jsx';
import { CartProvider } from './components/cart/CartContext';
import { CategoriesProvider } from './components/catalog/CategoriesContext';
import RichText from './components/catalog/RichText';
import { WishlistProvider } from './components/wishlist/WishlistContext';
import { clearApiCache } from './services/api';

const product = {
  id: 7, slug: 'roof-rack', name: 'Roof Rack', sku: 'RR1', type: 'simple', is_featured: false, price: 80, regular_price: 100, sale_price: 80, on_sale: true, price_varies: false,
  availability: 'in_stock', max_quantity: 2, can_add_to_cart: true, image: 'http://shop.test/a.jpg', categories: [{ name: 'RACKS', slug: 'racks' }],
};
const details = {
  ...product, gtin: null, mpn: null, short_description: 'Short', description: 'Long', weight_kg: 2, length_cm: null, width_cm: null, height_cm: null, meta_title: null, meta_description: null,
  images: [{ url: 'http://shop.test/a.jpg', alt: null }, { url: 'http://shop.test/b.jpg', alt: 'Side' }], subcategories: [], brands: [], tags: [], attributes: [{ name: 'MODEL', values: ['DEFENDER', 'DISCOVERY'] }], variants: [],
};
const sub = { id: 2, name: 'Rails', slug: 'rails', image: null, products_count: 1 };
const categories = [
  { id: 1, name: 'RACKS', slug: 'racks', image: null, products_count: 30, subcategories: [sub] },
  { id: 3, name: 'EMPTY', slug: 'empty', image: null, products_count: 0, subcategories: [] },
];
const list = (data, total = data.length) => ({ data, meta: { total, current_page: 1, last_page: Math.ceil(total / 12) || 1, from: 1, to: data.length } });

let answers;
const requests = () => global.fetch.mock.calls.map(([url]) => url.replace(/^.*\/api/, ''));

function open(address) {
  window.history.pushState({}, '', address);
  return render(<CategoriesProvider><CartProvider><WishlistProvider><App /></WishlistProvider></CartProvider></CategoriesProvider>);
}

beforeEach(() => {
  // The test browser cannot scroll.
  window.HTMLElement.prototype.scrollIntoView = jest.fn();
  clearApiCache();
  window.localStorage.clear();
  answers = {
    '/categories': { data: categories },
    '/products/filters': { data: { price: { min: 5, max: 300 }, availability: [{ value: 'in_stock', count: 30 }], brands: [], models: ['DEFENDER'] } },
    '/products/roof-rack': { data: details, related: [] },
    '/products': list([product], 30),
  };
  global.fetch = jest.fn(async (url) => {
    const path = Object.keys(answers).filter((key) => url.replace(/^.*\/api/, '').split('?')[0] === key)[0];
    const answer = answers[path];
    return typeof answer === 'number' || !answer ? { ok: false, status: answer || 404 } : { ok: true, status: 200, json: async () => answer };
  });
});

test('the homepage shows categories and products from the API, asking once for each', async () => {
  open('/');
  expect(await screen.findAllByText('Roof Rack')).toHaveLength(1);
  const menu = screen.getByRole('navigation', { name: 'Product categories' });
  expect(within(menu).getByText('RACKS').closest('a')).toHaveAttribute('href', '/?category=racks');
  expect(within(menu).getByText('Rails')).toHaveAttribute('href', '/?category=racks&subcategory=rails');
  expect(screen.queryByText('EMPTY')).toBeNull();
  expect(requests().sort()).toEqual(['/categories', '/products?featured=1&per_page=8', '/products?on_sale=1&per_page=8', '/products?sort=latest&per_page=8']);
});

test('a category page filters, sorts and pages through the API', async () => {
  open('/?category=racks');
  expect(await screen.findByText('Roof Rack')).toBeInTheDocument();
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('RACKS');
  expect(screen.getByText('$80.00')).toBeInTheDocument();
  expect(screen.getByText('$100.00').tagName).toBe('DEL');

  fireEvent.click(screen.getByRole('button', { name: '3' }));
  await waitFor(() => expect(requests()).toContain('/products?category=racks&sort=default&page=3&per_page=12'));
  fireEvent.click(screen.getByRole('checkbox', { name: /^Rails/ }));
  await waitFor(() => expect(requests()).toContain('/products?category=racks&subcategory=rails&sort=default&page=1&per_page=12'));
  fireEvent.change(screen.getByLabelText('Sort products'), { target: { value: 'price_asc' } });
  fireEvent.change(screen.getByLabelText('Maximum price'), { target: { value: '50' } });
  await waitFor(() => expect(requests()).toContain('/products?category=racks&subcategory=rails&min_price=5&max_price=50&sort=price_asc&page=1&per_page=12'));
});

test('empty, unknown and failing pages say so', async () => {
  answers['/products'] = list([]);
  const { unmount } = open('/shop?search=xyz');
  expect(await screen.findByText(/No products match your search/)).toBeInTheDocument();
  unmount();

  const unknown = open('/?category=nope');
  expect(await screen.findByText(/category does not exist/)).toBeInTheDocument();
  unknown.unmount();

  const missing = open('/product/nope');
  expect(await screen.findByText(/product does not exist/)).toBeInTheDocument();
  missing.unmount();

  answers['/products'] = 500;
  clearApiCache();
  open('/shop');
  const alert = await screen.findByRole('alert');
  answers['/products'] = list([product]);
  fireEvent.click(within(alert).getByRole('button', { name: 'Try again' }));
  expect(await screen.findByText('Roof Rack')).toBeInTheDocument();
});

test('the product page shows details and respects the stock', async () => {
  open('/product/roof-rack');
  expect(await screen.findByRole('heading', { level: 1, name: 'Roof Rack' })).toBeInTheDocument();
  expect(screen.getByText('DEFENDER, DISCOVERY')).toBeInTheDocument();
  fireEvent.click(screen.getByLabelText('Show product image 2'));
  expect(screen.getByAltText('Side')).toHaveAttribute('src', 'http://shop.test/b.jpg');
  for (let i = 0; i < 4; i += 1) fireEvent.click(screen.getByLabelText('Increase quantity'));
  expect(screen.getByLabelText('Quantity')).toHaveValue(2);
  fireEvent.click(screen.getByRole('button', { name: /Add to Cart/ }));
  expect(JSON.parse(window.localStorage.getItem('performance-landies-cart-v2'))).toMatchObject([{ id: 'roof-rack', price: 80, quantity: 2 }]);
});

test('a chosen variant has its own price and SKU', async () => {
  const variant = (id, name, price, can) => ({ id, name, sku: `V${id}`, options: { size: name }, price, regular_price: price, sale_price: null, on_sale: false, availability: can ? 'in_stock' : 'out_of_stock', max_quantity: null, can_add_to_cart: can });
  answers['/products/roof-rack'] = { data: { ...details, type: 'variable', can_add_to_cart: false, variants: [variant(1, 'Small', 20, true), variant(2, 'Large', 30, false)] }, related: [] };
  open('/product/roof-rack');
  expect(await screen.findByText('$20.00')).toBeInTheDocument();
  fireEvent.change(screen.getByLabelText('Option'), { target: { value: '2' } });
  expect(screen.getByText('$30.00')).toBeInTheDocument();
  expect(screen.getByText('V2')).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /Out of Stock/ })).toBeDisabled();
});

test('product texts keep their formatting but nothing dangerous', () => {
  const { container } = render(<RichText html={'One\nTwo <b>bold</b><script>x()</script><img src="javascript:x()" onerror="x()"><a href="javascript:x()" onclick="x()">link</a><iframe src="http://a"></iframe><ul>\n<li>item</li>\n</ul>'} />);
  expect(container.innerHTML).toBe('<div class="rich-text">One<br>Two <strong>bold</strong><a rel="noopener noreferrer">link</a><ul><li>item</li></ul></div>');
});
