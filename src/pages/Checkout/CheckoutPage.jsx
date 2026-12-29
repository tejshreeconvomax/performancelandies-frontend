import { useState } from 'react';
import Header from '../../components/layout/Header';
import Footer from '../../components/layout/Footer';
import Icon from '../../components/ui/Icon';
import ProductImage from '../../components/catalog/ProductImage';
import { formatPrice, useCart } from '../../components/cart/CartContext';
import './CheckoutPage.css';

export default function CheckoutPage({ menuOpen, setMenuOpen }) {
  const { items, subtotal } = useCart();
  const [notice, setNotice] = useState(false);

  function submitCheckout(event) {
    event.preventDefault();
    setNotice(true);
  }

  return <div className="site checkout-page" id="top">
    <Header menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
    <main>
      <section className="checkout-heading">
        <div className="container">
          <p className="checkout-breadcrumb"><a href="/">Home</a><span>›</span><a href="/accessories">Accessories</a><span>›</span>Checkout</p>
          <p className="eyebrow">Secure order</p>
          <h1>Checkout</h1>
          <p>Review your gear and enter your delivery details.</p>
        </div>
      </section>
      <section className="checkout-main">
        <div className="container">
          {items.length ? <div className="checkout-layout">
            <form className="checkout-form" onSubmit={submitCheckout}>
              <section className="checkout-form-section">
                <div className="checkout-section-heading"><span>1</span><div><h2>Contact details</h2><p>Where we can send your order updates.</p></div></div>
                <div className="checkout-fields checkout-fields-two">
                  <label>First name<input name="firstName" autoComplete="given-name" required /></label>
                  <label>Last name<input name="lastName" autoComplete="family-name" required /></label>
                  <label>Email address<input type="email" name="email" autoComplete="email" required /></label>
                  <label>Mobile number<input type="tel" name="mobile" autoComplete="tel" required /></label>
                </div>
              </section>
              <section className="checkout-form-section">
                <div className="checkout-section-heading"><span>2</span><div><h2>Delivery address</h2><p>Enter the Australian address for this delivery.</p></div></div>
                <div className="checkout-fields checkout-fields-two">
                  <label className="checkout-field-wide">Street address<input name="address" autoComplete="street-address" required /></label>
                  <label>Suburb<input name="suburb" autoComplete="address-level2" required /></label>
                  <label>State<select name="state" autoComplete="address-level1" defaultValue="" required><option value="" disabled>Select state</option><option>NSW</option><option>VIC</option><option>QLD</option><option>SA</option><option>WA</option><option>TAS</option><option>NT</option><option>ACT</option></select></label>
                  <label>Postcode<input name="postcode" inputMode="numeric" autoComplete="postal-code" pattern="[0-9]{4}" required /></label>
                </div>
              </section>
              <section className="checkout-form-section">
                <div className="checkout-section-heading"><span>3</span><div><h2>Payment method</h2><p>Choose how you would like to pay.</p></div></div>
                <label className="checkout-payment-choice"><input type="radio" name="payment" value="card" defaultChecked /><span><strong>Credit or debit card</strong><small>Visa, Mastercard and other supported cards</small></span><b>VISA</b></label>
                <label className="checkout-payment-choice"><input type="radio" name="payment" value="paypal" /><span><strong>PayPal</strong><small>Pay securely with your PayPal account</small></span><b>PayPal</b></label>
                <label className="checkout-payment-choice"><input type="radio" name="payment" value="zip" /><span><strong>Zip</strong><small>Flexible payments, subject to approval</small></span><b>ZIP</b></label>
              </section>
              <button className="checkout-submit" type="submit">Continue to payment <span aria-hidden="true">→</span></button>
              {notice && <p className="checkout-demo-notice" role="status">Your delivery details are valid. Payment processing is not connected in this frontend preview.</p>}
            </form>

            <aside className="checkout-summary" aria-labelledby="checkout-summary-title">
              <h2 id="checkout-summary-title">Your order <span>{items.reduce((sum, item) => sum + item.quantity, 0)} items</span></h2>
              <div className="checkout-summary-items">{items.map((item) => <div className="checkout-summary-item" key={item.id}>
                <div className="checkout-summary-image"><ProductImage src={item.image} /><span>{item.quantity}</span></div>
                <div><strong>{item.name}</strong><small>{formatPrice(item.price)} each</small></div>
                <b>{formatPrice(item.price * item.quantity)}</b>
              </div>)}</div>
              <div className="checkout-price-lines"><div><span>Subtotal</span><strong>{formatPrice(subtotal)}</strong></div><div><span>Shipping</span><span>Calculated after address</span></div></div>
              <div className="checkout-total"><span>Order total</span><strong>{formatPrice(subtotal)}</strong></div>
              <div className="checkout-secure"><Icon label="Secure checkout" /><span><strong>Secure checkout</strong><small>Your order details are protected.</small></span></div>
              <a className="checkout-return" href="/accessories">← Continue shopping</a>
            </aside>
          </div> : <div className="checkout-empty"><span><Icon label="Cart" /></span><h2>Your cart is empty</h2><p>Add some parts or touring gear to get started.</p><a href="/accessories">Browse accessories</a></div>}
        </div>
      </section>
    </main>
    <Footer />
  </div>;
}
