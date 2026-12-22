const media = '/media/';

function FooterColumn({ title, links }) {
  return <div className="footer-column"><h3>{title}</h3>{links.map((link) => <a href="#top" key={link}>{link}</a>)}</div>;
}

const footerIconPaths = {
  location: 'M12 21s7-6 7-11a7 7 0 1 0-14 0c0 5 7 11 7 11Zm0-8a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z',
  phone: 'M5 4h3l2 5-2 1a11 11 0 0 0 6 6l1-2 5 2v3a2 2 0 0 1-2 2C10 21 3 14 3 6a2 2 0 0 1 2-2Z',
  clock: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0-18Zm0 4v5l3 2',
  email: 'M4 5h16v14H4V5Zm0 1 8 6 8-6',
};

function FooterContactIcon({ type }) {
  return (
    <span className="contact-symbol" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d={footerIconPaths[type]} />
      </svg>
    </span>
  );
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
          <ul className="footer-contact-list">
            <li><FooterContactIcon type="location" /><span>18/62 Argyle Street<br />South Windsor, NSW 2756</span></li>
            <li><FooterContactIcon type="phone" /><a href="tel:0296791978">02 9679 1978</a></li>
            <li><FooterContactIcon type="clock" /><span>9 am — 6 pm<br /><small>Monday – Friday</small></span></li>
            <li><FooterContactIcon type="email" /><a href="mailto:sales@performancelandies.com">sales@performancelandies.com</a></li>
          </ul>
        </div>
        <FooterColumn title="My account" links={['Sign in', 'Create account', 'Orders', 'Wish list', 'Comparison list']} />
        <FooterColumn title="Shop" links={['About Us', 'Blog', 'Testimonials', 'Reward points', 'Gift certificates', 'Sitemap']} />
        <div className="footer-support-column">
          <h3>Create Order &amp; Support</h3>
          <a href="#top">Delivery and payment</a>
          <a href="#top">Returns</a>
          <div className="footer-trust-callout">
            <span className="trust-icon" aria-hidden="true">✓</span>
            <div><strong>Fast dispatch Australia-wide</strong><span>Tracked shipping from South Windsor, NSW.</span></div>
          </div>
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
