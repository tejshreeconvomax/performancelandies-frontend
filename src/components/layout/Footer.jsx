import Icon from '../ui/Icon';
const media = '/media/';

function FooterColumn({ title, links }) {
  const hrefFor = (link) => link === 'Wish list' ? '/wishlist' : link === 'Blog' ? '/blog' : link === 'About Us' ? '/about-us' : '#top';
  return <div className="footer-column"><h3>{title}</h3>{links.map((link) => <a href={hrefFor(link)} key={link}>{link}</a>)}</div>;
}

function FooterContactIcon({ type }) {
  const labels = { location: 'Address', phone: 'Phone', clock: 'Business hours', email: 'Email' };
  return <Icon label={labels[type]} className="contact-symbol" />;
}

export default function Footer() {
  return (
    <footer className="footer" id="footer">
      <div className="container footer-grid">
        <div className="footer-brand-column">
          <a className="footer-brand" href="#top" aria-label="Performance Landies home">
            <img src={`${media}plandies-logo.png`} alt="Performance Landies" />
            <span>Specialist parts &amp; upgrades</span>
          </a>
          <p className="footer-description">Precision-engineered parts, accessories and expert support for Australian Land Rover enthusiasts.</p>
        </div>
        <FooterColumn title="My account" links={['Sign in', 'Create account', 'Orders', 'Wish list', 'Comparison list']} />
        <FooterColumn title="Shop" links={['About Us', 'Blog', 'Testimonials', 'Reward points', 'Gift certificates', 'Sitemap']} />
        <div className="footer-support-column">
          <h3>Create Order &amp; Support</h3>
          <a href="#top">Delivery and payment</a>
          <a href="#top">Returns</a>
          <div className="footer-trust-callout">
            <Icon label="Fast shipping" className="trust-icon" />
            <div><strong>Fast dispatch Australia-wide</strong><span>Tracked shipping from South Windsor, NSW.</span></div>
          </div>
        </div>
      </div>
      <div className="footer-contact-strip" aria-label="Contact details">
        <div className="container footer-contact-strip-inner">
          <div className="footer-contact-item"><FooterContactIcon type="location" /><span>18/62 Argyle Street<br />South Windsor, NSW 2756</span></div>
          <a className="footer-contact-item" href="tel:0296791978"><FooterContactIcon type="phone" /><span>02 9679 1978</span></a>
          <div className="footer-contact-item"><FooterContactIcon type="clock" /><span>9 am — 6 pm<br /><small>Monday – Friday</small></span></div>
          <a className="footer-contact-item" href="mailto:sales@performancelandies.com"><FooterContactIcon type="email" /><span>sales@performancelandies.com</span></a>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <span>© 2026 <strong>Performance Landies</strong>. All rights reserved.</span>
          <div className="footer-payment-group">
            <span className="payment-label">Secure payments</span>
            <div className="payments" aria-label="Accepted payment methods">
              <span className="payment-zip">ZIP</span><span className="payment-paypal">PayPal</span><span className="payment-mastercard">●●</span><span className="payment-visa">VISA</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
